import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  FlaskConical,
  Gauge,
  GraduationCap,
  Leaf,
  Plus,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { INSTITUTIONAL_SERVICES } from '@/lib/data/institutional';
import { BRANDS } from '@/lib/data/catalog';

const HOME_EXPERTISES = INSTITUTIONAL_SERVICES.slice(0, 6);

const SECTORS_LIST = [
  {
    name: 'Mines & BTP',
    detail:
      'Poussières de silice, bruit, vibrations corps entier/main-bras, stress thermique WBGT et Fit-Testing.',
  },
  {
    name: 'Industrie Générale',
    detail:
      'Vapeurs organiques, solvants, bruit industriel, ventilation LEV et conformité ISO 45001 / 14001.',
  },
  {
    name: 'Institutions gouvernementales & ONG',
    detail:
      'Audits réglementaires, santé publique environnementale (QMRA/QCRA) et renforcement des capacités.',
  },
  {
    name: 'Banques, Finance & Tertiaire',
    detail:
      'Qualité de l’environnement intérieur (QEI), CO2, confort HVAC, éclairage et ergonomie des bureaux.',
  },
  {
    name: 'Santé & Laboratoires',
    detail:
      'Biosécurité, gaz anesthésiques, rayonnements ionisants, gestion des déchets biomédicaux et Fit-Testing.',
  },
  {
    name: 'Énergie, Télécoms & Transports',
    detail:
      'Champs électromagnétiques (WaveMon/MonitEM), bruit environnemental et espaces confinés.',
  },
];

