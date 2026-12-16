'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useQuoteCart } from '@/context/QuoteCartContext';

const MENU_ITEMS = [
  { href: '/', label: 'Accueil', externalArrow: false },
  { href: '/expertises', label: 'Expertises', externalArrow: false },
  { href: 'https://www.lynxafrik.shop/', label: 'Boutique', externalArrow: true },
  { href: 'https://lynx-academy.vercel.app/', label: 'LYNX Academy', externalArrow: true },
  { href: '/a-propos', label: 'À propos', externalArrow: false },
  { href: '/ressources', label: 'Ressources', externalArrow: false },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalQuantity } = useQuoteCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Top editorial bar */}
      <div className="border-b border-slate-100 bg-[#f7f9f7] text-[11px] font-medium text-slate-600">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6">
          <div className="flex items-center gap-2 tracking-wider uppercase text-[#1b5241] font-semibold">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1b5241]" />
            LA SCIENCE DE LA PRÉVENTION
          </div>
          <div className="hidden sm:flex items-center gap-4 text-slate-500">
            <span>Ouagadougou · Afrique de l&apos;Ouest &amp; centrale</span>
            {totalQuantity > 0 && (
              <Link
                href="/demande-de-devis"
                className="rounded-full bg-[#1b5241] px-2.5 py-0.5 text-[10px] font-bold text-white"
              >
                Devis ({totalQuantity})
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <img
            src="/images/logo-ehs-lynx-official.jpg"
            alt="EHS LYNX AFRIK"
            className="h-10 w-auto object-contain"
          />
          <div className="leading-tight">
            <div className="text-sm font-extrabold tracking-tight text-[#16241f]">
              EHS<span className="font-semibold text-[#1b5241]">LYNX</span>
            </div>
            <div className="text-[10px] font-semibold tracking-[0.2em] text-slate-500">AFRIK</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Navigation principale">
          {MENU_ITEMS.map((item) => {
            const isExternal = item.href.startsWith('http');
            const active = isExternal
              ? false
              : item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href) ||
                  (item.href === '/expertises' && pathname.startsWith('/services'));
            return (
              <Link
                key={item.href}
                href={item.href}
                {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className={`inline-flex items-center gap-1 border-b-2 py-1 text-[13px] font-medium transition-colors ${
                  active
                    ? 'border-[#1b5241] text-[#16241f] font-semibold'
                    : 'border-transparent text-slate-600 hover:text-[#16241f]'
                }`}
              >
                <span>{item.label}</span>
                {item.externalArrow && <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/info-contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-[#1b5241] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#133b2e] transition-colors"
          >
            <span>Parlons de votre projet</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-md border border-slate-200 p-2 text-slate-700 lg:hidden"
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
            {MENU_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                {...(item.href.startsWith('http')
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-[#f4f6f4]"
              >
                <span>{item.label}</span>
                {item.externalArrow && <ArrowUpRight className="h-4 w-4 text-slate-400" />}
              </Link>
            ))}
            <Link
              href="/info-contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-md bg-[#1b5241] px-4 py-2.5 text-xs font-semibold text-white"
            >
              <span>Parlons de votre projet</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
