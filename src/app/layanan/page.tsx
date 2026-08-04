"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Fuel,
  Shield,
  Pipette,
  Factory,
  Truck,
  Cog,
  Droplets,
  Flame,
  ChevronRight,
  Phone,
  MapPin,
  ClipboardCheck,
  Ruler,
  Hammer,
  Package,
  Wrench,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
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
    icon: Fuel,
    title: "Fabrikasi Tangki Penyimpanan",
    description:
      "Pembuatan tangki penyimpanan untuk minyak mentah, bahan bakar, dan air dengan kapasitas hingga 50.000 KL. Semua produk difabrikasi sesuai standar API 650 dan API 620 dengan material berkualitas tinggi.",
    tags: ["Oil Storage Tank", "Fuel Tank", "Water Tank"],
  },
  {
    icon: Shield,
    title: "Pressure Vessel",
    description:
      "Fabrikasi pressure vessel untuk operasi bertekanan tinggi dan suhu ekstrem, memenuhi persyaratan ASME Section VIII. Mencakup separator, heat exchanger, dan reactor vessel.",
    tags: ["ASME Sec. VIII", "Separator", "Heat Exchanger"],
  },
  {
    icon: Pipette,
    title: "Piping Fabrication & Installation",
    description:
      "Fabrikasi dan instalasi sistem perpipaan proses untuk sektor migas, LNG, dan petrokimia. Material carbon steel, stainless steel, dan alloy khusus sesuai ASME B31.3.",
    tags: ["Process Piping", "ASME B31.3", "Utility Piping"],
  },
  {
    icon: Factory,
    title: "Erection Tank & Struktur Baja",
    description:
      "Jasa erection dan instalasi tangki di lokasi proyek termasuk pengelasan on-site, NDT testing, dan hydrotesting. Tersedia juga konstruksi struktur baja pendukung.",
    tags: ["Tank Erection", "Steel Structure", "NDT Testing"],
  },
  {
    icon: Truck,
    title: "Pengiriman Material & Logistik",
    description:
      "Layanan pengiriman material fabrikasi ke seluruh lokasi proyek di Indonesia. Dilengkapi dengan perencanaan logistik, packing khusus, dan dokumentasi pengiriman lengkap.",
    tags: ["Kalimantan", "Papua", "Sulawesi"],
  },
  {
    icon: Cog,
    title: "Dukungan Proyek EPC",
    description:
      "Engineering support untuk proyek EPC termasuk review desain, commissioning, dan handover. Tim kami siap terintegrasi dengan kontraktor utama untuk memastikan kelancaran proyek.",
    tags: ["EPC Support", "Commissioning", "Engineering"],
  },
];

const industries = [
  { icon: Droplets, label: "Migas & Oil & Gas" },
  { icon: Flame, label: "LNG & Gas Alam" },
  { icon: Pipette, label: "Petrokimia" },
  { icon: Factory, label: "Refinery" },
  { icon: Zap, label: "Energi & Power Plant" },
  { icon: Cog, label: "Manufaktur & Industri Berat" },
];

const processSteps = [
  {
    step: "01",
    title: "Konsultasi & Survey",
    description:
      "Diskusi kebutuhan proyek, survey lokasi, dan analisis teknis awal untuk memahami spesifikasi dan persyaratan khusus klien.",
    icon: ClipboardCheck,
  },
  {
    step: "02",
    title: "Engineering & Desain",
    description:
      "Pembuatan desain rekayasa detail, perhitungan struktur, dan drawing fabrikasi sesuai standar API 650, ASME, dan regulasi berlaku.",
    icon: Ruler,
  },
  {
    step: "03",
    title: "Fabrikasi Workshop",
    description:
      "Proses fabrikasi di workshop dengan pengelasan berkualitas, inspeksi in-process, dan quality control ketat sesuai prosedur HSE.",
    icon: Hammer,
  },
  {
    step: "04",
    title: "Pengiriman Material",
    description:
      "Packaging, loading, dan pengiriman material ke lokasi proyek dengan dokumentasi lengkap dan jadwal pengiriman yang terkoordinasi.",
    icon: Package,
  },
  {
    step: "05",
    title: "Erection & Instalasi",
    description:
      "Pemasangan dan assembly di lokasi proyek oleh tim erection berpengalaman dengan peralatan dan metode yang tepat.",
    icon: Wrench,
  },
  {
    step: "06",
    title: "Testing & Commissioning",
    description:
      "Pelaksanaan NDT, hydrotesting, pneumatic testing, dan commissioning untuk memastikan kualitas, keselamatan, dan kesiapan operasional.",
    icon: Zap,
  },
];

