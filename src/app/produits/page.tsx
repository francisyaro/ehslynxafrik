import React, { Suspense } from 'react';
import { CatalogBrowser } from '@/components/CatalogBrowser';

export const metadata = {
  title: 'Catalogue de Métrologie',
  description:
    'Équipements de métrologie EHS : bruit, ambiances thermiques, vibrations, rayonnements, luminance, polluants dans l’air, QEI, fit-testing DPR, analyseurs XRF et accessoires.',
};

export default function ProduitsPage() {
  return (
    <div className="bg-slate-50 pb-20">
      <section className="bg-slate-950 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Distribution Officielle • Vente, Location &amp; Étalonnage
          </div>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            Catalogue d&apos;Équipements de Métrologie
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">
            Sélectionnez vos instruments parmi nos 11 catégories réglementaires et constituez votre
            panier de demande de cotation (RFQ) en quelques clics.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <Suspense
          fallback={<div className="text-sm text-slate-500">Chargement du catalogue...</div>}
        >
          <CatalogBrowser />
        </Suspense>
      </section>
    </div>
  );
}
