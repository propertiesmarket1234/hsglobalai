-- ============================================================================
-- HS Global AI — Phase 3 Contact Form Remediation
-- Migration: 20261207_create_contact_inquiries.sql
--
-- Features:
--   1. Permanent lead storage in public.contact_inquiries (persist-first)
--   2. Dynamic collision-free reference_code via sequence + Asia/Kolkata (IST) date trigger (no fixed default)
--   3. Atomic deduplication via idempotency_key and 5-minute (dedupe_hash, dedupe_bucket) uniqueness
--   4. Full email_status state machine ('pending', 'retrying', 'sent', 'failed', 'dead_letter')
--   5. Audit-protected append-only public.contact_email_logs (ON DELETE RESTRICT + immutability trigger)
--   6. Atomic concurrency-safe retry claim RPC using FOR UPDATE SKIP LOCKED
--   7. Strict default-deny RLS (service_role server-only access; zero anon/authenticated exposure)
-- ============================================================================

-- Ensure pgcrypto is available for gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- 1. Sequence & Dynamic Reference Code Generator (Asia/Kolkata IST)
-- ----------------------------------------------------------------------------
CREATE SEQUENCE IF NOT EXISTS public.contact_inquiry_ref_seq
  START WITH 1001
  INCREMENT BY 1
  NO MAXVALUE
  CACHE 1;

CREATE OR REPLACE FUNCTION public.generate_contact_inquiry_reference_code()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
  date_part TEXT;
  seq_part  TEXT;
  rand_part TEXT;
BEGIN
  IF NEW.reference_code IS NULL OR btrim(NEW.reference_code) = '' THEN
    date_part := to_char(timezone('Asia/Kolkata', now()), 'YYYYMMDD');
    seq_part  := lpad(nextval('public.contact_inquiry_ref_seq')::TEXT, 4, '0');
    rand_part := upper(substr(replace(gen_random_uuid()::TEXT, '-', ''), 1, 4));
    NEW.reference_code := 'HSG-' || date_part || '-' || seq_part || '-' || rand_part;
  END IF;
  RETURN NEW;
END;
$$;

-- ----------------------------------------------------------------------------
-- 2. Primary Lead Table: public.contact_inquiries
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.contact_inquiries (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code      TEXT NOT NULL UNIQUE, -- Dynamically populated by BEFORE INSERT trigger (no fixed default)
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT now(),

  -- Preserved Contact Form Fields
  first_name          TEXT NOT NULL CHECK (char_length(first_name) BETWEEN 1 AND 100),
  last_name           TEXT NOT NULL CHECK (char_length(last_name) BETWEEN 1 AND 100),
  full_name           TEXT NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 200),
  email               TEXT NOT NULL CHECK (char_length(email) BETWEEN 5 AND 254),
  company             TEXT NOT NULL CHECK (char_length(company) BETWEEN 1 AND 200),
  country_code        TEXT NOT NULL DEFAULT '+65' CHECK (char_length(country_code) <= 10),
  phone               TEXT,
  full_phone          TEXT,
  industry            TEXT NOT NULL DEFAULT 'Retail' CHECK (char_length(industry) <= 100),
  message             TEXT NOT NULL CHECK (char_length(message) BETWEEN 10 AND 5000),
  requested_document  TEXT,

  -- Attribution & Context
  submission_type     TEXT NOT NULL DEFAULT 'contact_inquiry'
                        CHECK (submission_type IN ('contact_inquiry', 'document_request')),
  locale              TEXT NOT NULL DEFAULT 'en'
                        CHECK (locale IN ('en', 'zh', 'ru', 'es', 'fr')),
  source_path         TEXT,
  referrer            TEXT,
  utm_source          TEXT,
  utm_medium          TEXT,
  utm_campaign        TEXT,
  utm_term            TEXT,
  utm_content         TEXT,

  -- Atomic Deduplication & Privacy-Safe Rate Limiting
  idempotency_key     TEXT UNIQUE,
  dedupe_hash         TEXT NOT NULL,     -- sha256(lower(email) || '|' || normalized_message)
  dedupe_bucket       BIGINT NOT NULL,   -- floor(unix_seconds / 300) for atomic 5-min concurrency guard
  ip_hash             TEXT,              -- sha256(client_ip || CONTACT_IP_HASH_SALT)
  user_agent          TEXT,

  -- Email Notification State Machine (Matches /api/contact + /api/contact/retry 1:1)
  email_status        TEXT NOT NULL DEFAULT 'pending'
                        CHECK (email_status IN ('pending', 'retrying', 'sent', 'failed', 'dead_letter')),
  email_attempts      INTEGER NOT NULL DEFAULT 0 CHECK (email_attempts >= 0),
  max_email_attempts  INTEGER NOT NULL DEFAULT 5 CHECK (max_email_attempts >= 1),
  email_message_id    TEXT,
  email_sent_at       TIMESTAMPTZ,
  last_attempt_at     TIMESTAMPTZ,
  next_retry_at       TIMESTAMPTZ,       -- Safety lease on INSERT (now() + 5m) prevents race with cron
  retry_locked_at     TIMESTAMPTZ,       -- Lease timestamp when status='retrying' for stale-lock recovery
  last_email_error    TEXT,

  -- Lead Lifecycle & Soft-Archive (Avoids hard deletes)
  lead_status         TEXT NOT NULL DEFAULT 'new'
                        CHECK (lead_status IN ('new', 'contacted', 'qualified', 'archived', 'spam')),
  archived_at         TIMESTAMPTZ,

  CONSTRAINT uq_contact_inquiries_dedupe_bucket UNIQUE (dedupe_hash, dedupe_bucket)
);

