import localFont from "next/font/local";

export const archivo = localFont({
  src: "../app/fonts/Archivo-Variable-latin.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  style: "normal",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
});

export const geistSans = localFont({
  src: "../app/fonts/GeistSans-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  style: "normal",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
});

export const geistMono = localFont({
  src: "../app/fonts/GeistMono-Variable-latin.woff2",
  variable: "--font-geist-mono",
  weight: "400 600",
  style: "normal",
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "Consolas", "monospace"],
});
