"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  RotateCcw,
  Send,
} from "lucide-react";

interface ContactFormProps {
  fallbackEmail: string;
  whatsappNumber: string;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

type FormStatus =
  | "idle"
  | "submitting"
  | "success"
  | "error"
  | "not_configured";

interface ContactApiResponse {
  ok?: boolean;
  code?: string;
  message?: string;
  error?: string;
}

const initialValues: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

function buildMailtoHref(
  fallbackEmail: string,
  values: Pick<FormValues, "name" | "email" | "subject" | "message">,
): string {
  const cleanSubject = values.subject.trim() || "Portfolio Inquiry";
  const bodySegments = [values.message.trim()];
  const sig = [
    values.name.trim() ? `— ${values.name.trim()}` : "",
    values.email.trim() ? `Reply-to: ${values.email.trim()}` : "",
  ].filter(Boolean);

  if (sig.length > 0) bodySegments.push("", ...sig);

  const params = new URLSearchParams({
    subject: cleanSubject,
    body: bodySegments.join("\n"),
  });

  return `mailto:${fallbackEmail}?${params.toString().replace(/\+/g, "%20")}`;
}

function buildWhatsAppHref(
  whatsappNumber: string,
  values: Pick<FormValues, "name" | "email" | "subject" | "message">,
): string {
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name && !subject && !message) {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      "Hi Ijharul, I came across your portfolio and would like to connect.",
    )}`;
  }

  const lines = [
    name ? `Hi Ijharul, I'm ${name}.` : "Hi Ijharul,",
    subject ? `Subject: ${subject}` : "",
    message,
    email ? `Email: ${email}` : "",
  ].filter(Boolean);

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n\n"))}`;
}

export default function ContactForm({
  fallbackEmail,
  whatsappNumber,
}: ContactFormProps) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  async function submitMessage() {
    if (status === "submitting") return;

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
      website: values.website,
    };

    if (!payload.name || !payload.email || !payload.subject || !payload.message) {
      setStatus("error");
      setFeedback("Please fill in your name, email, subject, and message.");
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const data = (await res.json().catch(() => null)) as ContactApiResponse | null;

      if (res.ok) {
        setStatus("success");
        setFeedback(
          data?.message ??
            "Message sent. Thank you for reaching out — I will reply soon.",
        );
        setValues(initialValues);
        return;
      }

      if (res.status === 503 && data?.code === "NOT_CONFIGURED") {
        setStatus("not_configured");
        setFeedback(
          data?.error ??
            "Automated email delivery is not configured on this deployment yet. You can open your drafted message in your email app below.",
        );
        return;
      }

      setStatus("error");
      setFeedback(
        data?.error ??
          "Could not send your message right now. Please try again or email directly.",
      );
    } catch (err) {
      if (
        (err instanceof DOMException && err.name === "AbortError") ||
        controller.signal.aborted
      ) {
        return;
      }
      setStatus("error");
      setFeedback(
        "A network error interrupted submission. Check your connection and try again.",
      );
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void submitMessage();
  }

  const isSubmitting = status === "submitting";
  const mailtoHref = buildMailtoHref(fallbackEmail, values);
  const whatsappHref = buildWhatsAppHref(whatsappNumber, values);

  const inputClass =
    "mt-1.5 block w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle transition-colors hover:border-border-strong focus:border-accent disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-surface-elevated p-6 shadow-sm sm:p-8"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={values.website}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, website: e.target.value }))
          }
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold text-foreground"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
            placeholder="Your full name"
            disabled={isSubmitting}
            value={values.name}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, name: e.target.value }))
            }
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold text-foreground"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="you@example.com"
            disabled={isSubmitting}
            value={values.email}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, email: e.target.value }))
            }
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-subject"
          className="block text-xs font-semibold text-foreground"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          minLength={2}
          maxLength={150}
          autoComplete="off"
          placeholder="Internship, full-time SDE role, or collaboration"
          disabled={isSubmitting}
          value={values.subject}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, subject: e.target.value }))
          }
          className={inputClass}
        />
      </div>

      <div className="mt-5">
        <div className="flex items-baseline justify-between gap-2">
          <label
            htmlFor="contact-message"
            className="block text-xs font-semibold text-foreground"
          >
            Message
          </label>
          <span className="font-mono text-[11px] text-subtle">
            {values.message.length} / 3000
          </span>
        </div>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          minLength={10}
          maxLength={3000}
          autoComplete="off"
          placeholder="Tell me about the role, team, or project..."
          disabled={isSubmitting}
          value={values.message}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, message: e.target.value }))
          }
          className={`${inputClass} resize-y`}
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border-strong bg-background px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent sm:w-auto"
        >
          <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
          <span>Open in WhatsApp</span>
        </a>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-ink-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      <div
        role="status"
        aria-live="polite"
        className={
          status === "idle" || status === "submitting" ? "sr-only" : "mt-5"
        }
      >
        {status === "success" && (
          <div className="flex items-start gap-3 rounded-lg border border-accent/30 bg-accent-soft p-4 text-sm text-foreground">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-accent"
              aria-hidden="true"
            />
            <p>{feedback}</p>
          </div>
        )}

        {status === "not_configured" && (
          <div className="rounded-lg border border-border-strong bg-surface p-4 text-sm text-foreground">
            <div className="flex items-start gap-3">
              <Mail
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <div className="space-y-3">
                <p className="text-muted">{feedback}</p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open in WhatsApp</span>
                  </a>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-background px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-foreground"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open in Email App</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {status === "error" && (
          <div className="rounded-lg border border-border-strong bg-surface p-4 text-sm text-foreground">
            <div className="flex items-start gap-3">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-highlight"
                aria-hidden="true"
              />
              <div className="space-y-3">
                <p className="text-muted">{feedback}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => void submitMessage()}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border-strong bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Retry</span>
                  </button>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-accent underline underline-offset-4 hover:text-accent-hover"
                  >
                    Open in WhatsApp
                  </a>
                  <a
                    href={mailtoHref}
                    className="text-xs font-medium text-muted underline underline-offset-4 hover:text-foreground"
                  >
                    Open in Email App
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
