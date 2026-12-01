# Design System: p.ramazanakyol.me — Editorial Proofing Studio

## 1. Visual Theme & Product Fit
`p.ramazanakyol.me` is a fast, personal social link and Open Graph preview studio. Users type a URL slug and optional subtitle, inspect how the generated 1200×630 card renders across Discord, WhatsApp, X, Instagram, and Telegram, and copy the resulting link.

Because the generated OG images and native social chat embeds are predominantly dark surfaces, the studio adopts an **Editorial Proofing Table** archetype:
- **Primary Mode (Warm Paper Light):** Crisp drafting-table surfaces (`#F6F5F1` paper canvas, `#FFFFFF` tactile controls, `#111111` ink) create immediate figure-ground contrast around the recessed dark **Optical Preview Stage** (`#0E0E10`, `color-scheme: only dark`). The social preview becomes the focal object instead of dissolving into dark-on-dark panels.
- **Secondary Mode (Pure Neutral Graphite Dark):** An optional user-toggleable dark mode built strictly on neutral `R=G=B` graphite tokens (`#0A0A0A` canvas, `#121212` panels, `#181818` elevated wells, `#FAFAFA` ink) — zero navy-blue AI-SaaS tints, zero olive/yellow mud grays, and zero decorative background grids or neon glows.
- **Density:** Balanced studio utility (`6.5 / 10`). The live workbench sits immediately above the fold with zero oversized marketing hero.

---

## 2. Color Palette & CSS Tokens

### Light Mode (Default — Warm Editorial Paper)
- **Background** (`--background`): `#F6F5F1`
- **Foreground** (`--foreground`): `#111111`
- **Surface / Panel** (`--surface`): `#FFFFFF`
- **Surface Elevated / Well** (`--surface-muted`): `#ECEAE3`
- **Border / Divider** (`--border`): `#E2DFD7`
- **Border Strong** (`--border-strong`): `#CFCBC0`
- **Muted Foreground** (`--muted-foreground`): `#5E5C56`
- **Primary Action** (`--primary`): `#111111` (`--primary-foreground`: `#FAFAFA`)
- **Brand Accent** (`--accent`): `#D9481E` (Signal Vermilion — used sparingly for active states, syntax highlights, and editorial emphasis)
- **Success** (`--success`): `#15803D`
- **Destructive / Error** (`--destructive`): `#B91C1C`
- **Radius** (`--radius`): `0.625rem` (`10px` panels), `0.5rem` (`8px` controls)

### Dark Mode (Pure Neutral Graphite)
- **Background** (`--background`): `#0A0A0A`
- **Foreground** (`--foreground`): `#FAFAFA`
- **Surface / Panel** (`--surface`): `#121212`
- **Surface Elevated / Well** (`--surface-muted`): `#1A1A1A`
- **Border / Divider** (`--border`): `#262626`
- **Border Strong** (`--border-strong`): `#383838`
- **Muted Foreground** (`--muted-foreground`): `#A1A1A1`
- **Primary Action** (`--primary`): `#FAFAFA` (`--primary-foreground`: `#0A0A0A`)
- **Brand Accent** (`--accent`): `#F05A2B`
- **Success** (`--success`): `#22C55E`
- **Destructive / Error** (`--destructive`): `#EF4444`

### Optical Preview Stage (Always Dark — `color-scheme: only dark`)
- **Stage Frame** (`--stage-bg`): `#0D0D0F`
- **Stage Chrome** (`--stage-surface`): `#141417`
- **Stage Border** (`--stage-border`): `rgba(255, 255, 255, 0.10)`
- Native chat simulators use each platform's authentic surface colors (Discord `#313338` / `#2B2D31`, WhatsApp `#0B141A` / `#005C4B`, X `#000000` / `#16181C`, Instagram `#000000` / `#262626`, Telegram `#0E1621` / `#182533`).

---

