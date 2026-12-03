import Link from 'next/link';
import { ArrowUpRight, Compass, Microscope, ShieldCheck } from 'lucide-react';
import { INSTITUTIONAL_PARTNERS, SITE_INFO } from '@/lib/data/institutional';

export const metadata = {
  title: 'À propos',
  description:
    "Une conviction. Des actions concrètes. Présentation d'EHS LYNX AFRIK, branche africaine de EHS LYNX LLC.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#f4f6f4] text-[#16241f]">
      {/* Header */}
      <section className="border-b border-slate-200/80 bg-[#f7f9f7] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
            NOTRE IDENTITÉ
          </div>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#16241f] sm:text-5xl">
            Une conviction.{' '}
            <span className="font-editorial italic font-normal text-[#1b5241]">
              Des actions concrètes.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-slate-600">
            Faire de la mesure, du conseil et du développement des compétences des leviers durables
            de prévention.
          </p>
        </div>
      </section>

      {/* Main Split Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-xs">
              <img
                src="/images/logo-ehs-lynx-official.jpg"
                alt="Logo officiel EHS-LYNX AFRIK"
                className="mx-auto max-h-60 w-auto object-contain"
              />
              <p className="mt-4 text-[11px] text-slate-500">
                Le logo original de l&apos;entreprise est conservé dans cette refonte.
              </p>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1b5241]">
              — EHS LYNX AFRIK
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#16241f]">
              Expertise scientifique.
              <br />
              Proximité du terrain.
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">{SITE_INFO.presentationText}</p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-xs font-semibold text-[#16241f]">
                <Compass className="h-4 w-4 text-[#1b5241]" />
                Approche orientée terrain
              </div>
              <div className="flex items-center gap-3 text-xs font-semibold text-[#16241f]">
                <Microscope className="h-4 w-4 text-[#1b5241]" />
                Démarche technique (CIH • CSP • CPH • Toxicologie)
              </div>
              <div className="flex items-center gap-3 text-xs font-semibold text-[#16241f]">
                <ShieldCheck className="h-4 w-4 text-[#1b5241]" />
                Culture de prévention &amp; accréditation iCertOHTA
              </div>
            </div>

            <div className="pt-3">
              <Link
                href="/info-contact"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1b5241] hover:underline"
              >
                <span>Échanger avec notre équipe</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Vision, Mission & Partenaires */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#1b5241]">
              Vision
            </div>
            <p className="mt-2 text-sm font-semibold text-[#16241f]">« {SITE_INFO.vision} »</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#1b5241]">
              Mission
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">« {SITE_INFO.mission} »</p>
          </div>
        </div>

        <div className="mt-10 rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="text-sm font-bold text-[#16241f] mb-4">Partenaires Institutionnels</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INSTITUTIONAL_PARTNERS.map((p) => (
              <div key={p.name} className="rounded-lg border border-slate-200 bg-[#f7f9f7] p-4">
                <div className="text-xs font-bold text-[#16241f]">{p.fullName}</div>
                <p className="mt-1 text-[11px] text-slate-600">{p.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
