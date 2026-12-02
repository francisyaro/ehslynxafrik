'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ClipboardList,
  Menu,
  X,
  Phone,
  ShieldCheck,
  GraduationCap,
  ChevronRight,
  UserCircle,
} from 'lucide-react';
import { useQuoteCart } from '@/context/QuoteCartContext';

const NAV_LINKS = [
  { href: '/', label: 'Accueil' },
  { href: '/a-propos', label: 'À propos' },
  { href: '/services', label: 'Services' },
  { href: '/produits', label: 'Métrologie' },
  { href: '/lynx-academy', label: 'LYNX Academy' },
  { href: '/info-contact', label: 'Info & Contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalQuantity } = useQuoteCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Top institutional bar */}
      <div className="bg-slate-950 text-slate-200 text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              Branche africaine de EHS LYNX LLC (USA) • Agréé OHTA
            </span>
            <span className="hidden md:inline text-slate-400">|</span>
            <span className="hidden md:inline text-slate-300">
              Burkina Faso • Côte d&apos;Ivoire • Sénégal • Mali • Guinée • Niger • Bénin • Togo
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="tel:+22605181881"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <Phone className="h-3 w-3 text-emerald-400" />
              +226 05 18 18 81
            </a>
            <Link
              href="/connexion"
              className="inline-flex items-center gap-1 hover:text-emerald-300"
            >
              <UserCircle className="h-3.5 w-3.5" />
              Espace Membre / Admin
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative h-12 w-auto overflow-hidden rounded-lg border border-slate-200 bg-white p-1 shadow-xs">
            <img
              src="/images/logo-ehs-lynx-official.jpg"
              alt="Logo officiel EHS-LYNX AFRIK — Hygiène Industrielle & Environnementale"
              className="h-full w-auto object-contain"
            />
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-extrabold tracking-tight text-slate-900 group-hover:text-emerald-700 transition-colors">
              EHS LYNX AFRIK
            </div>
            <div className="text-[11px] font-medium text-slate-500">
              Hygiène Industrielle &amp; Environnementale
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Navigation principale">
          {NAV_LINKS.map((link) => {
            const active = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-emerald-50 text-emerald-800'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/demande-de-devis"
            className="relative inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 hover:border-emerald-600 hover:text-emerald-700 transition-all"
          >
            <ClipboardList className="h-4 w-4 text-emerald-700" />
            <span className="hidden sm:inline">Demande de devis</span>
            {totalQuantity > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1.5 text-xs font-bold text-white">
                {totalQuantity}
              </span>
            )}
          </Link>

          <Link
            href="/lynx-academy"
            className="hidden md:inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-sm font-semibold text-white shadow-xs hover:bg-emerald-800 transition-colors"
          >
            <GraduationCap className="h-4 w-4" />
            <span>iCertOHTA</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 lg:hidden"
            aria-label="Ouvrir le menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-emerald-50 hover:text-emerald-800"
              >
                <span>{link.label}</span>
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </Link>
            ))}
            <Link
              href="/connexion"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <UserCircle className="h-4 w-4" />
              Espace Membre / Admin
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
