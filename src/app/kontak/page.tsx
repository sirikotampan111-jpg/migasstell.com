"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  User,
  Globe,
  Building2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import FadeIn from "@/components/layout/FadeIn";
import SectionHeading from "@/components/layout/SectionHeading";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const regions = [
  {
    id: "kalimantan",
    name: "Kalimantan",
    primary: true,
    cities: "Balikpapan, Samarinda, Bontang, Tarakan, Kutai, Penajam",
    cx: 250,
    cy: 220,
    path: "M180,160 C190,140 220,130 260,140 C300,150 320,170 330,200 C340,230 330,260 310,280 C290,300 260,310 230,300 C200,290 180,260 170,230 C160,200 170,180 180,160Z",
  },
  {
    id: "papua",
    name: "Papua",
    primary: true,
    cities: "Sorong, Fakfak, Teluk Bintuni",
    cx: 480,
    cy: 210,
    path: "M440,140 C460,120 500,115 530,130 C555,145 570,175 565,210 C560,245 540,270 510,285 C480,300 450,295 430,275 C410,255 400,220 405,190 C410,160 425,150 440,140Z",
  },
  {
    id: "sulawesi",
    name: "Sulawesi",
    primary: true,
    cities: "Makassar, Morowali, Luwuk, Donggala",
    cx: 355,
    cy: 230,
    path: "M330,150 C345,140 360,145 365,165 C370,185 380,195 375,215 C370,235 360,250 345,260 C330,270 320,265 315,250 C310,235 305,220 310,200 C315,180 320,160 330,150Z",
  },
  {
    id: "timor-leste",
    name: "Timor-Leste",
    primary: true,
    cities: "Dili",
    cx: 510,
    cy: 340,
    path: "M490,330 C495,325 510,322 520,328 C530,334 535,345 530,355 C525,365 515,370 505,368 C495,366 488,358 487,348 C486,340 487,334 490,330Z",
  },
  {
    id: "sumatera",
    name: "Sumatera",
    primary: false,
    cities: "Pekanbaru, Dumai, Batam, Palembang",
    cx: 100,
    cy: 220,
    path: "M50,100 C65,90 95,85 120,95 C145,105 165,130 175,170 C185,210 185,250 175,290 C165,330 145,355 120,365 C95,375 65,365 50,340 C35,315 30,270 35,230 C40,190 40,150 45,120 C47,110 48,105 50,100Z",
  },
  {
    id: "jawa",
    name: "Jawa",
    primary: false,
    cities: "Surabaya, Cilacap, Merak",
    cx: 200,
    cy: 335,
    path: "M120,320 C140,310 180,308 220,312 C260,316 290,325 310,338 C325,348 330,360 320,370 C310,380 280,385 250,385 C220,385 180,383 150,375 C120,367 105,355 110,340 C112,330 115,324 120,320Z",
  },
  {
    id: "nusa-tenggara",
    name: "Nusa Tenggara",
    primary: false,
    cities: "Kupang",
    cx: 400,
    cy: 345,
    path: "M340,330 C355,322 385,318 415,322 C445,326 465,335 470,348 C475,361 460,372 435,375 C410,378 380,376 358,368 C336,360 330,348 332,338 C333,334 336,332 340,330Z",
  },
  {
    id: "maluku",
    name: "Maluku",
    primary: false,
    cities: "Ambon, Tual",
    cx: 470,
    cy: 270,
    path: "M440,255 C452,248 468,246 480,252 C492,258 498,270 494,282 C490,294 478,300 466,298 C454,296 444,288 440,276 C438,268 438,260 440,255Z",
  },
];

