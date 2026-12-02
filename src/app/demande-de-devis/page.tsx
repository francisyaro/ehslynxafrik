'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, ClipboardList, FileText, MessageSquare, Send, Trash2 } from 'lucide-react';
import { useQuoteCart } from '@/context/QuoteCartContext';
import { SITE_INFO } from '@/lib/data/institutional';

const INTERVENTION_DOMAINS = [
  'Hygiène industrielle (Bruit, Chaleur, Vibrations, Poussières, Gaz, Rayonnements)',
  "Qualité de l'environnement intérieur (QEI / Audit bâtiment / HVAC)",
  'Hygiène environnementale (Air ambiant, Eau, Sols, Déchets)',
  'Analyse toxicologique des médias environnementaux (Labos accrédités USA)',
  'Management des systèmes intégrés (ISO 45001, 14001, 9001, EIES, Biosécurité)',
  'Recherche en santé publique environnementale (QMRA, QCRA, PFAS)',
  "Acquisition / location d'équipements de métrologie",
  'Formation / LYNX Academy (Modules iCertOHTA / Intra-entreprise)',
];

function DemandeDevisContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get('mode') === 'besoins' ? 'besoins' : 'devis';
  const [activeTab, setActiveTab] = useState<'devis' | 'besoins'>(initialTab);
  const { items, updateQuantity, removeItem, clearCart } = useQuoteCart();

  // Quote Form State
  const [quoteForm, setQuoteForm] = useState({
    contactName: '',
    jobTitle: '',
    phone: '',
    whatsapp: '',
    email: '',
    companyName: '',
    sector: 'Mines & Carrières',
    country: 'Burkina Faso',
    city: '',
    deliveryLocation: '',
    preferredContactChannel: 'whatsapp' as 'formulaire' | 'whatsapp' | 'email',
    requestMode: 'achat' as 'achat' | 'location' | 'etalonnage' | 'mixte',
    generalComment: '',
  });
  const [quoteResult, setQuoteResult] = useState<{ reference: string } | null>(null);

  // Needs Assessment Form State
  const [needsForm, setNeedsForm] = useState({
    companyName: '',
    sector: 'Mines & BTP',
    country: 'Burkina Faso',
    siteLocation: '',
    contactName: '',
    jobTitle: '',
    email: '',
    phone: '',
    whatsapp: '',
    requestedDomains: [
      'Hygiène industrielle (Bruit, Chaleur, Vibrations, Poussières, Gaz, Rayonnements)',
    ],
    exposedWorkforceEstimate: 50,
    urgencyLevel: 'normale' as 'normale' | 'prioritaire' | 'urgente',
    description: '',
  });
  const [needsResult, setNeedsResult] = useState<{ reference: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submitQuote(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...quoteForm, items }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Veuillez vérifier les champs saisis.');
      } else {
        setQuoteResult({ reference: data.quote.reference });
        clearCart();
      }
    } catch {
      setError('Erreur réseau lors de la soumission.');
    } finally {
      setSubmitting(false);
    }
  }

  async function submitNeeds(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/needs-assessments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(needsForm),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Veuillez vérifier les champs saisis.');
      } else {
        setNeedsResult({ reference: data.assessment.reference });
      }
    } catch {
      setError('Erreur réseau lors de la soumission.');
    } finally {
      setSubmitting(false);
    }
  }

  const toggleDomain = (domain: string) => {
    setNeedsForm((prev) => ({
      ...prev,
      requestedDomains: prev.requestedDomains.includes(domain)
        ? prev.requestedDomains.filter((d) => d !== domain)
        : [...prev.requestedDomains, domain],
    }));
  };

  return (
    <div className="space-y-8">
      {/* Mode Switcher */}
      <div className="inline-flex rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs">
        <button
          type="button"
          onClick={() => {
            setActiveTab('devis');
            setError(null);
          }}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors ${
            activeTab === 'devis' ? 'bg-emerald-700 text-white' : 'text-slate-700 hover:bg-slate-50'
          }`}
        >
          <ClipboardList className="h-4 w-4" />
          Panier de Cotation Métrologie ({items.reduce((a, b) => a + b.quantity, 0)})
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab('besoins');
            setError(null);
          }}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors ${
            activeTab === 'besoins'
              ? 'bg-emerald-700 text-white'
              : 'text-slate-700 hover:bg-slate-50'
          }`}
        >
          <FileText className="h-4 w-4" />
          Fiche d&apos;Expression de Besoins (Services &amp; Évaluation Gratuite)
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
          {error}
        </div>
      )}

      {/* TAB 1: QUOTE CART */}
      {activeTab === 'devis' && (
        <>
          {quoteResult ? (
            <div className="rounded-2xl border border-emerald-200 bg-white p-8 shadow-xs space-y-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Demande de cotation enregistrée : {quoteResult.reference}
              </h2>
              <p className="text-sm text-slate-600">
                Notre équipe commerciale et technique à Ouagadougou traite votre demande. Vous
                pouvez suivre son avancement depuis l&apos;espace client ou nous notifier
                instantanément sur WhatsApp.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`https://wa.me/${SITE_INFO.whatsappBf}?text=${encodeURIComponent(
                    `Bonjour EHS LYNX AFRIK, je viens de soumettre la demande de devis ${quoteResult.reference} pour ${quoteForm.companyName}.`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700"
                >
                  <MessageSquare className="h-4 w-4" />
                  Notifier sur WhatsApp
                </a>
                <Link
                  href="/produits"
                  className="inline-flex items-center rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50"
                >
                  Retour au catalogue
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Items */}
              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                  <h2 className="text-base font-extrabold text-slate-900 mb-4">
                    Équipements sélectionnés
                  </h2>
                  {items.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500 space-y-3">
                      <p>Votre panier de cotation est vide.</p>
                      <Link
                        href="/produits"
                        className="inline-block rounded-lg bg-slate-900 px-4 py-2 font-bold text-white"
                      >
                        Parcourir le catalogue métrologie
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div
                          key={`${item.productId}-${item.configuration}`}
                          className="rounded-xl border border-slate-200 p-3.5 space-y-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="text-[11px] font-bold text-emerald-700">
                                {item.productBrand} • {item.productModel}
                              </div>
                              <div className="text-xs font-bold text-slate-900">
                                {item.productName}
                              </div>
                              <div className="text-[11px] text-slate-500">{item.configuration}</div>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.productId, item.configuration)}
                              className="text-slate-400 hover:text-red-600"
                              aria-label="Retirer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-slate-600">Quantité :</span>
                            <input
                              type="number"
                              min={1}
                              value={item.quantity}
                              onChange={(e) =>
                                updateQuantity(
                                  item.productId,
                                  item.configuration,
                                  Number(e.target.value) || 1,
                                )
                              }
                              className="w-20 rounded-lg border border-slate-300 px-2 py-1 text-xs font-bold"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Form */}
              <form
                onSubmit={submitQuote}
                className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
              >
                <h2 className="text-base font-extrabold text-slate-900">
                  Coordonnées du demandeur (Chiffrage RFQ)
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nom complet *
                    </label>
                    <input
                      required
                      value={quoteForm.contactName}
                      onChange={(e) => setQuoteForm({ ...quoteForm, contactName: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Fonction *
                    </label>
                    <input
                      required
                      value={quoteForm.jobTitle}
                      onChange={(e) => setQuoteForm({ ...quoteForm, jobTitle: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      placeholder="Ex: Directeur HSE / Achats"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      E-mail pro *
                    </label>
                    <input
                      type="email"
                      required
                      value={quoteForm.email}
                      onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      required
                      value={quoteForm.phone}
                      onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Entreprise *
                    </label>
                    <input
                      required
                      value={quoteForm.companyName}
                      onChange={(e) => setQuoteForm({ ...quoteForm, companyName: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Pays *</label>
                    <input
                      required
                      value={quoteForm.country}
                      onChange={(e) => setQuoteForm({ ...quoteForm, country: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Commentaires / Lieu de livraison / Échéance
                  </label>
                  <textarea
                    rows={3}
                    value={quoteForm.generalComment}
                    onChange={(e) => setQuoteForm({ ...quoteForm, generalComment: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting || items.length === 0}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Enregistrement...' : 'Valider ma demande de devis'}
                </button>
              </form>
            </div>
          )}
        </>
      )}

      {/* TAB 2: NEEDS ASSESSMENT FORM */}
      {activeTab === 'besoins' && (
        <>
          {needsResult ? (
            <div className="rounded-2xl border border-emerald-200 bg-white p-8 shadow-xs space-y-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Fiche d&apos;expression de besoins enregistrée : {needsResult.reference}
              </h2>
              <p className="text-sm text-slate-600">
                Un hygiéniste industriel certifié (CIH) va analyser votre fiche pour votre
                évaluation préliminaire gratuite des risques d&apos;exposition professionnelle.
              </p>
            </div>
          ) : (
            <form
              onSubmit={submitNeeds}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 space-y-6"
            >
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  Fiche d&apos;Expression de Besoins pour Entreprises &amp; Organisations
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  Évaluez gratuitement les risques d&apos;expositions professionnelles potentiels
                  dans votre entreprise avec les experts EHS LYNX AFRIK.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Entreprise / Organisation *
                  </label>
                  <input
                    required
                    value={needsForm.companyName}
                    onChange={(e) => setNeedsForm({ ...needsForm, companyName: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Secteur d&apos;activité *
                  </label>
                  <input
                    required
                    value={needsForm.sector}
                    onChange={(e) => setNeedsForm({ ...needsForm, sector: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Pays &amp; Localisation du site *
                  </label>
                  <input
                    required
                    value={needsForm.siteLocation}
                    onChange={(e) => setNeedsForm({ ...needsForm, siteLocation: e.target.value })}
                    placeholder="Ex: Essakane, Burkina Faso"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nom &amp; Prénom du répondant *
                  </label>
                  <input
                    required
                    value={needsForm.contactName}
                    onChange={(e) => setNeedsForm({ ...needsForm, contactName: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Fonction *</label>
                  <input
                    required
                    value={needsForm.jobTitle}
                    onChange={(e) => setNeedsForm({ ...needsForm, jobTitle: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    E-mail professionnel *
                  </label>
                  <input
                    type="email"
                    required
                    value={needsForm.email}
                    onChange={(e) => setNeedsForm({ ...needsForm, email: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Téléphone / WhatsApp *
                  </label>
                  <input
                    required
                    value={needsForm.phone}
                    onChange={(e) => setNeedsForm({ ...needsForm, phone: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Effectif exposé estimé
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={needsForm.exposedWorkforceEstimate}
                    onChange={(e) =>
                      setNeedsForm({
                        ...needsForm,
                        exposedWorkforceEstimate: Number(e.target.value) || 1,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Urgence</label>
                  <select
                    value={needsForm.urgencyLevel}
                    onChange={(e) =>
                      setNeedsForm({
                        ...needsForm,
                        urgencyLevel: e.target.value as 'normale' | 'prioritaire' | 'urgente',
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value="normale">Normale</option>
                    <option value="prioritaire">Prioritaire</option>
                    <option value="urgente">Urgente</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="block text-xs font-bold text-slate-700 mb-2">
                  Domaines d&apos;intervention sollicités *
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {INTERVENTION_DOMAINS.map((domain) => {
                    const checked = needsForm.requestedDomains.includes(domain);
                    return (
                      <label
                        key={domain}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-xl border p-3 text-xs font-medium transition-colors ${
                          checked
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                            : 'border-slate-200 bg-slate-50 text-slate-700'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleDomain(domain)}
                          className="accent-emerald-700"
                        />
                        {domain}
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Description détaillée du besoin &amp; contexte *
                </label>
                <textarea
                  required
                  rows={4}
                  value={needsForm.description}
                  onChange={(e) => setNeedsForm({ ...needsForm, description: e.target.value })}
                  placeholder="Précisez les postes exposés, agents chimiques/physiques suspectés, contraintes de calendrier..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                {submitting ? 'Transmission...' : 'Soumettre la fiche de besoins'}
              </button>
            </form>
          )}
        </>
      )}
    </div>
  );
}

export default function DemandeDevisPage() {
  return (
    <div className="bg-slate-50 pb-20">
      <section className="bg-slate-950 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Demandes Commerciales &amp; Ingénierie
          </div>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            Demande de Devis &amp; Expression de Besoins
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Obtenez un chiffrage précis pour vos équipements de métrologie ou sollicitez une
            évaluation préliminaire gratuite de vos expositions professionnelles.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <Suspense fallback={<div className="text-sm text-slate-500">Chargement...</div>}>
          <DemandeDevisContent />
        </Suspense>
      </section>
    </div>
  );
}
