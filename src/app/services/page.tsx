import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  FlaskConical,
  Gauge,
  GraduationCap,
  Leaf,
  Microscope,
  ShieldCheck,
} from 'lucide-react';
import { INSTITUTIONAL_SERVICES } from '@/lib/data/institutional';

export const metadata = {
  title: 'Nos Services EHS',
  description:
    'Hygiène industrielle, hygiène environnementale, qualité de l’environnement intérieur, analyse toxicologique aux USA, management QHSE, métrologie et formations OHTA.',
};

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  ShieldCheck,
  Leaf,
  Building2,
  Microscope,
  Award,
  Gauge,
  FlaskConical,
  GraduationCap,
};

export default function ServicesPage() {
  return (
    <div className="bg-slate-50 pb-20">
      <section className="bg-slate-950 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Ingénierie, Métrologie &amp; Conseil
          </div>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            Nos 8 Pôles d&apos;Expertise EHS
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300">
            Des prestations scientifiques conformes aux référentiels AIHA, NIOSH, OSHA, US EPA et
            ISO, complétées par notre réseau de laboratoires accrédités aux États-Unis.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 space-y-8">
        {INSTITUTIONAL_SERVICES.map((srv, idx) => {
          const Icon = SERVICE_ICONS[srv.iconName] || ShieldCheck;
          return (
            <article
              key={srv.id}
              id={srv.slug}
              className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                        Pôle 0{idx + 1}
                      </span>
                      <h2 className="text-xl font-extrabold text-slate-900">{srv.title}</h2>
                    </div>
                  </div>

                  <p className="text-sm font-semibold text-slate-800">{srv.tagline}</p>

                  {srv.aihaDefinition && (
                    <blockquote className="rounded-xl border-l-4 border-emerald-600 bg-emerald-50/70 p-4 text-xs italic leading-relaxed text-slate-700">
                      {srv.aihaDefinition}
                    </blockquote>
                  )}

                  <p className="text-sm leading-relaxed text-slate-600">{srv.fullDescription}</p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {srv.standards.map((std) => (
                      <span
                        key={std}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700"
                      >
                        {std}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-6">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                      Prestations &amp; Livrables Clés
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {srv.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200">
                    <Link
                      href="/demande-de-devis?mode=besoins"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-800 transition-colors"
                    >
                      Demander une intervention sur ce pôle
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
