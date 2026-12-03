import { NextResponse } from "next/server";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}

interface ResendConfig {
  apiKey: string;
  toEmail: string;
  fromEmail: string;
}

const DEFAULT_FROM_EMAIL = "Keshav Portfolio <onboarding@resend.dev>";

function resolveContactEnv() {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() ||
    PORTFOLIO_PROFILE.inquiryEmail?.trim() ||
    "";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;

  const missingKeys: string[] = [];
  if (!apiKey || apiKey === "re_your_api_key_here") {
    missingKeys.push("RESEND_API_KEY");
  }
  if (!toEmail) {
    missingKeys.push("CONTACT_TO_EMAIL");
  }
  if (!fromEmail) {
    missingKeys.push("CONTACT_FROM_EMAIL");
  }

  return {
    config:
      missingKeys.length === 0
        ? ({ apiKey, toEmail, fromEmail } satisfies ResendConfig)
        : null,
    missingKeys,
    hasRecipient: Boolean(toEmail),
  };
}

// Simple in-memory sliding-window rate limiter per IP (5 requests / 10 minutes)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "local";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  // Prune stale entries occasionally to keep memory bounded
  if (rateLimitStore.size > 500) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const recent = timestamps.filter((t) => t > windowStart);
      if (recent.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, recent);
      }
    }
  }

  const timestamps = (rateLimitStore.get(ip) ?? []).filter((t) => t > windowStart);
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    rateLimitStore.set(ip, timestamps);
    return { allowed: false, retryAfterSec };
  }

  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return { allowed: true, retryAfterSec: 0 };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

function validatePayload(body: unknown): {
  data?: ContactPayload;
  error?: string;
  isSpam?: boolean;
} {
  if (typeof body !== "object" || body === null) {
    return { error: "Invalid request payload." };
  }

  const record = body as Record<string, unknown>;
  const honeypot = typeof record.website === "string" ? record.website.trim() : "";
  if (honeypot.length > 0) {
    return { isSpam: true, error: "Submission rejected by spam protection." };
  }

  const name = typeof record.name === "string" ? record.name.trim() : "";
  const email = typeof record.email === "string" ? record.email.trim() : "";
  const subject = typeof record.subject === "string" ? record.subject.trim() : "";
  const message = typeof record.message === "string" ? record.message.trim() : "";

  if (/[\r\n]/.test(name) || /[\r\n]/.test(email) || /[\r\n]/.test(subject)) {
    return { error: "Invalid characters in contact fields." };
  }

  if (name.length < 2 || name.length > 100) {
    return { error: "Please enter your name (2–100 characters)." };
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return { error: "Please enter a valid email address." };
  }
  if (subject.length < 3 || subject.length > 150) {
    return { error: "Please enter a subject (3–150 characters)." };
  }
  if (message.length < 10 || message.length > 3000) {
    return { error: "Please enter a message (10–3000 characters)." };
  }

  return { data: { name, email, subject, message } };
}

export async function GET() {
  const { config, missingKeys, hasRecipient } = resolveContactEnv();
  return NextResponse.json({
    configured: config !== null,
    provider: config ? "resend" : null,
    missingKeys,
    recipientConfigured: hasRecipient,
  });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const validation = validatePayload(body);
  if (validation.isSpam || !validation.data) {
    return NextResponse.json(
      { ok: false, error: validation.error ?? "Invalid form input." },
      { status: 400 }
    );
  }

  const clientIp = getClientIp(request);
  const rateCheck = checkRateLimit(clientIp);
  if (!rateCheck.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many messages sent from this connection. Please wait a few minutes before trying again.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateCheck.retryAfterSec),
        },
      }
    );
  }

  const { config, missingKeys } = resolveContactEnv();
  if (!config) {
    const missingLabel =
      missingKeys.length > 0
        ? missingKeys.join(", ")
        : "RESEND_API_KEY";
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        missingKeys,
        error: `Contact email backend requires ${missingLabel} in .env.local. You can also reach Keshav directly via the Email button.`,
      },
      { status: 503 }
    );
  }

  const { name, email, subject, message } = validation.data;

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify({
        from: config.fromEmail,
        to: [config.toEmail],
        reply_to: email,
        subject: `[Portfolio Contact] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; color: #111827;">
            <h2 style="margin: 0 0 12px;">New Portfolio Inquiry</h2>
            <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p style="margin: 4px 0;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
            <hr style="margin: 16px 0; border: 0; border-top: 1px solid #e5e7eb;" />
            <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(message)}</p>
          </div>
        `,
      }),
    });

    const resendBody = (await resendResponse.json().catch(() => null)) as {
      id?: string;
      message?: string;
      name?: string;
    } | null;

    if (!resendResponse.ok || !resendBody?.id) {
      const upstreamStatus = resendResponse.status;
      console.error("[/api/contact] Resend rejected email:", upstreamStatus, resendBody?.name ?? "");

      const clientMessage =
        upstreamStatus === 401 || upstreamStatus === 403
          ? "Email provider rejected authentication or sender domain verification. Check RESEND_API_KEY and CONTACT_FROM_EMAIL."
          : "Email provider could not accept the message right now. Please try again later.";

      return NextResponse.json(
        {
          ok: false,
          configured: true,
          delivered: false,
          error: clientMessage,
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        configured: true,
        delivered: true,
        id: resendBody.id,
        message: "Message sent! Thank you for reaching out.",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[/api/contact] Resend request failed:", err);
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        delivered: false,
        error: "Unable to reach the email delivery service. Please try again shortly.",
      },
      { status: 502 }
    );
  }
}
