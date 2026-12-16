'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

interface HeroSlide {
  id: number;
  category: string;
  titleMain: string;
  titleItalic: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  image: string;
  imageCaption: string;
}

const SLIDES: HeroSlide[] = [
  {
    id: 1,
    category: 'ÉQUIPEMENTS DE MÉTROLOGIE',
    titleMain: 'Mesurer avec précision.',
    titleItalic: 'Prévenir avec confiance.',
    description:
      "Une instrumentation dédiée à l'évaluation des expositions professionnelles et aux mesures sur le terrain.",
    primaryCtaLabel: 'Découvrir la boutique',
    primaryCtaHref: 'https://www.lynxafrik.shop/',
    image: '/images/slides/slide-01-metrologie.webp',
    imageCaption: 'INSTRUMENTS DE MÉTROLOGIE',
  },
  {
    id: 2,
    category: 'POUSSIÈRES ORGANIQUES',
    titleMain: 'Les poussières organiques.',
    titleItalic: 'Un risque à maîtriser.',
    description:
      "Dans la transformation et la manutention des matières organiques, l'évaluation des expositions aide à mieux protéger les travailleurs.",
    primaryCtaLabel: "Découvrir l'hygiène industrielle",
    primaryCtaHref: '/expertises#hygiene-industrielle',
    image: '/images/slides/slide-02-poussieres-organiques.webp',
    imageCaption: 'EXPOSITIONS EN MILIEU INDUSTRIEL',
  },
  {
    id: 3,
    category: 'POUSSIÈRES MINÉRALES',
    titleMain: 'Sur les sites miniers,',
    titleItalic: 'chaque exposition compte.',
    description:
      "La mesure des poussières et l'analyse des situations de travail éclairent les actions de prévention sur les sites miniers et les chantiers.",
    primaryCtaLabel: 'Explorer nos expertises',
    primaryCtaHref: '/expertises',
    image: '/images/slides/slide-03-sites-miniers.webp',
    imageCaption: 'SURVEILLANCE DES POUSSIÈRES MINÉRALES',
  },
  {
    id: 4,
    category: 'RAYONNEMENTS NON IONISANTS',
    titleMain: 'Champs électromagnétiques.',
    titleItalic: 'Comprendre les expositions.',
    description:
      "Réseaux électriques et télécommunications : mieux caractériser les environnements d'exposition pour orienter la prévention.",
    primaryCtaLabel: 'Échanger avec nos experts',
    primaryCtaHref: '/info-contact',
    image: '/images/slides/slide-04-champs-electromagnetiques.webp',
    imageCaption: 'ÉNERGIE & TÉLÉCOMMUNICATIONS',
  },
  {
    id: 5,
    category: 'RAYONNEMENTS IONISANTS',
    titleMain: 'Radioprotection.',
    titleItalic: 'La vigilance repose sur la mesure.',
    description:
      "La surveillance des expositions et l'analyse des situations de travail participent à la maîtrise des risques radiologiques.",
    primaryCtaLabel: 'Nous contacter',
    primaryCtaHref: '/info-contact',
    image: '/images/slides/slide-05-radioprotection.jpg',
    imageCaption: 'SURVEILLANCE DES EXPOSITIONS',
  },
  {
    id: 6,
    category: 'ENVIRONNEMENT INTÉRIEUR',
    titleMain: 'Des bâtiments plus sains.',
    titleItalic: 'Des occupants mieux protégés.',
    description:
      "Qualité de l'air, paramètres d'ambiance et sources de pollution : évaluer les environnements intérieurs pour mieux agir.",
    primaryCtaLabel: 'Découvrir ce domaine',
    primaryCtaHref: '/expertises#qualite-de-lenvironnement-interieur',
    image: '/images/slides/slide-06-environnement-interieur.webp',
    imageCaption: "QUALITÉ DE L'ENVIRONNEMENT INTÉRIEUR",
  },
  {
    id: 7,
    category: 'FORMATION & COMPÉTENCES',
    titleMain: "La prévention s'apprend.",
    titleItalic: 'Et se transmet sur le terrain.',
    description:
      'Avec LYNX Academy, renforcez les compétences de vos équipes en hygiène industrielle, sécurité et environnement.',
    primaryCtaLabel: 'Accéder à LYNX Academy',
    primaryCtaHref: 'https://lynx-academy.vercel.app/',
    image: '/images/slides/slide-07-formation.webp',
    imageCaption: 'FORMATION PROFESSIONNELLE',
  },
];

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const slide = SLIDES[current];
  const prevSlide = () => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % SLIDES.length);

  return (
    <section className="border-b border-slate-200/80 bg-[#f7f9f7]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
        {/* Left Content Column */}
        <div className="flex flex-col justify-between px-4 py-10 sm:px-6 lg:col-span-5 lg:py-14 lg:pr-10">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1b5241]" />
              <span>EHS LYNX AFRIK</span>
              <span className="text-slate-300">|</span>
              <span>EXPERTISE &amp; MÉTROLOGIE</span>
            </div>

            <div className="mt-7 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1b5241]">
              {slide.category}
            </div>

            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#16241f] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              {slide.titleMain}
              <br />
              <span className="font-editorial italic font-normal text-[#1b5241]">
                {slide.titleItalic}
              </span>
            </h1>

            <p className="mt-4 max-w-md text-xs leading-relaxed text-slate-600 sm:text-sm">
              {slide.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={slide.primaryCtaHref}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#1b5241] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#133b2e] transition-colors"
              >
                <span>{slide.primaryCtaLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/info-contact"
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#16241f] hover:border-[#1b5241] transition-colors"
              >
                <span>Nous contacter</span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-500" />
              </Link>
            </div>
          </div>

          {/* Slide indicator + progress bars + pause */}
          <div className="mt-10 flex items-center justify-between border-t border-slate-200/80 pt-5">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-[#16241f] tabular-nums">
                0{current + 1} <span className="font-normal text-slate-400">/ 07</span>
              </span>
              <div className="flex items-center gap-1.5">
                {SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setCurrent(idx)}
                    aria-label={`Aller au slide ${idx + 1}`}
                    className={`h-1 rounded-full transition-all ${
                      idx === current ? 'w-7 bg-[#1b5241]' : 'w-3 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Reprendre le carrousel' : 'Mettre en pause'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-600 hover:border-[#1b5241] hover:text-[#1b5241] transition-colors"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* Right Image Column */}
        <div className="relative min-h-[340px] lg:col-span-7 lg:min-h-[500px] overflow-hidden bg-slate-900">
          <img
            src={slide.image}
            alt={slide.imageCaption}
            className="h-full w-full object-cover transition-opacity duration-500"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />

          {/* Bottom-left image caption */}
          <div className="absolute bottom-5 left-5 text-[11px] font-bold uppercase tracking-[0.16em] text-white">
            {slide.imageCaption}
          </div>

          {/* Bottom-right navigation arrows */}
          <div className="absolute bottom-4 right-4 flex items-center gap-1.5">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Slide précédent"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/95 text-[#16241f] shadow-sm hover:bg-white transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Slide suivant"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/95 text-[#16241f] shadow-sm hover:bg-white transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