export default function HomePage() {
  return (
    <div className="bg-[#f4f6f4] text-[#16241f]">
      {/* 1. SPLIT HERO */}
      <section className="border-b border-slate-200/80 bg-[#f7f9f7]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center lg:grid-cols-12">
          <div className="px-4 py-14 sm:px-6 lg:col-span-6 lg:py-20 lg:pr-12">
            <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1b5241]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1b5241]" />
              Hygiène Industrielle &amp; Environnementale
            </div>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#16241f] sm:text-5xl lg:leading-[1.12]">
              Mesurer avec précision.
              <br />
              <span className="font-editorial italic font-normal text-[#1b5241]">
                Prévenir avec confiance.
              </span>
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
              Branche africaine du cabinet américain <strong>EHS LYNX LLC</strong>. Nous assistons
              les entreprises et organisations dans l&apos;évaluation des risques d&apos;exposition,
              la métrologie de précision et la certification internationale{' '}
              <strong>iCertOHTA</strong>.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/expertises"
                className="inline-flex items-center gap-2 rounded-md bg-[#1b5241] px-5 py-3 text-xs font-semibold text-white hover:bg-[#133b2e] transition-colors"
              >
                <span>Découvrir nos expertises</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/produits"
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-5 py-3 text-xs font-semibold text-[#16241f] hover:border-[#1b5241] transition-colors"
              >
                <span>Voir nos équipements</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
              </Link>
            </div>
          </div>

          <div className="relative h-full min-h-[340px] border-t border-slate-200 bg-white p-6 lg:col-span-6 lg:border-l lg:border-t-0 lg:p-10 flex items-center justify-center">
            <div className="grid grid-cols-2 gap-4 w-full max-w-lg">
              <div className="rounded-xl border border-slate-200 bg-[#f7f9f7] p-4 flex flex-col items-center justify-center">
                <img
                  src="/products/svantek-noise-monitoring.png"
                  alt="Métrologie acoustique SVANTEK"
                  className="h-32 w-auto object-contain"
                />
                <span className="mt-2 text-[11px] font-semibold text-slate-600">
                  Bruit &amp; Vibrations
                </span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#f7f9f7] p-4 flex flex-col items-center justify-center">
                <img
                  src="/products/quantifit2.png"
                  alt="Fit-Testing QuantiFit2 OHD"
                  className="h-32 w-auto object-contain"
                />
                <span className="mt-2 text-[11px] font-semibold text-slate-600">
                  Fit-Testing Respiratoire
                </span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#f7f9f7] p-4 flex flex-col items-center justify-center">
                <img
                  src="/products/gilair-plus.png"
                  alt="Pompe d'échantillonnage GilAir Plus"
                  className="h-28 w-auto object-contain"
                />
                <span className="mt-2 text-[11px] font-semibold text-slate-600">
                  Échantillonnage d&apos;air
                </span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#f7f9f7] p-4 flex flex-col items-center justify-center">
                <img
                  src="/products/band-v2.jpg"
                  alt="SlateSafety BAND V2"
                  className="h-28 w-auto object-contain rounded-md"
                />
                <span className="mt-2 text-[11px] font-semibold text-slate-600">
                  Stress Thermique
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PARTNERS STRIP */}
      <section className="border-b border-slate-200/80 bg-white py-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-4 sm:px-6">
          <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            PARTENAIRES
          </div>
          <div className="flex flex-wrap items-center gap-8 sm:gap-12">
            {BRANDS.filter((b) => b.logo).map((brand) => (
              <img
                key={brand.id}
                src={brand.logo}
                alt={brand.name}
                className="h-7 w-auto object-contain opacity-85 hover:opacity-100 transition-opacity"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. LA PRÉVENTION SE CONSTRUIT SUR DES FAITS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-10">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1b5241]">
              — NOS DOMAINES D&apos;ACTION
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#16241f] sm:text-3xl">
              La prévention se construit sur des faits.
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-slate-600">
            Des méthodes scientifiques reconnues (AIHA, NIOSH, OSHA, ISO) pour anticiper, évaluer et
            maîtriser les risques professionnels.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HOME_EXPERTISES.map((srv, idx) => (
            <Link
              key={srv.id}
              href={`/expertises#${srv.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-6 transition-all hover:border-[#1b5241]/60 hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#edf4f0] text-[#1b5241]">
                    {idx === 0 && <ShieldCheck className="h-4 w-4" />}
                    {idx === 1 && <Building2 className="h-4 w-4" />}
                    {idx === 2 && <Leaf className="h-4 w-4" />}
                    {idx === 3 && <Award className="h-4 w-4" />}
                    {idx === 4 && <FlaskConical className="h-4 w-4" />}
                    {idx === 5 && <Gauge className="h-4 w-4" />}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400">0{idx + 1}</span>
                </div>
                <h3 className="text-sm font-bold text-[#16241f] group-hover:text-[#1b5241]">
                  {srv.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{srv.summary}</p>
              </div>
              <div className="mt-5 flex justify-end">
                <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-[#1b5241]" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <Link
            href="/expertises"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1b5241] hover:underline"
          >
            <span>Toutes nos expertises</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* 4. OBSERVER. MESURER. AGIR. */}
      <section className="border-y border-slate-200/80 bg-white py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#133b2e] p-8 text-white min-h-[300px] flex flex-col justify-end">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_60%)]" />
              <div className="relative space-y-2">
                <div className="text-3xl font-semibold leading-tight">
                  Observer.
                  <br />
                  Mesurer.
                  <br />
                  <span className="font-editorial italic font-normal text-emerald-300">Agir.</span>
                </div>
                <p className="text-xs text-emerald-100/80 max-w-sm">
                  De la stratégie d&apos;échantillonnage sur site à l&apos;analyse toxicologique
                  dans notre réseau de laboratoires accrédités aux États-Unis.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1b5241]">
              — NOTRE MÉTHODOLOGIE
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-[#16241f] sm:text-3xl">
              Les bons choix commencent par une{' '}
              <span className="font-editorial italic font-normal text-[#1b5241]">
                mesure juste.
              </span>
            </h2>
            <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
              Une prévention efficace repose sur des données fiables, traçables et interprétées
              selon les standards internationaux les plus exigeants.
            </p>
            <ul className="space-y-4 pt-1">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1b5241]" />
                <div>
                  <div className="text-xs font-bold text-[#16241f]">
                    Diagnostic rigoureux sur le terrain
                  </div>
                  <div className="text-xs text-slate-600">
                    Campagnes de métrologie conduites avec des instruments étalonnés et certifiés.
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1b5241]" />
                <div>
                  <div className="text-xs font-bold text-[#16241f]">
                    Analyses toxicologiques accréditées
                  </div>
                  <div className="text-xs text-slate-600">
                    Liaison directe avec des laboratoires accrédités AIHA-LAP / ISO 17025 aux USA.
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1b5241]" />
                <div>
                  <div className="text-xs font-bold text-[#16241f]">
                    Recommandations opérationnelles
                  </div>
                  <div className="text-xs text-slate-600">
                    Plans d&apos;action concrets hiérarchisés pour la conformité ISO 45001 et
                    locale.
                  </div>
                </div>
              </li>
            </ul>
            <Link
              href="/a-propos"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1b5241] hover:underline"
            >
              <span>Découvrir notre approche</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. LYNX AFRIK SHOP */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1b5241]">
              — BOUTIQUE MÉTROLOGIE
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-[#16241f] sm:text-3xl">
              Vos équipements de métrologie,{' '}
              <span className="font-editorial italic font-normal text-[#1b5241]">
                sur un espace dédié.
              </span>
            </h2>
            <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
              11 catégories d&apos;instruments professionnels (bruit, chaleur WBGT, vibrations,
              rayonnements, polluants de l&apos;air, QEI, Fit-Testing, analyseurs XRF) disponibles
              avec demande de devis en ligne.
            </p>
            <div className="pt-2">
              <Link
                href="/produits"
                className="inline-flex items-center gap-2 rounded-md bg-[#1b5241] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#133b2e] transition-colors"
              >
                <span>Ouvrir la boutique</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Link
              href="/produits"
              className="block rounded-2xl border border-slate-200 bg-white p-8 shadow-xs hover:border-[#1b5241]/60 transition-all"
            >
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#edf4f0] text-[#1b5241]">
                  <Gauge className="h-4 w-4" />
                </span>
                <span>Catalogue officiel 2026</span>
              </div>
              <div className="mt-6 text-2xl font-extrabold tracking-tight text-[#16241f]">
                LYNX AFRIK
                <br />
                <span className="text-[#1b5241]">SHOP</span>
              </div>
              <p className="mt-2 text-xs text-slate-500">
                SVANTEK • SENSIDYNE • OHD • SLATESAFETY • TSI • WAVECONTROL • SKC
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-[#1b5241]">
                <span>Accéder au catalogue métrologie</span>
                <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. DARK FOREST GREEN SECTORS SECTION */}
      <section className="bg-[#133b2e] py-16 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
              — SECTEURS D&apos;ACTIVITÉ
            </div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Chaque secteur a ses risques.
              <br />
              <span className="font-editorial italic font-normal text-emerald-300">
                Nous en connaissons les enjeux.
              </span>
            </h2>
            <p className="text-xs leading-relaxed text-emerald-100/80 sm:text-sm">
              Notre expertise terrain couvre les environnements les plus exigeants d&apos;Afrique de
              l&apos;Ouest et centrale.
            </p>
            <div className="pt-2">
              <Link
                href="/demande-de-devis?mode=besoins"
                className="inline-flex items-center gap-2 rounded-md border border-emerald-400/40 bg-emerald-900/40 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800/60 transition-colors"
              >
                <span>Évaluer vos risques</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="divide-y divide-emerald-800/70 border-y border-emerald-800/70 lg:col-span-7">
            {SECTORS_LIST.map((sec) => (
              <div key={sec.name} className="py-4">
                <div className="flex items-center justify-between text-sm font-semibold text-white">
                  <span>{sec.name}</span>
                  <Plus className="h-4 w-4 text-emerald-300" />
                </div>
                <p className="mt-1 text-xs text-emerald-100/70">{sec.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. LYNX ACADEMY SPOTLIGHT */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1b5241]">
                — FORMATION CERTIFIANTE
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-[#16241f] sm:text-3xl">
                La connaissance au service{' '}
                <span className="font-editorial italic font-normal text-[#1b5241]">
                  de la prévention.
                </span>
              </h2>
              <p className="text-xs leading-relaxed text-slate-600 sm:text-sm max-w-xl">
                Premier et unique centre agréé <strong>OHTA (iCertOHTA)</strong> en Afrique
                francophone. Formez vos équipes en ligne 24/7, en présentiel ou sur site minier.
              </p>
              <Link
                href="/lynx-academy"
                className="inline-flex items-center gap-2 rounded-md bg-[#1b5241] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#133b2e] transition-colors"
              >
                <span>Découvrir LYNX Academy</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-[#f7f9f7] p-6 text-center">
              <img
                src="/images/favicon-lynxacademy-grand.fw.png"
                alt="LYNX Academy"
                className="h-24 w-auto object-contain"
              />
              <div className="mt-3 text-sm font-extrabold tracking-wider text-[#16241f]">
                LYNX ACADEMY
              </div>
              <Link
                href="/lynx-academy"
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#1b5241] hover:underline"
              >
                Accéder aux 8 modules OHTA →
              </Link>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3">
            <Link
              href="/lynx-academy"
              className="rounded-xl border border-slate-200 bg-[#f7f9f7] p-4 hover:border-[#1b5241]/60 transition-colors"
            >
              <GraduationCap className="h-4 w-4 text-[#1b5241] mb-2" />
              <div className="text-xs font-bold text-[#16241f]">Cursus iCertOHTA</div>
              <div className="mt-1 text-[11px] text-slate-600">
                Modules officiels OHTA 201 à 507 en français.
              </div>
            </Link>
            <Link
              href="/lynx-academy#bibliotheque"
              className="rounded-xl border border-slate-200 bg-[#f7f9f7] p-4 hover:border-[#1b5241]/60 transition-colors"
            >
              <BookOpen className="h-4 w-4 text-[#1b5241] mb-2" />
              <div className="text-xs font-bold text-[#16241f]">Bibliothèque Virtuelle</div>
              <div className="mt-1 text-[11px] text-slate-600">
                Code du travail BF et recueils réglementaires SST.
              </div>
            </Link>
            <Link
              href="/ressources"
              className="rounded-xl border border-slate-200 bg-[#f7f9f7] p-4 hover:border-[#1b5241]/60 transition-colors"
            >
              <Sparkles className="h-4 w-4 text-[#1b5241] mb-2" />
              <div className="text-xs font-bold text-[#16241f]">Webinaires &amp; Veille</div>
              <div className="mt-1 text-[11px] text-slate-600">
                Sessions techniques et retours d&apos;expérience terrain.
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. PRE-FOOTER CONVERSATION CTA */}
      <section className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <h2 className="text-2xl font-semibold tracking-tight text-[#16241f]">
            Un environnement plus sûr commence par{' '}
            <span className="font-editorial italic font-normal text-[#1b5241]">
              une conversation.
            </span>
          </h2>
          <Link
            href="/info-contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#1b5241] px-5 py-3 text-xs font-semibold text-white hover:bg-[#133b2e] transition-colors self-start"
          >
            <span>Nous contacter</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