## 3. Typography
Loaded via `next/font/google` with full `latin-ext` Turkish glyph support (`ş, ğ, ı, İ, ö, ü, ç`):
- **UI & Headings (`--font-geist`):** `Geist` (400, 500, 600, 700). Display headings use `-0.03em` tracking, `1.12` line-height, and `text-wrap: balance`.
- **Editorial Accent (`--font-newsreader`):** `Newsreader` (italic 400/500) used strictly for brief editorial word emphasis in titles — never on numerals, dimensions, or URLs.
- **URLs, Syntax & Dimensions (`--font-mono`):** `JetBrains Mono` (400, 500, 600) with `font-variant-numeric: tabular-nums` on dimensions (`1200×630`), character counts, and timestamps.
- **Body Copy:** `15px–16px`, `1.6` line-height, `text-wrap: pretty`, max measure `62ch`.

---

## 4. Layout & Responsive Strategy
- **Header:** Minimalist single-row masthead (`max-w-[1280px]`, border-bottom divider, no floating pill chrome) housing brand wordmark, compact navigation links (`Stüdyo`, `Söz Dizimi`), and Light/Dark toggle.
- **Above-the-Fold Workbench (Asymmetric 5 : 7 Split on `lg:`):**
  - **Left Rail (5 cols):** Focused Link Composer — URL slug input with `/` prefix, subtitle input with `?` prefix, clickable ASCII Turkish shortcut keypad (`s_`, `c_`, `g_`, `i_`, `o_`, `u_`), `?tr` dictionary toggle, compact quick presets, theme selector (Auto + Discord, WhatsApp, X, Instagram, Telegram + Crimson, Emerald, Gold), and live copyable URL bar with `role="status"` feedback.
  - **Right Stage (7 cols):** Recessed dark Optical Preview Stage featuring single-row keyboard-accessible platform tabs (`Discord`, `WhatsApp`, `X`, `Instagram`, `Telegram`), Chat vs. Raw 1200×630 Card mode toggle, optional safe-zone guide grid on raw card view, debounced live `/og.png` loader with shimmer skeleton, direct PNG download, and open-link action.
- **Below-the-Fold Reference (Asymmetric 7 : 5 Editorial Split — Zero 3-equal-card rows):**
  - **Left (7 cols):** Interactive URL Syntax Anatomy showing live segments (`domain`, `/slug`, `?subtitle`, `&theme`, `&tr`) mapped to actual parser rules.
  - **Right (5 cols):** Crawler User-Agent routing table (`Discordbot`, `WhatsApp`, `Twitterbot`, `Instagram`, `TelegramBot`) and ASCII-safe Turkish conversion reference.
- **Dynamic Route (`/[text]`):** Shares the exact same Editorial Proofing Table layout, letting recipients inspect the card across platforms, copy the canonical link, download the PNG, or jump back to create their own.
- **Mobile (`< 768px`):** Clean single-column collapse, zero horizontal overflow, horizontally scrollable single-row tablist, minimum `44px` touch targets.

---

## 5. Component & Motion Standards
- **Focus States:** Single crisp ring (`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2`). Never mix `outline-*` and `ring-*`.
- **Tabs:** Single-row `role="tablist"` (`h-auto`, never fixed `h-9`), roving arrow-key navigation (`ArrowLeft`/`ArrowRight`/`Home`/`End`), `aria-selected` border indicator for WCAG 1.4.1 compliance, and Framer Motion `layoutId` active pill using `relative isolate`, pill `z-0`, text `z-10`.
- **Copy Feedback:** Non-disabling button with icon swap (`Copy` → `Check`) and external `role="status"` live region announcing success or failure.
- **Motion:** Fast, tactile transitions (`180–240ms`, cubic-bezier `[0.22, 1, 0.36, 1]` and spring `stiffness: 420, damping: 34`), strictly animating `transform` and `opacity`, honoring `prefers-reduced-motion`.

---

## 6. Anti-Patterns
- No emojis in UI chrome.
- No navy-blue AI-SaaS dark theme (`#08090D` / `#0F1117`), dot-grid backgrounds, or colored neon outer glows.
- No fake live status dots (`animate-pulse` "Edge Global Ready") or unverified performance claims (`<15ms`).
- No symmetric 3-column feature card rows with tinted icon squares.
- No decorative eyebrows, `//` prefixes, or AI marketing clichés.
- No backend API or parser modifications.
