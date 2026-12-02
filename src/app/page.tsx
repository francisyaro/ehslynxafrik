import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  FlaskConical,
  Gauge,
  Globe,
  GraduationCap,
  HardHat,
  Landmark,
  Leaf,
  Microscope,
  Radio,
  ShieldCheck,
  Stethoscope,
  Truck,
  Factory,
  Sparkles,
} from 'lucide-react';
import {
  CLIENT_SECTORS,
  INSTITUTIONAL_PARTNERS,
  INSTITUTIONAL_SERVICES,
  NEWS_ARTICLES,
  SITE_INFO,
} from '@/lib/data/institutional';
import { BRANDS, CATALOG_CATEGORIES, PRODUCTS } from '@/lib/data/catalog';
import { ACADEMY_COURSES } from '@/lib/data/academy';

const SECTOR_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  HardHat,
  Factory,
  Landmark,
  Building2,
  Truck,
  Radio,
  Stethoscope,
  Globe,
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

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);
  const featuredCourses = ACADEMY_COURSES.slice(0, 4);

  return (
    <div className="bg-slate-50">
      {/* 1. HERO SECTION — EXECUTIVE & HIGH IMPACT */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.22),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.16),transparent_45%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                Branche africaine de EHS LYNX LLC (USA) • Agréé OHTA (UK)
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                Maîtrisez les Risques d&apos;Exposition Professionnelle &amp; Environnementale en
                Afrique
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {SITE_INFO.presentationText.slice(0, 290)}…
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/demande-de-devis?mode=besoins"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-950/50 hover:bg-emerald-500 transition-all"
                >
                  Évaluation Gratuite des Risques
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/produits"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3.5 text-sm font-semibold text-white hover:border-emerald-500/60 hover:bg-slate-800 transition-all"
                >
                  <Gauge className="h-4 w-4 text-emerald-400" />
                  Catalogue Métrologie (11 gammes)
                </Link>
                <Link
                  href="/lynx-academy"
                  className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3.5 text-sm font-semibold text-amber-300 hover:bg-amber-500/20 transition-all"
                >
                  <GraduationCap className="h-4 w-4" />
                  LYNX Academy (iCertOHTA)
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-6 sm:grid-cols-4">
                <div>
                  <div className="text-2xl font-extrabold text-white">8 Pays</div>
                  <div className="text-xs text-slate-400">
                    Afrique de l&apos;Ouest &amp; Live Online
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-emerald-400">1er Centre</div>
                  <div className="text-xs text-slate-400">Agréé OHTA en Afrique francophone</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-white">11 Gammes</div>
                  <div className="text-xs text-slate-400">Instruments de métrologie certifiés</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-amber-400">Labos USA</div>
                  <div className="text-xs text-slate-400">Accrédités AIHA-LAP / ISO 17025</div>
                </div>
              </div>
            </div>

            {/* Hero Right Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-white p-1.5">
                      <img
                        src="/images/logo-ehs-lynx-official.jpg"
                        alt="EHS LYNX AFRIK"
                        className="h-10 w-auto object-contain"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">
                        Pôle Expertise &amp; Conformité
                      </div>
                      <div className="text-xs text-emerald-400">CIH • CSP • CPH • Toxicologie</div>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-300">
                    ISO 45001 / 14001
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-white">
                      <FlaskConical className="h-4 w-4 text-emerald-400" />
                      Analyses Toxicologiques aux États-Unis
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      Silice cristalline, métaux lourds, COV, pesticides et amiante analysés selon
                      les méthodes NIOSH/OSHA par nos laboratoires partenaires accrédités aux USA.
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-white">
                      <Activity className="h-4 w-4 text-amber-400" />
                      Métrologie &amp; Fit-Testing Terrain
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      Sonomètres SVANTEK, pompes GilAir Plus, bracelets thermiques SlateSafety BAND
                      V2, testeurs QuantiFit2 &amp; PortaCount 8048 disponibles à l&apos;achat ou en
                      prestation.
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-white">
                      <GraduationCap className="h-4 w-4 text-sky-400" />
                      Certification Internationale iCertOHTA
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      Modules officiels OHTA 201 à 507 en français pour les hygiénistes du travail
                      et ingénieurs HSE des sites miniers et industriels.
                    </p>
                  </div>
                </div>

                <Link
                  href="/services"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/15 transition-colors"
                >
                  Explorer nos 8 pôles d&apos;expertise
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. NOS 8 SERVICES D'EXPERTISE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-10">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Cabinet d&apos;études &amp; d&apos;ingénierie EHS
            </div>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Nos 8 Pôles de Services
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 hover:text-emerald-800"
          >
            Voir le détail de toutes les prestations
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INSTITUTIONAL_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName] || ShieldCheck;
            return (
              <Link
                key={service.id}
                href={`/services#${service.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-md"
              >
                <div>
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-800">
                    {service.shortTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{service.summary}</p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                  Découvrir
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. CATALOGUE DE MÉTROLOGIE — 11 CATÉGORIES + ÉQUIPEMENTS PHARES */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-10">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Distribution officielle &amp; Étalonnage
              </div>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Catalogue d&apos;Équipements de Métrologie
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                11 catégories d&apos;instruments professionnels (SVANTEK, Sensidyne, OHD,
                SlateSafety, TSI, WaveControl, Gasmet, SKC, Bruker) avec cotation directe en ligne.
              </p>
            </div>
            <Link
              href="/produits"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 transition-colors"
            >
              Ouvrir le catalogue complet
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* 11 categories pills */}
          <div className="mb-10 flex flex-wrap gap-2">
            {CATALOG_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/produits?categorie=${cat.slug}`}
                className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>

          {/* Featured Products */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/produits/${product.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:border-emerald-500/60 hover:shadow-md"
              >
                <div className="relative h-48 w-full overflow-hidden bg-slate-100 p-4">
                  <img
                    src={product.images[0]}
                    alt={`${product.brandName} ${product.model}`}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-slate-900/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    {product.brandName}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="text-xs font-bold text-emerald-700">{product.model}</div>
                    <h3 className="mt-1 text-sm font-bold text-slate-900 line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-xs text-slate-600 line-clamp-2">
                      {product.shortDescription}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold text-emerald-700">
                    <span>Fiche technique &amp; Devis</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SECTEURS CLIENTS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          <div className="flex flex-col justify-between rounded-2xl bg-slate-900 p-8 text-white lg:col-span-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Secteurs d&apos;intervention
              </div>
              <h2 className="mt-2 text-3xl font-extrabold">Nos Clients</h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Nous accompagnons les acteurs industriels, miniers, institutionnels et tertiaires
                dans 8 pays d&apos;Afrique de l&apos;Ouest pour protéger la santé de leurs équipes
                et répondre aux audits internationaux.
              </p>
            </div>
            <Link
              href="/demande-de-devis?mode=besoins"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-500 transition-colors"
            >
              Soumettre une fiche de besoins
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {CLIENT_SECTORS.map((sector) => {
              const Icon = SECTOR_ICONS[sector.icon] || Building2;
              return (
                <div
                  key={sector.name}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-800">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{sector.name}</h3>
                    <p className="mt-1 text-xs text-slate-600">{sector.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. LYNX ACADEMY — OHTA HIGHLIGHT */}
      <section className="bg-emerald-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end mb-10">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-800/80 px-3 py-1 text-xs font-bold text-emerald-200">
                <GraduationCap className="h-4 w-4" />
                LYNX ACADEMY • Cursus Officiel iCertOHTA
              </div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                Formations Certifiantes en Hygiène du Travail (24h/7j)
              </h2>
              <p className="max-w-2xl text-sm text-emerald-100/80">
                Premier et unique formateur agréé OHTA en Afrique francophone. Accédez aux 8 modules
                OHTA (201 à 507), aux webinaires techniques et à la bibliothèque SST.
              </p>
            </div>
            <Link
              href="/lynx-academy"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-emerald-950 hover:bg-emerald-50 transition-colors"
            >
              Accéder à LYNX Academy
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCourses.map((course) => (
              <div
                key={course.id}
                className="flex flex-col justify-between rounded-2xl border border-emerald-800/80 bg-emerald-900/40 p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                      {course.code}
                    </span>
                    <span className="text-xs font-semibold text-amber-300">
                      {course.priceXof.toLocaleString('fr-FR')} FCFA
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-white">{course.title}</h3>
                  <p className="mt-1.5 text-xs text-emerald-100/75 line-clamp-3">
                    {course.description}
                  </p>
                </div>
                <div className="mt-4 border-t border-emerald-800/70 pt-3 flex items-center justify-between text-[11px] text-emerald-200">
                  <span>{course.nextSessionDate}</span>
                  <Link
                    href={`/lynx-academy#${course.code.toLowerCase().replace(/\s+/g, '-')}`}
                    className="font-bold underline hover:text-white"
                  >
                    S&apos;inscrire
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PARTENAIRES & FABRICANTS */}
      <section className="border-b border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-10">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Écosystème International
            </div>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
              Nos Partenaires &amp; Fabricants Représentés
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 mb-8">
            {INSTITUTIONAL_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-4 text-center"
              >
                {partner.logo ? (
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="h-10 w-auto object-contain mb-2"
                  />
                ) : (
                  <div className="mb-1 text-sm font-extrabold text-slate-900">{partner.name}</div>
                )}
                <div className="text-[11px] font-semibold text-slate-700">{partner.fullName}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 border-t border-slate-100 pt-8">
            {BRANDS.filter((b) => b.logo).map((brand) => (
              <div
                key={brand.id}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2"
              >
                <img src={brand.logo} alt={brand.name} className="h-8 w-auto object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ACTUALITÉS & VEILLE SCIENTIFIQUE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Ressources &amp; Veille EHS
            </div>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900">Actualités Techniques</h2>
          </div>
          <Link href="/lynx-academy#bibliotheque" className="text-sm font-bold text-emerald-700">
            Accéder à la bibliothèque →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {NEWS_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-700">
                    {article.category}
                  </span>
                  <span className="text-slate-400">{article.publishedAt}</span>
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900">{article.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{article.excerpt}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                EHS LYNX AFRIK — Veille Scientifique
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
