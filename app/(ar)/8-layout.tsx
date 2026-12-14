import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../globals.css";
import { ar } from "../../content/ar";
import { BASE } from "../../lib/base";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://heshameldebo1.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: ar.meta.title,
    template: "%s · هشام صالح",
  },
  description: ar.meta.description,
  keywords: ar.meta.keywords,
  authors: [{ name: "هشام صالح", url: SITE_URL }],
  creator: "هشام صالح",
  alternates: {
    canonical: `${BASE}/`,
    languages: { ar: `${BASE}/`, en: `${BASE}/en/`, "x-default": `${BASE}/` },
  },
  openGraph: {
    type: "profile",
    title: ar.meta.title,
    description: ar.meta.description,
    url: `${BASE}/`,
    siteName: "هشام صالح",
    locale: ar.meta.ogLocale,
    alternateLocale: ["en_US"],
    images: [{ url: `${BASE}/og.png`, width: 1200, height: 630, alt: ar.meta.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: ar.meta.title,
    description: ar.meta.description,
    images: [`${BASE}/og.png`],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07090c" },
    { media: "(prefers-color-scheme: light)", color: "#fbfbfc" },
  ],
};

const boot = `(function(){try{var d=document.documentElement;d.classList.add('js');var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){d.setAttribute('data-theme',t);}var l=localStorage.getItem('lang');var b='${BASE}';var p=location.pathname;if(l==='en'&&(p===b+'/'||p===b||p===b+'/index.html')){location.replace(b+'/en/');}else if(l==='ar'&&(p===b+'/en/'||p===b+'/en'||p===b+'/en/index.html')){location.replace(b+'/');}}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href={`${BASE}/fonts/fonts.css`} />
        <link rel="icon" href={`${BASE}/favicon.svg`} type="image/svg+xml" />
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
