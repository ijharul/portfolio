"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  RotateCcw,
  Send,
} from "lucide-react";

interface ContactFormProps {
  fallbackEmail: string;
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
  const signatureLines = [
    values.name.trim() ? `— ${values.name.trim()}` : "",
    values.email.trim() ? `Reply-to: ${values.email.trim()}` : "",
  ].filter(Boolean);

  if (signatureLines.length > 0) {
    bodySegments.push("", ...signatureLines);
  }

  const params = new URLSearchParams({
    subject: cleanSubject,
    body: bodySegments.join("\n"),
  });

  return `mailto:${fallbackEmail}?${params.toString().replace(/\+/g, "%20")}`;
}

export default function ContactForm({ fallbackEmail }: ContactFormProps) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState<string>("");
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  async function submitMessage() {
    if (status === "submitting") {
      return;
    }

    const trimmed = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
      website: values.website,
    };

    if (
      !trimmed.name ||
      !trimmed.email ||
      !trimmed.subject ||
      !trimmed.message
    ) {
      setStatus("error");
      setFeedback("Please fill in your name, email, subject, and message.");
      return;
    }

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(trimmed),
        signal: controller.signal,
      });

      const data = (await response
        .json()
        .catch(() => null)) as ContactApiResponse | null;

      if (response.ok) {
        setStatus("success");
        setFeedback(
          data?.message ??
            "Message sent. Thank you for reaching out — I will reply soon.",
        );
        setValues(initialValues);
        return;
      }

      if (response.status === 503 && data?.code === "NOT_CONFIGURED") {
        setStatus("not_configured");
        setFeedback(
          data?.error ??
            data?.message ??
            "Automated email delivery is not configured on this deployment yet. You can send your drafted message directly using your email app.",
        );
        return;
      }

      setStatus("error");
      setFeedback(
        data?.error ??
          data?.message ??
          "Could not send your message right now. Please try again or email directly.",
      );
    } catch (error) {
      if (
        (error instanceof DOMException && error.name === "AbortError") ||
        controller.signal.aborted
      ) {
        return;
      }

      setStatus("error");
      setFeedback(
        "A network error interrupted submission. Check your connection and try again.",
      );
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submitMessage();
  }

  const isSubmitting = status === "submitting";
  const mailtoHref = buildMailtoHref(fallbackEmail, values);

  const inputClassName =
    "mt-2 block w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-subtle transition-colors hover:border-border-strong focus:border-accent disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-border bg-surface-elevated p-6 shadow-sm sm:p-8 lg:p-10"
      noValidate={false}
    >
      <div className="mb-6 border-b border-border pb-5">
        <h3 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          Send a Direct Message
        </h3>
        <p className="mt-1.5 text-sm text-muted">
          Share role details, interview availability, or a concise engineering
          brief.
        </p>
      </div>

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
          onChange={(event) =>
            setValues((prev) => ({ ...prev, website: event.target.value }))
          }
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-subtle"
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
            onChange={(event) =>
              setValues((prev) => ({ ...prev, name: event.target.value }))
            }
            className={inputClassName}
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-subtle"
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
            onChange={(event) =>
              setValues((prev) => ({ ...prev, email: event.target.value }))
            }
            className={inputClassName}
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-subject"
          className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-subtle"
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
          placeholder="Internship, full-time SDE role, or collaboration inquiry"
          disabled={isSubmitting}
          value={values.subject}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, subject: event.target.value }))
          }
          className={inputClassName}
        />
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="contact-message"
            className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-subtle"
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
          placeholder="Share details about the role, project scope, or timeline..."
          disabled={isSubmitting}
          value={values.message}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, message: event.target.value }))
          }
          className={`${inputClassName} resize-y`}
        />
      </div>

      <div className="mt-6 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-subtle">
          Direct to{" "}
          <span className="break-all font-mono text-muted">
            {fallbackEmail}
          </span>
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-xs transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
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
        {status === "success" ? (
          <div className="flex items-start gap-3 rounded-xl border border-accent/25 bg-accent-soft/70 p-4 text-sm text-foreground">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-accent"
              aria-hidden="true"
            />
            <p className="leading-relaxed">{feedback}</p>
          </div>
        ) : null}

        {status === "not_configured" ? (
          <div className="rounded-xl border border-border-strong bg-surface p-4 text-sm text-foreground">
            <div className="flex items-start gap-3">
              <Mail
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <div className="space-y-3">
                <p className="leading-relaxed text-muted">{feedback}</p>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface-elevated px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent/50 hover:bg-surface-hover"
                >
                  <Mail
                    className="h-3.5 w-3.5 text-accent"
                    aria-hidden="true"
                  />
                  <span>Open in Email App</span>
                </a>
              </div>
            </div>
          </div>
        ) : null}

        {status === "error" ? (
          <div className="rounded-xl border border-border-strong bg-surface p-4 text-sm text-foreground">
            <div className="flex items-start gap-3">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-highlight"
                aria-hidden="true"
              />
              <div className="space-y-3">
                <p className="leading-relaxed text-muted">{feedback}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => void submitMessage()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface-elevated px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-accent/50 hover:bg-surface-hover"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Retry</span>
                  </button>
                  <a
                    href={mailtoHref}
                    className="text-xs font-semibold text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent-hover hover:decoration-accent"
                  >
                    Or open in email app
                  </a>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </form>
  );
}