-- Automatically assign unique reference_code on every INSERT
DROP TRIGGER IF EXISTS trg_contact_inquiries_reference_code ON public.contact_inquiries;
CREATE TRIGGER trg_contact_inquiries_reference_code
  BEFORE INSERT ON public.contact_inquiries
  FOR EACH ROW
  EXECUTE FUNCTION public.generate_contact_inquiry_reference_code();

-- Automatically maintain updated_at timestamp
CREATE OR REPLACE FUNCTION public.set_contact_inquiries_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_contact_inquiries_updated_at ON public.contact_inquiries;
CREATE TRIGGER trg_contact_inquiries_updated_at
  BEFORE UPDATE ON public.contact_inquiries
  FOR EACH ROW
  EXECUTE FUNCTION public.set_contact_inquiries_updated_at();

-- ----------------------------------------------------------------------------
-- 3. Immutable Email Audit Table: public.contact_email_logs
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.contact_email_logs (
  id                     UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  inquiry_id             UUID NOT NULL REFERENCES public.contact_inquiries(id) ON DELETE RESTRICT,
  inquiry_reference_code TEXT NOT NULL,
  attempt_number         INTEGER NOT NULL CHECK (attempt_number >= 1),
  trigger_source         TEXT NOT NULL CHECK (trigger_source IN ('initial', 'cron_retry', 'manual_retry')),
  provider               TEXT NOT NULL DEFAULT 'godaddy_smtp',
  status                 TEXT NOT NULL CHECK (status IN ('sent', 'failed')),
  provider_message_id    TEXT,
  recipient_email        TEXT NOT NULL,
  error_message          TEXT,
  http_status            INTEGER,
  created_at             TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enforce append-only audit log (blocks accidental UPDATE or DELETE)
CREATE OR REPLACE FUNCTION public.prevent_contact_email_logs_mutation()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  RAISE EXCEPTION 'public.contact_email_logs is append-only; % operations are prohibited.', TG_OP;
END;
$$;

DROP TRIGGER IF EXISTS trg_contact_email_logs_immutable ON public.contact_email_logs;
CREATE TRIGGER trg_contact_email_logs_immutable
  BEFORE UPDATE OR DELETE ON public.contact_email_logs
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_contact_email_logs_mutation();

-- ----------------------------------------------------------------------------
-- 4. Performance & Concurrency Indexes
-- ----------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_contact_inquiries_created_at
  ON public.contact_inquiries (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_contact_inquiries_retry_queue
  ON public.contact_inquiries (email_status, next_retry_at)
  WHERE email_status IN ('pending', 'failed', 'retrying');

CREATE INDEX IF NOT EXISTS idx_contact_inquiries_dedupe_recent
  ON public.contact_inquiries (dedupe_hash, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_contact_inquiries_ip_rate_limit
  ON public.contact_inquiries (ip_hash, created_at DESC)
  WHERE ip_hash IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_contact_inquiries_email_rate_limit
  ON public.contact_inquiries (lower(email), created_at DESC);

CREATE INDEX IF NOT EXISTS idx_contact_email_logs_inquiry_id
  ON public.contact_email_logs (inquiry_id, created_at DESC);

-- ----------------------------------------------------------------------------
-- 5. Atomic Concurrency-Safe Retry Claim RPC (FOR UPDATE SKIP LOCKED)
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.claim_due_contact_inquiries(p_batch_limit INTEGER DEFAULT 20)
RETURNS SETOF public.contact_inquiries
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN QUERY
  WITH due AS (
    SELECT id
    FROM public.contact_inquiries
    WHERE (
      email_status IN ('pending', 'failed')
      AND email_attempts < max_email_attempts
      AND next_retry_at IS NOT NULL
      AND next_retry_at <= now()
    ) OR (
      -- Automatically reclaim stale 'retrying' rows if a serverless worker crashed mid-attempt (>10m)
      email_status = 'retrying'
      AND email_attempts < max_email_attempts
      AND retry_locked_at IS NOT NULL
      AND retry_locked_at <= now() - interval '10 minutes'
    )
    ORDER BY next_retry_at ASC NULLS FIRST, created_at ASC
    LIMIT GREATEST(1, LEAST(p_batch_limit, 50))
    FOR UPDATE SKIP LOCKED
  )
  UPDATE public.contact_inquiries ci
  SET
    email_status    = 'retrying',
    retry_locked_at = now(),
    last_attempt_at = now(),
    next_retry_at   = now() + interval '10 minutes'
  FROM due
  WHERE ci.id = due.id
  RETURNING ci.*;
END;
$$;

-- ----------------------------------------------------------------------------
-- 6. Read-Only Operational & Export Views
-- ----------------------------------------------------------------------------
CREATE OR REPLACE VIEW public.v_failed_contact_notifications
WITH (security_invoker = true) AS
SELECT
  id,
  reference_code,
  created_at,
  full_name,
  email,
  company,
  industry,
  submission_type,
  requested_document,
  locale,
  email_status,
  email_attempts,
  max_email_attempts,
  next_retry_at,
  last_attempt_at,
  last_email_error
FROM public.contact_inquiries
WHERE email_status IN ('failed', 'dead_letter')
ORDER BY created_at DESC;

CREATE OR REPLACE VIEW public.v_contact_inquiries_export
WITH (security_invoker = true) AS
SELECT
  reference_code,
  created_at,
  timezone('Asia/Kolkata', created_at) AS created_at_ist,
  timezone('Asia/Singapore', created_at) AS created_at_sgt,
  lead_status,
  submission_type,
  full_name,
  email,
  full_phone,
  company,
  industry,
  requested_document,
  message,
  locale,
  source_path,
  utm_source,
  utm_medium,
  utm_campaign,
  email_status,
  email_attempts,
  email_sent_at,
  email_message_id
FROM public.contact_inquiries
WHERE lead_status <> 'spam'
ORDER BY created_at DESC;

-- ----------------------------------------------------------------------------
-- 7. Strict Default-Deny Row-Level Security & Role Lockdown
-- ----------------------------------------------------------------------------
ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_email_logs ENABLE ROW LEVEL SECURITY;

-- Zero access for public / browser roles; server routes use service_role exclusively
REVOKE ALL ON TABLE public.contact_inquiries FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.contact_email_logs FROM PUBLIC, anon, authenticated;
REVOKE ALL ON SEQUENCE public.contact_inquiry_ref_seq FROM PUBLIC, anon, authenticated;
REVOKE ALL ON public.v_failed_contact_notifications FROM PUBLIC, anon, authenticated;
REVOKE ALL ON public.v_contact_inquiries_export FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.claim_due_contact_inquiries(INTEGER) FROM PUBLIC, anon, authenticated;

GRANT ALL ON TABLE public.contact_inquiries TO service_role;
GRANT ALL ON TABLE public.contact_email_logs TO service_role;
GRANT USAGE, SELECT ON SEQUENCE public.contact_inquiry_ref_seq TO service_role;
GRANT SELECT ON public.v_failed_contact_notifications TO service_role;
GRANT SELECT ON public.v_contact_inquiries_export TO service_role;
GRANT EXECUTE ON FUNCTION public.claim_due_contact_inquiries(INTEGER) TO service_role;
