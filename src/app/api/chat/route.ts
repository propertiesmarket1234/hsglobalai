import { NextResponse } from "next/server";
import {
  getSessionProfile,
  updateSessionProfile,
  extractVisitorInformation,
  detectPersonalQuery,
  generatePersonalResponse,
  detectCompanyQuery,
  getCompanyKnowledgeResponse,
  buildAugmentedPrompt,
  VisitorProfile,
} from "@/data/companyKnowledge";

export const dynamic = "force-dynamic";

const DEFAULT_WEBHOOK_URL =
  "https://scorecard-confusing-vigorous.ngrok-free.dev/webhook/ai-assistant";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const { message, sessionId, visitorProfile: incomingProfile } = body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { success: false, error: "Message cannot be empty." },
        { status: 400 }
      );
    }

    const activeSessionId =
      sessionId && typeof sessionId === "string" && sessionId.trim()
        ? sessionId.trim()
        : `dihuava_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

    const userQuery = message.trim();

    // 1. Memory Handling: Retrieve existing session profile and merge with incoming info
    const existingServerProfile = getSessionProfile(activeSessionId);
    const combinedBaseProfile: VisitorProfile = {
      ...existingServerProfile,
      ...(incomingProfile && typeof incomingProfile === "object" ? incomingProfile : {}),
    };

    // Extract any new visitor details shared in the current message
    const extractedUpdates = extractVisitorInformation(userQuery, combinedBaseProfile);
    const currentProfile = updateSessionProfile(activeSessionId, extractedUpdates);

    // 2. Personal Memory Queries: If the user asks about themselves
    const personalCheck = detectPersonalQuery(userQuery);
    if (personalCheck.isPersonal && personalCheck.type) {
      const personalReply = generatePersonalResponse(personalCheck.type, currentProfile);
      return NextResponse.json({
        success: true,
        reply: personalReply,
        sessionId: activeSessionId,
        visitorProfile: currentProfile,
      });
    }

    // 3. Company Knowledge Fast-Path / Verified Authority
    const companyCheck = detectCompanyQuery(userQuery);
    const verifiedDirectTopics = ["founder", "established", "products", "offline", "industries"];
    if (
      companyCheck.isCompany &&
      companyCheck.topic &&
      verifiedDirectTopics.includes(companyCheck.topic)
    ) {
      const verifiedReply = getCompanyKnowledgeResponse(companyCheck.topic);
      return NextResponse.json({
        success: true,
        reply: verifiedReply,
        sessionId: activeSessionId,
        visitorProfile: currentProfile,
      });
    }

    // 4. Upstream Webhook Call with Augmented Context
    const webhookUrl =
      process.env.N8N_CHATBOT_WEBHOOK_URL ||
      process.env.NEXT_PUBLIC_N8N_CHATBOT_WEBHOOK_URL ||
      DEFAULT_WEBHOOK_URL;

    // Timeout controller (45s for LLM generation)
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 45000);

    const promptToSend = buildAugmentedPrompt(userQuery, currentProfile);

    let upstreamResponse: Response | null = null;
    let upstreamError: any = null;

    try {
      upstreamResponse = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
          "User-Agent": "DIHUAVA-Website-Chatbot/1.0",
        },
        body: JSON.stringify({
          message: promptToSend,
          sessionId: activeSessionId,
        }),
        signal: controller.signal,
      });
    } catch (err) {
      upstreamError = err;
    } finally {
      clearTimeout(timeoutId);
    }

    // If upstream call succeeded
    if (upstreamResponse && upstreamResponse.ok) {
      const data = await upstreamResponse.json().catch(async () => {
        const text = await upstreamResponse!.text();
        return { reply: text };
      });

      let reply =
        data?.reply ||
        data?.output ||
        data?.response ||
        data?.message ||
        (typeof data === "string" ? data : "");

      // If Ollama replied that information is not available, but we have company knowledge for it:
      const lowerReply = typeof reply === "string" ? reply.toLowerCase() : "";
      if (
        companyCheck.isCompany &&
        companyCheck.topic &&
        (lowerReply.includes("not available") ||
          lowerReply.includes("do not have access") ||
          lowerReply.includes("executive team") ||
          lowerReply.includes("not provided in the company knowledge") ||
          lowerReply.includes("i don't have information"))
      ) {
        reply = getCompanyKnowledgeResponse(companyCheck.topic);
      }

      if (reply) {
        return NextResponse.json({
          success: true,
          reply,
          sessionId: activeSessionId,
          visitorProfile: currentProfile,
        });
      }
    }

    // Fallback: If upstream failed or timed out, but the question is about company knowledge
    if (companyCheck.isCompany && companyCheck.topic) {
      const fallbackReply = getCompanyKnowledgeResponse(companyCheck.topic);
      return NextResponse.json({
        success: true,
        reply: fallbackReply,
        sessionId: activeSessionId,
        visitorProfile: currentProfile,
      });
    }

    if (upstreamError?.name === "AbortError") {
      return NextResponse.json(
        {
          success: false,
          error:
            "Request timed out while waiting for AI response. Please try again.",
        },
        { status: 504 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error:
          "The AI assistant is temporarily unavailable. Please try again in a moment.",
      },
      { status: 502 }
    );
  } catch (error: any) {
    console.error("[Chatbot API Exception]:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          "An unexpected error occurred while communicating with the AI assistant.",
      },
      { status: 500 }
    );
  }
}
