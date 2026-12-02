'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, CheckCircle2, FileText, PlusCircle, ShieldCheck } from 'lucide-react';
import type { Product } from '@/types/domain';
import { useQuoteCart } from '@/context/QuoteCartContext';

const CONFIG_OPTIONS = [
  'Kit complet avec certificat d’étalonnage usine',
  'Unité standard constructeur',
  'Location courte durée (campagne de mesure)',
  'Prestation clé en main avec ingénieur CIH/HSE sur site',
];

export function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useQuoteCart();
  const [quantity, setQuantity] = useState(1);
  const [configuration, setConfiguration] = useState(CONFIG_OPTIONS[0]);
  const [comment, setComment] = useState('');
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem({
      productId: product.id,
      productName: product.name,
      productBrand: product.brandName,
      productModel: product.model,
      quantity,
      configuration,
      comment,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      {/* Left: Image & Highlights */}
      <div className="space-y-6 lg:col-span-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 flex items-center justify-center">
          <img
            src={product.images[0]}
            alt={`${product.brandName} ${product.model}`}
            className="max-h-80 w-auto object-contain"
          />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
            Normes &amp; Certifications
          </h2>
          <div className="flex flex-wrap gap-2">
            {product.standardsCertifications.map((std) => (
              <span
                key={std}
                className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                {std}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
            Documentation Technique
          </h2>
          {product.publicDocuments.map((doc) => (
            <div
              key={doc.name}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs"
            >
              <span className="inline-flex items-center gap-2 font-semibold text-slate-800">
                <FileText className="h-4 w-4 text-emerald-700" />
                {doc.name}
              </span>
              <span className="text-slate-500">{doc.size}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Details & Quote Configurator */}
      <div className="space-y-6 lg:col-span-7">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-slate-900 px-2.5 py-1 text-xs font-bold text-white">
                {product.brandName}
              </span>
              <span className="rounded-md bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">
                Réf. {product.manufacturerReference}
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {product.model} — {product.name}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{product.longDescription}</p>
          </div>

          {/* Quote Configurator */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 space-y-4">
            <h2 className="text-sm font-extrabold text-emerald-950">
              Configurer pour une demande de cotation (RFQ)
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Option / Configuration souhaitée
                </label>
                <select
                  value={configuration}
                  onChange={(e) => setConfiguration(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800"
                >
                  {CONFIG_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Quantité</label>
                <input
                  type="number"
                  min={1}
                  max={500}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-bold text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Précisions techniques (accessoires, capteurs, pays de livraison)
              </label>
              <input
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Ex: Livraison site minier Essakane, certificat NIST requis..."
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-800 transition-colors"
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" />
                    Ajouté au panier de devis !
                  </>
                ) : (
                  <>
                    <PlusCircle className="h-4 w-4" />
                    Ajouter à ma demande de prix
                  </>
                )}
              </button>
              <Link
                href="/demande-de-devis"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs font-bold text-slate-800 hover:bg-slate-50"
              >
                Finaliser ma demande de devis →
              </Link>
            </div>
          </div>

          {/* Advantages & Applications */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 pt-2">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
                Points Forts
              </h3>
              <ul className="space-y-2">
                {product.advantages.map((adv) => (
                  <li key={adv} className="flex items-start gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    {adv}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
                Applications Clés
              </h3>
              <ul className="space-y-2">
                {product.applications.map((app) => (
                  <li key={app} className="flex items-start gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />
                    {app}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technical Specs Table */}
          <div className="pt-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Spécifications Techniques
            </h3>
            <div className="space-y-4">
              {product.technicalSpecifications.map((grp) => (
                <div key={grp.group} className="overflow-hidden rounded-xl border border-slate-200">
                  <div className="bg-slate-100 px-4 py-2 text-xs font-bold text-slate-800">
                    {grp.group}
                  </div>
                  <div className="divide-y divide-slate-100">
                    {grp.items.map((item) => (
                      <div key={item.key} className="grid grid-cols-2 px-4 py-2.5 text-xs">
                        <span className="font-semibold text-slate-600">{item.key}</span>
                        <span className="font-medium text-slate-900">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
