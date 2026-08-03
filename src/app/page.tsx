"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Shield,
  Factory,
  Wrench,
  Fuel,
  Pipette,
  HardHat,
  Truck,
  Target,
  Award,
  Clock,
  Users,
  Droplets,
  Flame,
  Cog,
  ChevronRight,
  Phone,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import FadeIn from "@/components/layout/FadeIn";
import SectionHeading from "@/components/layout/SectionHeading";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const services = [
  {
    icon: Droplets,
    title: "Fabrikasi Tangki Penyimpanan",
    description:
      "Pembuatan tangki penyimpanan (oil storage tank, fuel tank) dengan kapasitas hingga 50.000 KL sesuai standar API 650 dan desain khusus sesuai kebutuhan proyek.",
    tags: ["API 650", "Fuel Tank", "Oil Storage"],
  },
  {
    icon: Cog,
    title: "Pressure Vessel",
    description:
      "Fabrikasi pressure vessel untuk operasi bertekanan tinggi dan suhu ekstrem, memenuhi persyaratan ASME Boiler & Pressure Vessel Code (BPVC).",
    tags: ["ASME", "BPVC", "High Pressure"],
  },
  {
    icon: Wrench,
    title: "Piping Fabrication",
    description:
      "Fabrikasi dan instalasi sistem perpipaan proses untuk sektor migas, LNG, dan petrokimia dengan material carbon steel, stainless steel, dan alloy khusus.",
    tags: ["Process Piping", "CS/SS", "Alloy"],
  },
  {
    icon: HardHat,
    title: "Erection Tank",
    description:
      "Jasa erection dan instalasi tangki di lokasi proyek, termasuk pengelasan, testing (hydrotest, NDT), serta commissioning untuk memastikan kualitas dan keselamatan.",
    tags: ["Erection", "Hydrotest", "NDT"],
  },
];

const industries = [
  { icon: Droplets, label: "Migas & Oil & Gas" },
  { icon: Flame, label: "LNG & Gas Alam" },
  { icon: Pipette, label: "Petrokimia" },
  { icon: Factory, label: "Refinery" },
  { icon: Cog, label: "Energi & Power Plant" },
  { icon: Truck, label: "Manufaktur & Industri Berat" },
];

const strengths = [
  {
    icon: Shield,
    title: "Standar Internasional",
    description:
      "Seluruh produk difabrikasi sesuai standar API 650, ASME, dan regulasi HSE internasional untuk menjamin kualitas dan keselamatan.",
  },
  {
    icon: Award,
    title: "Tim Bersertifikat",
    description:
      "Welder dan inspektor bersertifikat AWS, ASNT, dan API Inspector dengan pengalaman langsung di proyek-proyek migas besar.",
  },
  {
    icon: Truck,
    title: "Jangkauan Nasional",
    description:
      "Melayani proyek di Kalimantan, Papua, Sulawesi, Timor-Leste, serta wilayah industri strategis di seluruh Indonesia.",
  },
  {
    icon: Target,
    title: "Layanan End-to-End",
    description:
      "Dari desain rekayasa, fabrikasi, pengiriman, hingga erection dan commissioning — satu mitra untuk seluruh siklus proyek Anda.",
  },
];

