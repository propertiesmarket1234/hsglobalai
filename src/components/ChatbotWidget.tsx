"use client";

import { useState, useEffect, useRef, useId, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  X,
  Send,
  RotateCcw,
  Sparkles,
  Bot,
  User,
  AlertCircle,
  Minimize2,
  ChevronDown,
} from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  isError?: boolean;
}

const STORAGE_SESSION_KEY = "dihuava_chat_session_id";
const STORAGE_MESSAGES_KEY = "dihuava_chat_messages_v1";
const STORAGE_PROFILE_KEY = "dihuava_chat_visitor_profile";

const QUICK_PROMPTS = [
  "What is DIHUAVA?",
  "Tell me about 3D Hologram Box",
  "What languages do you support?",
  "How does offline on-device AI work?",
];

function generateSessionId(): string {
  return `dihuava_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

/**
 * Enhanced Markdown parser and renderer for AI chatbot messages:
 * - HTML headings (h3, h4, h5, h6) with raw `#` stripped
 * - Fenced code blocks with language header and dark theme
 * - Horizontal dividers (---)
 * - Grouped bullet lists with custom accent markers
 * - Grouped numbered lists with custom accent counters
 * - Inline bold (**text**), italic (*text*), code (`code`), and links ([text](url))
 * - Proper Manrope typography, line-height, and paragraph spacing
 */

type MarkdownBlock =
  | { type: "heading"; level: 1 | 2 | 3 | 4; text: string }
  | { type: "code"; lang: string; code: string }
  | { type: "hr" }
  | { type: "bullet_list"; items: string[] }
  | { type: "numbered_list"; items: { num: string; text: string }[] }
  | { type: "paragraph"; text: string };

function parseMarkdownBlocks(content: string): MarkdownBlock[] {
  const blocks: MarkdownBlock[] = [];
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    // 1. Code Block fenced by ```
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++; // skip closing ```
      blocks.push({
        type: "code",
        lang,
        code: codeLines.join("\n"),
      });
      continue;
    }

    // Blank line
    if (!trimmed) {
      i++;
      continue;
    }

    // 2. Horizontal Rule (---, ***, ___)
    if (/^(?:---|\*\*\*|___)$/.test(trimmed)) {
      blocks.push({ type: "hr" });
      i++;
      continue;
    }

    // 3. Heading (#, ##, ###, ####) - strips '#' symbols completely
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length as 1 | 2 | 3 | 4;
      const text = headingMatch[2].trim();
      blocks.push({ type: "heading", level, text });
      i++;
      continue;
    }

    // 4. Bullet List items (- , * , • )
    if (/^[-*•]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length) {
        const lineTrim = lines[i].trim();
        if (/^[-*•]\s+/.test(lineTrim)) {
          items.push(lineTrim.replace(/^[-*•]\s+/, ""));
          i++;
        } else if (lineTrim === "") {
          let nextIdx = i + 1;
          while (nextIdx < lines.length && lines[nextIdx].trim() === "") nextIdx++;
          if (nextIdx < lines.length && /^[-*•]\s+/.test(lines[nextIdx].trim())) {
            i = nextIdx;
          } else {
            break;
          }
        } else {
          break;
        }
      }
      blocks.push({ type: "bullet_list", items });
      continue;
    }

    // 5. Numbered List items (1. , 2. )
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: { num: string; text: string }[] = [];
      while (i < lines.length) {
        const lineTrim = lines[i].trim();
        const numMatch = lineTrim.match(/^(\d+)\.\s+(.*)$/);
        if (numMatch) {
          items.push({ num: numMatch[1], text: numMatch[2] });
          i++;
        } else if (lineTrim === "") {
          let nextIdx = i + 1;
          while (nextIdx < lines.length && lines[nextIdx].trim() === "") nextIdx++;
          if (nextIdx < lines.length && /^\d+\.\s+/.test(lines[nextIdx].trim())) {
            i = nextIdx;
          } else {
            break;
          }
        } else {
          break;
        }
      }
      blocks.push({ type: "numbered_list", items });
      continue;
    }

    // 6. Regular Paragraph
    const paraLines: string[] = [];
    while (i < lines.length) {
      const lineTrim = lines[i].trim();
      if (!lineTrim) break;
      if (
        lineTrim.startsWith("```") ||
        /^(?:---|\*\*\*|___)$/.test(lineTrim) ||
        /^(#{1,4})\s+/.test(lineTrim) ||
        /^[-*•]\s+/.test(lineTrim) ||
        /^\d+\.\s+/.test(lineTrim)
      ) {
        break;
      }
      paraLines.push(lines[i]);
      i++;
    }
    if (paraLines.length > 0) {
      blocks.push({ type: "paragraph", text: paraLines.join("\n") });
    }
  }

  return blocks;
}

