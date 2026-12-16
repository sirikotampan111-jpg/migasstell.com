
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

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

const SITE_URL = "https://migasstell.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default:
      "Migas Stell | Fabrikasi Tangki dan Peralatan Industri Migas",
    template: "%s | Migas Stell",
  },

  description:
    "Migas Stell menyediakan jasa fabrikasi dan pembuatan tangki industri, storage tank, tangki BBM, skid tank, pressure vessel, serta piping untuk kebutuhan sektor minyak, gas, energi, dan manufaktur di Indonesia.",

  applicationName: "Migas Stell",

  keywords: [
    "jasa fabrikasi tangki",
    "pembuatan tangki industri",
    "fabrikasi tangki migas",
    "fabrikasi tangki BBM",
    "storage tank fabrication",
    "pembuatan storage tank",
    "tangki solar industri",
    "tangki avtur",
    "tangki minyak industri",
    "skid tank fabrication",
    "pressure vessel fabrication",
    "piping fabrication",
    "industrial tank manufacturer",
    "steel tank fabrication Indonesia",
    "oil and gas fabrication",
    "kontraktor fabrikasi industri",
    "erection tank",
    "tangki LPG",
    "tangki custom",
    "industrial fabrication Indonesia",
  ],

  authors: [
    {
      name: "Migas Stell",
      url: SITE_URL,
    },
  ],

  creator: "Migas Stell",
  publisher: "Migas Stell",

  alternates: {
    canonical: "/",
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

  icons: {
    icon: "/images/logo-migasstell.png",
    shortcut: "/images/logo-migasstell.png",
    apple: "/images/logo-migasstell.png",
  },

  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    siteName: "Migas Stell",

    title:
      "Migas Stell | Jasa Fabrikasi Tangki dan Peralatan Industri",

    description:
      "Solusi fabrikasi tangki industri, storage tank, tangki BBM, skid tank, pressure vessel, dan piping untuk sektor migas, energi, dan manufaktur.",

    images: [
      {
        url: "/images/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "Migas Stell - Fabrikasi Tangki dan Peralatan Industri",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Migas Stell | Fabrikasi Tangki dan Peralatan Industri",

    description:
      "Jasa fabrikasi tangki migas, storage tank, pressure vessel, skid tank, dan piping industri di Indonesia.",

    images: ["/images/hero-bg.png"],
  },

  category: "Industrial Manufacturing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
