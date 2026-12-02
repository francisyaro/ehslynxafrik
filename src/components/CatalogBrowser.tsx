'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search, PlusCircle, Check, ArrowRight, Filter } from 'lucide-react';
import { BRANDS, CATALOG_CATEGORIES, PRODUCTS } from '@/lib/data/catalog';
import { useQuoteCart } from '@/context/QuoteCartContext';

export function CatalogBrowser() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get('categorie') || 'all';
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCat);
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [addedId, setAddedId] = useState<string | null>(null);
  const { addItem } = useQuoteCart();

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchCat = selectedCategory === 'all' || p.categorySlug === selectedCategory;
      const matchBrand = selectedBrand === 'all' || p.brandId === selectedBrand;
      const q = query.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.model.toLowerCase().includes(q) ||
        p.brandName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q);
      return matchCat && matchBrand && matchSearch;
    });
  }, [selectedCategory, selectedBrand, query]);

  const handleQuickAdd = (product: (typeof PRODUCTS)[number]) => {
    addItem({
      productId: product.id,
      productName: product.name,
      productBrand: product.brandName,
      productModel: product.model,
      quantity: 1,
      configuration: 'Configuration standard constructeur + certificat d’étalonnage',
      comment: '',
    });
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  return (
    <div className="space-y-8">
      {/* Search & Filters */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="relative md:col-span-2">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un instrument (ex: SV 973A, QuantiFit2, GilAir, GT5000, WBGT)..."
              className="w-full rounded-xl border border-slate-300 pl-10 pr-4 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 shrink-0 text-slate-500" />
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              aria-label="Filtrer par fabricant"
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
            >
              <option value="all">Tous les fabricants</option>
              {BRANDS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 11 categories */}
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
              selectedCategory === 'all'
                ? 'bg-emerald-700 text-white'
                : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Toutes ({PRODUCTS.length})
          </button>
          {CATALOG_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === cat.slug
                  ? 'bg-emerald-700 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
        <span>{filteredProducts.length} équipement(s) affiché(s)</span>
        <Link href="/demande-de-devis" className="text-emerald-700 hover:underline">
          Voir mon panier de cotation →
        </Link>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
          Aucun instrument ne correspond à vos critères. Réinitialisez les filtres ou contactez-nous
          pour une référence spécifique.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const isAdded = addedId === product.id;
            return (
              <div
                key={product.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:border-emerald-500/60 hover:shadow-md"
              >
                <Link href={`/produits/${product.slug}`} className="relative h-52 bg-slate-100 p-4">
                  <img
                    src={product.images[0]}
                    alt={`${product.brandName} ${product.model}`}
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-slate-900/90 px-2.5 py-1 text-[10px] font-bold uppercase text-white">
                    {product.brandName}
                  </span>
                  <span
                    className={`absolute right-3 top-3 rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                      product.availabilityStatus === 'disponible'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {product.availabilityStatus === 'disponible' ? 'Disponible' : 'Sur commande'}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="text-xs font-bold text-emerald-700">{product.model}</div>
                    <Link href={`/produits/${product.slug}`}>
                      <h3 className="mt-1 text-base font-bold text-slate-900 hover:text-emerald-700">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-3">
                      {product.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold transition-colors ${
                        isAdded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-900 text-white hover:bg-emerald-700'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Ajouté au devis
                        </>
                      ) : (
                        <>
                          <PlusCircle className="h-3.5 w-3.5" />
                          Ajouter au devis
                        </>
                      )}
                    </button>
                    <Link
                      href={`/produits/${product.slug}`}
                      className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      Détails
                      <ArrowRight className="ml-1 h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
