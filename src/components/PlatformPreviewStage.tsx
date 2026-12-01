"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Download,
  ExternalLink,
  Grid2x2,
  Image as ImageIcon,
  MessageSquare,
  RotateCcw,
} from "lucide-react";
import { getThemeConfig } from "@/lib/platform";

export type PreviewPlatform =
  | "discord"
  | "whatsapp"
  | "twitter"
  | "instagram"
  | "telegram";

interface PlatformMeta {
  id: PreviewPlatform;
  label: string;
  shortLabel: string;
  accent: string;
}

export const PLATFORMS: PlatformMeta[] = [
  { id: "discord", label: "Discord", shortLabel: "Discord", accent: "#5865F2" },
  { id: "whatsapp", label: "WhatsApp", shortLabel: "WhatsApp", accent: "#25D366" },
  { id: "twitter", label: "X", shortLabel: "X", accent: "#FAFAFA" },
  { id: "instagram", label: "Instagram", shortLabel: "Instagram", accent: "#E1306C" },
  { id: "telegram", label: "Telegram", shortLabel: "Telegram", accent: "#24A1DE" },
];

interface PlatformPreviewStageProps {
  platform: PreviewPlatform;
  onPlatformChange: (platform: PreviewPlatform) => void;
  effectiveTheme: string;
  renderedTitle: string;
  renderedSubtitle: string;
  fullShareUrl: string;
  shareablePath: string;
  liveOgImageUrl: string;
  showOpenPageLink?: boolean;
}

function LiveOgImage({
  src,
  alt,
  showGuides = false,
}: {
  src: string;
  alt: string;
  showGuides?: boolean;
}) {
  const [debouncedSrc, setDebouncedSrc] = useState(src);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [erroredSrc, setErroredSrc] = useState<string | null>(null);
  const [retryTick, setRetryTick] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSrc(src);
    }, 200);
    return () => clearTimeout(timer);
  }, [src]);

  const activeSrc = retryTick > 0 ? `${debouncedSrc}&_r=${retryTick}` : debouncedSrc;
  const isLoading = loadedSrc !== activeSrc && erroredSrc !== activeSrc;
  const hasError = erroredSrc === activeSrc;

  return (
    <div className="relative aspect-[1200/630] w-full overflow-hidden bg-[#0B0E14]">
      {isLoading && (
        <div
          aria-hidden="true"
          className="og-shimmer absolute inset-0 z-10 bg-[#0B0E14]/70 backdrop-blur-[1px]"
        />
      )}

      {hasError ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-4 text-center">
          <p className="text-xs text-neutral-400">
            Önizleme görseli yüklenemedi.
          </p>
          <button
            type="button"
            onClick={() => {
              setErroredSrc(null);
              setRetryTick((n) => n + 1);
            }}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-white/15 bg-white/10 px-3 text-xs font-medium text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tekrar dene</span>
          </button>
        </div>
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={activeSrc}
          alt={alt}
          onLoad={() => {
            setLoadedSrc(activeSrc);
            setErroredSrc(null);
          }}
          onError={() => {
            setErroredSrc(activeSrc);
          }}
          className={`h-full w-full object-cover transition-opacity duration-200 ${
            isLoading ? "opacity-60" : "opacity-100"
          }`}
        />
      )}

      {showGuides && !hasError && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20"
        >
          {/* 5% Safe zone crop margin */}
          <div className="absolute inset-[7.5%] border border-dashed border-white/35" />
          {/* Center crosshairs */}
          <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/15" />
          <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/15" />
          <span className="absolute bottom-[1.5%] left-1/2 -translate-x-1/2 rounded bg-black/80 px-2 py-0.5 font-mono text-[10px] tabular-nums text-white/85">
            Güvenli alan · %85
          </span>
        </div>
      )}
    </div>
  );
}

