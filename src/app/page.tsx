"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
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
  CheckCircle2,
  ArrowUp,
  Droplets,
  Flame,
  Cog,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";

/* ------------------------------------------------------------------ */
/*  ANIMATION HELPERS                                                  */
/* ------------------------------------------------------------------ */
function FadeIn({
  children,
  className,
  delay = 0,
  direction = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const dirMap = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
  };
  const d = dirMap[direction];
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...d }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION HEADING                                                    */
/* ------------------------------------------------------------------ */
function SectionHeading({
  badge,
  title,
  description,
}: {
  badge: string;
  title: string;
  description?: string;
}) {
  return (
    <FadeIn className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
      <Badge
        variant="secondary"
        className="mb-4 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest bg-amber-100 text-amber-800 hover:bg-amber-100"
      >
        {badge}
      </Badge>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
          {description}
        </p>
      )}
    </FadeIn>
  );
}

/* ------------------------------------------------------------------ */
/*  NAVBAR                                                             */
/* ------------------------------------------------------------------ */
const navLinks = [
  { label: "Layanan", href: "#layanan" },
  { label: "Wilayah", href: "#wilayah" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Proyek", href: "#proyek" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/60"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-lg bg-amber-600 flex items-center justify-center">
            <Droplets className="w-5 h-5 text-white" />
          </div>
          <span
            className={`text-lg font-bold tracking-tight transition-colors ${
              scrolled ? "text-slate-900" : "text-white"
            }`}
          >
            Migas{" "}
            <span className="text-amber-500">Stell</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors hover:bg-white/10 ${
                scrolled
                  ? "text-slate-700 hover:text-amber-700 hover:bg-amber-50"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a href="#kontak">
            <Button
              size="sm"
              className="ml-3 bg-amber-600 hover:bg-amber-700 text-white"
            >
              Hubungi Kami
              <Phone className="w-3.5 h-3.5 ml-1.5" />
            </Button>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 rounded-md"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {scrolled ? (
            open ? (
              <X className="w-6 h-6 text-slate-900" />
            ) : (
              <Menu className="w-6 h-6 text-slate-900" />
            )
          ) : open ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <Menu className="w-6 h-6 text-white" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden bg-white border-b border-slate-200 shadow-lg"
        >
          <div className="px-4 py-4 space-y-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-3 py-2.5 text-sm font-medium text-slate-700 rounded-md hover:bg-amber-50 hover:text-amber-700 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a href="#kontak" onClick={() => setOpen(false)}>
            <Button className="w-full mt-2 bg-amber-600 hover:bg-amber-700 text-white">
              Hubungi Kami
              <Phone className="w-3.5 h-3.5 ml-1.5" />
            </Button>
          </a>
        </div>
        </motion.div>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  HERO                                                               */
/* ------------------------------------------------------------------ */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.png"
          alt="Pembuatan tangki migas - oil storage tank farm"
          className="w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="max-w-3xl">
          <FadeIn delay={0.1}>
            <Badge className="mb-6 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/20">
              Kontraktor Fabrikasi Tangki Migas Terpercaya
            </Badge>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
              Pembuatan Tangki Migas untuk Proyek Industri di{" "}
              <span className="text-amber-400">Kalimantan, Papua, Sulawesi</span>{" "}
              &amp; Timor-Leste
            </h1>
          </FadeIn>

          <FadeIn delay={0.35}>
            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Migas Stell menyediakan layanan fabrikasi tangki penyimpanan, oil storage tank, fuel tank, pressure vessel, piping, dan instalasi tangki industri untuk sektor migas, LNG, petrokimia, refinery, energi, dan manufaktur di seluruh Indonesia serta Timor-Leste.
            </p>
          </FadeIn>

          <FadeIn delay={0.5}>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a href="#kontak">
                <Button
                  size="lg"
                  className="bg-amber-600 hover:bg-amber-700 text-white text-base px-8 h-12"
                >
                  Konsultasi Proyek
                  <ChevronRight className="w-4 h-4 ml-1.5" />
                </Button>
              </a>
              <a href="#layanan">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 text-base px-8 h-12"
                >
                  Lihat Layanan
                </Button>
              </a>
            </div>
          </FadeIn>

          {/* Trust Indicators */}
          <FadeIn delay={0.65}>
            <div className="mt-12 flex flex-wrap gap-6 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-amber-400" />
                <span>Standar API 650 / ASME</span>
              </div>
              <div className="flex items-center gap-2">
                <HardHat className="w-4 h-4 text-amber-400" />
                <span>Safety First</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" />
                <span>Berpengalaman 10+ Tahun</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5"
        >
          <div className="w-1.5 h-2.5 rounded-full bg-amber-400" />
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SERVICES                                                           */
/* ------------------------------------------------------------------ */
const services = [
  {
    icon: Fuel,
    title: "Fabrikasi Tangki Penyimpanan",
    desc: "Pembuatan oil storage tank, fuel tank, dan tangki penyimpanan berbagai kapasitas sesuai standar API 650, API 620, dan standar internasional lainnya untuk kebutuhan industri migas dan energi.",
    tags: ["Oil Storage Tank", "Fuel Tank", "Water Tank"],
  },
  {
    icon: Shield,
    title: "Pressure Vessel",
    desc: "Fabrikasi pressure vessel untuk berbagai aplikasi proses industri dengan sertifikasi ASME Section VIII, termasuk separator, heat exchanger, dan reactor vessel.",
    tags: ["ASME Sec. VIII", "Separator", "Heat Exchanger"],
  },
  {
    icon: Pipette,
    title: "Piping Fabrication & Installation",
    desc: "Fabrikasi dan instalasi piping sistem proses, utility, dan instrumentasi untuk fasilitas migas, petrokimia, dan LNG sesuai standar ASME B31.3.",
    tags: ["Process Piping", "ASME B31.3", "Utility Piping"],
  },
  {
    icon: Building2,
    title: "Erection Tank & Struktur Baja",
    desc: "Jasa erection tangki penyimpanan dan struktur baja di lapangan proyek, termasuk pengelasan, NDT testing, dan hydrotesting dengan tim berpengalaman.",
    tags: ["Tank Erection", "Steel Structure", "NDT Testing"],
  },
  {
    icon: Truck,
    title: "Pengiriman Material & Logistik",
    desc: "Layanan pengiriman material fabrikasi ke seluruh lokasi proyek di Indonesia dan Timor-Leste, termasuk wilayah terpencil di Kalimantan dan Papua.",
    tags: ["Kalimantan", "Papua", "Sulawesi"],
  },
  {
    icon: Cog,
    title: "Dukungan Proyek EPC",
    desc: "Mendukung kontraktor EPC dalam pelaksanaan proyek fabrikasi dan instalasi, dari engineering support hingga commissioning dan handover.",
    tags: ["EPC Support", "Commissioning", "Engineering"],
  },
];

function Services() {
  return (
    <section id="layanan" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Layanan Kami"
          title="Solusi Fabrikasi Tangki Migas Terlengkap"
          description="Dari desain hingga instalasi, kami menyediakan layanan end-to-end untuk kebutuhan tangki industri dan infrastruktur migas Anda."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.08}>
              <Card className="h-full border border-slate-200/80 hover:border-amber-300 hover:shadow-lg hover:shadow-amber-100/50 transition-all duration-300 group">
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-3 group-hover:bg-amber-600 group-hover:text-white transition-colors duration-300">
                    <s.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-slate-900">
                    {s.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <CardDescription className="text-sm text-slate-600 leading-relaxed">
                    {s.desc}
                  </CardDescription>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  INDUSTRIES SERVED                                                  */
/* ------------------------------------------------------------------ */
const industries = [
  { icon: Droplets, name: "Migas & Oil & Gas" },
  { icon: Flame, name: "LNG & Gas Alam" },
  { icon: Factory, name: "Petrokimia" },
  { icon: Cog, name: "Refinery" },
  { icon: Wrench, name: "Energi & Power Plant" },
  { icon: Target, name: "Manufaktur & Industri Berat" },
];

function Industries() {
  return (
    <section className="py-16 md:py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-amber-400 mb-8">
            Sektor yang Kami Layani
          </p>
        </FadeIn>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {industries.map((ind, i) => (
            <FadeIn key={ind.name} delay={i * 0.06}>
              <div className="flex flex-col items-center text-center p-4 rounded-xl border border-slate-700/50 bg-slate-800/50 hover:bg-slate-800 hover:border-amber-500/30 transition-all duration-300 group">
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center mb-3 group-hover:bg-amber-500/20 transition-colors">
                  <ind.icon className="w-5 h-5" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-slate-300">
                  {ind.name}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  REGIONAL COVERAGE MAP                                              */
/* ------------------------------------------------------------------ */
const regions = [
  {
    name: "Kalimantan",
    cities: ["Balikpapan", "Samarinda", "Bontang", "Tarakan", "Kutai", "Penajam"],
    cx: "68%",
    cy: "48%",
    primary: true,
  },
  {
    name: "Papua",
    cities: ["Sorong", "Fakfak", "Teluk Bintuni"],
    cx: "92%",
    cy: "52%",
    primary: true,
  },
  {
    name: "Sulawesi",
    cities: ["Makassar", "Morowali", "Luwuk", "Donggala"],
    cx: "70%",
    cy: "70%",
    primary: true,
  },
  {
    name: "Timor-Leste",
    cities: ["Dili"],
    cx: "85%",
    cy: "75%",
    primary: true,
  },
  {
    name: "Sumatera",
    cities: ["Pekanbaru", "Dumai", "Batam", "Palembang"],
    cx: "18%",
    cy: "48%",
    primary: false,
  },
  {
    name: "Jawa",
    cities: ["Surabaya", "Balikpapan Hub", "Cilacap", "Merak"],
    cx: "48%",
    cy: "78%",
    primary: false,
  },
  {
    name: "Nusa Tenggara",
    cities: ["Kupang"],
    cx: "78%",
    cy: "82%",
    primary: false,
  },
  {
    name: "Maluku",
    cities: ["Ambon", "Tual"],
    cx: "82%",
    cy: "58%",
    primary: false,
  },
];

function RegionMap() {
  const [activeRegion, setActiveRegion] = useState<string | null>(null);

  return (
    <section id="wilayah" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Cakupan Wilayah"
          title="Melayani Proyek di Seluruh Indonesia & Timor-Leste"
          description="Kami hadir di lokasi-lokasi strategis industri migas, energi, dan infrastruktur di seluruh nusantara hingga Timor-Leste."
        />

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* SVG Map */}
          <div className="lg:col-span-3">
            <FadeIn>
              <div className="relative bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
                <svg
                  viewBox="0 0 600 400"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Peta cakupan wilayah layanan Migas Stell"
                >
                  {/* Simplified Indonesia archipelago shapes */}
                  {/* Sumatera */}
                  <path
                    d="M60,140 Q80,120 120,110 Q150,105 170,115 Q185,125 190,150 Q195,180 185,210 Q175,240 155,260 Q130,275 105,270 Q80,260 65,235 Q50,210 48,180 Z"
                    fill={activeRegion === "Sumatera" ? "#d97706" : "#cbd5e1"}
                    stroke="#94a3b8"
                    strokeWidth="1"
                    className="cursor-pointer transition-all duration-300"
                    onClick={() =>
                      setActiveRegion(
                        activeRegion === "Sumatera" ? null : "Sumatera"
                      )
                    }
                  />
                  {/* Java */}
                  <path
                    d="M200,280 Q230,275 270,272 Q310,270 340,275 Q360,280 355,292 Q345,305 310,310 Q270,315 240,312 Q210,308 200,295 Z"
                    fill={activeRegion === "Jawa" ? "#d97706" : "#cbd5e1"}
                    stroke="#94a3b8"
                    strokeWidth="1"
                    className="cursor-pointer transition-all duration-300"
                    onClick={() =>
                      setActiveRegion(
                        activeRegion === "Jawa" ? null : "Jawa"
                      )
                    }
                  />
                  {/* Kalimantan */}
                  <path
                    d="M320,100 Q360,80 410,85 Q450,90 470,120 Q480,155 475,195 Q465,235 440,255 Q410,270 370,265 Q340,258 320,230 Q305,200 300,165 Q298,130 310,110 Z"
                    fill={
                      activeRegion === "Kalimantan" ? "#d97706" : "#f59e0b"
                    }
                    stroke="#94a3b8"
                    strokeWidth="1.5"
                    className="cursor-pointer transition-all duration-300"
                    onClick={() =>
                      setActiveRegion(
                        activeRegion === "Kalimantan" ? null : "Kalimantan"
                      )
                    }
                  />
                  {/* Sulawesi */}
                  <path
                    d="M360,270 Q380,255 395,265 Q405,280 400,305 Q395,325 405,340 Q415,355 410,370 Q400,385 380,380 Q365,370 370,350 Q375,335 365,315 Q355,300 350,285 Z"
                    fill={
                      activeRegion === "Sulawesi" ? "#d97706" : "#f59e0b"
                    }
                    stroke="#94a3b8"
                    strokeWidth="1.5"
                    className="cursor-pointer transition-all duration-300"
                    onClick={() =>
                      setActiveRegion(
                        activeRegion === "Sulawesi" ? null : "Sulawesi"
                      )
                    }
                  />
                  {/* Maluku */}
                  <path
                    d="M440,230 Q455,220 465,230 Q470,245 460,255 Q450,260 440,250 Q435,240 440,230 Z"
                    fill={activeRegion === "Maluku" ? "#d97706" : "#cbd5e1"}
                    stroke="#94a3b8"
                    strokeWidth="1"
                    className="cursor-pointer transition-all duration-300"
                    onClick={() =>
                      setActiveRegion(
                        activeRegion === "Maluku" ? null : "Maluku"
                      )
                    }
                  />
                  {/* Papua */}
                  <path
                    d="M480,170 Q520,140 560,145 Q590,150 595,180 Q598,215 585,245 Q565,270 535,280 Q505,285 485,270 Q465,250 460,220 Q458,195 470,180 Z"
                    fill={
                      activeRegion === "Papua" ? "#d97706" : "#f59e0b"
                    }
                    stroke="#94a3b8"
                    strokeWidth="1.5"
                    className="cursor-pointer transition-all duration-300"
                    onClick={() =>
                      setActiveRegion(
                        activeRegion === "Papua" ? null : "Papua"
                      )
                    }
                  />
                  {/* Nusa Tenggara (small islands) */}
                  <path
                    d="M350,315 Q365,310 375,318 Q380,328 370,335 Q358,338 350,330 Q347,322 350,315 Z"
                    fill={
                      activeRegion === "Nusa Tenggara" ? "#d97706" : "#cbd5e1"
                    }
                    stroke="#94a3b8"
                    strokeWidth="1"
                    className="cursor-pointer transition-all duration-300"
                    onClick={() =>
                      setActiveRegion(
                        activeRegion === "Nusa Tenggara"
                          ? null
                          : "Nusa Tenggara"
                      )
                    }
                  />
                  {/* Timor-Leste */}
                  <path
                    d="M400,305 Q415,298 425,305 Q430,315 420,322 Q408,325 400,318 Q397,312 400,305 Z"
                    fill={
                      activeRegion === "Timor-Leste" ? "#d97706" : "#f59e0b"
                    }
                    stroke="#94a3b8"
                    strokeWidth="1.5"
                    className="cursor-pointer transition-all duration-300"
                    onClick={() =>
                      setActiveRegion(
                        activeRegion === "Timor-Leste" ? null : "Timor-Leste"
                      )
                    }
                  />

                  {/* Highlight dots for primary regions */}
                  {regions
                    .filter((r) => r.primary)
                    .map((r) => (
                      <g key={r.name}>
                        <circle
                          cx={parseInt(r.cx) * 6}
                          cy={parseInt(r.cy) * 4}
                          r="14"
                          fill="#f59e0b"
                          opacity="0.2"
                          className="map-pulse origin-center"
                        />
                        <circle
                          cx={parseInt(r.cx) * 6}
                          cy={parseInt(r.cy) * 4}
                          r="5"
                          fill="#d97706"
                          stroke="white"
                          strokeWidth="2"
                        />
                      </g>
                    ))}
                </svg>

                {/* Legend */}
                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-amber-500" />
                    <span>Wilayah Utama</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-slate-300" />
                    <span>Wilayah Lainnya</span>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Region List */}
          <div className="lg:col-span-2 space-y-3">
            {regions.map((r, i) => (
              <FadeIn key={r.name} delay={i * 0.06} direction="right">
                <div
                  className={`rounded-xl border p-4 cursor-pointer transition-all duration-300 ${
                    activeRegion === r.name
                      ? "bg-amber-50 border-amber-400 shadow-md"
                      : "bg-white border-slate-200 hover:border-amber-300 hover:shadow-sm"
                  }`}
                  onClick={() =>
                    setActiveRegion(
                      activeRegion === r.name ? null : r.name
                    )
                  }
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1.5">
                        {r.primary && (
                          <span className="w-2 h-2 rounded-full bg-amber-500" />
                        )}
                        <h4 className="font-semibold text-slate-900 text-sm">
                          {r.name}
                        </h4>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {r.cities.map((c) => (
                          <span
                            key={c}
                            className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-600"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                    <MapPin
                      className={`w-4 h-4 mt-1 flex-shrink-0 ${
                        activeRegion === r.name
                          ? "text-amber-600"
                          : "text-slate-400"
                      }`}
                    />
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  WHY CHOOSE US / STRENGTHS                                          */
/* ------------------------------------------------------------------ */
const strengths = [
  {
    icon: Award,
    title: "Standar Internasional",
    desc: "Fabrikasi sesuai standar API 650, API 620, ASME Section VIII, dan ASME B31.3 dengan sertifikasi dan quality control ketat.",
  },
  {
    icon: Users,
    title: "Tim Bersertifikat",
    desc: "Welder dan inspektor tersertifikasi AWS, ASNT, dan standar industri migas internasional dengan pengalaman di berbagai proyek besar.",
  },
  {
    icon: MapPin,
    title: "Jangkauan Nasional",
    desc: "Melayani proyek di seluruh Indonesia dan Timor-Leste, termasuk lokasi terpencil di Kalimantan dan Papua dengan logistik teruji.",
  },
  {
    icon: Clock,
    title: "Tepat Waktu",
    desc: "Komitmen pada jadwal proyek dengan manajemen yang terstruktur dan komunikasi progres secara berkala kepada klien.",
  },
  {
    icon: Shield,
    title: "Keselamatan Kerja",
    desc: "Menerapkan sistem manajemen K3 (Keselamatan dan Kesehatan Kerja) ketat sesuai standar industri migas dan regulasi pemerintah.",
  },
  {
    icon: Wrench,
    title: "Layanan End-to-End",
    desc: "Dari pengadaan material, fabrikasi workshop, pengiriman, hingga erection dan commissioning di lapangan proyek.",
  },
];

function WhyChooseUs() {
  return (
    <section id="keunggulan" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Mengapa Migas Stell"
          title="Mitra Fabrikasi Tangki Migas Terpercaya"
          description="Dengan pengalaman bertahun-tahun dan komitmen pada kualitas, kami menjadi pilihan utama kontraktor dan perusahaan di sektor migas dan energi."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {strengths.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.08}>
              <div className="flex gap-4 p-5 rounded-xl border border-slate-200/80 hover:border-amber-300 hover:shadow-md transition-all duration-300 h-full">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
                  <s.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-sm mb-1">
                    {s.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Stats bar */}
        <FadeIn delay={0.4}>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { val: "150+", label: "Proyek Selesai" },
              { val: "10+", label: "Tahun Pengalaman" },
              { val: "8", label: "Wilayah Layanan" },
              { val: "50+", label: "Klien Korporasi" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center p-4 rounded-xl bg-slate-50 border border-slate-100"
              >
                <div className="text-3xl font-bold text-amber-600">
                  {stat.val}
                </div>
                <div className="text-sm text-slate-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  PROJECTS / PORTFOLIO                                               */
/* ------------------------------------------------------------------ */
const projects = [
  {
    title: "Fabrikasi Storage Tank 5000 KL",
    location: "Bontang, Kalimantan Timur",
    sector: "LNG",
    desc: "Fabrikasi dan erection tangki penyimpanan 5000 kiloliter untuk fasilitas LNG di Bontang sesuai standar API 650.",
  },
  {
    title: "Pressure Vessel untuk Petrokimia",
    location: "Balikpapan, Kalimantan Timur",
    sector: "Petrokimia",
    desc: "Pembuatan pressure vessel ASME Section VIII untuk plant petrokimia dengan desain pressure 25 barg.",
  },
  {
    title: "Piping Installation Offshore Support",
    location: "Sorong, Papua Barat",
    sector: "Migas Offshore",
    desc: "Fabrikasi dan instalasi piping sistem untuk mendukung operasional fasilitas offshore di wilayah Papua Barat.",
  },
  {
    title: "Fuel Tank Farm untuk Power Plant",
    location: "Morowali, Sulawesi Tengah",
    sector: "Energi",
    desc: "Pembuatan dan instalasi fuel tank farm untuk pembangkit listrik tenaga gas di kawasan industri Morowali.",
  },
  {
    title: "Tangki Penyimpanan untuk Refinery",
    location: "Balikpapan, Kalimantan Timur",
    sector: "Refinery",
    desc: "Fabrikasi tangki penyimpanan produk refinery dengan kapasitas 10.000 KL termasuk floating roof system.",
  },
  {
    title: "EPC Support - Tangki Air Industri",
    location: "Dili, Timor-Leste",
    sector: "Infrastruktur",
    desc: "Dukungan fabrikasi dan erection tangki air industri untuk proyek infrastruktur energi di Timor-Leste.",
  },
];

function Projects() {
  return (
    <section id="proyek" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Portofolio Proyek"
          title="Proyek yang Telah Kami Kerjakan"
          description="Beberapa proyek fabrikasi tangki dan infrastruktur migas yang telah berhasil kami selesaikan di berbagai lokasi strategis."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.08}>
              <Card className="h-full border border-slate-200/80 hover:shadow-lg transition-all duration-300 overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-2">
                    <Badge
                      variant="secondary"
                      className="bg-amber-100 text-amber-800 hover:bg-amber-100 text-xs"
                    >
                      {p.sector}
                    </Badge>
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                  <CardTitle className="text-base font-semibold text-slate-900">
                    {p.title}
                  </CardTitle>
                  <p className="text-xs text-slate-500 mt-1">{p.location}</p>
                </CardHeader>
                <CardContent className="pt-0">
                  <CardDescription className="text-sm text-slate-600 leading-relaxed">
                    {p.desc}
                  </CardDescription>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  FABRICATION PROCESS                                                */
/* ------------------------------------------------------------------ */
const processSteps = [
  {
    step: "01",
    title: "Konsultasi & Survey",
    desc: "Diskusi kebutuhan proyek, review spesifikasi teknis, dan survey lokasi proyek.",
  },
  {
    step: "02",
    title: "Engineering & Desain",
    desc: "Pembuatan desain detail, drawing fabrikasi, dan perhitungan engineering sesuai standar.",
  },
  {
    step: "03",
    title: "Fabrikasi Workshop",
    desc: "Proses fabrikasi di workshop dengan pengelasan, NDT, dan quality control ketat.",
  },
  {
    step: "04",
    title: "Pengiriman Material",
    desc: "Pengiriman material fabrikasi ke lokasi proyek dengan pengemasan dan logistik yang aman.",
  },
  {
    step: "05",
    title: "Erection & Instalasi",
    desc: "Pemasangan dan erection tangki di lapangan proyek oleh tim berpengalaman.",
  },
  {
    step: "06",
    title: "Testing & Commissioning",
    desc: "Hydrotesting, NDT final, dan commissioning untuk memastikan kualitas dan keselamatan.",
  },
];

function Process() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Proses Kerja"
          title="Alur Fabrikasi Tangki dari Awal hingga Selesai"
          description="Kami mengikuti proses yang terstruktur dan terstandarisasi untuk memastikan kualitas dan keselamatan setiap proyek."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {processSteps.map((p, i) => (
            <FadeIn key={p.step} delay={i * 0.08}>
              <div className="relative p-6 rounded-xl border border-slate-200/80 hover:border-amber-300 hover:shadow-md transition-all duration-300 h-full">
                <div className="text-4xl font-bold text-amber-200 mb-3">
                  {p.step}
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{p.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  FAQ                                                                */
/* ------------------------------------------------------------------ */
const faqs = [
  {
    q: "Apa saja jenis tangki yang bisa difabrikasi oleh Migas Stell?",
    a: "Kami memfabrikasi berbagai jenis tangki termasuk oil storage tank, fuel tank, water tank, chemical storage tank, pressure vessel, dan tangki dengan spesifikasi khusus sesuai kebutuhan proyek. Semua tangki dibuat sesuai standar API 650, API 620, dan ASME.",
  },
  {
    q: "Apakah Migas Stell melayani proyek di luar Kalimantan?",
    a: "Ya, kami melayani proyek di seluruh Indonesia termasuk Kalimantan, Papua, Sulawesi, Sumatera, Jawa, Nusa Tenggara, dan Maluku, serta Timor-Leste. Kami memiliki pengalaman dalam pengiriman material dan pelaksanaan proyek di wilayah terpencil.",
  },
  {
    q: "Standar apa yang digunakan dalam fabrikasi tangki?",
    a: "Kami menggunakan standar internasional termasuk API 650 (Storage Tank), API 620 (Low Pressure Storage), ASME Section VIII (Pressure Vessel), ASME B31.3 (Process Piping), dan standar AWS untuk pengelasan. Sertifikasi dan dokumentasi lengkap disediakan.",
  },
  {
    q: "Berapa lama proses fabrikasi tangki penyimpanan?",
    a: "Durasi fabrikasi tergantung pada ukuran, spesifikasi, dan kompleksitas tangki. Untuk tangki standar, biasanya membutuhkan waktu 2-6 bulan dari engineering hingga commissioning. Kami memberikan estimasi timeline detail pada tahap konsultasi proyek.",
  },
  {
    q: "Apakah Migas Stell menyediakan layanan erection di lapangan?",
    a: "Ya, kami menyediakan layanan erection tank dan instalasi di lapangan proyek, termasuk pengelasan on-site, NDT testing, hydrotesting, dan commissioning. Tim erection kami berpengalaman dan bersertifikasi.",
  },
  {
    q: "Bagaimana cara mendapatkan penawaran proyek?",
    a: "Anda dapat menghubungi tim kami melalui formulir kontak di website, email, atau telepon. Kami akan melakukan diskusi awal tentang kebutuhan proyek, kemudian memberikan penawaran teknis dan komersial yang detail.",
  },
];

function FAQ() {
  return (
    <section id="faq" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="FAQ"
          title="Pertanyaan yang Sering Diajukan"
          description="Jawaban atas pertanyaan umum tentang layanan fabrikasi tangki migas kami."
        />

        <FadeIn>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-white border border-slate-200 rounded-xl px-6 data-[state=open]:shadow-sm"
              >
                <AccordionTrigger className="text-left text-sm font-semibold text-slate-900 hover:text-amber-700 hover:no-underline py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-slate-600 leading-relaxed pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeIn>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CTA + CONTACT FORM                                                 */
/* ------------------------------------------------------------------ */
function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="kontak" className="py-20 md:py-28 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* CTA Banner */}
        <FadeIn>
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-600 to-amber-800 p-8 sm:p-12 mb-16">
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Butuh Pembuatan Tangki Migas untuk Proyek Anda?
              </h2>
              <p className="mt-4 text-amber-100 leading-relaxed">
                Hubungi tim Migas Stell sekarang untuk konsultasi dan penawaran
                proyek di Kalimantan, Papua, Sulawesi, atau Timor-Leste.
                Kami siap membantu kebutuhan fabrikasi tangki industri Anda.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a href="#form-section">
                  <Button
                    size="lg"
                    className="bg-white text-amber-700 hover:bg-amber-50 text-base px-8 h-12 font-semibold"
                  >
                    Minta Penawaran
                    <ChevronRight className="w-4 h-4 ml-1.5" />
                  </Button>
                </a>
                <a href="tel:+62800000000">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/30 text-white hover:bg-white/10 text-base px-8 h-12"
                  >
                    <Phone className="w-4 h-4 mr-1.5" />
                    Hubungi Langsung
                  </Button>
                </a>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/20 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-400/10 rounded-full translate-y-1/2 -translate-x-1/2" />
          </div>
        </FadeIn>

        {/* Contact Form + Info */}
        <div id="form-section" className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3">
            <FadeIn>
              <Card className="border-slate-700 bg-slate-800">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-white">
                    Formulir Konsultasi Proyek
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    Isi formulir di bawah untuk mendapatkan konsultasi gratis
                    dan penawaran proyek dari tim kami.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center py-12 text-center"
                    >
                      <CheckCircle2 className="w-12 h-12 text-green-400 mb-4" />
                      <h3 className="text-lg font-semibold text-white mb-2">
                        Terima Kasih!
                      </h3>
                      <p className="text-sm text-slate-400">
                        Pesan Anda telah terkirim. Tim kami akan segera
                        menghubungi Anda.
                      </p>
                    </motion.div>
                  ) : (
                    <form
                      onSubmit={handleSubmit}
                      className="space-y-4"
                    >
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-slate-300 mb-1.5 block">
                            Nama Lengkap <span className="text-red-400">*</span>
                          </label>
                          <Input
                            required
                            placeholder="Nama Anda"
                            className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500 focus-visible:ring-amber-500"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-slate-300 mb-1.5 block">
                            Perusahaan <span className="text-red-400">*</span>
                          </label>
                          <Input
                            required
                            placeholder="Nama Perusahaan"
                            className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500 focus-visible:ring-amber-500"
                          />
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-slate-300 mb-1.5 block">
                            Email <span className="text-red-400">*</span>
                          </label>
                          <Input
                            required
                            type="email"
                            placeholder="email@perusahaan.com"
                            className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500 focus-visible:ring-amber-500"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-slate-300 mb-1.5 block">
                            No. Telepon
                          </label>
                          <Input
                            placeholder="+62 xxx xxxx xxxx"
                            className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500 focus-visible:ring-amber-500"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-300 mb-1.5 block">
                          Lokasi Proyek
                        </label>
                        <Input
                          placeholder="Contoh: Bontang, Kalimantan Timur"
                          className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500 focus-visible:ring-amber-500"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-300 mb-1.5 block">
                          Detail Kebutuhan Proyek <span className="text-red-400">*</span>
                        </label>
                        <Textarea
                          required
                          placeholder="Jelaskan kebutuhan proyek Anda: jenis tangki, kapasitas, standar, timeline, dll."
                          rows={5}
                          className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500 focus-visible:ring-amber-500 resize-none"
                        />
                      </div>
                      <Button
                        type="submit"
                        className="w-full bg-amber-600 hover:bg-amber-700 text-white h-12 text-base font-semibold"
                      >
                        Kirim Permintaan Konsultasi
                        <ChevronRight className="w-4 h-4 ml-1.5" />
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </FadeIn>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <FadeIn delay={0.15} direction="right">
              <div className="p-6 rounded-xl bg-slate-800 border border-slate-700">
                <h3 className="font-semibold text-white mb-4">
                  Informasi Kontak
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-slate-300">
                        Alamat Kantor
                      </p>
                      <p className="text-sm text-slate-400 mt-0.5">
                        Balikpapan, Kalimantan Timur, Indonesia
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-slate-300">
                        Telepon
                      </p>
                      <p className="text-sm text-slate-400 mt-0.5">
                        +62 800 000 000
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-slate-300">
                        Email
                      </p>
                      <p className="text-sm text-slate-400 mt-0.5">
                        info@migasstell.com
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-slate-300">
                        Jam Operasional
                      </p>
                      <p className="text-sm text-slate-400 mt-0.5">
                        Senin - Jumat: 08:00 - 17:00 WITA
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.25} direction="right">
              <div className="p-6 rounded-xl bg-slate-800 border border-slate-700">
                <h3 className="font-semibold text-white mb-3">
                  Wilayah Utama
                </h3>
                <div className="flex flex-wrap gap-2">
                  {["Kalimantan", "Papua", "Sulawesi", "Timor-Leste", "Sumatera", "Jawa"].map(
                    (w) => (
                      <Badge
                        key={w}
                        variant="secondary"
                        className="bg-slate-700 text-slate-300 hover:bg-slate-600 text-xs"
                      >
                        {w}
                      </Badge>
                    )
                  )}
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.35} direction="right">
              <div className="p-6 rounded-xl bg-gradient-to-br from-amber-600/20 to-amber-800/20 border border-amber-500/30">
                <h3 className="font-semibold text-white mb-2">
                  Konsultasi Gratis
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Dapatkan konsultasi teknis gratis untuk kebutuhan fabrikasi
                  tangki dan pressure vessel Anda. Tim engineering kami siap
                  membantu.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  FOOTER                                                             */
/* ------------------------------------------------------------------ */
function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-amber-600 flex items-center justify-center">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                Migas <span className="text-amber-500">Stell</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Kontraktor fabrikasi tangki migas terpercaya untuk proyek industri di seluruh Indonesia dan Timor-Leste.
            </p>
          </div>

          {/* Layanan */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Layanan
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#layanan" className="hover:text-amber-400 transition-colors">Fabrikasi Tangki</a></li>
              <li><a href="#layanan" className="hover:text-amber-400 transition-colors">Pressure Vessel</a></li>
              <li><a href="#layanan" className="hover:text-amber-400 transition-colors">Piping Fabrication</a></li>
              <li><a href="#layanan" className="hover:text-amber-400 transition-colors">Erection Tank</a></li>
              <li><a href="#layanan" className="hover:text-amber-400 transition-colors">Dukungan EPC</a></li>
            </ul>
          </div>

          {/* Wilayah */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Wilayah Layanan
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#wilayah" className="hover:text-amber-400 transition-colors">Kalimantan</a></li>
              <li><a href="#wilayah" className="hover:text-amber-400 transition-colors">Papua</a></li>
              <li><a href="#wilayah" className="hover:text-amber-400 transition-colors">Sulawesi</a></li>
              <li><a href="#wilayah" className="hover:text-amber-400 transition-colors">Timor-Leste</a></li>
              <li><a href="#wilayah" className="hover:text-amber-400 transition-colors">Sumatera & Jawa</a></li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Kontak
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                Balikpapan, Kaltim
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-500" />
                +62 800 000 000
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-500" />
                info@migasstell.com
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-slate-800" />

        {/* SEO footer text */}
        <div className="text-xs text-slate-600 leading-relaxed max-w-4xl mb-6">
          <p>
            Migas Stell adalah kontraktor fabrikasi tangki migas yang melayani pembuatan tangki penyimpanan, oil storage tank, fuel tank, pressure vessel, piping, dan instalasi tangki industri di Kalimantan (Balikpapan, Samarinda, Bontang, Tarakan), Papua (Sorong, Fakfak, Teluk Bintuni), Sulawesi (Makassar, Morowali, Luwuk, Donggala), Timor-Leste (Dili), serta wilayah industri migas lainnya di Indonesia. Steel tank fabrication Indonesia terpercaya.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Migas Stell. All rights reserved.</p>
          <p>
            Kontraktor Fabrikasi Tangki Migas Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  BACK TO TOP BUTTON                                                 */
/* ------------------------------------------------------------------ */
function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full bg-amber-600 text-white shadow-lg hover:bg-amber-700 transition-colors flex items-center justify-center"
      aria-label="Kembali ke atas"
    >
      <ArrowUp className="w-5 h-5" />
    </motion.button>
  );
}

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */
export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <Industries />
        <RegionMap />
        <WhyChooseUs />
        <Process />
        <Projects />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}