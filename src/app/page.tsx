
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Shield,
  Factory,
  Wrench,
  Pipette,
  HardHat,
  Truck,
  Droplets,
  Flame,
  Cog,
  ChevronRight,
  Phone,
  Settings,
  ClipboardCheck,
  Building2,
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

/* =========================================================
   SERVICES
========================================================= */

const services = [
  {
    icon: Droplets,
    title: "Fabrikasi Tangki Penyimpanan",
    description:
      "Jasa pembuatan dan fabrikasi tangki penyimpanan untuk kebutuhan BBM, minyak, bahan bakar, dan cairan industri. Solusi disesuaikan dengan kapasitas, material, desain, serta kebutuhan operasional proyek.",
    tags: ["Storage Tank", "Fuel Tank", "Oil Tank"],
  },
  {
    icon: Cog,
    title: "Pressure Vessel",
    description:
      "Fabrikasi bejana tekan untuk kebutuhan proses industri, sektor minyak dan gas, serta petrokimia. Pengerjaan mengikuti spesifikasi teknis dan standar desain yang disepakati dalam proyek.",
    tags: ["Pressure Vessel", "Industrial", "ASME*"],
  },
  {
    icon: Wrench,
    title: "Piping Fabrication",
    description:
      "Pekerjaan fabrikasi sistem perpipaan industri untuk kebutuhan proses, distribusi fluida, dan instalasi fasilitas industri dengan penyesuaian material serta spesifikasi proyek.",
    tags: ["Process Piping", "Carbon Steel", "Stainless Steel"],
  },
  {
    icon: HardHat,
    title: "Tank Erection & Installation",
    description:
      "Pekerjaan erection dan instalasi tangki di lokasi proyek, termasuk koordinasi pekerjaan lapangan, pemeriksaan hasil pekerjaan, serta pengujian sesuai ruang lingkup dan persyaratan proyek.",
    tags: ["Tank Erection", "Installation", "Inspection"],
  },
];

const industries = [
  { icon: Droplets, label: "Minyak dan Gas" },
  { icon: Flame, label: "LNG dan Gas Alam" },
  { icon: Pipette, label: "Petrokimia" },
  { icon: Factory, label: "Refinery" },
  { icon: Cog, label: "Energi dan Power Plant" },
  { icon: Truck, label: "Manufaktur Industri" },
];

/* =========================================================
   COMPANY STRENGTHS
========================================================= */

const strengths = [
  {
    icon: Shield,
    title: "Berorientasi pada Kualitas",
    description:
      "Setiap pekerjaan memperhatikan spesifikasi teknis, kualitas material, proses fabrikasi, dan pemeriksaan hasil sesuai persyaratan proyek.",
  },
  {
    icon: ClipboardCheck,
    title: "Mengutamakan Keselamatan",
    description:
      "Pelaksanaan pekerjaan memperhatikan prosedur keselamatan kerja, pengendalian risiko, dan persyaratan HSE yang berlaku di lokasi proyek.",
  },
  {
    icon: Truck,
    title: "Jangkauan Pekerjaan",
    description:
      "Mendukung kebutuhan proyek industri di berbagai wilayah Indonesia, termasuk Kalimantan, Papua, Sulawesi, dan wilayah lainnya sesuai kesepakatan proyek.",
  },
  {
    icon: Settings,
    title: "Solusi Sesuai Kebutuhan",
    description:
      "Pekerjaan dapat disesuaikan dengan kebutuhan kapasitas, spesifikasi material, desain, kondisi lapangan, serta ruang lingkup pekerjaan pelanggan.",
  },
];

/* =========================================================
   PROJECT CAPABILITIES
========================================================= */

const capabilities = [
  {
    icon: Building2,
    title: "Perencanaan Pekerjaan",
    description:
      "Penyesuaian kebutuhan teknis dan ruang lingkup pekerjaan berdasarkan spesifikasi proyek.",
  },
  {
    icon: Factory,
    title: "Proses Fabrikasi",
    description:
      "Pengerjaan komponen dan peralatan industri sesuai gambar kerja serta spesifikasi yang disepakati.",
  },
  {
    icon: ClipboardCheck,
    title: "Pemeriksaan Kualitas",
    description:
      "Pemeriksaan pekerjaan berdasarkan prosedur dan persyaratan teknis proyek.",
  },
];

/* =========================================================
   PAGE
========================================================= */