export function PlatformPreviewStage({
  platform,
  onPlatformChange,
  effectiveTheme,
  renderedTitle,
  renderedSubtitle,
  fullShareUrl,
  shareablePath,
  liveOgImageUrl,
  showOpenPageLink = true,
}: PlatformPreviewStageProps) {
  const [viewMode, setViewMode] = useState<"chat" | "raw">("chat");
  const [showGuides, setShowGuides] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tabIdPrefix = useId();
  const layoutGroupId = useId();
  const prefersReducedMotion = useReducedMotion();

  const themeConfig = getThemeConfig(effectiveTheme);
  const spineColor = themeConfig.spineClass;
  const displayTitle = renderedTitle || "merhaba";
  const downloadFilename = `${(renderedTitle || "preview")
    .toLowerCase()
    .replace(/[^a-z0-9\u00c0-\u024f]+/gi, "-")
    .replace(/^-|-$/g, "") || "preview"}-og.png`;

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = index;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % PLATFORMS.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + PLATFORMS.length) % PLATFORMS.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = PLATFORMS.length - 1;
    } else {
      return;
    }

    e.preventDefault();
    const nextPlatform = PLATFORMS[nextIndex].id;
    onPlatformChange(nextPlatform);
    const nextBtn = tabRefs.current[nextIndex];
    nextBtn?.focus();
    nextBtn?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  return (
    <div className="optical-stage overflow-hidden rounded-panel border border-border shadow-[0_24px_60px_-28px_rgba(0,0,0,0.45)] dark:border-border">
      {/* Stage Top Bar: Platform Tabs + View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-stage-surface px-3 py-2 sm:px-4">
        <div
          role="tablist"
          aria-label="Platform önizleme seçici"
          className="no-scrollbar relative isolate flex h-auto max-w-full items-center gap-1 overflow-x-auto pr-4 sm:pr-0 [mask-image:linear-gradient(to_right,black_86%,transparent)] sm:[mask-image:none]"
        >
          {PLATFORMS.map((item, index) => {
            const selected = platform === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`${tabIdPrefix}-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => onPlatformChange(item.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`relative flex min-h-[44px] shrink-0 items-center gap-2 rounded-md px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-stage ${
                  selected
                    ? "text-white"
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId={`active-platform-${layoutGroupId}`}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 34 }
                    }
                    className="absolute inset-0 z-0 rounded-md bg-white/[0.11] border-b-2 border-white"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="relative z-10 h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: item.accent }}
                />
                <span className="relative z-10 whitespace-nowrap">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Chat vs Raw Card toggle */}
        <div
          className="inline-flex h-auto items-center rounded-md border border-white/10 bg-black/40 p-0.5"
          role="group"
          aria-label="Görünüm modu"
        >
          <button
            type="button"
            aria-pressed={viewMode === "chat"}
            onClick={() => setViewMode("chat")}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              viewMode === "chat"
                ? "bg-white/15 text-white"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Sohbet</span>
          </button>
          <button
            type="button"
            aria-pressed={viewMode === "raw"}
            onClick={() => setViewMode("raw")}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              viewMode === "raw"
                ? "bg-white/15 text-white"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ham kart</span>
          </button>
        </div>
      </div>

      {/* Stage Viewport */}
      <div
        role="tabpanel"
        aria-labelledby={`${tabIdPrefix}-tab-${platform}`}
        className="p-4 sm:p-6"
      >
        <AnimatePresence mode="wait" initial={false}>
          {viewMode === "raw" ? (
            <motion.div
              key="raw-card"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-xs text-neutral-400 tabular-nums">
                  {themeConfig.name} · 1200×630 px
                </p>
                <button
                  type="button"
                  aria-pressed={showGuides}
                  onClick={() => setShowGuides((v) => !v)}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    showGuides
                      ? "border-white/30 bg-white/15 text-white"
                      : "border-white/10 bg-white/5 text-neutral-400 hover:text-white"
                  }`}
                >
                  <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Güvenli alan</span>
                </button>
              </div>

              <div className="overflow-hidden rounded-lg border border-white/15 shadow-2xl">
                <LiveOgImage
                  src={liveOgImageUrl}
                  alt={displayTitle}
                  showGuides={showGuides}
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={platform}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* 1. DISCORD */}
              {platform === "discord" && (
                <div className="rounded-lg border border-white/[0.06] bg-[#313338] p-4 sm:p-5">
                  <div className="flex items-start gap-3.5">
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/10">
                      <Image
                        src="/images/avatar.png"
                        alt="p.ramazanakyol profil görseli"
                        width={40}
                        height={40}
                        className="h-full w-full object-cover"
                        unoptimized
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="text-sm font-semibold text-white">
                          p.ramazanakyol
                        </span>
                        <span className="rounded bg-[#5865F2] px-1.5 py-0.5 font-mono text-[10px] font-medium text-white">
                          APP
                        </span>
                        <span className="text-xs tabular-nums text-[#949BA4]">
                          Bugün 17:01
                        </span>
                      </div>

                      <p className="mt-1 break-all font-mono text-xs text-[#00A8FC]">
                        {fullShareUrl}
                      </p>

                      {/* Native Discord Embed */}
                      <div className="relative mt-2.5 flex overflow-hidden rounded bg-[#2B2D31] py-3 pl-4 pr-4">
                        <div
                          aria-hidden="true"
                          className={`absolute bottom-0 left-0 top-0 w-1 ${spineColor}`}
                        />
                        <div className="w-full min-w-0">
                          <p className="text-xs text-[#B5BAC1]">
                            p.ramazanakyol.me
                          </p>
                          <h3 className="mt-1 truncate text-[15px] font-semibold text-[#00A8FC]">
                            {displayTitle}
                          </h3>
                          {renderedSubtitle && (
                            <p className="mt-0.5 line-clamp-2 text-xs text-[#DBDEE1]">
                              {renderedSubtitle}
                            </p>
                          )}
                          <div className="mt-3 overflow-hidden rounded border border-white/10">
                            <LiveOgImage
                              src={liveOgImageUrl}
                              alt={displayTitle}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 2. WHATSAPP */}
              {platform === "whatsapp" && (
                <div className="wa-chat-pattern rounded-lg border border-[#202c33] p-4 sm:p-5">
                  <div className="ml-auto max-w-md rounded-2xl rounded-tr-sm bg-[#005C4B] p-2 text-white shadow-md">
                    <div className="overflow-hidden rounded-xl bg-[#025141]">
                      <LiveOgImage src={liveOgImageUrl} alt={displayTitle} />
                      <div className="p-3">
                        <h3 className="truncate text-sm font-semibold text-white">
                          {displayTitle}
                        </h3>
                        {renderedSubtitle && (
                          <p className="mt-0.5 line-clamp-1 text-xs text-white/80">
                            {renderedSubtitle}
                          </p>
                        )}
                        <p className="mt-1 font-mono text-[11px] text-[#8696A0]">
                          p.ramazanakyol.me
                        </p>
                      </div>
                    </div>
                    <p className="mt-1.5 break-all px-1.5 font-mono text-xs text-[#53BDEB] underline decoration-[#53BDEB]/60">
                      {fullShareUrl}
                    </p>
                    <div className="mt-1 flex items-center justify-end gap-1 px-1.5 text-[11px] tabular-nums text-white/65">
                      <span>17:01</span>
                      <span aria-label="Okundu" className="text-[#53BDEB]">
                        ✓✓
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* 3. X (TWITTER) */}
              {platform === "twitter" && (
                <div className="rounded-lg border border-[#2F3336] bg-black p-4 sm:p-5">
                  <div className="flex items-start gap-3">
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/15">
                      <Image
                        src="/images/avatar.png"
                        alt="Ramazan Akyol profil görseli"
                        width={40}
                        height={40}
                        className="h-full w-full object-cover"
                        unoptimized
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5 text-sm">
                        <span className="font-bold text-[#E7E9EA]">
                          Ramazan Akyol
                        </span>
                        <span className="text-xs text-[#71767B]">
                          @p_ramazanakyol · Şimdi
                        </span>
                      </div>
                      <p className="mt-1 break-all font-mono text-xs text-[#1D9BF0]">
                        {fullShareUrl}
                      </p>

                      {/* X Summary Large Image Card */}
                      <div className="mt-3 overflow-hidden rounded-2xl border border-[#2F3336] bg-[#16181C]">
                        <LiveOgImage src={liveOgImageUrl} alt={displayTitle} />
                        <div className="border-t border-[#2F3336] px-3.5 py-2.5">
                          <p className="font-mono text-xs text-[#71767B]">
                            p.ramazanakyol.me
                          </p>
                          <h3 className="mt-0.5 truncate text-sm font-semibold text-[#E7E9EA]">
                            {displayTitle}
                          </h3>
                          {renderedSubtitle && (
                            <p className="mt-0.5 line-clamp-1 text-xs text-[#71767B]">
                              {renderedSubtitle}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 4. INSTAGRAM */}
              {platform === "instagram" && (
                <div className="rounded-lg border border-[#262626] bg-black p-4 sm:p-5">
                  <div className="ml-auto max-w-md overflow-hidden rounded-2xl bg-[#262626] text-white">
                    <div className="overflow-hidden bg-[#121212]">
                      <LiveOgImage src={liveOgImageUrl} alt={displayTitle} />
                      <div className="border-t border-white/10 p-3">
                        <h3 className="truncate text-sm font-semibold text-white">
                          {displayTitle}
                        </h3>
                        {renderedSubtitle && (
                          <p className="mt-0.5 line-clamp-1 text-xs text-[#A8A8A8]">
                            {renderedSubtitle}
                          </p>
                        )}
                        <p className="mt-1 font-mono text-[11px] text-[#737373]">
                          p.ramazanakyol.me
                        </p>
                      </div>
                    </div>
                    <div className="px-3.5 py-2.5">
                      <p className="break-all font-mono text-xs text-white underline decoration-white/40">
                        {fullShareUrl}
                      </p>
                      <p className="mt-1 text-right text-[10px] tabular-nums text-white/50">
                        Gönderildi · 17:01
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* 5. TELEGRAM */}
              {platform === "telegram" && (
                <div className="tg-chat-pattern rounded-lg border border-[#1E2C3A] p-4 sm:p-5">
                  <div className="ml-auto max-w-md rounded-2xl rounded-br-sm bg-[#2B5278] p-3 text-white shadow-md">
                    <p className="break-all font-mono text-xs text-[#6AB3F3] underline decoration-[#6AB3F3]/60">
                      {fullShareUrl}
                    </p>

                    {/* Telegram Instant Web Preview */}
                    <div className="relative mt-2.5 overflow-hidden rounded-lg bg-[#182533] py-2.5 pl-3.5 pr-3">
                      <div
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 top-0 w-[3px] bg-[#24A1DE]"
                      />
                      <p className="text-xs font-semibold text-[#6AB3F3]">
                        p.ramazanakyol.me
                      </p>
                      <h3 className="mt-0.5 truncate text-sm font-semibold text-white">
                        {displayTitle}
                      </h3>
                      {renderedSubtitle && (
                        <p className="mt-0.5 line-clamp-2 text-xs text-[#D4E2F0]">
                          {renderedSubtitle}
                        </p>
                      )}
                      <div className="mt-2.5 overflow-hidden rounded-md border border-white/10">
                        <LiveOgImage src={liveOgImageUrl} alt={displayTitle} />
                      </div>
                    </div>

                    <div className="mt-1.5 flex items-center justify-end gap-1 text-[11px] tabular-nums text-[#8DB4D9]">
                      <span>17:01</span>
                      <span aria-label="Okundu">✓✓</span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Stage Footer Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-stage-surface px-4 py-3 text-xs text-neutral-400">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono tabular-nums">
          <span className="text-neutral-200">{themeConfig.name}</span>
          <span aria-hidden="true" className="text-neutral-600">
            /
          </span>
          <span>1200×630 PNG</span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={liveOgImageUrl}
            download={downloadFilename}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-white/12 bg-white/5 px-3 text-xs font-medium text-neutral-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-stage"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>PNG indir</span>
          </a>

          {showOpenPageLink && (
            <a
              href={shareablePath}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-white/12 bg-white/5 px-3 text-xs font-medium text-neutral-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-stage"
            >
              <span>Sayfayı aç</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
