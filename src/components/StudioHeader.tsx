"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

interface StudioHeaderProps {
  mode?: "home" | "dynamic";
}

export function StudioHeader({ mode = "home" }: StudioHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 min-w-0">
          {mode === "dynamic" ? (
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-control px-2 -ml-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Stüdyoya dön</span>
            </Link>
          ) : (
            <Link
              href="/"
              className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-control pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary font-mono text-xs font-semibold text-primary-foreground transition-transform group-hover:scale-105"
              >
                p/
              </span>
              <span className="truncate font-mono text-sm font-semibold tracking-tight text-foreground">
                p.ramazanakyol.me
              </span>
            </Link>
          )}
        </div>

        <nav aria-label="Ana gezinme" className="flex items-center gap-2 sm:gap-4">
          {mode === "home" ? (
            <div className="hidden items-center gap-1 sm:flex">
              <a
                href="#studyo"
                className="inline-flex min-h-[44px] items-center rounded-control px-3 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Stüdyo
              </a>
              <a
                href="#soz-dizimi"
                className="inline-flex min-h-[44px] items-center rounded-control px-3 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Söz dizimi
              </a>
            </div>
          ) : (
            <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
              p.ramazanakyol.me
            </span>
          )}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
