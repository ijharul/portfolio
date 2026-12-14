import { NextResponse } from "next/server";
import { profile } from "@/data/portfolio";

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MAX_TRACKED_IPS = 1000;
const UPSTREAM_TIMEOUT_MS = 10_000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const rateLimitStore = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "unknown";
}

function checkRateLimit(ip: string): { allowed: true } | { allowed: false; retryAfterSeconds: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  if (rateLimitStore.size > MAX_TRACKED_IPS) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const fresh = timestamps.filter((timestamp) => timestamp > windowStart);
      if (fresh.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, fresh);
      }
    }
  }

  const existing = rateLimitStore.get(ip) ?? [];
  const recent = existing.filter((timestamp) => timestamp > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldestInWindow = recent[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldestInWindow + RATE_LIMIT_WINDOW_MS - now) / 1000)
    );
    rateLimitStore.set(ip, recent);
    return { allowed: false, retryAfterSeconds };
  }

  recent.push(now);
  rateLimitStore.set(ip, recent);
  return { allowed: true };
}

function readSingleLine(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n]+/g, " ").trim();
}

function readMultiline(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim();
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  const rateLimit = checkRateLimit(clientIp);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many messages sent recently. Please try again later.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      }
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      {
        ok: false,
        error: "Request Content-Type must be application/json.",
      },
      { status: 400 }
    );
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON payload." },
        { status: 400 }
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed JSON payload." },
      { status: 400 }
    );
  }

  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const name = readSingleLine(body.name);
  const rawEmail = typeof body.email === "string" ? body.email.trim() : "";
  const subject = readSingleLine(body.subject);
  const message = readMultiline(body.message);

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { ok: false, error: "Name must be between 2 and 100 characters." },
      { status: 400 }
    );
  }

  if (
    rawEmail.length === 0 ||
    rawEmail.length > 254 ||
    /[\r\n]/.test(rawEmail) ||
    !EMAIL_REGEX.test(rawEmail)
  ) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (subject.length < 2 || subject.length > 150) {
    return NextResponse.json(
      { ok: false, error: "Subject must be between 2 and 150 characters." },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > 3000) {
    return NextResponse.json(
      { ok: false, error: "Message must be between 10 and 3000 characters." },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();

  if (resendApiKey) {
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() ||
      "Portfolio Contact <onboarding@resend.dev>";
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || profile.email;

    const textBody = [
      "New portfolio contact message",
      "",
      `Name: ${name}`,
      `Email: ${rawEmail}`,
      `Subject: ${subject}`,
      "",
      "Message:",
      message,
    ].join("\n");

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: rawEmail,
          subject: `[Portfolio] ${subject}`,
          text: textBody,
        }),
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      });

      if (!response.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Unable to deliver your message right now. Please try emailing directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        { ok: true, message: "Message sent successfully." },
        { status: 200 }
      );
    } catch (error: unknown) {
      const isTimeout =
        error instanceof Error &&
        (error.name === "TimeoutError" || error.name === "AbortError");
      return NextResponse.json(
        {
          ok: false,
          error: isTimeout
            ? "The email service timed out. Please try again or email directly."
            : "Unable to send your message right now. Please try emailing directly.",
        },
        { status: isTimeout ? 504 : 502 }
      );
    }
  }

  if (web3FormsKey) {
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name,
          email: rawEmail,
          subject,
          message,
          from_name: "Ijharul Haque Portfolio",
        }),
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      });

      let deliverySucceeded = false;
      if (response.ok) {
        try {
          const result: unknown = await response.json();
          if (
            typeof result === "object" &&
            result !== null &&
            "success" in result &&
            (result as { success?: unknown }).success === true
          ) {
            deliverySucceeded = true;
          }
        } catch {
          deliverySucceeded = false;
        }
      }

      if (!deliverySucceeded) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Unable to deliver your message right now. Please try emailing directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        { ok: true, message: "Message sent successfully." },
        { status: 200 }
      );
    } catch (error: unknown) {
      const isTimeout =
        error instanceof Error &&
        (error.name === "TimeoutError" || error.name === "AbortError");
      return NextResponse.json(
        {
          ok: false,
          error: isTimeout
            ? "The email service timed out. Please try again or email directly."
            : "Unable to send your message right now. Please try emailing directly.",
        },
        { status: isTimeout ? 504 : 502 }
      );
    }
  }

  return NextResponse.json(
    {
      ok: false,
      code: "NOT_CONFIGURED",
      error:
        "Direct email delivery is not configured yet. Please send your message directly via email.",
    },
    { status: 503 }
  );
}
