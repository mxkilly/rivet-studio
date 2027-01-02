import type { Metadata, Viewport } from "next";
import "../styles/light/globals.css";
import "../styles/dark/globals.css";

import { archivo, geistMono, geistSans } from "@/lib/fonts";
import { siteConfig } from "@/lib/site";

const isLive = process.env.NEXT_PUBLIC_SITE_LIVE === "true";

const defaultTitle = "Rivet Studio by ULX LINK — Websites & software, built to hold.";
const defaultDescription =
  "Rivet Studio by ULX LINK designs, builds, and cares for websites, web apps, e-commerce stores, and AI workflows. One senior team, fixed quotes, working software every Friday.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: "%s — Rivet Studio by ULX LINK",
  },
  description: defaultDescription,
  applicationName: `${siteConfig.name} ${siteConfig.brandLine}`,
  authors: [{ name: `${siteConfig.name} ${siteConfig.brandLine}`, url: siteConfig.url }],
  creator: `${siteConfig.name} ${siteConfig.brandLine}`,
  publisher: siteConfig.parent,
  category: "technology",
  keywords: [
    "digital studio",
    "web design agency",
    "web development",
    "software development",
    "SaaS product studio",
    "Shopify development",
    "e-commerce agency",
    "AI automation agency",
    "Next.js development",
    "Austin web design",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: siteConfig.name,
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Rivet Studio by ULX LINK — Websites & software, built to hold.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/og.png"],
  },
  robots: {
    index: isLive,
    follow: isLive,
    googleBot: {
      index: isLive,
      follow: isLive,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
  colorScheme: "light dark",
};

const themeInitScript = `(function(){var theme="light";try{if(window.localStorage.getItem("rivet-theme")==="dark"){theme="dark";}}catch(e){}var root=document.documentElement;root.dataset.theme=theme;root.style.colorScheme=theme;var updateMeta=function(){var meta=document.querySelector('meta[name="theme-color"]');if(meta){meta.setAttribute("content",theme==="dark"?"#07080C":"#FFFFFF");}};updateMeta();if(!document.querySelector('meta[name="theme-color"]')){document.addEventListener("DOMContentLoaded",updateMeta,{once:true});}})();`;

// Root layout is intentionally a thin shell: fonts, theme bootstrap, and the
// document element. The public site chrome lives in app/(site)/layout.tsx and
// the admin renders chrome-free, so neither inherits the other's header/footer.
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${archivo.variable} ${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