const stats = [
  { value: "150+", label: "Proyek" },
  { value: "10+", label: "Tahun" },
  { value: "8", label: "Wilayah" },
  { value: "50+", label: "Klien" },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Beranda() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* ============================== HERO ============================== */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/images/hero-bg.png')" }}
            aria-hidden="true"
          />

          {/* Overlay */}
          <div className="hero-overlay absolute inset-0" aria-hidden="true" />

          {/* Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
            <FadeIn>
              <Badge className="mb-6 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest bg-white/10 text-amber-300 border-amber-500/30 hover:bg-white/10">
                Kontraktor Fabrikasi Tangki Migas Terpercaya
              </Badge>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight max-w-4xl mx-auto">
                Pembuatan Tangki Migas untuk Proyek Industri di{" "}
                <span className="text-amber-400">
                  Kalimantan, Papua, Sulawesi &amp; Timor-Leste
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                Migas Stell menyediakan layanan fabrikasi tangki penyimpanan, oil
                storage tank, fuel tank, pressure vessel, dan piping untuk sektor
                migas, LNG, petrokimia, refinery, serta energi dengan standar
                internasional dan pengalaman lebih dari satu dekade.
              </p>
            </FadeIn>

            {/* Buttons */}
            <FadeIn delay={0.3}>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/kontak">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white font-semibold text-base px-8 py-6"
                  >
                    Konsultasi Proyek
                    <Phone className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/layanan">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10 hover:text-white font-semibold text-base px-8 py-6"
                  >
                    Lihat Layanan
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </FadeIn>

            {/* Trust indicators */}
            <FadeIn delay={0.4}>
              <div className="mt-14 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <Shield className="w-5 h-5 text-amber-400" />
                  <span>Standar API 650/ASME</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <HardHat className="w-5 h-5 text-amber-400" />
                  <span>Safety First</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <Clock className="w-5 h-5 text-amber-400" />
                  <span>Berpengalaman 10+ Tahun</span>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: [0, 10, 0] }}
            transition={{
              opacity: { delay: 1.2, duration: 0.6 },
              y: { delay: 1.2, duration: 1.8, repeat: Infinity, ease: "easeInOut" },
            }}
            aria-hidden="true"
          >
            <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center pt-2">
              <div className="w-1.5 h-2.5 rounded-full bg-amber-400" />
            </div>
          </motion.div>
        </section>

        {/* ======================== SERVICES OVERVIEW ======================== */}
        <section className="py-20 md:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Layanan Kami"
              title="Solusi Fabrikasi Tangki & Piping Terpadu"
              description="Kami menghadirkan layanan fabrikasi tangki dan komponen industri migas dengan standar kualitas tertinggi untuk mendukung operasional proyek Anda."
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((s, i) => (
                <FadeIn key={s.title} delay={i * 0.1}>
                  <Card className="h-full border-slate-200 hover:border-amber-300 hover:shadow-lg transition-all duration-300 group">
                    <CardHeader className="pb-3">
                      <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center mb-3 group-hover:bg-amber-200 transition-colors">
                        <s.icon className="w-6 h-6 text-amber-700" />
                      </div>
                      <CardTitle className="text-lg font-semibold text-slate-900 leading-snug">
                        {s.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-sm text-slate-500 leading-relaxed mb-4">
                        {s.description}
                      </CardDescription>
                      <div className="flex flex-wrap gap-1.5">
                        {s.tags.map((t) => (
                          <Badge
                            key={t}
                            variant="secondary"
                            className="text-[11px] font-medium bg-slate-100 text-slate-600 hover:bg-slate-100"
                          >
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.4} className="text-center mt-10">
              <Link href="/layanan">
                <Button
                  variant="outline"
                  className="border-amber-600 text-amber-700 hover:bg-amber-50 hover:text-amber-700 font-semibold"
                >
                  Lihat Seluruh Layanan
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </FadeIn>
          </div>
        </section>

        {/* ========================= INDUSTRIES BAR ========================= */}
        <section className="bg-slate-900 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
              {industries.map((item, i) => (
                <FadeIn key={item.label} delay={i * 0.07}>
                  <div className="flex flex-col items-center text-center gap-3 group">
                    <div className="w-14 h-14 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center group-hover:bg-amber-600 group-hover:border-amber-600 transition-colors">
                      <item.icon className="w-6 h-6 text-slate-400 group-hover:text-white transition-colors" />
                    </div>
                    <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
                      {item.label}
                    </span>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ======================= WHY CHOOSE US ========================== */}
        <section className="py-20 md:py-28 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Mengapa Migas Stell"
              title="Keunggulan yang Membedakan Kami"
              description="Lebih dari satu dekade melayani proyek-proyek industri migas terbesar di Indonesia dengan dedikasi terhadap kualitas dan keselamatan."
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {strengths.map((s, i) => (
                <FadeIn key={s.title} delay={i * 0.1}>
                  <Card className="h-full border-slate-200 hover:border-amber-300 hover:shadow-lg transition-all duration-300 group bg-white">
                    <CardHeader className="pb-3">
                      <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center mb-3 group-hover:bg-amber-200 transition-colors">
                        <s.icon className="w-6 h-6 text-amber-700" />
                      </div>
                      <CardTitle className="text-lg font-semibold text-slate-900">
                        {s.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-slate-500 leading-relaxed">
                        {s.description}
                      </p>
                    </CardContent>
                  </Card>
                </FadeIn>
              ))}
            </div>

            {/* Stats bar */}
            <FadeIn delay={0.4} className="mt-16">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-slate-900 rounded-2xl p-8 md:p-10">
                {stats.map((s) => (
                  <div key={s.label} className="text-center">
                    <p className="text-3xl md:text-4xl font-extrabold text-amber-400">
                      {s.value}
                    </p>
                    <p className="mt-1 text-sm text-slate-400 font-medium">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* =========================== CTA BANNER =========================== */}
        <section className="relative overflow-hidden bg-gradient-to-br from-amber-600 via-amber-700 to-amber-800">
          {/* Decorative elements */}
          <div className="absolute inset-0 opacity-10" aria-hidden="true">
            <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white" />
            <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-white" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 text-center">
            <FadeIn>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight max-w-3xl mx-auto">
                Siap Membantu Proyek Industri Migas Anda di Kalimantan, Papua, Sulawesi &amp; Timor-Leste
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="mt-4 text-base sm:text-lg text-amber-100 max-w-2xl mx-auto leading-relaxed">
                Hubungi tim kami untuk konsultasi teknis, penawaran harga, dan
                diskusi kebutuhan fabrikasi tangki dan piping proyek Anda.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="mt-8">
                <Link href="/kontak">
                  <Button
                    size="lg"
                    className="bg-white text-amber-800 hover:bg-amber-50 font-semibold text-base px-8 py-6 shadow-lg"
                  >
                    Minta Penawaran
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
