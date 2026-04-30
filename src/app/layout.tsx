import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import { LangProvider } from "@/lib/lang-context";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const description =
  "Construyo productos digitales donde la ingeniería se encuentra con la estrategia.";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Andrea Torres — Transformación Digital & Producto",
  description,
  keywords: [
    "Andrea Torres",
    "Andrea Melissa Torres Cerdan",
    "Portafolio",
    "Transformación Digital",
    "Product Management",
    "Full-stack Developer",
    "Spring Boot",
    "React",
    "Next.js",
    "Lima",
    "Perú",
  ],
  authors: [{ name: "Andrea Melissa Torres Cerdan" }],
  creator: "Andrea Melissa Torres Cerdan",
  openGraph: {
    title: "Andrea Torres — Transformación Digital & Producto",
    description,
    locale: "es_PE",
    type: "website",
    siteName: "Andrea Torres",
  },
  twitter: {
    card: "summary_large_image",
    title: "Andrea Torres — Transformación Digital & Producto",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
