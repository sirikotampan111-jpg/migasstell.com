import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "Migas Stell - Pembuatan Tangki Migas & Fabrikasi Tangki Industri Indonesia",
  description:
    "Migas Stell menyediakan layanan fabrikasi tangki migas Pertamina, tangki BBM, tangki avtur, tangki solar industri, tangki gas LPG, skid tank, pressure vessel, piping, dan instalasi tangki industri untuk sektor migas, LNG, petrokimia, refinery, energi, dan manufaktur di seluruh Indonesia serta Timor-Leste.",
  keywords: [
    "tangki migas Pertamina",
    "tangki avtur bridge",
    "tangki refueller",
    "tangki BBM",
    "tangki merah putih",
    "tangki biru putih",
    "tangki solar industri",
    "tangki minyak",
    "tangki industri",
    "tangki storage",
    "tangki custom",
    "tangki gas LPG",
    "tangki kapsul",
    "tangki pendam",
    "tangki volume 1",
    "tangki ber tekanan tinggi",
    "tangki semi bottom",
    "tangki full bottom",
    "skidtank",
    "pembuatan tangki migas",
    "fabrikasi tangki Balikpapan",
    "storage tank Bontang",
    "kontraktor tangki migas Papua",
    "fabrikasi tangki Sorong",
    "tangki industri Sulawesi",
    "pressure vessel Morowali",
    "oil storage tank Indonesia",
    "steel tank fabrication Indonesia",
    "pembuatan tangki Timor-Leste",
    "fabrikasi tangki migas Kalimantan",
    "tangki penyimpanan",
    "pressure vessel",
    "piping fabrication",
    "erection tank",
    "EPC contractor",
    "migas Indonesia",
    "LNG tank",
    "refinery tank",
  ],
  authors: [{ name: "Migas Stell" }],
  icons: {
    icon: "/images/logo-migasstell.png",
  },
  openGraph: {
    title: "Migas Stell - Pembuatan Tangki Migas untuk Proyek Industri",
    description:
      "Layanan fabrikasi tangki migas Pertamina, tangki BBM, tangki avtur, tangki solar, skid tank, pressure vessel, piping di Kalimantan, Papua, Sulawesi & Timor-Leste.",
    siteName: "Migas Stell",
    type: "website",
    images: ["/images/hero-bg.png"],
  },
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
