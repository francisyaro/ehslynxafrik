import Link from 'next/link';
import { ArrowUpRight, BookOpen, FileText, GraduationCap, Radio } from 'lucide-react';
import { LIBRARY_RESOURCES } from '@/lib/data/academy';

export const metadata = {
  title: 'Ressources',
  description:
    'Centre de ressources EHS LYNX AFRIK : notions fondamentales, mesure et instrumentation, formation et prévention, textes réglementaires SST.',
};

const BIG_THEMES = [
  {
    eyebrow: 'NOTIONS FONDAMENTALES',
    title: 'Comprendre les expositions',
    description:
      'Repères sur les agents physiques et chimiques rencontrés dans les environnements de travail.',
    href: '/expertises',
    icon: BookOpen,
  },
  {
    eyebrow: 'ÉQUIPEMENTS & MÉTHODES',
    title: 'Mesure et instrumentation',
    description:
      'Informations sur les instruments de mesure et leurs champs d’application professionnels.',
    href: '/produits',
    icon: Radio,
  },
  {
    eyebrow: 'LYNX ACADEMY',
    title: 'Formation et prévention',
    description:
      'Des contenus pour soutenir la montée en compétences des professionnels de terrain.',
    href: '/lynx-academy',
    icon: GraduationCap,
  },
];

export default function RessourcesPage() {
  return (
    <div className="bg-[#f4f6f4] text-[#16241f]">
      {/* Header */}
      <section className="border-b border-slate-200/80 bg-[#f7f9f7] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
            CENTRE DE RESSOURCES
          </div>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#16241f] sm:text-5xl">
            Partager les connaissances.{' '}
            <span className="font-editorial italic font-normal text-[#1b5241]">
              Faire avancer la prévention.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600">
            Une porte d&apos;entrée vers les sujets, outils et formations qui éclairent les enjeux
            de l&apos;hygiène industrielle et environnementale.
          </p>
        </div>
      </section>

      {/* Explorer — Les grands thèmes */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
          — EXPLORER
        </div>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#16241f] mb-8">
          Les grands thèmes
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {BIG_THEMES.map((theme) => {
            const Icon = theme.icon;
            return (
              <Link
                key={theme.title}
                href={theme.href}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-[#1b5241]/60 hover:shadow-sm"
              >
                <div>
                  <div className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#edf4f0] text-[#1b5241]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {theme.eyebrow}
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-[#16241f] group-hover:text-[#1b5241]">
                    {theme.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{theme.description}</p>
                </div>
                <div className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-[#1b5241]">
                  <span>En savoir plus</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 flex items-center gap-2.5 text-xs text-slate-500">
          <FileText className="h-4 w-4 shrink-0 text-slate-400" />
          <span>
            Les publications et documents techniques sont progressivement enrichis après
            vérification des droits de diffusion et de la disponibilité des sources.
          </span>
        </div>

        {/* Bibliothèque Documentaire */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {LIBRARY_RESOURCES.map((res) => (
            <div
              key={res.id}
              className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5"
            >
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#1b5241]">
                  {res.category}
                </div>
                <h3 className="mt-1 text-sm font-bold text-[#16241f]">{res.title}</h3>
                <p className="mt-1 text-xs text-slate-600">{res.description}</p>
              </div>
              <Link
                href="/lynx-academy#bibliotheque"
                className="shrink-0 inline-flex items-center gap-1 rounded-md border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#1b5241] hover:bg-[#edf4f0]"
              >
                <span>Consulter</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