function renderInlineMarkdown(text: string): React.ReactNode[] {
  if (!text) return [];

  // Match links [label](url), bold **bold**, code `code`, italic *italic*
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, pIdx) => {
    if (!part) return null;

    // Link: [label](url)
    if (part.startsWith("[") && part.endsWith(")") && part.includes("](")) {
      const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (match) {
        return (
          <a
            key={pIdx}
            href={match[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--lp-accent)] hover:underline font-semibold underline-offset-2 break-all"
          >
            {match[1]}
          </a>
        );
      }
    }

    // Bold: **text**
    if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
      return (
        <strong key={pIdx} className="font-bold text-[var(--lp-ink)]">
          {part.slice(2, -2)}
        </strong>
      );
    }

    // Inline code: `code`
    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={pIdx}
          className="px-1.5 py-0.5 mx-0.5 rounded-md bg-black/6 border border-black/5 font-mono text-[12px] text-[var(--lp-accent)] font-medium"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    // Italic: *text*
    if (part.startsWith("*") && part.endsWith("*") && part.length >= 2) {
      return (
        <em key={pIdx} className="italic text-[var(--lp-ink-2)]">
          {part.slice(1, -1)}
        </em>
      );
    }

    return part;
  });
}

function renderBotMarkdown(content: string) {
  const blocks = parseMarkdownBlocks(content);

  return (
    <div className="space-y-3 text-[13.5px] sm:text-[14px] leading-[1.68] font-[family-name:var(--font-manrope)] text-[var(--lp-ink)] break-words">
      {blocks.map((block, idx) => {
        switch (block.type) {
          case "heading": {
            if (block.level === 1) {
              return (
                <h3
                  key={idx}
                  className="text-[16px] sm:text-[17px] font-bold text-[var(--lp-ink)] mt-3.5 mb-1.5 first:mt-0 tracking-tight leading-snug"
                >
                  {renderInlineMarkdown(block.text)}
                </h3>
              );
            }
            if (block.level === 2) {
              return (
                <h4
                  key={idx}
                  className="text-[15px] sm:text-[15.5px] font-bold text-[var(--lp-ink)] mt-3 mb-1.5 first:mt-0 tracking-tight leading-snug"
                >
                  {renderInlineMarkdown(block.text)}
                </h4>
              );
            }
            if (block.level === 3) {
              return (
                <h5
                  key={idx}
                  className="text-[14px] sm:text-[14.5px] font-semibold text-[var(--lp-ink)] mt-2.5 mb-1 first:mt-0 leading-snug"
                >
                  {renderInlineMarkdown(block.text)}
                </h5>
              );
            }
            return (
              <h6
                key={idx}
                className="text-[12.5px] sm:text-[13px] font-semibold text-[var(--lp-ink-2)] mt-2 mb-1 first:mt-0 uppercase tracking-wider"
              >
                {renderInlineMarkdown(block.text)}
              </h6>
            );
          }

          case "code":
            return (
              <div
                key={idx}
                className="my-2.5 rounded-xl overflow-hidden border border-[#27272a] bg-[#111113] text-gray-200 shadow-xs"
              >
                {block.lang && (
                  <div className="px-3 py-1 bg-black/50 border-b border-[#27272a] text-[10.5px] font-mono uppercase tracking-wider text-gray-400">
                    {block.lang}
                  </div>
                )}
                <pre className="p-3 text-[12px] font-mono overflow-x-auto leading-relaxed text-gray-100">
                  <code>{block.code}</code>
                </pre>
              </div>
            );

          case "hr":
            return (
              <hr
                key={idx}
                className="my-3 border-t border-[var(--lp-line)]"
              />
            );

          case "bullet_list":
            return (
              <ul key={idx} className="space-y-1.5 my-2 pl-0.5">
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-2 text-[13.5px] sm:text-[14px]">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--lp-accent)] mt-2 shrink-0" />
                    <span className="flex-1 leading-[1.65]">
                      {renderInlineMarkdown(item)}
                    </span>
                  </li>
                ))}
              </ul>
            );

          case "numbered_list":
            return (
              <ol key={idx} className="space-y-1.5 my-2 pl-0.5">
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-2 text-[13.5px] sm:text-[14px]">
                    <span className="text-[12px] font-bold text-[var(--lp-accent)] min-w-[18px] shrink-0 mt-0.5 leading-snug">
                      {item.num}.
                    </span>
                    <span className="flex-1 leading-[1.65]">
                      {renderInlineMarkdown(item.text)}
                    </span>
                  </li>
                ))}
              </ol>
            );

          case "paragraph":
          default:
            return (
              <p
                key={idx}
                className="leading-[1.68] text-[var(--lp-ink)] font-normal whitespace-pre-wrap"
              >
                {renderInlineMarkdown(block.text)}
              </p>
            );
        }
      })}
    </div>
  );
}

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string>("");
  const [visitorProfile, setVisitorProfile] = useState<{
    name?: string;
    role?: string;
    company?: string;
  }>({});
  const [hasUnread, setHasUnread] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const inputContainerRef = useRef<HTMLDivElement>(null);

  // Initialize Session ID & initial welcome state
  useEffect(() => {
    try {
      let activeSession = sessionStorage.getItem(STORAGE_SESSION_KEY);
      if (!activeSession) {
        activeSession = generateSessionId();
        sessionStorage.setItem(STORAGE_SESSION_KEY, activeSession);
      }
      setSessionId(activeSession);

      // Restore past visitor profile if any exists
      const savedProfile = sessionStorage.getItem(STORAGE_PROFILE_KEY);
      if (savedProfile) {
        try {
          const parsedProfile = JSON.parse(savedProfile);
          if (parsedProfile && typeof parsedProfile === "object") {
            setVisitorProfile(parsedProfile);
          }
        } catch {}
      }

      // Restore past messages if any exist in session
      const savedMessages = sessionStorage.getItem(STORAGE_MESSAGES_KEY);
      if (savedMessages) {
        const parsed = JSON.parse(savedMessages);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
          return;
        }
      }

      // Default initial welcome message
      const initialGreeting: ChatMessage = {
        id: "msg_welcome",
        sender: "bot",
        text: "Hello! I am your **DIHUAVA AI Assistant**. How can I help you explore our AI Digital Humans, 3D Hologram Boxes, or Spatial Displays today?",
        timestamp: formatTime(new Date()),
      };
      setMessages([initialGreeting]);
      sessionStorage.setItem(
        STORAGE_MESSAGES_KEY,
        JSON.stringify([initialGreeting])
      );
    } catch {
      setSessionId(generateSessionId());
    }
  }, []);

  // Show tooltip after a slight delay if user hasn't opened chat
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen) {
        setShowTooltip(true);
      }
    }, 3500);
    return () => clearTimeout(timer);
  }, [isOpen]);

  // Save messages to session storage on change
  useEffect(() => {
    if (messages.length > 0) {
      try {
        sessionStorage.setItem(
          STORAGE_MESSAGES_KEY,
          JSON.stringify(messages)
        );
      } catch {
        // Silently catch quota exceptions
      }
    }
  }, [messages]);

  // Scroll to bottom when messages update or loading changes
  const scrollToBottom = useCallback((smooth = true) => {
    messagesEndRef.current?.scrollIntoView({
      behavior: smooth ? "smooth" : "auto",
      block: "end",
    });
  }, []);

  useEffect(() => {
    if (isOpen) {
      scrollToBottom(false);
      // Auto-focus input on desktop
      if (window.innerWidth >= 640) {
        setTimeout(() => textareaRef.current?.focus(), 150);
      }
    }
  }, [isOpen, scrollToBottom]);

  useEffect(() => {
    if (isOpen) {
      scrollToBottom(true);
    }
  }, [messages, isLoading, isOpen, scrollToBottom]);

  const handleToggle = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);
    if (nextState) {
      setHasUnread(false);
      setShowTooltip(false);
    }
  };

  const handleResetChat = () => {
    const newSession = generateSessionId();
    setSessionId(newSession);
    setVisitorProfile({});
    try {
      sessionStorage.setItem(STORAGE_SESSION_KEY, newSession);
      sessionStorage.removeItem(STORAGE_PROFILE_KEY);
    } catch {}

    const freshGreeting: ChatMessage = {
      id: `msg_${Date.now()}`,
      sender: "bot",
      text: "New conversation started. What would you like to know about our products, hardware specs, or deployment options?",
      timestamp: formatTime(new Date()),
    };

    setMessages([freshGreeting]);
    try {
      sessionStorage.setItem(
        STORAGE_MESSAGES_KEY,
        JSON.stringify([freshGreeting])
      );
    } catch {}
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputMessage).trim();
    if (!query || isLoading) return;

    setInputMessage("");

    const userMessage: ChatMessage = {
      id: `user_${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: formatTime(new Date()),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const activeSession = sessionId || generateSessionId();

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: query,
          sessionId: activeSession,
          visitorProfile,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.error || "Failed to receive a response from the AI assistant."
        );
      }

      // Update sessionId if server refreshed it
      if (data.sessionId && data.sessionId !== activeSession) {
        setSessionId(data.sessionId);
        try {
          sessionStorage.setItem(STORAGE_SESSION_KEY, data.sessionId);
        } catch {}
      }

      // Update visitorProfile if server returned updated memory
      if (data.visitorProfile) {
        setVisitorProfile(data.visitorProfile);
        try {
          sessionStorage.setItem(
            STORAGE_PROFILE_KEY,
            JSON.stringify(data.visitorProfile)
          );
        } catch {}
      }

      const botMessage: ChatMessage = {
        id: `bot_${Date.now()}`,
        sender: "bot",
        text: data.reply,
        timestamp: formatTime(new Date()),
      };

      setMessages((prev) => [...prev, botMessage]);

      if (!isOpen) {
        setHasUnread(true);
      }
    } catch (err: any) {
      const errorMessage: ChatMessage = {
        id: `err_${Date.now()}`,
        sender: "bot",
        text:
          err?.message ||
          "Unable to connect to the assistant right now. Please check your connection and try again.",
        timestamp: formatTime(new Date()),
        isError: true,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* =========================================================================
          1. FLOATING CHAT TRIGGER BUTTON & CALLOUT TOOLTIP
      ========================================================================= */}
      <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[9999] flex flex-col items-end pointer-events-auto">
        {/* Promotional Welcome Tooltip (shown on initial page load) */}
        <AnimatePresence>
          {showTooltip && !isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="relative mb-3 flex items-center gap-2.5 rounded-2xl border border-[var(--lp-line)] bg-white/95 px-4 py-2.5 shadow-[0_8px_30px_rgb(0,0,0,0.12)] backdrop-blur-md text-[var(--lp-ink)] max-w-[270px]"
            >
              <div className="relative h-8 w-8 rounded-full overflow-hidden border border-[var(--lp-line)] shrink-0 bg-[var(--lp-tile)]">
                <Image
                  src="/images/avatars/modern_digital_human_presenter.png"
                  alt="DIHUAVA Assistant Avatar"
                  fill
                  sizes="32px"
                  className="object-cover object-top"
                />
              </div>
              <div className="text-left flex-1 min-w-0">
                <p className="text-[12px] font-bold text-[var(--lp-ink)] leading-tight">
                  Have questions about DIHUAVA?
                </p>
                <p className="text-[11px] text-[var(--lp-muted)] leading-tight mt-0.5">
                  Chat with our live AI assistant
                </p>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowTooltip(false);
                }}
                className="text-[var(--lp-muted)] hover:text-[var(--lp-ink)] p-0.5 rounded-full transition-colors"
                aria-label="Dismiss chat tip"
              >
                <X className="w-3.5 h-3.5" />
              </button>
              {/* Little arrow anchor */}
              <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-white border-r border-b border-[var(--lp-line)] rotate-45" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Circular Trigger Button */}
        <motion.button
          type="button"
          onClick={handleToggle}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group relative flex h-14 w-14 sm:h-15 sm:w-15 items-center justify-center rounded-full bg-[var(--lp-ink)] text-white shadow-[0_8px_30px_rgba(17,17,19,0.28)] hover:shadow-[0_12px_36px_rgba(255,90,31,0.32)] transition-shadow duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lp-accent)] cursor-pointer"
          aria-label={isOpen ? "Close DIHUAVA Chatbot" : "Open DIHUAVA AI Chatbot"}
          aria-expanded={isOpen}
        >
          {/* Subtle Accent Glow Ring */}
          <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-[var(--lp-accent)] to-[#ff8447] opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm" />

          {/* Unread Message Notification Dot */}
          {hasUnread && !isOpen && (
            <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--lp-accent)] opacity-75" />
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[var(--lp-accent)] border-2 border-white" />
            </span>
          )}

          {/* Toggle Icons */}
          <AnimatePresence mode="wait" initial={false}>
            {isOpen ? (
              <motion.div
                key="close-icon"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="h-6 w-6 text-white stroke-[2.5]" />
              </motion.div>
            ) : (
              <motion.div
                key="chat-icon"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative flex items-center justify-center"
              >
                <div className="relative h-8 w-8 rounded-full overflow-hidden border border-white/20">
                  <Image
                    src="/images/avatars/modern_digital_human_presenter.png"
                    alt="DIHUAVA Avatar"
                    fill
                    sizes="32px"
                    className="object-cover object-top"
                  />
                </div>
                <span className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[var(--lp-accent)] text-white">
                  <Sparkles className="h-2 w-2" />
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* =========================================================================
          2. FLOATING CHATBOT DIALOG / DRAWER
      ========================================================================= */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            className="fixed z-[9998] bottom-22 right-3 sm:bottom-24 sm:right-6 w-[calc(100vw-24px)] max-w-[420px] h-[580px] max-h-[82vh] rounded-[28px] border border-[var(--lp-line)] bg-white/95 backdrop-blur-xl shadow-[0_20px_50px_rgba(17,17,19,0.2)] flex flex-col overflow-hidden text-[var(--lp-ink)] font-sans font-[family-name:var(--font-manrope)] selection:bg-[var(--lp-accent)] selection:text-white pointer-events-auto"
            role="dialog"
            aria-modal="false"
            aria-label="DIHUAVA AI Assistant Chat"
          >
            {/* ---------------- CHAT HEADER ---------------- */}
            <div className="flex items-center justify-between border-b border-[var(--lp-line)] bg-white/80 px-4 py-3.5 backdrop-blur-md">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative h-10 w-10 shrink-0 rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] overflow-hidden shadow-xs">
                  <Image
                    src="/images/avatars/modern_digital_human_presenter.png"
                    alt="DIHUAVA Avatar"
                    fill
                    sizes="40px"
                    className="object-cover object-top"
                  />
                  {/* Glowing online indicator */}
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-[14.5px] leading-tight text-[var(--lp-ink)] truncate">
                      DIHUAVA Assistant
                    </h3>
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-[rgba(255,90,31,0.1)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--lp-accent-ink)]">
                      AI
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[var(--lp-muted)] flex items-center gap-1 mt-0.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Online · Enterprise Concierge</span>
                  </p>
                </div>
              </div>

              {/* Header Action Buttons */}
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleResetChat}
                  title="Start New Conversation"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--lp-muted)] hover:bg-[var(--lp-tile)] hover:text-[var(--lp-ink)] transition-colors cursor-pointer"
                  aria-label="Start new conversation"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Minimize Chat"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--lp-muted)] hover:bg-[var(--lp-tile)] hover:text-[var(--lp-ink)] transition-colors cursor-pointer"
                  aria-label="Minimize chat"
                >
                  <Minimize2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close Chat"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--lp-muted)] hover:bg-[var(--lp-tile)] hover:text-[var(--lp-ink)] transition-colors cursor-pointer"
                  aria-label="Close chat"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* ---------------- MESSAGES SCROLL AREA ---------------- */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 scrollbar-thin">
              {messages.map((msg) => {
                const isUser = msg.sender === "user";
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex flex-col ${
                      isUser ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`flex items-start gap-2 max-w-[85%] sm:max-w-[80%] ${
                        isUser ? "flex-row-reverse justify-start" : "flex-row"
                      }`}
                    >
                      {!isUser && (
                        <div className="relative h-7 w-7 rounded-full overflow-hidden border border-[var(--lp-line)] bg-[var(--lp-tile)] shrink-0 mt-0.5">
                          <Image
                            src="/images/avatars/modern_digital_human_presenter.png"
                            alt="Avatar"
                            fill
                            sizes="28px"
                            className="object-cover object-top"
                          />
                        </div>
                      )}

                      {isUser ? (
                        <div
                          className="w-fit max-w-full rounded-2xl rounded-tr-xs px-4 py-2.5 shadow-sm border border-[#27272a]/80"
                          style={{
                            backgroundColor: "#111113",
                            color: "#FFFFFF",
                          }}
                        >
                          <p
                            className="text-[13.5px] sm:text-[14px] leading-relaxed font-medium break-words whitespace-pre-wrap m-0 p-0 select-text"
                            style={{
                              color: "#FFFFFF",
                              opacity: 1,
                              visibility: "visible",
                              wordBreak: "break-word",
                            }}
                          >
                            {msg.text}
                          </p>
                        </div>
                      ) : msg.isError ? (
                        <div className="w-fit max-w-full rounded-2xl rounded-tl-xs px-4 py-3 bg-rose-50 border border-rose-200 text-rose-900 shadow-2xs">
                          <div className="flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 text-rose-600 mt-0.5 shrink-0" />
                            <div className="text-[13px] leading-relaxed font-medium">
                              {msg.text}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="w-fit max-w-full rounded-2xl rounded-tl-xs px-4 py-3.5 bg-[var(--lp-tile)] border border-[var(--lp-line)] shadow-2xs">
                          {renderBotMarkdown(msg.text)}
                        </div>
                      )}
                    </div>

                    <span className="text-[10px] text-[var(--lp-muted)] mt-1 px-1">
                      {msg.timestamp}
                    </span>
                  </motion.div>
                );
              })}

              {/* Typing / Loading Indicator */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-2"
                >
                  <div className="relative h-7 w-7 rounded-full overflow-hidden border border-[var(--lp-line)] bg-[var(--lp-tile)] shrink-0 mt-0.5">
                    <Image
                      src="/images/avatars/modern_digital_human_presenter.png"
                      alt="Avatar"
                      fill
                      sizes="28px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="rounded-2xl rounded-tl-xs bg-[var(--lp-tile)] border border-[var(--lp-line)] px-4 py-3 shadow-2xs">
                    <div className="flex items-center gap-1.5 h-5">
                      <span className="h-2 w-2 rounded-full bg-[var(--lp-accent)] animate-bounce [animation-delay:-0.3s]" />
                      <span className="h-2 w-2 rounded-full bg-[var(--lp-accent)] animate-bounce [animation-delay:-0.15s]" />
                      <span className="h-2 w-2 rounded-full bg-[var(--lp-accent)] animate-bounce" />
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* ---------------- QUICK PROMPTS CHIPS ---------------- */}
            {messages.length <= 2 && !isLoading && (
              <div className="px-4 py-2 border-t border-[var(--lp-line)]/50 bg-white/50">
                <p className="text-[11px] font-semibold text-[var(--lp-muted)] mb-1.5 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[var(--lp-accent)]" />
                  <span>Suggested questions:</span>
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => handleSendMessage(prompt)}
                      className="inline-flex items-center text-[11.5px] rounded-full border border-[var(--lp-line)] bg-[var(--lp-card)] px-3 py-1 font-medium text-[var(--lp-ink-2)] hover:border-[var(--lp-accent)] hover:text-[var(--lp-accent)] hover:bg-[var(--lp-tile)] transition-all active:scale-[0.98] cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* ---------------- INPUT COMPOSER ---------------- */}
            <div
              ref={inputContainerRef}
              className="border-t border-[var(--lp-line)] bg-white p-3 sm:p-3.5"
            >
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-end gap-2"
              >
                <div className="relative flex-1 rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-tile)] transition-all focus-within:border-[var(--lp-accent)] focus-within:bg-white focus-within:ring-2 focus-within:ring-[var(--lp-accent)]/20">
                  <textarea
                    ref={textareaRef}
                    rows={1}
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about DIHUAVA, Holograms, Spatial 3D..."
                    disabled={isLoading}
                    className="w-full resize-none bg-transparent px-3.5 py-2.5 text-[13.5px] sm:text-[14px] leading-relaxed text-[var(--lp-ink)] placeholder:text-[var(--lp-muted)] focus:outline-none max-h-24 disabled:opacity-50"
                    style={{ minHeight: "42px" }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={!inputMessage.trim() || isLoading}
                  className="flex h-10.5 w-10.5 items-center justify-center rounded-2xl bg-[var(--lp-ink)] text-white shadow-xs transition-all hover:bg-[var(--lp-accent)] active:scale-95 disabled:opacity-30 disabled:pointer-events-none cursor-pointer shrink-0"
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>

              <div className="mt-2 flex items-center justify-between text-[10.5px] text-[var(--lp-muted)] px-1">
                <span>Press Enter to send · Shift+Enter for newline</span>
                <span className="font-medium">DIHUAVA Enterprise AI</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
