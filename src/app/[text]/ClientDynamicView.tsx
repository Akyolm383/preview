"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Download, Plus } from "lucide-react";
import { getThemeConfig } from "@/lib/platform";
import { StudioHeader } from "@/components/StudioHeader";
import { CopyButton } from "@/components/CopyButton";
import {
  PlatformPreviewStage,
  type PreviewPlatform,
} from "@/components/PlatformPreviewStage";

interface ClientDynamicViewProps {
  title: string;
  subtitle: string;
  theme: string;
  ogImageUrl: string;
}

function toPreviewPlatform(theme: string): PreviewPlatform {
  const lower = (theme || "").toLowerCase();
  if (
    lower === "discord" ||
    lower === "whatsapp" ||
    lower === "twitter" ||
    lower === "instagram" ||
    lower === "telegram"
  ) {
    return lower;
  }
  if (lower === "x") return "twitter";
  return "discord";
}

function formatSlug(str: string): string {
  return str
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => encodeURIComponent(part))
    .join("+");
}

export default function ClientDynamicView({
  title,
  subtitle,
  theme,
  ogImageUrl,
}: ClientDynamicViewProps) {
  const prefersReducedMotion = useReducedMotion();

  const canonicalPath = `/${formatSlug(title)}${
    subtitle ? `?${formatSlug(subtitle)}` : ""
  }`;
  const canonicalUrl = `https://p.ramazanakyol.me${canonicalPath}`;

  const [fullUrl, setFullUrl] = useState(canonicalUrl);
  const [hasLockedTheme, setHasLockedTheme] = useState(false);
  const [platform, setPlatform] = useState<PreviewPlatform>(() =>
    toPreviewPlatform(theme)
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    setFullUrl(window.location.href.replace(/%20/g, "+"));
    const params = new URLSearchParams(window.location.search);
    const urlTheme = params.get("theme");
    setHasLockedTheme(Boolean(urlTheme && urlTheme !== "auto"));
  }, []);

  const effectiveTheme = hasLockedTheme ? theme : platform;
  const themeConfig = getThemeConfig(effectiveTheme);

  const stageOgImageUrl = hasLockedTheme
    ? ogImageUrl
    : ogImageUrl.replace(/([?&]theme=)[^&]*/, `$1${effectiveTheme}`);

  const downloadFilename = `${(title || "preview")
    .toLowerCase()
    .replace(/[^a-z0-9\u00c0-\u024f]+/gi, "-")
    .replace(/^-|-$/g, "") || "preview"}-og.png`;

  return (
    <div className="flex min-h-[100dvh] flex-col bg-background text-foreground">
      <StudioHeader mode="dynamic" />

      <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column (5 cols): Decoded Card Metadata & Actions */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <h1 className="break-words text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
              {title || "p.ramazanakyol.me"}
            </h1>

            {subtitle && (
              <p className="mt-2 break-words text-base text-muted-foreground">
                {subtitle}
              </p>
            )}

            {/* Metadata specs */}
            <dl className="mt-6 divide-y divide-border border-y border-border text-xs">
              <div className="flex items-center justify-between py-3">
                <dt className="text-muted-foreground">Aktif tema</dt>
                <dd className="flex items-center gap-2 font-mono font-medium text-foreground">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full border border-black/15 dark:border-white/20"
                    style={{ backgroundColor: themeConfig.accentColor }}
                  />
                  {themeConfig.name}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-muted-foreground">Görsel boyutu</dt>
                <dd className="font-mono tabular-nums text-foreground">
                  1200×630 PNG
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-muted-foreground">Tema modu</dt>
                <dd className="font-mono text-foreground">
                  {hasLockedTheme ? `Sabit (${theme})` : "Platforma göre"}
                </dd>
              </div>
            </dl>

            {/* Shareable URL box */}
            <div className="mt-6">
              <label
                htmlFor="dynamic-share-url"
                className="mb-1.5 block text-xs font-medium text-foreground"
              >
                Paylaşım linki
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  id="dynamic-share-url"
                  type="text"
                  readOnly
                  value={fullUrl}
                  onFocus={(e) => e.currentTarget.select()}
                  className="min-h-[44px] min-w-0 flex-1 rounded-control border border-border bg-surface px-3 font-mono text-xs text-foreground select-all focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
                />
                <CopyButton
                  text={fullUrl}
                  label="Kopyala"
                  copiedLabel="Kopyalandı"
                  variant="primary"
                  className="w-full sm:w-auto"
                />
              </div>
            </div>

            {/* Secondary Actions */}
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <a
                href={stageOgImageUrl}
                download={downloadFilename}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-control border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>PNG indir</span>
              </a>

              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-control border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Yeni kart oluştur</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Column (7 cols): Optical Preview Stage */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.34,
              delay: 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-7"
          >
            <PlatformPreviewStage
              platform={platform}
              onPlatformChange={setPlatform}
              effectiveTheme={effectiveTheme}
              renderedTitle={title}
              renderedSubtitle={subtitle}
              fullShareUrl={fullUrl}
              shareablePath={canonicalPath}
              liveOgImageUrl={stageOgImageUrl}
              showOpenPageLink={false}
            />
          </motion.div>
        </div>
      </main>

      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="font-mono">© 2026 p.ramazanakyol.me</p>
          <p>Open Graph önizleme kartı</p>
        </div>
      </footer>
    </div>
  );
}
