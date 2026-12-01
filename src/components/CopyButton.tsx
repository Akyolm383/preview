"use client";

import { useRef, useState } from "react";
import { AlertCircle, Check, Copy } from "lucide-react";

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  variant?: "primary" | "secondary" | "stage";
  className?: string;
}

function legacyCopy(value: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement("textarea");
  field.value = value;
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0;pointer-events:none;";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

export function CopyButton({
  text,
  label = "Kopyala",
  copiedLabel = "Kopyalandı",
  variant = "primary",
  className = "",
}: CopyButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const [announcement, setAnnouncement] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastAnnouncementRef = useRef("");

  const handleCopy = async () => {
    if (!text) return;

    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      } else {
        ok = legacyCopy(text);
      }
    } catch {
      ok = legacyCopy(text);
    }

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    setStatus(ok ? "copied" : "failed");

    let msg = ok ? `${copiedLabel}` : "Kopyalanamadı";
    if (msg === lastAnnouncementRef.current) {
      msg += "\u00A0";
    }
    lastAnnouncementRef.current = msg;
    setAnnouncement(msg);

    timerRef.current = setTimeout(() => {
      setStatus("idle");
      setAnnouncement("");
    }, 2200);
  };

  const baseStyles =
    "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-control px-4 text-sm font-medium transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2";

  const variantStyles = {
    primary:
      status === "copied"
        ? "bg-success text-white focus-visible:ring-offset-background"
        : status === "failed"
          ? "bg-destructive text-white focus-visible:ring-offset-background"
          : "bg-primary text-primary-foreground hover:opacity-90 focus-visible:ring-offset-background",
    secondary:
      status === "copied"
        ? "border border-success bg-success/10 text-success focus-visible:ring-offset-background"
        : status === "failed"
          ? "border border-destructive bg-destructive/10 text-destructive focus-visible:ring-offset-background"
          : "border border-border bg-surface text-foreground hover:border-border-strong hover:bg-surface-muted focus-visible:ring-offset-background",
    stage:
      status === "copied"
        ? "border border-emerald/50 bg-emerald/15 text-emerald focus-visible:ring-offset-stage"
        : status === "failed"
          ? "border border-crimson/50 bg-crimson/15 text-crimson focus-visible:ring-offset-stage"
          : "border border-white/15 bg-white/10 text-white hover:bg-white/15 focus-visible:ring-offset-stage",
  }[variant];

  return (
    <span className={`inline-flex items-center ${className}`}>
      <button
        type="button"
        onClick={handleCopy}
        className={`${baseStyles} ${variantStyles} w-full`}
      >
        {status === "copied" ? (
          <>
            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copiedLabel}</span>
          </>
        ) : status === "failed" ? (
          <>
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Hata</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{label}</span>
          </>
        )}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {announcement}
      </span>
    </span>
  );
}
