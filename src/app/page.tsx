"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, RotateCcw, X } from "lucide-react";
import { formatTurkishText } from "@/lib/turkish";
import { StudioHeader } from "@/components/StudioHeader";
import { CopyButton } from "@/components/CopyButton";
import {
  PlatformPreviewStage,
  type PreviewPlatform,
} from "@/components/PlatformPreviewStage";
import { SyntaxAnatomy } from "@/components/SyntaxAnatomy";

const ASCII_SHORTCUTS = [
  { code: "s_", char: "ş" },
  { code: "c_", char: "ç" },
  { code: "g_", char: "ğ" },
  { code: "i_", char: "ı" },
  { code: "o_", char: "ö" },
  { code: "u_", char: "ü" },
];

const THEME_OPTIONS = [
  { id: "discord", label: "Discord", swatch: "#5865F2" },
  { id: "whatsapp", label: "WhatsApp", swatch: "#25D366" },
  { id: "twitter", label: "X", swatch: "#A3A3A3" },
  { id: "instagram", label: "Instagram", swatch: "#E1306C" },
  { id: "telegram", label: "Telegram", swatch: "#24A1DE" },
  { id: "crimson", label: "Crimson", swatch: "#ED4245" },
  { id: "emerald", label: "Emerald", swatch: "#57F287" },
  { id: "gold", label: "Gold", swatch: "#FEE75C" },
];

const PRESETS = [
  { label: "/merhaba?dunya", text: "merhaba", sub: "dunya", tr: false },
  { label: "/c_ok+gu_zel?harika", text: "c_ok gu_zel", sub: "harika", tr: false },
  { label: "/anlad_im?kral", text: "anlad_im", sub: "kral", tr: false },
  { label: "/gunaydin?herkese&tr", text: "gunaydin", sub: "herkese", tr: true },
  { label: "/yeni+proje?v2.0", text: "yeni proje", sub: "v2.0", tr: false },
];

function toPlusSyntax(str: string): string {
  return str
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => encodeURIComponent(part))
    .join("+");
}