const faqItems = [
  {
    question: "Apa saja jenis tangki yang bisa difabrikasi oleh Migas Stell?",
    answer:
      "Migas Stell memfabrikasi berbagai jenis tangki penyimpanan untuk industri migas, termasuk oil storage tank, fuel tank, water tank, tangki penyimpanan bahan kimia, pressure vessel, dan separator. Kapasitas tangki yang kami tangani mulai dari ratusan liter hingga 50.000 KL, sesuai standar API 650, API 620, dan ASME Section VIII.",
  },
  {
    question: "Apakah Migas Stell melayani proyek di luar Kalimantan?",
    answer:
      "Ya, kami melayani proyek di seluruh Indonesia dan Timor-Leste. Wilayah utama kami meliputi Kalimantan (Balikpapan, Samarinda, Bontang, Tarakan), Papua (Sorong, Fakfak, Teluk Bintuni), Sulawesi (Makassar, Morowali, Luwuk, Donggala), dan Timor-Leste (Dili). Kami juga melayani proyek di Sumatera, Jawa, Nusa Tenggara, dan Maluku dengan dukungan logistik yang terkoordinasi.",
  },
  {
    question: "Standar apa yang digunakan dalam fabrikasi tangki?",
    answer:
      "Seluruh produk fabrikasi kami mengacu pada standar internasional dan nasional yang berlaku, antara lain API 650 (Welded Tanks for Oil Storage), API 620 (Design and Construction of Large Welded Low-Pressure Storage Tanks), ASME Section VIII (Pressure Vessels), ASME B31.3 (Process Piping), serta standar AWS untuk proses pengelasan. Kami juga mematuhi regulasi HSE dan persyaratan klien.",
  },
  {
    question: "Berapa lama proses fabrikasi tangki penyimpanan?",
    answer:
      "Durasi fabrikasi bergantung pada ukuran, kompleksitas, dan spesifikasi tangki. Tangki penyimpanan standar umumnya memerlukan waktu 2-4 bulan dari desain hingga selesai fabrikasi di workshop. Untuk proyek berskala besar atau spesifikasi khusus, waktu pengerjaan bisa lebih panjang. Kami memberikan estimasi jadwal detail pada tahap penawaran proyek.",
  },
  {
    question: "Apakah Migas Stell menyediakan layanan erection di lapangan?",
    answer:
      "Ya, kami menyediakan layanan erection dan instalasi tangki di lokasi proyek secara lengkap. Tim erection kami berpengalaman dalam pengelasan on-site, NDT testing, hydrotesting, pneumatic testing, dan commissioning. Kami dilengkapi dengan peralatan berat dan metode erection yang sesuai untuk memastikan instalasi yang aman dan berkualitas.",
  },
  {
    question: "Bagaimana cara mendapatkan penawaran proyek?",
    answer:
      "Anda dapat menghubungi tim kami melalui formulir kontak di halaman ini, mengirim email ke sales01@aweco.co.id, atau menelepon langsung di +62 343 858 458 / WhatsApp 08123 140 1985. Sertakan informasi tentang jenis tangki, kapasitas, material, lokasi proyek, dan timeline yang diharapkan. Tim kami akan merespons dalam 1-2 hari kerja dengan penawaran teknis dan komersial yang detail.",
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function KontakPage() {
  const [submitted, setSubmitted] = useState(false);
  const [activeRegion, setActiveRegion] = useState<string | null>(null);

  const handleRegionClick = (id: string) => {
    setActiveRegion((prev) => (prev === id ? null : id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  useEffect(() => {
    if (submitted) {
      const timer = setTimeout(() => setSubmitted(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [submitted]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* ========================= PAGE HEADER ========================= */}
        <section className="bg-slate-900 pt-28 pb-14 md:pb-18">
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
                    <span className="text-amber-400 font-medium">Kontak</span>
                  </li>
                </ol>
              </nav>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight max-w-4xl">
                Hubungi Tim{" "}
                <span className="text-amber-400">Migas Stell</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-3xl leading-relaxed">
                Konsultasikan kebutuhan fabrikasi tangki penyimpanan, pressure
                vessel, dan piping untuk proyek industri migas Anda. Tim kami
                siap membantu dari perencanaan hingga commissioning.
              </p>
            </FadeIn>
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
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-white opacity-5" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-18">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <FadeIn>
                <div className="max-w-2xl">
                  <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                    Butuh Pembuatan Tangki Migas untuk Proyek Anda?
                  </h2>
                  <p className="mt-3 text-base text-amber-100 leading-relaxed">
                    Kami melayani proyek fabrikasi tangki di Kalimantan, Papua,
                    Sulawesi, hingga Timor-Leste. Dapatkan penawaran teknis dan
                    komersial yang kompetitif untuk kebutuhan proyek Anda.
                  </p>
                </div>
              </FadeIn>
              <FadeIn delay={0.15}>
                <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                  <a href="#form-section">
                    <Button
                      size="lg"
                      className="bg-white text-amber-800 hover:bg-amber-50 font-semibold text-sm px-6 shadow-lg w-full sm:w-auto"
                    >
                      Minta Penawaran
                      <ChevronRight className="w-4 h-4 ml-1.5" />
                    </Button>
                  </a>
                  <a href="https://wa.me/6281231401985" target="_blank" rel="noopener noreferrer">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-2 border-white/40 text-white hover:bg-white/15 font-semibold text-sm px-6 w-full sm:w-auto"
                    >
                      <Phone className="w-4 h-4 mr-1.5" />
                      Hubungi Langsung
                    </Button>
                  </a>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ================ CONTACT FORM + INFO SIDEBAR ================ */}
        <section id="form-section" className="py-20 md:py-28 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Formulir Kontak"
              title="Kirim Permintaan Konsultasi"
              description="Isi formulir di bawah ini dan tim kami akan merespons dalam 1-2 hari kerja dengan penawaran yang sesuai kebutuhan proyek Anda."
            />

            <div className="grid lg:grid-cols-5 gap-8">
              {/* ---------- Contact Form (3 cols) ---------- */}
              <FadeIn className="lg:col-span-3">
                <Card className="bg-slate-800 border-slate-700">
                  <CardContent className="p-6 md:p-8">
                    {submitted ? (
                      <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-5">
                          <CheckCircle2 className="w-9 h-9 text-green-400" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">
                          Terima Kasih!
                        </h3>
                        <p className="text-slate-400 text-sm max-w-md leading-relaxed">
                          Permintaan konsultasi Anda telah kami terima. Tim kami
                          akan menghubungi Anda dalam 1-2 hari kerja untuk
                          mendiskusikan kebutuhan proyek Anda lebih lanjut.
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Row 1: Nama + Perusahaan */}
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1.5">
                              Nama Lengkap <span className="text-amber-500">*</span>
                            </label>
                            <Input
                              required
                              placeholder="Masukkan nama lengkap"
                              className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500/20"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1.5">
                              Perusahaan <span className="text-amber-500">*</span>
                            </label>
                            <Input
                              required
                              placeholder="Nama perusahaan"
                              className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500/20"
                            />
                          </div>
                        </div>

                        {/* Row 2: Email + Telepon */}
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1.5">
                              Email <span className="text-amber-500">*</span>
                            </label>
                            <Input
                              type="email"
                              required
                              placeholder="email@perusahaan.com"
                              className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500/20"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1.5">
                              No. Telepon
                            </label>
                            <Input
                              type="tel"
                              placeholder="+62 xxx xxxx xxxx"
                              className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500/20"
                            />
                          </div>
                        </div>

                        {/* Lokasi Proyek */}
                        <div>
                          <label className="block text-sm font-medium text-slate-300 mb-1.5">
                            Lokasi Proyek
                          </label>
                          <Input
                            placeholder="Contoh: Bontang, Kalimantan Timur"
                            className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500/20"
                          />
                        </div>

                        {/* Detail Kebutuhan */}
                        <div>
                          <label className="block text-sm font-medium text-slate-300 mb-1.5">
                            Detail Kebutuhan Proyek{" "}
                            <span className="text-amber-500">*</span>
                          </label>
                          <Textarea
                            required
                            rows={5}
                            placeholder="Jelaskan kebutuhan proyek Anda: jenis tangki, kapasitas, material, timeline, dan informasi relevan lainnya..."
                            className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500/20 resize-none"
                          />
                        </div>

                        {/* Submit */}
                        <Button
                          type="submit"
                          size="lg"
                          className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold text-base"
                        >
                          Kirim Permintaan Konsultasi
                          <ChevronRight className="w-4 h-4 ml-2" />
                        </Button>
                      </form>
                    )}
                  </CardContent>
                </Card>
              </FadeIn>

              {/* ---------- Contact Info Sidebar (2 cols) ---------- */}
              <div className="lg:col-span-2 space-y-5">
                {/* Card 1: Informasi Kontak */}
                <FadeIn delay={0.1}>
                  <Card className="border-slate-200 bg-white">
                    <CardHeader className="pb-4">
                      <CardTitle className="text-lg font-semibold text-slate-900">
                        Informasi Kontak
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
                          <Building2 className="w-4 h-4 text-amber-700" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-900">
                            Perusahaan
                          </p>
                          <p className="text-sm text-slate-500">
                            PT AWECO INDOSTEEL PERKASA
                          </p>
                        </div>
                      </div>
                      <Separator className="bg-slate-100" />
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
                          <User className="w-4 h-4 text-amber-700" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-900">
                            Sales Engineer
                          </p>
                          <p className="text-sm text-slate-500">
                            Agus Rochmad Mujiyanto
                          </p>
                        </div>
                      </div>
                      <Separator className="bg-slate-100" />
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
                          <MapPin className="w-4 h-4 text-amber-700" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-900">
                            Alamat
                          </p>
                          <p className="text-sm text-slate-500">
                            Raya Wonoayu 26C Gempol, Pasuruan 67155, East Java, Indonesia
                          </p>
                        </div>
                      </div>
                      <Separator className="bg-slate-100" />
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
                          <Phone className="w-4 h-4 text-amber-700" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-900">
                            Telepon
                          </p>
                          <div className="text-sm space-y-0.5">
                            <div>
                              <a href="tel:+62343858458" className="text-amber-700 hover:text-amber-800 transition-colors">
                                +62 343 858 458
                              </a>
                              <span className="text-slate-300 mx-1.5">|</span>
                              <a href="https://wa.me/6281231401985" target="_blank" rel="noopener noreferrer" className="text-amber-700 hover:text-amber-800 transition-colors">
                                08123 140 1985 (WhatsApp)
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <Separator className="bg-slate-100" />
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
                          <Mail className="w-4 h-4 text-amber-700" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-900">
                            Email
                          </p>
                          <a href="mailto:sales01@aweco.co.id" className="text-sm text-amber-700 hover:text-amber-800 transition-colors">
                            sales01@aweco.co.id
                          </a>
                        </div>
                      </div>
                      <Separator className="bg-slate-100" />
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
                          <Globe className="w-4 h-4 text-amber-700" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-900">
                            Website
                          </p>
                          <a href="https://www.aweco.co.id" target="_blank" rel="noopener noreferrer" className="text-sm text-amber-700 hover:text-amber-800 transition-colors">
                            www.aweco.co.id
                          </a>
                        </div>
                      </div>
                      <Separator className="bg-slate-100" />
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
                          <Clock className="w-4 h-4 text-amber-700" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-900">
                            Jam Operasional
                          </p>
                          <p className="text-sm text-slate-500">
                            Senin – Jumat, 08:00 – 17:00 WIB
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </FadeIn>

                {/* Card 2: Wilayah Utama */}
                <FadeIn delay={0.15}>
                  <Card className="border-slate-200 bg-white">
                    <CardHeader className="pb-4">
                      <CardTitle className="text-lg font-semibold text-slate-900">
                        Wilayah Utama
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {["Kalimantan", "Papua", "Sulawesi", "Timor-Leste", "Sumatera", "Jawa"].map(
                          (w) => (
                            <Badge
                              key={w}
                              variant="secondary"
                              className="text-xs font-medium bg-amber-100 text-amber-800 hover:bg-amber-100"
                            >
                              {w}
                            </Badge>
                          )
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </FadeIn>

                {/* Card 3: Konsultasi Gratis */}
                <FadeIn delay={0.2}>
                  <Card className="border-0 bg-gradient-to-br from-amber-600 via-amber-700 to-amber-800 text-white">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center mb-4">
                        <Phone className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-lg font-semibold mb-2">
                        Konsultasi Gratis
                      </h3>
                      <p className="text-sm text-amber-100 leading-relaxed mb-5">
                        Dapatkan konsultasi teknis gratis untuk kebutuhan fabrikasi
                        tangki proyek Anda. Tim engineering kami siap membantu
                        menganalisis spesifikasi dan memberikan rekomendasi terbaik.
                      </p>
                      <a href="https://wa.me/6281231401985" target="_blank" rel="noopener noreferrer">
                        <Button className="w-full bg-white text-amber-800 hover:bg-amber-50 font-semibold">
                          <Phone className="w-4 h-4 mr-2" />
                          WhatsApp: 08123 140 1985
                        </Button>
                      </a>
                    </CardContent>
                  </Card>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* ================ REGIONAL COVERAGE MAP ================ */}
        <section className="py-20 md:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Jangkauan Wilayah"
              title="Melayani Proyek di Seluruh Indonesia & Timor-Leste"
              description="Klik pada peta atau daftar wilayah untuk melihat detail area layanan kami di setiap region."
            />

            <div className="grid lg:grid-cols-2 gap-8 items-start">
              {/* SVG Map */}
              <FadeIn>
                <Card className="border-slate-200 rounded-2xl overflow-hidden">
                  <CardContent className="p-4 md:p-6">
                    <svg
                      viewBox="0 0 600 400"
                      className="w-full h-auto"
                      role="img"
                      aria-label="Peta jangkauan wilayah layanan Migas Stell"
                    >
                      {/* Ocean background */}
                      <rect width="600" height="400" fill="#f8fafc" rx="12" />

                      {/* Grid lines (subtle) */}
                      {[
                        100, 200, 300,
                      ].map((y) => (
                        <line
                          key={`h-${y}`}
                          x1="0"
                          y1={y}
                          x2="600"
                          y2={y}
                          stroke="#e2e8f0"
                          strokeWidth="0.5"
                          strokeDasharray="4 4"
                        />
                      ))}
                      {[150, 300, 450].map((x) => (
                        <line
                          key={`v-${x}`}
                          x1={x}
                          y1="0"
                          x2={x}
                          y2="400"
                          stroke="#e2e8f0"
                          strokeWidth="0.5"
                          strokeDasharray="4 4"
                        />
                      ))}

                      {/* Island shapes */}
                      {regions.map((r) => {
                        const isActive = activeRegion === r.id;
                        const fill = isActive
                          ? "#d97706"
                          : r.primary
                          ? "#f59e0b"
                          : "#cbd5e1";
                        const stroke = isActive ? "#b45309" : r.primary ? "#d97706" : "#94a3b8";
                        return (
                          <g key={r.id}>
                            {/* Pulsing highlight for primary regions */}
                            {r.primary && (
                              <circle
                                cx={r.cx}
                                cy={r.cy}
                                r="20"
                                fill={isActive ? "#fbbf24" : "#f59e0b"}
                                opacity="0.15"
                              >
                                <animate
                                  attributeName="r"
                                  values="15;30;15"
                                  dur="3s"
                                  repeatCount="indefinite"
                                />
                                <animate
                                  attributeName="opacity"
                                  values="0.2;0.05;0.2"
                                  dur="3s"
                                  repeatCount="indefinite"
                                />
                              </circle>
                            )}
                            <path
                              d={r.path}
                              fill={fill}
                              stroke={stroke}
                              strokeWidth={isActive ? "2.5" : "1.5"}
                              className="cursor-pointer transition-all duration-300"
                              onClick={() => handleRegionClick(r.id)}
                              style={{
                                transformOrigin: `${r.cx}px ${r.cy}px`,
                              }}
                            />
                            {/* Region label */}
                            <text
                              x={r.cx}
                              y={r.cy}
                              textAnchor="middle"
                              dominantBaseline="central"
                              className="cursor-pointer select-none"
                              fill={isActive ? "#ffffff" : r.primary ? "#78350f" : "#475569"}
                              fontSize={r.id === "timor-leste" || r.id === "maluku" ? "8" : "10"}
                              fontWeight="600"
                              onClick={() => handleRegionClick(r.id)}
                            >
                              {r.name}
                            </text>
                          </g>
                        );
                      })}

                      {/* Compass */}
                      <g transform="translate(555, 45)">
                        <circle r="18" fill="white" stroke="#e2e8f0" strokeWidth="1" />
                        <text
                          x="0"
                          y="-6"
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="700"
                          fill="#d97706"
                        >
                          N
                        </text>
                        <line
                          x1="0"
                          y1="-2"
                          x2="0"
                          y2="8"
                          stroke="#cbd5e1"
                          strokeWidth="1.5"
                        />
                      </g>
                    </svg>

                    {/* Legend */}
                    <div className="flex items-center justify-center gap-6 mt-4 text-xs text-slate-500">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-sm bg-amber-500" />
                        Wilayah Utama
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-sm bg-slate-300" />
                        Wilayah Lainnya
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>

              {/* Region List Cards */}
              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1 custom-scrollbar">
                {regions.map((r, i) => {
                  const isActive = activeRegion === r.id;
                  return (
                    <FadeIn key={r.id} delay={i * 0.05}>
                      <button
                        type="button"
                        onClick={() => handleRegionClick(r.id)}
                        className={`w-full text-left rounded-xl border p-4 transition-all duration-200 ${
                          isActive
                            ? r.primary
                              ? "border-amber-400 bg-amber-50 shadow-md"
                              : "border-slate-400 bg-slate-50 shadow-md"
                            : "border-slate-200 bg-white hover:border-amber-300 hover:shadow-sm"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                                r.primary
                                  ? isActive
                                    ? "bg-amber-500"
                                    : "bg-amber-100"
                                  : isActive
                                  ? "bg-slate-400"
                                  : "bg-slate-100"
                              }`}
                            >
                              <MapPin
                                className={`w-4 h-4 ${
                                  r.primary
                                    ? isActive
                                      ? "text-white"
                                      : "text-amber-700"
                                    : isActive
                                    ? "text-white"
                                    : "text-slate-500"
                                }`}
                              />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span
                                  className={`text-sm font-semibold ${
                                    isActive
                                      ? "text-slate-900"
                                      : "text-slate-800"
                                  }`}
                                >
                                  {r.name}
                                </span>
                                {r.primary && (
                                  <Badge className="text-[10px] font-semibold bg-amber-100 text-amber-700 hover:bg-amber-100 px-1.5 py-0">
                                    Utama
                                  </Badge>
                                )}
                              </div>
                              <p className="text-xs text-slate-500 mt-0.5">
                                {r.cities}
                              </p>
                            </div>
                          </div>
                        </div>
                      </button>
                    </FadeIn>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ========================= FAQ SECTION ========================== */}
        <section className="py-20 md:py-28 bg-slate-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="FAQ"
              title="Pertanyaan yang Sering Diajukan"
              description="Temukan jawaban atas pertanyaan umum tentang layanan fabrikasi tangki migas kami."
            />

            <FadeIn>
              <Accordion
                type="single"
                collapsible
                className="space-y-3"
              >
                {faqItems.map((item, i) => (
                  <AccordionItem
                    key={i}
                    value={`faq-${i}`}
                    className="bg-white rounded-xl border border-slate-200 px-6 shadow-sm data-[state=open]:shadow-md transition-shadow"
                  >
                    <AccordionTrigger className="text-sm sm:text-base font-semibold text-slate-800 hover:text-amber-700 hover:no-underline py-5">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-slate-600 leading-relaxed">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </FadeIn>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
