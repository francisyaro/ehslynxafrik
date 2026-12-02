'use client';

import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { SITE_INFO } from '@/lib/data/institutional';

export default function InfoContactPage() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    organization: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Erreur lors de l'envoi du message");
      } else {
        setSuccess(
          'Votre message a bien été transmis à notre équipe. Nous vous répondrons sous 24h ouvrées.',
        );
        setForm({ fullName: '', email: '', phone: '', organization: '', subject: '', message: '' });
      }
    } catch {
      setError('Impossible de contacter le serveur pour le moment.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-slate-50 pb-20">
      <section className="bg-slate-950 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Support Technique &amp; Commercial
          </div>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">Info &amp; Contact</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Basé à Ouagadougou (Burkina Faso) avec un rayonnement sur toute l&apos;Afrique de
            l&apos;Ouest et une liaison directe avec EHS LYNX LLC (États-Unis).
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Cards */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
              <h2 className="text-lg font-extrabold text-slate-900">Coordonnées Officielles</h2>
              <div className="space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                  <div>
                    <div className="font-bold text-slate-900">Siège Afrique — Ouagadougou</div>
                    <div>{SITE_INFO.addressPhysical}</div>
                    <div className="text-xs text-slate-500">{SITE_INFO.addressPostal}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-emerald-700" />
                  <div>
                    <div className="font-bold text-slate-900">Courriel officiel</div>
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="text-emerald-700 font-semibold hover:underline"
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-emerald-700" />
                  <div>
                    <div className="font-bold text-slate-900">
                      Téléphone / WhatsApp Burkina Faso
                    </div>
                    <a href="tel:+22605181881" className="font-semibold hover:text-emerald-700">
                      {SITE_INFO.phoneBf}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-emerald-700" />
                  <div>
                    <div className="font-bold text-slate-900">
                      Téléphone / WhatsApp USA &amp; International
                    </div>
                    <a href="tel:+16462698937" className="font-semibold hover:text-emerald-700">
                      {SITE_INFO.phoneInt}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={`https://wa.me/${SITE_INFO.whatsappBf}?text=${encodeURIComponent('Bonjour EHS LYNX AFRIK, je souhaite des informations sur vos services.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-700 transition-colors"
                >
                  <MessageSquare className="h-4 w-4" />
                  Contacter sur WhatsApp ({SITE_INFO.phoneBf})
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <h2 className="text-lg font-extrabold text-slate-900">Envoyer un message</h2>
            <p className="mt-1 text-xs text-slate-500">
              Pour une cotation d&apos;équipements ou une étude technique complète, utilisez
              également notre module de demande de devis.
            </p>

            {success && (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                {success}
              </div>
            )}
            {error && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nom complet *
                  </label>
                  <input
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
                    placeholder="Ex: Amadou Diallo"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    E-mail professionnel *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
                    placeholder="nom@entreprise.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Téléphone / WhatsApp *
                  </label>
                  <input
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
                    placeholder="+226 ..."
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Entreprise / Organisation
                  </label>
                  <input
                    value={form.organization}
                    onChange={(e) => setForm({ ...form, organization: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
                    placeholder="Mine, industrie, ONG..."
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Objet *</label>
                <input
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
                  placeholder="Ex: Audit d'hygiène industrielle / Formation OHTA"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Message *</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
                  placeholder="Précisez votre besoin, localisation du site et délais souhaités..."
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-50 transition-colors"
              >
                <Send className="h-4 w-4" />
                {submitting ? 'Envoi en cours...' : 'Envoyer le message'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
