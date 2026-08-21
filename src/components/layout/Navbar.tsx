"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Menu,
  X,
  Phone,
  MapPin,
  Mail,
  ShieldCheck,
  Award,
  Plane,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Beranda", href: "/" },
  { label: "Layanan", href: "/layanan" },
  { label: "Kontak", href: "/kontak" },
];

const certifications = [
  { label: "ISO 9001", icon: ShieldCheck },
  { label: "ASME", icon: ShieldCheck },
  { label: "S U U2", icon: Award },
  { label: "IATA Strategic Partner", icon: Plane },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";
  const dark = scrolled || !isHome;

  const topBarBg = dark
    ? "border-slate-100 bg-slate-50/80"
    : "border-white/10 bg-black/10";

  const txt = dark ? "text-slate-500" : "text-white/70";

  return (
    <header
      className={[
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        dark
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/60"
          : "bg-transparent",
      ].join(" ")}
    >
      {/* ====== Top Bar ====== */}
      <div
        className={[
          "hidden lg:block border-b transition-colors duration-300",
          topBarBg,
        ].join(" ")}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-10 text-[11px]">
          {/* Left: Company + Phone + Address */}
          <div className={"flex items-center gap-4 " + txt}>
            <span className="flex items-center gap-1.5 font-semibold tracking-wide uppercase">
              <Building2 className="w-3 h-3" />
              PT AWECO INDOSTEEL PERKASA
            </span>
            <span className="w-px h-3.5 bg-current opacity-30" />
            <a
              href="tel:+62343858458"
              className="flex items-center gap-1 hover:opacity-80 transition-opacity"
            >
              <Phone className="w-3 h-3" />
              +62 812-3140-1985
            </a>
            <span className="w-px h-3.5 bg-current opacity-30" />
            <a
              href="mailto:sales01@aweco.co.id"
              className="flex items-center gap-1 hover:opacity-80 transition-opacity"
            >
              <Mail className="w-3 h-3" />
              sales01@aweco.co.id
            </a>
          </div>

          {/* Right: Address + Certifications */}
          <div className={"flex items-center gap-3 " + txt}>
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              Raya Wonoayu 26C Gempol, Pasuruan 67155
            </span>
            <span className="w-px h-3.5 bg-current opacity-30" />
            {certifications.map((cert) => (
              <span
                key={cert.label}
                className="flex items-center gap-1 font-medium"
              >
                <cert.icon className="w-3 h-3" />
                {cert.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ====== Main Nav ====== */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Image
            src="/images/logo-migasstell.png"
            alt="Migas Stell Logo"
            width={36}
            height={36}
            className="rounded-lg object-contain"
          />
          <span
            className={
              "text-lg font-bold tracking-tight transition-colors " +
              (dark ? "text-slate-900" : "text-white")
            }
          >
            Migas <span className="text-amber-500">Stell</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={
                "px-4 py-2 text-sm font-medium rounded-md transition-colors " +
                (pathname === l.href
                  ? dark
                    ? "text-amber-700 bg-amber-50"
                    : "text-amber-300 bg-white/10"
                  : dark
                  ? "text-slate-700 hover:text-amber-700 hover:bg-amber-50"
                  : "text-white/90 hover:text-white hover:bg-white/10")
              }
            >
              {l.label}
            </Link>
          ))}
          <a href="https://wa.me/6281231401985" target="_blank" rel="noopener noreferrer">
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
          {dark ? (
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

      {/* ====== Mobile Menu ====== */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden bg-white border-b border-slate-200 shadow-lg"
        >
          <div className="px-4 py-4 space-y-1">
            {/* Company info */}
            <div className="px-3 pb-3 mb-2 border-b border-slate-100 space-y-2">
              <p className="text-xs font-semibold text-slate-800 uppercase tracking-wider">
                PT AWECO INDOSTEEL PERKASA
              </p>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Phone className="w-3 h-3 shrink-0" />
                <a href="tel:+6281231401985" className="hover:text-amber-700 transition-colors">
                  +62 812 3140 1985
                </a>
                <span className="text-slate-300">|</span>
                <a href="https://wa.me/6281231401985" target="_blank" rel="noopener noreferrer" className="hover:text-amber-700 transition-colors">
                  0812 3140 1985
                </a>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Mail className="w-3 h-3 shrink-0" />
                <a href="mailto:sales01@aweco.co.id" className="hover:text-amber-700 transition-colors">
                  sales01@aweco.co.id
                </a>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <MapPin className="w-3 h-3 shrink-0" />
                <span>Raya Wonoayu 26C Gempol, Pasuruan 67155</span>
              </div>
            </div>

            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={
                  "block px-3 py-2.5 text-sm font-medium rounded-md transition-colors " +
                  (pathname === l.href
                    ? "bg-amber-50 text-amber-700"
                    : "text-slate-700 hover:bg-amber-50 hover:text-amber-700")
                }
              >
                {l.label}
              </Link>
            ))}

            {/* Mobile certifications */}
            <div className="px-3 pt-3 mt-2 border-t border-slate-100">
              <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold mb-2">
                Sertifikasi
              </p>
              <div className="flex flex-wrap gap-2">
                {certifications.map((cert) => (
                  <span
                    key={cert.label}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700 bg-amber-50 px-2 py-1 rounded"
                  >
                    <cert.icon className="w-3 h-3" />
                    {cert.label}
                  </span>
                ))}
              </div>
            </div>

            <a href="https://wa.me/6281231401985" target="_blank" rel="noopener noreferrer">
              <Button className="w-full mt-3 bg-amber-600 hover:bg-amber-700 text-white">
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
