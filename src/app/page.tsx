import Link from 'next/link';
import {
  ArrowUpRight,
  BookOpen,
  FlaskConical,
  Leaf,
  ShieldCheck,
  ShoppingBag,
  GraduationCap,
  Video,
  Waves,
  Wind,
} from 'lucide-react';
import { BRANDS } from '@/lib/data/catalog';
import { HeroCarousel } from '@/components/HeroCarousel';

const ACTION_DOMAINS = [
  {
    num: '01 / 06',
    title: 'Hygiène industrielle',
    description:
      "Anticiper, reconnaître, évaluer et maîtriser les facteurs d'exposition professionnelle.",
    href: '/expertises#hygiene-industrielle',
    icon: Waves,
  },
  {
    num: '02 / 06',
    title: "Qualité de l'environnement intérieur",
    description:
      "Identifier les sources de pollution et évaluer les paramètres de l'air dans les bâtiments.",
    href: '/expertises#qualite-de-lenvironnement-interieur',
    icon: Wind,
  },
  {
    num: '03 / 06',
    title: 'Hygiène environnementale',
    description:
      'Surveiller les expositions communautaires aux facteurs physiques, chimiques et biologiques.',
    href: '/expertises#hygiene-environnementale',
    icon: Leaf,
  },
  {
    num: '04 / 06',
    title: 'Management des systèmes intégrés',
    description:
      'Accompagner les organisations dans la conformité et le renforcement de leurs systèmes de management.',
    href: '/expertises#management-des-systemes-integres',
    icon: ShieldCheck,
  },
  {
    num: '05 / 06',
    title: 'Analyse toxicologique des médias environnementaux',
    description:
      "Analyser les composés organiques et inorganiques dans les milieux environnementaux, en particulier l'air.",
    href: '/expertises#analyse-toxicologique-des-medias-environnementaux',
    icon: FlaskConical,
  },
  {
    num: '06 / 06',
    title: 'Formation & compétences',
    description: 'Faire progresser les compétences de vos équipes avec LYNX Academy.',
    href: 'https://lynx-academy.vercel.app/',
    icon: BookOpen,
  },
];

const SECTORS = [
  { num: '01', name: 'Mines & carrières' },
  { num: '02', name: 'Industrie & énergie' },
  { num: '03', name: 'BTP & infrastructures' },
  { num: '04', name: 'Institutions & ONG' },
  { num: '05', name: 'Santé & laboratoires' },
  { num: '06', name: 'Transport & logistique' },
];

