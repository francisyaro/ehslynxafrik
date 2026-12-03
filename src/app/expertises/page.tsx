import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export const metadata = {
  title: 'Nos expertises',
  description:
    "Nos 8 domaines d'intervention : hygiène industrielle, hygiène environnementale, QEI, recherche en santé publique, management QHSE, métrologie, analyse toxicologique et formations.",
};

const EXPERTISE_CARDS = [
  {
    num: '01 / 08',
    title: 'Hygiène industrielle',
    description:
      "Anticiper, reconnaître, évaluer et maîtriser les facteurs d'exposition professionnelle aux agents chimiques, physiques et biologiques.",
    image: '/images/expertises/1-hygiene-industrielle.png',
    href: '/services#hygiene-industrielle',
  },
  {
    num: '02 / 08',
    title: 'Hygiène environnementale',
    description:
      'Surveiller et contrôler les expositions communautaires dans les compartiments air ambiant, eau, sol et gestion des déchets.',
    image: '/images/expertises/2-hygiene-environnementale.png',
    href: '/services#hygiene-environnementale',
  },
  {
    num: '03 / 08',
    title: "Qualité de l'environnement intérieur (QEI)",
    description:
      "Identifier les sources de pollution de l'air intérieur, auditer la ventilation HVAC et optimiser le confort des bâtiments.",
    image: '/images/expertises/3-qei.png',
    href: '/services#qualite-de-lenvironnement-interieur',
  },
  {
    num: '04 / 08',
    title: 'Recherche en santé publique environnementale',
    description:
      'Études épidémiologiques, analyses quantitatives des risques (QMRA, QCRA) et évaluation des contaminants émergents (PFAS).',
    image: '/images/expertises/4-recherche-sante-publique.png',
    href: '/services#recherche-en-sante-publique-environnementale',
  },
  {
    num: '05 / 08',
    title: 'Management des systèmes intégrés (QHSE)',
    description:
      'Accompagnement aux certifications ISO 45001, ISO 14001, ISO 9001, ISO 26000, conformité OSHA, EIES et biosécurité.',
    image: '/images/expertises/5-management-qhse.png',
    href: '/services#management-des-systemes-integres',
  },
  {
    num: '06 / 08',
    title: "Distribution d'équipements de métrologie",
    description:
      'Vente, location, étalonnage et support technique d’instruments de mesure certifiés pour les expositions professionnelles.',
    image: '/images/expertises/6-distribution-metrologie.png',
    href: '/produits',
  },
  {
    num: '07 / 08',
    title: 'Analyse toxicologique des médias environnementaux',
    description:
      'Dosage des composés organiques et inorganiques (air, eau, sol) via notre réseau de laboratoires accrédités aux États-Unis.',
    image: '/images/expertises/7-analyse-toxicologique.png',
    href: '/services#analyse-toxicologique-des-medias-environnementaux',
  },
  {
    num: '08 / 08',
    title: 'Cours et Formations',
    description:
      'Formations certifiantes iCertOHTA en français (modules OHTA 201 à 507), webinaires et renforcement de capacités avec LYNX Academy.',
    image: '/images/expertises/8-cours-formations.png',
    href: '/lynx-academy',
  },
];

export default function ExpertisesPage() {
  return (
    <div className="bg-[#f4f6f4] text-[#16241f]">
      {/* Header */}
      <section className="border-b border-slate-200/80 bg-[#f7f9f7] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
            NOS DOMAINES D&apos;INTERVENTION
          </div>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#16241f] sm:text-5xl">
            Nos{' '}
            <span className="font-editorial italic font-normal text-[#1b5241]">expertises.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600">
            Anticiper, reconnaître, évaluer et maîtriser les risques professionnels et
            environnementaux, avec une démarche rigoureuse et adaptée au terrain.
          </p>
        </div>
      </section>

      {/* Main Grid (8 Expertises) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-10">
          <h2 className="text-2xl font-semibold tracking-tight text-[#16241f]">
            Une expertise, un enjeu, une réponse adaptée.
          </h2>
          <p className="max-w-md text-xs leading-relaxed text-slate-500">
            Explorez nos 8 domaines d&apos;intervention et découvrez les approches, les risques
            évalués et les méthodes présentées par EHS LYNX AFRIK.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {EXPERTISE_CARDS.map((card) => (
            <Link
              key={card.num}
              href={card.href}
              className="group grid grid-cols-12 overflow-hidden rounded-xl border border-slate-200 bg-white transition-all hover:border-[#1b5241]/60 hover:shadow-sm"
            >
              <div className="col-span-4 flex items-center justify-center bg-[#f4f7f5] p-5 border-r border-slate-100">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-24 w-24 object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="col-span-8 flex flex-col justify-between p-5">
                <div>
                  <div className="text-[10px] font-bold tracking-widest text-slate-400">
                    {card.num}
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-[#16241f] group-hover:text-[#1b5241]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-3">
                    {card.description}
                  </p>
                </div>
                <div className="mt-3 flex justify-end">
                  <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-[#1b5241]" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Dark Green Banner */}
      <section className="bg-[#133b2e] py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 sm:px-6 sm:flex-row sm:items-center">
          <h2 className="text-xl font-semibold">Un besoin spécifique à évaluer ?</h2>
          <Link
            href="/info-contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#1b5241] border border-emerald-400/30 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors self-start"
          >
            <span>Présenter votre projet</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