export default function Home() {
  const [slugText, setSlugText] = useState("merhaba");
  const [subtitle, setSubtitle] = useState("dunya");
  const [theme, setTheme] = useState<string>("auto");
  const [autoTr, setAutoTr] = useState(false);
  const [platform, setPlatform] = useState<PreviewPlatform>("discord");
  const [activeField, setActiveField] = useState<"slug" | "subtitle">("slug");

  const slugInputRef = useRef<HTMLInputElement>(null);
  const subtitleInputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const domain = "p.ramazanakyol.me";
  const effectiveTheme = theme === "auto" ? platform : theme;

  const cleanSlug = toPlusSyntax(slugText) || "merhaba";
  const cleanSubtitle = toPlusSyntax(subtitle);

  const queryParts: string[] = [];
  if (cleanSubtitle) {
    const safeSub =
      cleanSubtitle === "theme" || cleanSubtitle === "tr"
        ? `sub=${cleanSubtitle}`
        : cleanSubtitle;
    queryParts.push(safeSub);
  }
  if (theme !== "auto") {
    queryParts.push(`theme=${theme}`);
  }
  if (autoTr) {
    queryParts.push("tr");
  }

  const shareablePath = `/${cleanSlug}${
    queryParts.length > 0 ? `?${queryParts.join("&")}` : ""
  }`;
  const fullShareUrl = `https://${domain}${shareablePath}`;

  const liveOgImageUrl = `/og.png?title=${cleanSlug}${
    cleanSubtitle ? `&sub=${cleanSubtitle}` : ""
  }&theme=${effectiveTheme}${autoTr ? "&tr" : ""}`;

  const renderedTitle = formatTurkishText(slugText || "merhaba", autoTr);
  const renderedSubtitle = formatTurkishText(subtitle, autoTr);

  const insertShortcut = (code: string) => {
    if (activeField === "subtitle") {
      setSubtitle((prev) => `${prev}${code}`);
      subtitleInputRef.current?.focus();
    } else {
      setSlugText((prev) => `${prev}${code}`);
      slugInputRef.current?.focus();
    }
  };

  const resetStudio = () => {
    setSlugText("merhaba");
    setSubtitle("dunya");
    setTheme("auto");
    setAutoTr(false);
  };

  const isModified =
    slugText !== "merhaba" ||
    subtitle !== "dunya" ||
    theme !== "auto" ||
    autoTr;

  return (
    <div className="flex min-h-[100dvh] flex-col bg-background text-foreground">
      <StudioHeader mode="home" />

      <main className="flex-1">
        {/* Editorial Intro + Asymmetric 5:7 Workbench */}
        <section
          id="studyo"
          className="mx-auto w-full max-w-[1280px] px-4 pb-14 pt-8 sm:px-6 sm:pt-10 lg:px-8 lg:pb-16 lg:pt-12"
        >
          {/* Concise Editorial Masthead */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 max-w-2xl lg:mb-10"
          >
            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[42px] lg:leading-[1.1]">
              Tek URL,{" "}
              <em className="font-serif font-normal italic text-accent">
                her platformda
              </em>{" "}
              canlı önizleme kartı.
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              Metni yazın; Discord, WhatsApp, X, Instagram ve Telegram için
              1200×630 Open Graph kartı anında oluşsun.
            </p>
          </motion.div>

          {/* Workbench Grid: 5 Cols Composer / 7 Cols Optical Stage */}
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left Rail: Link Composer (5 cols) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.36,
                delay: 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-panel border border-border bg-surface p-5 sm:p-6 lg:col-span-5"
            >
              <div className="flex items-center justify-between border-b border-border pb-4">
                <h2 className="text-sm font-semibold tracking-tight text-foreground">
                  Kart içeriği
                </h2>
                {isModified && (
                  <button
                    type="button"
                    onClick={resetStudio}
                    className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md px-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Sıfırla</span>
                  </button>
                )}
              </div>

              <div className="mt-5 space-y-5">
                {/* Main Slug Field */}
                <div>
                  <div className="mb-1.5 flex items-baseline justify-between gap-2">
                    <label
                      htmlFor="slug-input"
                      className="text-xs font-medium text-foreground"
                    >
                      Ana metin
                    </label>
                    <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                      {renderedTitle.length} karakter
                    </span>
                  </div>
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 font-mono text-sm text-muted-foreground"
                    >
                      /
                    </span>
                    <input
                      ref={slugInputRef}
                      id="slug-input"
                      type="text"
                      value={slugText}
                      onFocus={() => setActiveField("slug")}
                      onChange={(e) => setSlugText(e.target.value)}
                      placeholder="merhaba veya harika proje"
                      className="min-h-[44px] w-full rounded-control border border-border bg-background pl-8 pr-10 font-mono text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors hover:border-border-strong focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
                    />
                    {slugText && (
                      <button
                        type="button"
                        onClick={() => {
                          setSlugText("");
                          slugInputRef.current?.focus();
                        }}
                        aria-label="Ana metni temizle"
                        className="absolute right-1.5 inline-flex h-8 w-8 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Subtitle Field */}
                <div>
                  <div className="mb-1.5 flex items-baseline justify-between gap-2">
                    <label
                      htmlFor="subtitle-input"
                      className="text-xs font-medium text-foreground"
                    >
                      Alt başlık
                    </label>
                    <span className="text-[11px] text-muted-foreground">
                      Opsiyonel
                    </span>
                  </div>
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 font-mono text-sm text-muted-foreground"
                    >
                      ?
                    </span>
                    <input
                      ref={subtitleInputRef}
                      id="subtitle-input"
                      type="text"
                      value={subtitle}
                      onFocus={() => setActiveField("subtitle")}
                      onChange={(e) => setSubtitle(e.target.value)}
                      placeholder="dunya"
                      className="min-h-[44px] w-full rounded-control border border-border bg-background pl-8 pr-10 font-mono text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors hover:border-border-strong focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
                    />
                    {subtitle && (
                      <button
                        type="button"
                        onClick={() => {
                          setSubtitle("");
                          subtitleInputRef.current?.focus();
                        }}
                        aria-label="Alt başlığı temizle"
                        className="absolute right-1.5 inline-flex h-8 w-8 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Interactive Turkish ASCII Keypad & ?tr Switch */}
                <div className="border-t border-border pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-foreground">
                      ASCII Türkçe kısayolları
                    </span>
                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-muted-foreground select-none">
                      <input
                        type="checkbox"
                        checked={autoTr}
                        onChange={(e) => setAutoTr(e.target.checked)}
                        className="h-4 w-4 rounded border-border-strong accent-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                      />
                      <span>
                        Otomatik sözlük{" "}
                        <code className="font-mono text-[11px] text-foreground">
                          ?tr
                        </code>
                      </span>
                    </label>
                  </div>

                  <div className="mt-2.5 grid grid-cols-6 gap-1.5">
                    {ASCII_SHORTCUTS.map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => insertShortcut(item.code)}
                        aria-label={`${item.code} kısayolunu ekle (${item.char})`}
                        className="flex min-h-[40px] flex-col items-center justify-center rounded-control border border-border bg-background px-1 py-1 font-mono text-xs transition-colors hover:border-border-strong hover:bg-surface-muted active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <span className="text-[11px] text-muted-foreground">
                          {item.code}
                        </span>
                        <span className="font-sans text-xs font-semibold text-foreground">
                          {item.char}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick Presets */}
                <div>
                  <span className="block text-xs font-medium text-foreground">
                    Hazır örnekler
                  </span>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {PRESETS.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setSlugText(preset.text);
                          setSubtitle(preset.sub);
                          setAutoTr(preset.tr);
                        }}
                        className="min-h-[34px] rounded-control border border-border bg-background px-2.5 font-mono text-xs text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Theme Selector */}
                <fieldset className="border-t border-border pt-4">
                  <div className="mb-2.5 flex items-baseline justify-between gap-2">
                    <legend className="text-xs font-medium text-foreground">
                      Kart teması
                    </legend>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {theme === "auto" ? "Otomatik" : theme}
                    </span>
                  </div>

                  <button
                    type="button"
                    aria-pressed={theme === "auto"}
                    onClick={() => setTheme("auto")}
                    className={`mb-2 flex min-h-[42px] w-full items-center justify-between rounded-control border px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      theme === "auto"
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-foreground hover:border-border-strong hover:bg-surface-muted"
                    }`}
                  >
                    <span>Otomatik (platforma göre)</span>
                    <span
                      className={`font-mono text-[11px] ${
                        theme === "auto"
                          ? "text-primary-foreground/75"
                          : "text-muted-foreground"
                      }`}
                    >
                      theme=auto
                    </span>
                  </button>

                  <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                    {THEME_OPTIONS.map((opt) => {
                      const active = theme === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setTheme(opt.id)}
                          className={`flex min-h-[40px] items-center justify-center gap-1.5 rounded-control border px-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                            active
                              ? "border-foreground bg-surface-muted text-foreground"
                              : "border-border bg-background text-muted-foreground hover:border-border-strong hover:text-foreground"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 shrink-0 rounded-full border border-black/15 dark:border-white/20"
                            style={{ backgroundColor: opt.swatch }}
                          />
                          <span className="truncate">{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Shareable URL Output */}
                <div className="border-t border-border pt-4">
                  <label
                    htmlFor="share-url-output"
                    className="mb-1.5 block text-xs font-medium text-foreground"
                  >
                    Paylaşım linki
                  </label>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      id="share-url-output"
                      type="text"
                      readOnly
                      value={fullShareUrl}
                      onFocus={(e) => e.currentTarget.select()}
                      className="min-h-[44px] min-w-0 flex-1 rounded-control border border-border bg-surface-muted/70 px-3 font-mono text-xs text-foreground select-all focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
                    />
                    <div className="flex items-center gap-2">
                      <CopyButton
                        text={fullShareUrl}
                        label="Kopyala"
                        copiedLabel="Kopyalandı"
                        variant="primary"
                        className="flex-1 sm:flex-none"
                      />
                      <a
                        href={shareablePath}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Paylaşım sayfasını yeni sekmede aç"
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-control border border-border bg-background text-foreground transition-colors hover:border-border-strong hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Stage: Recessed Dark Optical Preview (7 cols) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.36,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="lg:sticky lg:top-24 lg:col-span-7"
            >
              <PlatformPreviewStage
                platform={platform}
                onPlatformChange={setPlatform}
                effectiveTheme={effectiveTheme}
                renderedTitle={renderedTitle}
                renderedSubtitle={renderedSubtitle}
                fullShareUrl={fullShareUrl}
                shareablePath={shareablePath}
                liveOgImageUrl={liveOgImageUrl}
              />
            </motion.div>
          </div>
        </section>

        {/* Below-the-Fold Asymmetric Editorial Reference */}
        <SyntaxAnatomy
          cleanSlug={cleanSlug}
          cleanSubtitle={cleanSubtitle}
          theme={theme}
          autoTr={autoTr}
          renderedTitle={renderedTitle}
          renderedSubtitle={renderedSubtitle}
        />
      </main>

      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="font-mono">© 2026 p.ramazanakyol.me</p>
          <p>Discord · WhatsApp · X · Instagram · Telegram</p>
        </div>
      </footer>
    </div>
  );
}