const projects = [
  {
    title: "Storage Tank 5000 KL",
    location: "Bontang, Kaltim",
    sector: "LNG",
  },
  {
    title: "Pressure Vessel Petrokimia",
    location: "Balikpapan",
    sector: "Petrokimia",
  },
  {
    title: "Piping Offshore Support",
    location: "Sorong, Papua Barat",
    sector: "Migas Offshore",
  },
  {
    title: "Fuel Tank Farm Power Plant",
    location: "Morowali, Sulawesi Tengah",
    sector: "Energi",
  },
  {
    title: "Tangki Penyimpanan Refinery",
    location: "Balikpapan",
    sector: "Refinery",
  },
  {
    title: "EPC Support Tangki Air",
    location: "Dili, Timor-Leste",
    sector: "Infrastruktur",
  },
];

const galleryPhotos = [
  {
    src: "/images/IMG-20260804-WA0006.jpg",
    alt: "Fabrikasi tangki penyimpanan di workshop Migas Stell",
    caption: "Fabrikasi Tangki Penyimpanan",
  },
  {
    src: "/images/IMG-20260804-WA0008.jpg",
    alt: "Proses pengelasan tangki industri",
    caption: "Proses Pengelasan",
  },
  {
    src: "/images/IMG-20260804-WA0009.jpg",
    alt: "Tangki BBM dalam proses fabrikasi",
    caption: "Tangki BBM",
  },
  {
    src: "/images/IMG-20260804-WA0010.jpg",
    alt: "Pekerjaan erection tangki di lapangan proyek",
    caption: "Erection Tangki",
  },
  {
    src: "/images/IMG-20260804-WA0011.jpg",
    alt: "Skid tank fabrikasi siap kirim",
    caption: "Skid Tank",
  },
  {
    src: "/images/IMG-20260804-WA0012.jpg",
    alt: "Tangki solar industri dalam pengerjaan",
    caption: "Tangki Solar Industri",
  },
  {
    src: "/images/IMG-20260804-WA0013.jpg",
    alt: "Detail pengelasan dan finishing tangki",
    caption: "Detail Pengelasan",
  },
  {
    src: "/images/IMG-20260804-WA0014.jpg",
    alt: "Tangki pendam dan tangki volume kecil",
    caption: "Tangki Pendam",
  },
  {
    src: "/images/IMG-20260804-WA0015.jpg",
    alt: "Pressure vessel fabrikasi workshop",
    caption: "Pressure Vessel",
  },
  {
    src: "/images/IMG-20260804-WA0016.jpg",
    alt: "Instalasi piping dan tangki di lokasi proyek",
    caption: "Instalasi Proyek",
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function LayananPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* ========================= PAGE HEADER ========================= */}
        <section className="bg-slate-900 pt-24 pb-14 md:pb-18">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <FadeIn>
              <nav aria-label="Breadcrumb" className="mb-6">
                <ol className="flex items-center gap-2 text-sm">
                  <li>
                    <Link
                      href="/"
                      className="text-slate-400 hover:text-amber-400 transition-colors"
                    >
                      Beranda
                    </Link>
                  </li>
                  <li>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                  </li>
                  <li>
                    <span className="text-amber-400 font-medium">Layanan</span>
                  </li>
                </ol>
              </nav>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight max-w-4xl">
                Layanan Fabrikasi Tangki Migas &amp;{" "}
                <span className="text-amber-400">Infrastruktur Industri</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-3xl leading-relaxed">
                Solusi fabrikasi terpadu dari desain rekayasa, fabrikasi di
                workshop, pengiriman, hingga erection dan commissioning di
                lokasi proyek — untuk mendukung operasional industri migas,
                LNG, petrokimia, dan energi Anda.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ===================== DETAILED SERVICES ===================== */}
        <section className="py-20 md:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Layanan Kami"
              title="Layanan Fabrikasi Lengkap untuk Industri Anda"
              description="Enam pilar layanan yang mencakup seluruh siklus proyek fabrikasi tangki dan komponen industri migas, dari perencanaan hingga commissioning."
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((s, i) => (
                <FadeIn key={s.title} delay={i * 0.08}>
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
                      <p className="text-sm text-slate-500 leading-relaxed mb-4">
                        {s.description}
                      </p>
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
          </div>
        </section>

        {/* ===================== GALLERY PHOTOS ====================== */}
        <section className="py-20 md:py-28 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Dokumentasi Proyek"
              title="Galeri Foto Fabrikasi & Pemasangan"
              description="Dokumentasi proses fabrikasi tangki, pengelasan, erection, dan instalasi di workshop serta lapangan proyek kami."
            />

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
              {galleryPhotos.map((photo, i) => (
                <FadeIn key={photo.src} delay={i * 0.05}>
                  <div className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <p className="text-xs font-semibold text-white leading-tight">
                        {photo.caption}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== INDUSTRIES SERVED ====================== */}
        <section className="bg-white py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Industri yang Kami Layani"
              title="Solusi untuk Berbagai Sektor Industri"
              description="Pengalaman kami mencakup berbagai sektor industri yang membutuhkan fabrikasi tangki, pressure vessel, dan sistem perpipaan berkualitas tinggi."
            />

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
              {industries.map((item, i) => (
                <FadeIn key={item.label} delay={i * 0.07}>
                  <Card className="h-full border-slate-200 hover:border-amber-300 hover:shadow-md transition-all duration-300 group bg-white">
                    <CardContent className="pt-6 pb-6 flex flex-col items-center text-center gap-3">
                      <div className="w-14 h-14 rounded-xl bg-amber-100 flex items-center justify-center group-hover:bg-amber-200 transition-colors">
                        <item.icon className="w-6 h-6 text-amber-700" />
                      </div>
                      <span className="text-sm font-semibold text-slate-800 leading-snug">
                        {item.label}
                      </span>
                    </CardContent>
                  </Card>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== PROCESS STEPS ========================= */}
        <section className="py-20 md:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Proses Kerja"
              title="Alur Kerja Fabrikasi Kami"
              description="Setiap proyek kami jalankan melalui enam tahapan terstruktur yang menjamin kualitas, ketepatan waktu, dan kepatuhan terhadap standar keselamatan."
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {processSteps.map((ps, i) => (
                <FadeIn key={ps.step} delay={i * 0.08}>
                  <Card className="h-full border-slate-200 hover:border-amber-300 hover:shadow-lg transition-all duration-300 group relative overflow-hidden">
                    {/* Step number watermark */}
                    <span className="absolute top-4 right-4 text-5xl font-extrabold text-amber-100 group-hover:text-amber-200 transition-colors select-none leading-none">
                      {ps.step}
                    </span>
                    <CardHeader className="pb-3 relative z-10">
                      <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center mb-3 group-hover:bg-amber-200 transition-colors">
                        <ps.icon className="w-6 h-6 text-amber-700" />
                      </div>
                      <CardTitle className="text-lg font-semibold text-slate-900 leading-snug">
                        {ps.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="relative z-10">
                      <p className="text-sm text-slate-500 leading-relaxed">
                        {ps.description}
                      </p>
                    </CardContent>
                  </Card>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== PROJECTS PORTFOLIO ===================== */}
        <section className="bg-slate-50 py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Portofolio Proyek"
              title="Proyek yang Telah Kami Kerjakan"
              description="Beberapa proyek yang telah berhasil kami selesaikan di berbagai lokasi strategis industri migas di Indonesia dan Timor-Leste."
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((p, i) => (
                <FadeIn key={p.title} delay={i * 0.08}>
                  <Card className="h-full border-slate-200 hover:border-amber-300 hover:shadow-lg transition-all duration-300 group">
                    <CardHeader className="pb-3">
                      <Badge
                        variant="secondary"
                        className="mb-3 w-fit text-[11px] font-semibold bg-amber-100 text-amber-800 hover:bg-amber-100"
                      >
                        {p.sector}
                      </Badge>
                      <CardTitle className="text-lg font-semibold text-slate-900 leading-snug">
                        {p.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-1.5 text-sm text-slate-500">
                        <MapPin className="w-3.5 h-3.5 text-amber-600" />
                        <span>{p.location}</span>
                      </div>
                    </CardContent>
                  </Card>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ========================= CTA BANNER ========================== */}
        <section className="relative overflow-hidden bg-gradient-to-br from-amber-600 via-amber-700 to-amber-800">
          <div
            className="absolute inset-0 opacity-10"
            aria-hidden="true"
          >
            <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white" />
            <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-white" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 text-center">
            <FadeIn>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight max-w-3xl mx-auto">
                Butuh Layanan Fabrikasi Tangki untuk Proyek Anda?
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
                    Konsultasi Gratis
                    <Phone className="w-4 h-4 ml-2" />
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
