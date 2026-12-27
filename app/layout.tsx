import type { Metadata, Viewport } from "next";
import "../styles/light/globals.css";
import "../styles/dark/globals.css";

import { BackToTop } from "@/components/BackToTop";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getContent } from "@/lib/content";
import { archivo, geistMono } from "@/lib/fonts";
import { organizationSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site";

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
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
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
  themeColor: "#F4F3EE",
  colorScheme: "light dark",
};

const themeInitScript = `(function(){var theme="light";try{if(window.localStorage.getItem("rivet-theme")==="dark"){theme="dark";}}catch(e){}var root=document.documentElement;root.dataset.theme=theme;root.style.colorScheme=theme;var updateMeta=function(){var meta=document.querySelector('meta[name="theme-color"]');if(meta){meta.setAttribute("content",theme==="dark"?"#07080C":"#F4F3EE");}};updateMeta();if(!document.querySelector('meta[name="theme-color"]')){document.addEventListener("DOMContentLoaded",updateMeta,{once:true});}})();`;

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const content = await getContent();

  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${archivo.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader
          availability={content.availability.booking}
          slots={content.availability.slots}
          location={content.availability.location}
          responseTime={content.availability.responseTime}
        />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <BackToTop />
        <JsonLd data={organizationSchema} />
      </body>
    </html>
  );
}
