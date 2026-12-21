import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { processPendingEmailRetries } from "@/lib/contactService";
import {
  createSupabaseContactStore,
  isSupabaseConfigured,
} from "@/lib/supabaseAdmin";
import { createMicrosoftGraphEmailDispatcher } from "@/lib/contactEmail";
import type { EmailLogTriggerSource } from "@/lib/contactValidation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function isValidSecretValue(val?: string): boolean {
  if (!val) return false;
  const trimmed = val.trim();
  if (trimmed.length < 16) return false;
  const lower = trimmed.toLowerCase();
  return (
    !lower.includes("your_") &&
    !lower.includes("placeholder") &&
    lower !== "changeme"
  );
}

function verifyBearerToken(
  authHeader: string | null,
  expectedSecret: string
): boolean {
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return false;
  }
  const provided = authHeader.slice("Bearer ".length).trim();
  const providedBuf = Buffer.from(provided, "utf8");
  const expectedBuf = Buffer.from(expectedSecret, "utf8");
  if (providedBuf.length !== expectedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(providedBuf, expectedBuf);
}

async function handleRetryRequest(
  request: Request,
  triggerSource: EmailLogTriggerSource
) {
  const cronSecret = process.env.CRON_SECRET?.trim();
  if (!cronSecret || !isValidSecretValue(cronSecret)) {
    console.warn(
      "[Contact Retry API] CRON_SECRET is missing or too short (min 16 chars)."
    );
    return NextResponse.json(
      {
        success: false,
        code: "CRON_NOT_CONFIGURED",
        error: "Retry worker authentication is not configured.",
      },
      { status: 503 }
    );
  }

  if (!verifyBearerToken(request.headers.get("authorization"), cronSecret)) {
    return NextResponse.json(
      {
        success: false,
        code: "UNAUTHORIZED",
        error: "Unauthorized retry request.",
      },
      { status: 401 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        success: false,
        code: "DB_NOT_CONFIGURED",
        error: "Supabase server credentials are not configured.",
      },
      { status: 503 }
    );
  }

  const url = new URL(request.url);
  let batchLimit = Number(url.searchParams.get("limit") || "20");
  if (!Number.isFinite(batchLimit) || batchLimit < 1) {
    batchLimit = 20;
  }

  if (request.method === "POST") {
    try {
      const body = await request.json();
      if (body && typeof body.limit === "number" && Number.isFinite(body.limit)) {
        batchLimit = body.limit;
      }
    } catch {
      // Empty POST body is allowed
    }
  }

  try {
    const summary = await processPendingEmailRetries({
      store: createSupabaseContactStore(),
      emailDispatcher: createMicrosoftGraphEmailDispatcher(),
      triggerSource,
      batchLimit,
    });

    return NextResponse.json(
      {
        success: true,
        ...summary,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error(
      "[Contact Retry API] Retry worker failed:",
      err instanceof Error ? err.message : "Unknown error"
    );
    return NextResponse.json(
      {
        success: false,
        code: "RETRY_WORKER_FAILED",
        error: "Failed to process pending contact email retries.",
      },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  return handleRetryRequest(request, "cron_retry");
}

export async function POST(request: Request) {
  return handleRetryRequest(request, "manual_retry");
}
