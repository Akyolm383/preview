"use client";

interface SyntaxAnatomyProps {
  cleanSlug: string;
  cleanSubtitle: string;
  theme: string;
  autoTr: boolean;
  renderedTitle: string;
  renderedSubtitle: string;
}

const CRAWLER_ROUTES = [
  { bot: "Discordbot", theme: "Discord", hex: "#5865F2" },
  { bot: "WhatsApp", theme: "WhatsApp", hex: "#25D366" },
  { bot: "Twitterbot", theme: "X", hex: "#A3A3A3" },
  { bot: "Instagram / Meta", theme: "Instagram", hex: "#E1306C" },
  { bot: "TelegramBot", theme: "Telegram", hex: "#24A1DE" },
];

export function SyntaxAnatomy({
  cleanSlug,
  cleanSubtitle,
  theme,
  autoTr,
  renderedTitle,
  renderedSubtitle,
}: SyntaxAnatomyProps) {
  const hasThemeOverride = theme !== "auto";

  const segments: Array<{
    token: string;
    label: string;
    result: string;
    active: boolean;
  }> = [
    {
      token: `/${cleanSlug}`,
      label: "Ana metin",
      result: renderedTitle || "merhaba",
      active: true,
    },
    {
      token: cleanSubtitle ? `?${cleanSubtitle}` : "?alt+başlık",
      label: "Alt başlık",
      result: cleanSubtitle ? renderedSubtitle : "Boş (opsiyonel)",
      active: Boolean(cleanSubtitle),
    },
    {
      token: hasThemeOverride ? `&theme=${theme}` : "&theme=auto",
      label: "Kart teması",
      result: hasThemeOverride
        ? `${theme} sabit`
        : "User-Agent ile otomatik",
      active: hasThemeOverride,
    },
    {
      token: "&tr",
      label: "Türkçe sözlük",
      result: autoTr ? "Açık (ASCII kelimeler düzeltilir)" : "Kapalı",
      active: autoTr,
    },
  ];

  return (
    <section
      id="soz-dizimi"
      className="mx-auto w-full max-w-[1280px] border-t border-border px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left (7 cols): Live URL Syntax Anatomy */}
        <div className="lg:col-span-7">
          <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            URL söz dizimi
          </h2>
          <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-muted-foreground">
            Adres çubuğuna doğrudan yazarak da kart üretebilirsiniz. Boşluklar
            için <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-xs text-foreground">+</code>,
            mobil sohbetlerde linkin kesilmemesi için{" "}
            <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-xs text-foreground">s_</code>{" "}
            gibi ASCII kısayolları kullanılır.
          </p>

          {/* Live tokenized URL strip */}
          <div className="mt-6 overflow-x-auto rounded-panel border border-border bg-surface p-4 font-mono text-xs leading-relaxed sm:text-sm">
            <span className="text-muted-foreground">https://p.ramazanakyol.me</span>
            <span className="font-semibold text-foreground">/{cleanSlug}</span>
            {cleanSubtitle && (
              <span className="font-semibold text-accent">?{cleanSubtitle}</span>
            )}
            {hasThemeOverride && (
              <span className="text-foreground">
                {cleanSubtitle ? "&" : "?"}theme={theme}
              </span>
            )}
            {autoTr && (
              <span className="text-success">
                {cleanSubtitle || hasThemeOverride ? "&" : "?"}tr
              </span>
            )}
          </div>

          {/* Segment breakdown rows */}
          <dl className="mt-5 divide-y divide-border border-y border-border">
            {segments.map((seg) => (
              <div
                key={seg.label}
                className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:items-center sm:gap-4"
              >
                <dt className="font-mono text-xs text-muted-foreground sm:col-span-4">
                  <span
                    className={`inline-block rounded px-1.5 py-0.5 ${
                      seg.active
                        ? "bg-surface-muted font-medium text-foreground"
                        : "text-muted-foreground"
                    }`}
                  >
                    {seg.token}
                  </span>
                </dt>
                <dd className="text-xs font-medium text-foreground sm:col-span-3">
                  {seg.label}
                </dd>
                <dd className="truncate text-xs text-muted-foreground sm:col-span-5 sm:text-right">
                  {seg.result}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right (5 cols): Bot User-Agent Mapping */}
        <div className="lg:col-span-5">
          <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            Otomatik platform algılama
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Tema parametresi verilmediğinde sunucu gelen botun User-Agent
            başlığına bakıp eşleşen kart temasını döndürür.
          </p>

          <div className="mt-6 overflow-hidden rounded-panel border border-border bg-surface">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-border bg-surface-muted/60 text-muted-foreground">
                  <th scope="col" className="px-4 py-2.5 font-medium">
                    User-Agent
                  </th>
                  <th scope="col" className="px-4 py-2.5 font-medium text-right">
                    Uygulanan tema
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {CRAWLER_ROUTES.map((row) => (
                  <tr key={row.bot}>
                    <td className="px-4 py-3 font-mono text-foreground">
                      {row.bot}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-flex items-center gap-2 font-medium text-foreground">
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full border border-black/15 dark:border-white/20"
                          style={{ backgroundColor: row.hex }}
                        />
                        {row.theme}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