export default function HomePage() {
  return (
    <div className="bg-[#f4f6f4] text-[#16241f]">
      {/* 1. HERO CAROUSEL (7 SLIDES) */}
      <HeroCarousel />

      {/* 2. PARTNERS STRIP */}
      <section className="border-b border-slate-200/80 bg-white py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#1b5241]">
              MARQUES PARTENAIRES
            </div>
            <div className="mt-1 text-sm font-semibold text-[#16241f]">
              Des fabricants de référence
            </div>
          </div>

          <div className="grid grid-cols-2 items-center gap-6 sm:grid-cols-4 lg:col-span-9">
            {BRANDS.filter((b) => b.logo).map((brand, idx, arr) => (
              <div
                key={brand.id}
                className={`flex items-center justify-center px-4 py-2 ${
                  idx < arr.length - 1 ? 'sm:border-r sm:border-slate-200' : ''
                }`}
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="h-12 w-auto max-w-[170px] object-contain sm:h-14"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. NOS DOMAINES D'ACTION */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-end gap-6 mb-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#1b5241]">
                — NOS DOMAINES D&apos;ACTION
              </div>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#16241f] sm:text-4xl">
                La prévention se construit sur des{' '}
                <span className="font-editorial italic font-normal text-[#1b5241]">faits.</span>
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-slate-600 lg:col-span-5">
              De l&apos;identification des risques à la mise en œuvre de solutions, nous associons
              démarche scientifique, connaissance du terrain et accompagnement sur mesure.
            </p>
          </div>

          <div className="grid grid-cols-1 border border-slate-200 md:grid-cols-3">
            {ACTION_DOMAINS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.num}
                  href={item.href}
                  className={`group flex flex-col justify-between bg-white p-7 transition-colors hover:bg-[#f9fbf9] ${
                    idx % 3 !== 2 ? 'md:border-r md:border-slate-200' : ''
                  } ${idx < 3 ? 'border-b border-slate-200' : 'border-b md:border-b-0 border-slate-200'}`}
                >
                  <div>
                    <div className="text-[10px] font-semibold tracking-widest text-slate-400">
                      {item.num}
                    </div>
                    <div className="mt-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf4f0] text-[#1b5241]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-base font-bold text-[#16241f] group-hover:text-[#1b5241]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6 flex justify-end">
                    <ArrowUpRight className="h-4 w-4 text-[#1b5241] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. NOTRE MÉTHODOLOGIE / POURQUOI NOUS FAIRE CONFIANCE */}
      <section className="border-y border-slate-200/80 bg-[#f7f9f7] py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Link
              href="/a-propos"
              className="group relative block overflow-hidden rounded-sm bg-slate-900 min-h-[380px]"
            >
              <img
                src="/images/observer-mesurer-agir.jpg"
                alt="Observer. Mesurer. Agir."
                className="h-full w-full min-h-[380px] object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/10" />
              <div className="absolute right-0 top-0 flex h-12 w-12 items-center justify-center bg-[#edf4f0] text-[#1b5241]">
                <ArrowUpRight className="h-4 w-4" />
              </div>
              <div className="absolute bottom-7 left-7 text-white">
                <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-300">
                  NOTRE APPROCHE
                </div>
                <div className="mt-2 text-3xl font-semibold leading-tight sm:text-4xl">
                  Observer.
                  <br />
                  Mesurer.
                  <br />
                  <span className="font-editorial italic font-normal text-white">Agir.</span>
                </div>
              </div>
            </Link>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#1b5241]">
              — POURQUOI NOUS FAIRE CONFIANCE
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#16241f] sm:text-4xl">
              Les bons choix commencent par une{' '}
              <span className="font-editorial italic font-normal text-[#1b5241]">
                mesure juste.
              </span>
            </h2>
            <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
              Les environnements professionnels présentent des risques complexes. Notre mission est
              de les rendre compréhensibles, mesurables et maîtrisables pour éclairer vos décisions.
            </p>

            <div className="divide-y divide-slate-200 border-t border-slate-200">
              <div className="flex items-start gap-5 py-4">
                <span className="text-[11px] font-bold text-[#1b5241] pt-0.5">01</span>
                <div>
                  <div className="text-xs font-bold text-[#16241f]">
                    Comprendre les enjeux du terrain
                  </div>
                  <div className="mt-0.5 text-xs text-slate-600">
                    Une lecture concrète des situations de travail et de leurs contraintes.
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-5 py-4">
                <span className="text-[11px] font-bold text-[#1b5241] pt-0.5">02</span>
                <div>
                  <div className="text-xs font-bold text-[#16241f]">
                    Mobiliser les bonnes méthodes
                  </div>
                  <div className="mt-0.5 text-xs text-slate-600">
                    Des approches techniques adaptées aux objectifs d&apos;évaluation.
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-5 py-4">
                <span className="text-[11px] font-bold text-[#1b5241] pt-0.5">03</span>
                <div>
                  <div className="text-xs font-bold text-[#16241f]">
                    Transformer les données en actions
                  </div>
                  <div className="mt-0.5 text-xs text-slate-600">
                    Des conclusions compréhensibles et des pistes d&apos;amélioration utiles.
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/a-propos"
                className="inline-flex items-center gap-2 border-b border-slate-300 pb-1 text-xs font-bold text-[#16241f] hover:border-[#1b5241] hover:text-[#1b5241]"
              >
                <span>Découvrir EHS LYNX AFRIK</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#1b5241]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BOUTIQUE MÉTROLOGIE */}
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#1b5241]">
              — NOTRE BOUTIQUE EN LIGNE
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#16241f] sm:text-4xl">
              Vos équipements de métrologie,{' '}
              <span className="font-editorial italic font-normal text-[#1b5241]">
                sur un espace dédié.
              </span>
            </h2>
            <p className="text-xs leading-relaxed text-slate-600 sm:text-sm max-w-lg">
              Pour découvrir nos instruments, consulter les références et préparer vos achats,
              rendez-vous sur LYNX AFRIK SHOP, notre boutique en ligne spécialisée.
            </p>
            <div className="pt-2 space-y-2">
              <Link
                href="https://www.lynxafrik.shop/" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#1b5241] px-5 py-3 text-xs font-semibold text-white hover:bg-[#133b2e] transition-colors"
              >
                <span>Découvrir la boutique</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <div className="text-[11px] text-slate-400">
                Accès direct à la boutique dans un nouvel onglet
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Link
              href="https://www.lynxafrik.shop/" target="_blank" rel="noopener noreferrer"
              className="group block rounded-md border border-slate-200 bg-white p-8 shadow-sm transition-all hover:border-[#1b5241]/60"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#edf4f0] text-[#1b5241]">
                  <ShoppingBag className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  PLATEFORME SPÉCIALISÉE
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#1b5241]" />
                </span>
              </div>

              <div className="mt-8 text-3xl font-extrabold tracking-tight text-[#16241f]">
                LYNX AFRIK
                <br />
                <span className="text-[#1b5241]">SHOP</span>
              </div>
              <div className="mt-2 text-xs text-slate-500">
                Équipements de métrologie · Hygiène industrielle · Prévention
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-bold text-[#16241f]">
                <span>www.lynxafrik.shop</span>
                <ArrowUpRight className="h-4 w-4 text-[#1b5241]" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. SECTEURS D'ACTIVITÉ */}
      <section className="bg-[#133432] py-16 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-300">
              — SECTEURS D&apos;INTERVENTION
            </div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Chaque secteur a ses risques.
              <br />
              <span className="font-editorial italic font-normal text-emerald-200">
                Nous en connaissons les enjeux.
              </span>
            </h2>
            <p className="text-xs leading-relaxed text-emerald-100/80 sm:text-sm max-w-sm">
              Nous adaptons nos méthodes et nos solutions aux environnements de travail de chaque
              organisation.
            </p>
            <div className="pt-3">
              <Link
                href="/info-contact"
                className="inline-flex items-center gap-2 rounded-md border border-emerald-400/35 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-900/50 transition-colors"
              >
                <span>Parlons de votre secteur</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="divide-y divide-emerald-800/60 border-y border-emerald-800/60 lg:col-span-7">
            {SECTORS.map((sec) => (
              <Link
                key={sec.num}
                href="/info-contact"
                className="group flex items-center justify-between py-4 transition-colors hover:bg-emerald-900/20 px-2"
              >
                <div className="flex items-center gap-6">
                  <span className="text-[11px] font-semibold text-emerald-300">{sec.num}</span>
                  <span className="text-sm font-semibold text-white group-hover:text-emerald-200">
                    {sec.name}
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-emerald-300" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FORMATION CERTIFIANTE — LYNX ACADEMY */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-6">
          <div className="rounded-xl border border-purple-100 bg-[#f6f3fc] p-8 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#5b21b6]">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
                  LYNX ACADEMY
                </div>
                <h2 className="text-3xl font-semibold tracking-tight text-[#16241f] sm:text-4xl">
                  La connaissance au service
                  <br />
                  <span className="font-editorial italic font-normal text-[#5b21b6]">
                    de la prévention.
                  </span>
                </h2>
                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm max-w-lg">
                  Explorez un espace dédié aux formations, aux webinaires et aux ressources en
                  hygiène industrielle et environnementale. Développez les compétences qui font la
                  différence sur le terrain.
                </p>
                <div className="pt-2 space-y-2">
                  <Link
                    href="https://lynx-academy.vercel.app/" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-[#5b21b6] px-5 py-3 text-xs font-semibold text-white hover:bg-[#4c1d95] transition-colors"
                  >
                    <span>Découvrir LYNX Academy</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <div className="text-[11px] text-slate-400">
                    Accès à la plateforme de formation dans un nouvel onglet
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <Link
                  href="https://lynx-academy.vercel.app/" target="_blank" rel="noopener noreferrer"
                  className="block overflow-hidden rounded-xl border border-purple-200 bg-white shadow-xs hover:shadow-md transition-all"
                >
                  <div className="flex items-center justify-center p-8">
                    <img
                      src="/images/favicon-lynxacademy-grand.fw.png"
                      alt="LYNX Academy"
                      className="h-44 w-auto object-contain"
                    />
                  </div>
                  <div className="flex items-center justify-between bg-[#ede9fe] px-5 py-3.5 text-xs font-bold text-[#5b21b6]">
                    <span>Apprendre. Comprendre. Prévenir.</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Link
              href="https://lynx-academy.vercel.app/" target="_blank" rel="noopener noreferrer"
              className="group rounded-xl border border-slate-200 bg-white p-6 hover:border-[#5b21b6]/50 transition-colors"
            >
              <div className="flex items-start justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#f3e8ff] text-[#5b21b6]">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#5b21b6]" />
              </div>
              <div className="mt-5 text-[10px] font-bold uppercase tracking-wider text-[#5b21b6]">
                FORMATIONS
              </div>
              <h3 className="mt-1 text-sm font-bold text-[#16241f]">Hygiène industrielle</h3>
              <p className="mt-1.5 text-xs text-slate-600">
                Comprendre les expositions et renforcer les pratiques de prévention.
              </p>
            </Link>

            <Link
              href="https://lynx-academy.vercel.app/" target="_blank" rel="noopener noreferrer"
              className="group rounded-xl border border-slate-200 bg-white p-6 hover:border-[#5b21b6]/50 transition-colors"
            >
              <div className="flex items-start justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#f3e8ff] text-[#5b21b6]">
                  <Video className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#5b21b6]" />
              </div>
              <div className="mt-5 text-[10px] font-bold uppercase tracking-wider text-[#5b21b6]">
                WEBINAIRES
              </div>
              <h3 className="mt-1 text-sm font-bold text-[#16241f]">Échanges d&apos;experts</h3>
              <p className="mt-1.5 text-xs text-slate-600">
                Explorer les méthodes, les enjeux et les innovations du secteur.
              </p>
            </Link>

            <Link
              href="https://lynx-academy.vercel.app/" target="_blank" rel="noopener noreferrer"
              className="group rounded-xl border border-slate-200 bg-white p-6 hover:border-[#5b21b6]/50 transition-colors"
            >
              <div className="flex items-start justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#f3e8ff] text-[#5b21b6]">
                  <BookOpen className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#5b21b6]" />
              </div>
              <div className="mt-5 text-[10px] font-bold uppercase tracking-wider text-[#5b21b6]">
                RESSOURCES
              </div>
              <h3 className="mt-1 text-sm font-bold text-[#16241f]">Bibliothèque métier</h3>
              <p className="mt-1.5 text-xs text-slate-600">
                Accéder à des références utiles pour approfondir vos connaissances.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. VOTRE PROCHAIN PAS */}
      <section className="border-t border-slate-200/80 bg-[#f4f6f4] py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#1b5241]">
              VOTRE PROCHAIN PAS
            </div>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#16241f] sm:text-4xl">
              Un environnement plus sûr
              <br />
              commence par{' '}
              <span className="font-editorial italic font-normal text-[#1b5241]">
                une conversation.
              </span>
            </h2>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
              Une question technique, un besoin d&apos;équipement ou un projet de formation ?
              Échangeons sur la solution qui vous convient.
            </p>
            <Link
              href="/info-contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#1b5241] px-5 py-3 text-xs font-semibold text-white hover:bg-[#133b2e] transition-colors"
            >
              <span>Nous contacter</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
