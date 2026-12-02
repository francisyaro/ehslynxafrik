import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { PRODUCTS } from '@/lib/data/catalog';
import { ProductDetailClient } from '@/components/ProductDetailClient';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) {
    notFound();
  }

  return (
    <div className="bg-slate-50 py-10 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Link
          href="/produits"
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-emerald-700"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Retour au catalogue de métrologie
        </Link>

        <ProductDetailClient product={product} />
      </div>
    </div>
  );
}
