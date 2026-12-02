import Link from 'next/link';
import { Mail, MapPin, Phone, ShieldCheck, FileText, ArrowUpRight } from 'lucide-react';
import { SITE_INFO } from '@/lib/data/institutional';

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Logo */}
          <div className="space-y-4">
            <div className="inline-block rounded-xl bg-white p-2 shadow-sm">
              <img
                src="/images/logo-ehs-lynx-official.jpg"
                alt="EHS-LYNX AFRIK"
                className="h-14 w-auto object-contain"
              />
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Branche africaine du cabinet américain{' '}
              <strong className="text-white">EHS LYNX LLC</strong>. Cabinet pionnier en hygiène
              industrielle, métrologie de précision, analyses toxicologiques et formation agréée
              OHTA en Afrique francophone.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-700/60 bg-emerald-950/60 px-3 py-1 text-xs font-medium text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Premier centre agréé iCertOHTA en Afrique francophone
            </div>
          </div>

          {/* Contact & Localisation */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Coordonnées Officielles
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>
                  {SITE_INFO.addressPhysical}
                  <br />
                  <span className="text-xs text-slate-400">{SITE_INFO.addressPostal}</span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>
                  Burkina / Afrique :{' '}
                  <a
                    href="tel:+22605181881"
                    className="font-semibold text-white hover:text-emerald-300"
                  >
                    {SITE_INFO.phoneBf}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>
                  USA / International :{' '}
                  <a
                    href="tel:+16462698937"
                    className="font-semibold text-white hover:text-emerald-300"
                  >
                    {SITE_INFO.phoneInt}
                  </a>
                </span>
              </li>
            </ul>
          </div>

          {/* Navigation Rapide */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Expertises &amp; Solutions
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services" className="hover:text-emerald-300 transition-colors">
                  Les 8 Pôles d&apos;Expertise EHS
                </Link>
              </li>
              <li>
                <Link href="/produits" className="hover:text-emerald-300 transition-colors">
                  Catalogue de Métrologie (11 catégories)
                </Link>
              </li>
              <li>
                <Link href="/lynx-academy" className="hover:text-emerald-300 transition-colors">
                  LYNX Academy (Cursus iCertOHTA)
                </Link>
              </li>
              <li>
                <Link href="/demande-de-devis" className="hover:text-emerald-300 transition-colors">
                  Panier de Cotation &amp; Devis RFQ
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="hover:text-emerald-300 transition-colors">
                  À propos &amp; Partenaires Internationaux
                </Link>
              </li>
            </ul>
          </div>

          {/* CTA Évaluation Gratuite */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Diagnostic Préliminaire
            </div>
            <p className="text-sm font-medium text-white leading-snug">
              Contactez EHS LYNX AFRIK aujourd&apos;hui pour évaluer gratuitement les risques
              d&apos;expositions professionnelles dans votre entreprise.
            </p>
            <div className="flex flex-col gap-2 pt-1">
              <Link
                href="/demande-de-devis?mode=besoins"
                className="inline-flex items-center justify-between rounded-lg bg-emerald-600 px-3.5 py-2.5 text-xs font-bold text-white hover:bg-emerald-500 transition-colors"
              >
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="h-4 w-4" />
                  Fiche d&apos;expression de besoins
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/lynx-academy#bibliotheque"
                className="inline-flex items-center justify-between rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700 transition-colors"
              >
                <span>Catalogue &amp; Bibliothèque SST</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} EHS LYNX AFRIK SARL — Tous droits réservés. Branche
            africaine de EHS LYNX LLC (USA).
          </p>
          <div className="flex items-center gap-4">
            <Link href="/connexion" className="hover:text-slate-300">
              Portail Client &amp; Admin
            </Link>
            <span>•</span>
            <Link href="/info-contact" className="hover:text-slate-300">
              Mentions &amp; Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
