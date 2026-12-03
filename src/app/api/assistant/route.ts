import { NextResponse } from "next/server";
import { buildPortfolioKnowledgePrompt } from "@/lib/portfolioKnowledge";

interface ClientMessage {
  role: "user" | "assistant";
  content: string;
}

function getConfiguredProvider(): "openai" | "gemini" | null {
  if (process.env.OPENAI_API_KEY?.trim()) return "openai";
  if (process.env.GEMINI_API_KEY?.trim()) return "gemini";
  return null;
}

export async function GET() {
  const provider = getConfiguredProvider();
  return NextResponse.json({
    configured: provider !== null,
    provider,
  });
}

async function callOpenAI(
  systemPrompt: string,
  messages: ClientMessage[]
): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY!.trim();
  const model = process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini";

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.4,
      max_tokens: 550,
      messages: [
        { role: "system", content: systemPrompt },
        ...messages.map((m) => ({ role: m.role, content: m.content })),
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI upstream error (${response.status})`);
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const reply = data.choices?.[0]?.message?.content?.trim();
  if (!reply) {
    throw new Error("Empty response from OpenAI");
  }
  return reply;
}

async function callGemini(
  systemPrompt: string,
  messages: ClientMessage[]
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY!.trim();
  const model = process.env.GEMINI_MODEL?.trim() || "gemini-2.0-flash";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemPrompt }],
      },
      contents: messages.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      })),
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 550,
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`Gemini upstream error (${response.status})`);
  }

  const data = (await response.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const reply = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  if (!reply) {
    throw new Error("Empty response from Gemini");
  }
  return reply;
}

export async function POST(request: Request) {
  const provider = getConfiguredProvider();

  if (!provider) {
    return NextResponse.json(
      {
        configured: false,
        error:
          "AI backend is not configured. Add OPENAI_API_KEY or GEMINI_API_KEY to your server environment variables (.env.local) to enable live AI responses.",
      },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { configured: true, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const rawMessages =
    typeof body === "object" && body !== null && "messages" in body
      ? (body as { messages: unknown }).messages
      : null;

  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return NextResponse.json(
      { configured: true, error: "Messages array is required." },
      { status: 400 }
    );
  }

  const sanitizedMessages: ClientMessage[] = rawMessages
    .slice(-10)
    .filter(
      (m): m is ClientMessage =>
        typeof m === "object" &&
        m !== null &&
        ((m as ClientMessage).role === "user" ||
          (m as ClientMessage).role === "assistant") &&
        typeof (m as ClientMessage).content === "string" &&
        (m as ClientMessage).content.trim().length > 0
    )
    .map((m) => ({
      role: m.role,
      content: m.content.trim().slice(0, 1000),
    }));

  if (
    sanitizedMessages.length === 0 ||
    sanitizedMessages[sanitizedMessages.length - 1].role !== "user"
  ) {
    return NextResponse.json(
      { configured: true, error: "A valid user message is required." },
      { status: 400 }
    );
  }

  try {
    const systemPrompt = buildPortfolioKnowledgePrompt();
    const reply =
      provider === "openai"
        ? await callOpenAI(systemPrompt, sanitizedMessages)
        : await callGemini(systemPrompt, sanitizedMessages);

    return NextResponse.json({
      configured: true,
      provider,
      reply,
    });
  } catch (err) {
    console.error("[/api/assistant] Upstream AI error:", err);
    return NextResponse.json(
      {
        configured: true,
        error:
          "Unable to reach the configured AI provider right now. Please try again shortly.",
      },
      { status: 502 }
    );
  }
}
