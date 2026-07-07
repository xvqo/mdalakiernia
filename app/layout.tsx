import type { Metadata } from "next";
import { readFileSync } from "fs";
import { join } from "path";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

// Silnik shaderów wczytany przy buildzie i wstrzyknięty INLINE do <head> —
// zero fetchu, uruchamia MutationObserver zanim sparsuje się <body>, więc każdy
// canvas dostaje 1. klatkę WebGL w chwili wstawienia do DOM (przed odmalowaniem).
const shaderEngine = readFileSync(join(process.cwd(), "public", "shaders.js"), "utf8");

export const metadata: Metadata = {
  title: "MDA Lakiernia | Lakierowanie proszkowe, Wohyń",
  description:
    "Lakiernia proszkowa MDA z Wohynia. Malowanie proszkowe, regeneracja felg, zaciski, piaskowanie, konstrukcje stalowe i meble loftowe. Trwałe wykończenie metalu.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl" suppressHydrationWarning>
      <head>
        {/* Silnik shaderów inline — startuje MutationObserver zanim sparsuje się body,
            więc każdy canvas dostaje 1. klatkę zanim przeglądarka odmaluje sekcję. */}
        <script dangerouslySetInnerHTML={{ __html: shaderEngine }} />
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700,800&f[]=satoshi@400,500,700&display=swap"
        />
      </head>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
