import Link from 'next/link';
import { Award, CheckCircle2, Globe, ShieldCheck, ArrowRight } from 'lucide-react';
import { INSTITUTIONAL_PARTNERS, SITE_INFO } from '@/lib/data/institutional';

export const metadata = {
  title: 'À propos',
  description:
    'Présentation de EHS LYNX AFRIK SARL, branche africaine du cabinet américain EHS LYNX LLC : vision, mission, équipe certifiée CIH/CSP/CPH et accréditation OHTA.',
};

export default function AboutPage() {
  return (
    <div className="bg-slate-50 pb-20">
      <section className="bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Cabinet International d&apos;Hygiène Industrielle &amp; Environnementale
            </span>
            <h1 className="text-3xl font-extrabold sm:text-4xl">À propos d&apos;EHS LYNX AFRIK</h1>
            <p className="text-base leading-relaxed text-slate-300">{SITE_INFO.presentationText}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Notre Vision
            </div>
            <p className="mt-3 text-lg font-bold text-slate-900 leading-snug">
              « {SITE_INFO.vision} »
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Notre Mission
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">« {SITE_INFO.mission} »</p>
          </div>
        </div>

        {/* Direction & Accréditations */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 lg:col-span-7">
            <h2 className="text-xl font-extrabold text-slate-900">
              Une équipe pluridisciplinaire certifiée au plus haut niveau mondial
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Sous la direction de <strong className="text-slate-900">M. Dionibé Somé</strong>,
              notre cabinet mobilise des experts internationaux reconnus :
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  title: 'CIH',
                  desc: 'Certified Industrial Hygienist — Hygiène industrielle (USA)',
                },
                { title: 'CSP', desc: 'Certified Safety Professional — Sécurité au travail' },
                {
                  title: 'CPH',
                  desc: 'Certified in Public Health — Santé publique environnementale',
                },
                { title: 'Toxicologie', desc: 'Toxicologie industrielle, QMRA, QCRA & PFAS' },
              ].map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="flex items-center gap-2 font-extrabold text-emerald-800">
                    <Award className="h-4 w-4" />
                    {cert.title}
                  </div>
                  <p className="mt-1 text-xs text-slate-600">{cert.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-emerald-950 p-8 text-white lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-800 px-3 py-1 text-xs font-bold text-emerald-200">
                <Globe className="h-3.5 w-3.5" />
                Rayonnement Régional
              </div>
              <h3 className="mt-4 text-xl font-extrabold">
                1er et unique formateur agréé OHTA en Afrique francophone
              </h3>
              <p className="mt-3 text-sm text-emerald-100/85">
                Habilité à dispenser le programme de certification professionnelle internationale{' '}
                <strong>iCertOHTA</strong> sur site et en Live Online dans 8 pays :
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {SITE_INFO.countriesCovered.map((c) => (
                  <span
                    key={c}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-900/90 px-2.5 py-1 text-xs font-medium text-emerald-100"
                  >
                    <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <Link
              href="/lynx-academy"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-emerald-950 hover:bg-emerald-50"
            >
              Découvrir LYNX Academy
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Partners */}
        <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-8">
          <h2 className="text-xl font-extrabold text-slate-900">Partenaires Institutionnels</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INSTITUTIONAL_PARTNERS.map((p) => (
              <div key={p.name} className="rounded-xl border border-slate-200 p-4">
                <div className="text-sm font-bold text-slate-900">{p.fullName}</div>
                <p className="mt-1 text-xs text-slate-600">{p.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