export default function Beranda() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* =================================================
            HERO
        ================================================= */}

        <section
          className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#182B45]"
          aria-labelledby="hero-title"
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('/images/hero-bg.png')",
            }}
            aria-hidden="true"
          />

          <div
            className="absolute inset-0 bg-[#101D30]/85"
            aria-hidden="true"
          />

          <div
            className="absolute inset-0 bg-gradient-to-b from-[#182B45]/20 via-transparent to-[#101D30]/50"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
            <FadeIn>
              <Badge className="mb-6 px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-white/10 text-white border-white/20 hover:bg-white/10">
                Industrial Fabrication Solutions
              </Badge>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1
                id="hero-title"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight max-w-5xl mx-auto"
              >
                Jasa Fabrikasi Tangki dan Peralatan Industri Migas
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-200 max-w-3xl mx-auto leading-relaxed">
                Migas Stell menyediakan layanan fabrikasi tangki
                penyimpanan, storage tank, fuel tank, pressure vessel,
                dan piping untuk kebutuhan sektor minyak dan gas,
                energi, petrokimia, serta manufaktur industri.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/kontak">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-[#F5A623] hover:bg-[#E39A1B] text-[#182B45] font-semibold text-base px-8 py-6"
                  >
                    Konsultasi Proyek
                    <Phone className="w-4 h-4 ml-2" />
                  </Button>
                </Link>

                <Link href="/layanan">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white font-semibold text-base px-8 py-6"
                  >
                    Lihat Layanan
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="mt-14 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
                <div className="flex items-center gap-2 text-sm text-slate-200">
                  <Shield className="w-5 h-5 text-[#F5A623]" />
                  <span>Quality Oriented</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-200">
                  <HardHat className="w-5 h-5 text-[#F5A623]" />
                  <span>Safety Focused</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-200">
                  <Settings className="w-5 h-5 text-[#F5A623]" />
                  <span>Industrial Solutions</span>
                </div>
              </div>
            </FadeIn>
          </div>

          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            aria-hidden="true"
          >
            <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center pt-2">
              <div className="w-1.5 h-2.5 rounded-full bg-[#F5A623]" />
            </div>
          </motion.div>
        </section>

        {/* =================================================
            INTRODUCTION
        ================================================= */}

        <section className="py-16 md:py-20 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <FadeIn>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#B77916] mb-4">
                Tentang Migas Stell
              </p>

              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#182B45] leading-tight">
                Mitra Fabrikasi untuk Kebutuhan Industri
              </h2>

              <p className="mt-6 text-base md:text-lg text-slate-600 leading-relaxed">
                Kebutuhan industri minyak dan gas memerlukan
                peralatan serta fasilitas yang dirancang berdasarkan
                spesifikasi teknis dan kondisi operasional.
                Migas Stell menghadirkan layanan fabrikasi tangki,
                peralatan penyimpanan, pressure vessel, dan sistem
                perpipaan untuk mendukung kebutuhan proyek industri.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* =================================================
            SERVICES
        ================================================= */}

        <section
          className="py-20 md:py-28 bg-slate-50"
          aria-labelledby="services-title"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Layanan Kami"
              title="Jasa Fabrikasi Tangki dan Piping Industri"
              description="Berbagai layanan fabrikasi dan instalasi peralatan industri untuk mendukung kebutuhan sektor minyak dan gas, energi, serta manufaktur."
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <FadeIn key={service.title} delay={index * 0.08}>
                  <Card className="h-full bg-white border-slate-200 hover:border-[#D9A441] hover:shadow-md transition-all duration-300 group">
                    <CardHeader className="pb-3">
                      <div className="w-12 h-12 rounded-lg bg-[#FDF3DF] flex items-center justify-center mb-3 group-hover:bg-[#F9E7BF] transition-colors">
                        <service.icon className="w-6 h-6 text-[#9A6717]" />
                      </div>

                      <CardTitle className="text-lg font-semibold text-[#182B45] leading-snug">
                        {service.title}
                      </CardTitle>
                    </CardHeader>

                    <CardContent>
                      <CardDescription className="text-sm text-slate-600 leading-relaxed mb-4">
                        {service.description}
                      </CardDescription>

                      <div className="flex flex-wrap gap-1.5">
                        {service.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="text-[11px] font-medium bg-slate-100 text-slate-600 hover:bg-slate-100"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.3} className="text-center mt-10">
              <Link href="/layanan">
                <Button
                  variant="outline"
                  className="border-[#182B45] text-[#182B45] hover:bg-[#182B45] hover:text-white font-semibold"
                >
                  Jelajahi Semua Layanan
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </FadeIn>
          </div>
        </section>

        {/* =================================================
            INDUSTRIES
        ================================================= */}

        <section className="bg-[#182B45] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#F5A623] mb-3">
                Sektor Industri
              </p>

              <h2 className="text-2xl md:text-3xl font-bold text-white">
                Industri yang Kami Dukung
              </h2>

              <p className="mt-4 text-slate-300 max-w-2xl mx-auto">
                Layanan fabrikasi untuk berbagai kebutuhan fasilitas
                dan operasional industri.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
              {industries.map((item, index) => (
                <FadeIn key={item.label} delay={index * 0.06}>
                  <div className="flex flex-col items-center text-center gap-3 group">
                    <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#F5A623] group-hover:border-[#F5A623] transition-colors">
                      <item.icon className="w-6 h-6 text-[#F5A623] group-hover:text-[#182B45] transition-colors" />
                    </div>

                    <span className="text-sm font-medium text-slate-200">
                      {item.label}
                    </span>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================
            CAPABILITIES
        ================================================= */}

        <section className="py-20 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Lingkup Pekerjaan"
              title="Proses Pekerjaan yang Terstruktur"
              description="Setiap tahapan pekerjaan disesuaikan dengan kebutuhan teknis, spesifikasi, dan ruang lingkup proyek."
            />

            <div className="grid md:grid-cols-3 gap-8">
              {capabilities.map((item, index) => (
                <FadeIn key={item.title} delay={index * 0.1}>
                  <div className="h-full border border-slate-200 rounded-xl p-7 hover:border-[#D9A441] transition-colors">
                    <div className="w-12 h-12 rounded-lg bg-[#FDF3DF] flex items-center justify-center mb-5">
                      <item.icon className="w-6 h-6 text-[#9A6717]" />
                    </div>

                    <h3 className="text-xl font-bold text-[#182B45] mb-3">
                      {item.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================
            WHY CHOOSE US
        ================================================= */}

        <section className="py-20 md:py-28 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Keunggulan Kami"
              title="Mengutamakan Kualitas dan Kebutuhan Proyek"
              description="Pendekatan pekerjaan yang memperhatikan spesifikasi teknis, keselamatan, dan kebutuhan operasional pelanggan."
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {strengths.map((item, index) => (
                <FadeIn key={item.title} delay={index * 0.08}>
                  <Card className="h-full bg-white border-slate-200 hover:border-[#D9A441] hover:shadow-md transition-all duration-300">
                    <CardHeader className="pb-3">
                      <div className="w-12 h-12 rounded-lg bg-[#FDF3DF] flex items-center justify-center mb-3">
                        <item.icon className="w-6 h-6 text-[#9A6717]" />
                      </div>

                      <CardTitle className="text-lg font-semibold text-[#182B45]">
                        {item.title}
                      </CardTitle>
                    </CardHeader>

                    <CardContent>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================
            SERVICE AREAS
        ================================================= */}

        <section className="py-16 md:py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="bg-[#182B45] rounded-2xl p-8 md:p-12 text-center">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#F5A623] mb-4">
                  Cakupan Layanan
                </p>

                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Mendukung Kebutuhan Proyek di Berbagai Wilayah
                </h2>

                <p className="mt-5 text-slate-300 leading-relaxed max-w-3xl mx-auto">
                  Migas Stell melayani kebutuhan pekerjaan fabrikasi
                  dan instalasi industri di berbagai wilayah Indonesia,
                  termasuk Kalimantan, Papua, Sulawesi, serta
                  wilayah lainnya berdasarkan kebutuhan dan kesepakatan proyek.
                </p>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* =================================================
            CTA
        ================================================= */}

        <section className="bg-[#F5A623] py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <FadeIn>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#182B45] leading-tight max-w-3xl mx-auto">
                Diskusikan Kebutuhan Fabrikasi Proyek Industri Anda
              </h2>
            </FadeIn>

            <FadeIn delay={0.1}>
              <p className="mt-5 text-base sm:text-lg text-[#34465B] max-w-2xl mx-auto leading-relaxed">
                Hubungi tim Migas Stell untuk konsultasi kebutuhan
                fabrikasi tangki, storage tank, pressure vessel,
                dan piping industri.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
                <Link href="/kontak">
                  <Button
                    size="lg"
                    className="bg-[#182B45] hover:bg-[#243D5E] text-white font-semibold px-8 py-6"
                  >
                    Hubungi Kami
                    <Phone className="w-4 h-4 ml-2" />
                  </Button>
                </Link>

                <Link href="/layanan">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-[#182B45] text-[#182B45] hover:bg-[#182B45] hover:text-white font-semibold px-8 py-6"
                  >
                    Pelajari Layanan
                    <ChevronRight className="w-4 h-4 ml-2" />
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
