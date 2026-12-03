import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react';
import { INSTITUTIONAL_SERVICES } from '@/lib/data/institutional';

export const metadata = {
  title: 'Nos expertises',
  description:
    "Nos domaines d'intervention en hygiène industrielle, qualité de l'environnement intérieur, hygiène environnementale, systèmes intégrés et analyses toxicologiques.",
};

const EXPERTISE_CARDS = INSTITUTIONAL_SERVICES.slice(0, 6);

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

      {/* Main Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-10">
          <h2 className="text-2xl font-semibold tracking-tight text-[#16241f]">
            Une expertise, un enjeu, une réponse adaptée.
          </h2>
          <p className="max-w-md text-xs leading-relaxed text-slate-500">
            Explorez nos domaines d&apos;intervention et découvrez les approches, les risques
            évalués et les méthodes présentées par EHS LYNX AFRIK.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {EXPERTISE_CARDS.map((srv, idx) => (
            <Link
              key={srv.id}
              href={`/services#${srv.slug}`}
              className="group grid grid-cols-12 overflow-hidden rounded-xl border border-slate-200 bg-white transition-all hover:border-[#1b5241]/60 hover:shadow-sm"
            >
              <div className="col-span-4 flex items-center justify-center bg-[#edf4f0] p-4">
                {idx === 0 && (
                  <img
                    src="/products/svantek-noise-monitoring.png"
                    alt={srv.title}
                    className="h-24 w-auto object-contain"
                  />
                )}
                {idx === 1 && (
                  <img
                    src="/products/dustlight.png"
                    alt={srv.title}
                    className="h-24 w-auto object-contain"
                  />
                )}
                {idx === 2 && (
                  <img
                    src="/products/sv-307.jpg"
                    alt={srv.title}
                    className="h-24 w-auto object-contain rounded"
                  />
                )}
                {idx === 3 && (
                  <img
                    src="/images/logo-ohta.png"
                    alt={srv.title}
                    className="h-16 w-auto object-contain"
                  />
                )}
                {idx === 4 && (
                  <img
                    src="/products/gilair-plus.png"
                    alt={srv.title}
                    className="h-24 w-auto object-contain"
                  />
                )}
                {idx === 5 && <BookOpen className="h-10 w-10 text-[#1b5241]" />}
              </div>
              <div className="col-span-8 flex flex-col justify-between p-5">
                <div>
                  <div className="text-[10px] font-bold tracking-widest text-slate-400">
                    0{idx + 1} / 06
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-[#16241f] group-hover:text-[#1b5241]">
                    {srv.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-2">
                    {srv.summary}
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
