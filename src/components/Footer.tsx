import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_INFO } from '@/lib/data/institutional';

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-[#f4f6f4] text-[#16241f]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Left CTA block */}
          <div className="space-y-4 md:col-span-6">
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              CONSTRUISONS DES ENVIRONNEMENTS PLUS SÛRS
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#16241f] sm:text-4xl">
              Vos défis.
              <br />
              <span className="font-editorial italic font-normal text-[#1b5241]">
                Notre engagement.
              </span>
            </h2>
            <div className="pt-2">
              <Link
                href="/info-contact"
                className="inline-flex items-center gap-2 rounded-md bg-[#1b5241] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#133b2e] transition-colors"
              >
                <span>Discutons de votre projet</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Middle column */}
          <div className="space-y-3 md:col-span-3">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              EXPLORER
            </h3>
            <ul className="space-y-2.5 text-xs font-medium text-slate-600">
              <li>
                <Link href="/expertises" className="hover:text-[#1b5241] transition-colors">
                  Nos expertises
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.lynxafrik.shop/" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#1b5241] transition-colors"
                >
                  <span>Boutique en ligne</span>
                  <ArrowUpRight className="h-3 w-3 text-[#1b5241]" />
                </Link>
              </li>
              <li>
                <Link
                  href="https://lynx-academy.vercel.app/" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#1b5241] transition-colors"
                >
                  <span>LYNX Academy</span>
                  <ArrowUpRight className="h-3 w-3 text-[#1b5241]" />
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="hover:text-[#1b5241] transition-colors">
                  À propos
                </Link>
              </li>
            </ul>
          </div>

          {/* Right column */}
          <div className="space-y-3 md:col-span-3">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              EN SAVOIR PLUS
            </h3>
            <ul className="space-y-2.5 text-xs font-medium text-slate-600">
              <li>
                <Link href="/ressources" className="hover:text-[#1b5241] transition-colors">
                  Ressources
                </Link>
              </li>
              <li>
                <Link href="/demande-de-devis" className="hover:text-[#1b5241] transition-colors">
                  Demander un devis
                </Link>
              </li>
              <li>
                <Link href="/info-contact" className="hover:text-[#1b5241] transition-colors">
                  Nous contacter
                </Link>
              </li>
              <li>
                <Link href="/connexion" className="hover:text-[#1b5241] transition-colors">
                  Informations légales
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom brand & contact strip */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-slate-200/80 pt-6 sm:flex-row sm:items-center">
          <div>
            <div className="text-sm font-extrabold tracking-tight text-[#16241f]">
              EHS <span className="text-[#1b5241]">LYNX</span> AFRIK
            </div>
            <div className="text-[11px] text-slate-500">
              Hygiène industrielle &amp; environnementale
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-600">
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#1b5241]"
            >
              <Mail className="h-3.5 w-3.5 text-slate-400" />
              {SITE_INFO.email}
            </a>
            <a
              href="tel:+22605181881"
              className="inline-flex items-center gap-1.5 hover:text-[#1b5241]"
            >
              <Phone className="h-3.5 w-3.5 text-slate-400" />
              {SITE_INFO.phoneBf}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-slate-400" />
              Ouagadougou, Burkina Faso
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-slate-200/60 pt-4 text-[11px] text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} EHS LYNX AFRIK. Tous droits réservés.</p>
          <p>Une approche fondée sur la mesure et la prévention.</p>
        </div>
      </div>
    </footer>
  );
}
