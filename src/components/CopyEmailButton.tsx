"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
  className?: string;
}

const FEEDBACK_DURATION_MS = 2000;

function fallbackCopyText(text: string): boolean {
  if (typeof document === "undefined") {
    return false;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "-9999px";
  textarea.style.left = "-9999px";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);

  try {
    textarea.focus();
    textarea.select();
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

export default function CopyEmailButton({
  email,
  className,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    let didCopy = false;

    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(email);
        didCopy = true;
      } catch {
        didCopy = fallbackCopyText(email);
      }
    } else {
      didCopy = fallbackCopyText(email);
    }

    if (!didCopy) {
      return;
    }

    setCopied(true);

    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setCopied(false);
      timeoutRef.current = null;
    }, FEEDBACK_DURATION_MS);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={
        copied ? "Email copied to clipboard" : `Copy email address ${email}`
      }
      className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
        copied
          ? "border-accent bg-accent-soft text-accent"
          : "border-border bg-surface text-muted hover:border-border-strong hover:bg-surface-hover hover:text-foreground"
      } ${className ?? ""}`}
    >
      {copied ? (
        <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      <span aria-live="polite">{copied ? "Email Copied" : "Copy Email"}</span>
    </button>
  );
}
