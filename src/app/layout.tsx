import type { Metadata } from "next";
import { Geist, Newsreader, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const geist = Geist({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  weight: ["400", "500"],
  variable: "--font-newsreader",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "p.ramazanakyol.me — Universal Social Link Preview Generator",
  description: "Dynamic Open Graph cards for Discord, WhatsApp, X (Twitter), Telegram & Instagram. Share custom preview embeds with clean URLs.",
  metadataBase: new URL("https://p.ramazanakyol.me"),
  alternates: {
    canonical: "https://p.ramazanakyol.me",
  },
  openGraph: {
    title: "p.ramazanakyol.me — Universal Social OG Generator",
    description: "Generate instant dynamic preview embeds for Discord, WhatsApp, X & Telegram with custom text.",
    url: "https://p.ramazanakyol.me",
    siteName: "p.ramazanakyol.me",
    type: "website",
    locale: "tr_TR",
    images: [
      {
        url: "https://p.ramazanakyol.me/og.png?title=p.ramazanakyol.me&subtitle=Universal+Social+Preview",
        width: 1200,
        height: 630,
        alt: "p.ramazanakyol.me Preview",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "p.ramazanakyol.me — Universal Social OG Generator",
    description: "Generate instant dynamic preview embeds for Discord, WhatsApp, X & Telegram with custom text.",
    images: ["https://p.ramazanakyol.me/og.png?title=p.ramazanakyol.me&subtitle=Universal+Social+Preview"],
  },
};

const themeInitScript = `
(function(){
  try {
    var saved = localStorage.getItem('studio-theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (saved === 'light') {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      suppressHydrationWarning
      className={`${geist.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-[100dvh] bg-background text-foreground font-sans antialiased selection:bg-accent/20 selection:text-foreground">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
