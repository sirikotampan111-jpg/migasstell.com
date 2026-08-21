"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Globe, Building2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image
                src="/images/logo-migasstell.png"
                alt="Migas Stell Logo"
                width={36}
                height={36}
                className="rounded-lg object-contain"
              />
              <span className="text-lg font-bold text-white">
                Migas <span className="text-amber-500">Stell</span>
              </span>
            </Link>
            <p className="text-sm font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-amber-500" />
              PT AWECO INDOSTEEL PERKASA
            </p>
            <p className="text-sm leading-relaxed">
              Kontraktor fabrikasi tangki migas terpercaya untuk proyek industri
              di seluruh Indonesia dan Timor-Leste.
            </p>
          </div>

          {/* Layanan */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Layanan
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/layanan" className="hover:text-amber-400 transition-colors">
                  Fabrikasi Tangki
                </Link>
              </li>
              <li>
                <Link href="/layanan" className="hover:text-amber-400 transition-colors">
                  Pressure Vessel
                </Link>
              </li>
              <li>
                <Link href="/layanan" className="hover:text-amber-400 transition-colors">
                  Piping Fabrication
                </Link>
              </li>
              <li>
                <Link href="/layanan" className="hover:text-amber-400 transition-colors">
                  Erection Tank
                </Link>
              </li>
              <li>
                <Link href="/layanan" className="hover:text-amber-400 transition-colors">
                  Dukungan EPC
                </Link>
              </li>
            </ul>
          </div>

          {/* Wilayah */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Wilayah Layanan
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/kontak" className="hover:text-amber-400 transition-colors">
                  Kalimantan
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="hover:text-amber-400 transition-colors">
                  Papua
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="hover:text-amber-400 transition-colors">
                  Sulawesi
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="hover:text-amber-400 transition-colors">
                  Timor-Leste
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="hover:text-amber-400 transition-colors">
                  Sumatera & Jawa
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Kontak
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <Building2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>PT AWECO INDOSTEEL PERKASA</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>Raya Wonoayu 26C Gempol, Pasuruan 67155, East Java, Indonesia</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <div>
                  <a href="tel:+6281231401985" className="hover:text-amber-400 transition-colors">+62 343 858 458</a>
                  <span className="text-slate-600 mx-1">|</span>
                  <a href="https://wa.me/6281231401985" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">08123 140 1985</a>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <a href="mailto:sales01@aweco.co.id" className="hover:text-amber-400 transition-colors">
                  sales01@aweco.co.id
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <a href="https://www.aweco.co.id" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
                  www.aweco.co.id
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-slate-800" />

        {/* SEO footer text */}
        <div className="text-xs text-slate-600 leading-relaxed max-w-4xl mb-6">
          <p>
            Migas Stell adalah kontraktor fabrikasi tangki migas yang melayani
            pembuatan tangki penyimpanan, tangki migas Pertamina, tangki avtur bridge,
            tangki refueller, tangki BBM, tangki merah putih, tangki biru putih, tangki
            solar industri, tangki minyak, tangki industri, tangki storage, tangki
            custom, tangki gas LPG, tangki kapsul, tangki pendam, tangki ber tekanan
            tinggi, tangki semi bottom, tangki full bottom, skid tank, pressure vessel,
            piping, dan instalasi tangki industri di Kalimantan (Balikpapan, Samarinda,
            Bontang, Tarakan), Papua (Sorong, Fakfak, Teluk Bintuni), Sulawesi
            (Makassar, Morowali, Luwuk, Donggala), Timor-Leste (Dili), serta wilayah
            industri migas lainnya di Indonesia. Steel tank fabrication Indonesia
            terpercaya.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} PT AWECO INDOSTEEL PERKASA. All rights reserved.
          </p>
          <p>Kontraktor Fabrikasi Tangki Migas Indonesia</p>
        </div>
      </div>
    </footer>
  );
}
