'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { SITE_INFO } from '@/lib/data/institutional';

const NEED_SUBJECTS = [
  'Évaluation des risques / Hygiène industrielle',
  'Qualité de l’environnement intérieur (QEI)',
  'Analyse toxicologique des médias environnementaux',
  'Acquisition ou location d’équipements de métrologie',
  'Formation certifiante LYNX Academy (iCertOHTA)',
  'Autre demande / Partenariat',
];

export default function InfoContactPage() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    organization: '',
    phone: '',
    country: 'Burkina Faso',
    subject: NEED_SUBJECTS[0],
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
        body: JSON.stringify({
          fullName: form.fullName,
          email: form.email,
          phone: form.phone || '+226 00 00 00 00',
          organization: form.organization,
          subject: `${form.subject} (${form.country})`,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Erreur lors de l'envoi de la demande");
      } else {
        setSuccess(
          'Votre demande a bien été transmise à notre équipe. Nous vous répondrons rapidement.',
        );
        setForm({
          fullName: '',
          email: '',
          organization: '',
          phone: '',
          country: 'Burkina Faso',
          subject: NEED_SUBJECTS[0],
          message: '',
        });
      }
    } catch {
      setError('Impossible de contacter le serveur pour le moment.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-[#f4f6f4] text-[#16241f]">
      {/* Header */}
      <section className="border-b border-slate-200/80 bg-[#f7f9f7] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
            PRENONS CONTACT
          </div>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#16241f] sm:text-5xl">
            Parlons de vos{' '}
            <span className="font-editorial italic font-normal text-[#1b5241]">enjeux.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-slate-600">
            Une étude, un équipement, une formation ? Expliquez-nous votre besoin.
          </p>
        </div>
      </section>

      {/* Main Split */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left contact cards */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                — RESTONS EN CONTACT
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#16241f] sm:text-3xl">
                À vos côtés, du premier échange aux décisions.
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Notre équipe est à votre écoute pour orienter votre demande vers la bonne expertise.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 hover:border-[#1b5241]/60 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#edf4f0] text-[#1b5241]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      ÉCRIVEZ-NOUS
                    </div>
                    <div className="text-xs font-bold text-[#16241f]">{SITE_INFO.email}</div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>

              <a
                href="tel:+22605181881"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 hover:border-[#1b5241]/60 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#edf4f0] text-[#1b5241]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      APPELEZ-NOUS
                    </div>
                    <div className="text-xs font-bold text-[#16241f]">{SITE_INFO.phoneBf}</div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>

              <a
                href={`https://wa.me/${SITE_INFO.whatsappBf}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 hover:border-[#1b5241]/60 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#edf4f0] text-[#1b5241]">
                    <MessageSquare className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      ÉCHANGEONS
                    </div>
                    <div className="text-xs font-bold text-[#16241f]">WhatsApp</div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>

              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#edf4f0] text-[#1b5241]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      LOCALISATION
                    </div>
                    <div className="text-xs font-bold text-[#16241f]">
                      Ouagadougou, Burkina Faso
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#1b5241]">
              FORMULAIRE DE CONTACT
            </div>
            <h2 className="mt-1.5 text-xl font-semibold text-[#16241f]">
              Comment pouvons-nous vous aider ?
            </h2>

            {success && (
              <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-200 bg-[#edf4f0] p-3.5 text-xs font-semibold text-[#1b5241]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {success}
              </div>
            )}
            {error && (
              <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3.5 text-xs font-semibold text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Nom et prénom *
                  </label>
                  <input
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Votre nom complet"
                    className="w-full rounded-md border border-slate-200 bg-[#f9fbf9] px-3 py-2 text-xs focus:border-[#1b5241] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Adresse e-mail *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="nom@entreprise.com"
                    className="w-full rounded-md border border-slate-200 bg-[#f9fbf9] px-3 py-2 text-xs focus:border-[#1b5241] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Entreprise / organisation
                  </label>
                  <input
                    value={form.organization}
                    onChange={(e) => setForm({ ...form, organization: e.target.value })}
                    placeholder="Nom de votre organisation"
                    className="w-full rounded-md border border-slate-200 bg-[#f9fbf9] px-3 py-2 text-xs focus:border-[#1b5241] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Téléphone
                  </label>
                  <input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+226 ..."
                    className="w-full rounded-md border border-slate-200 bg-[#f9fbf9] px-3 py-2 text-xs focus:border-[#1b5241] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Pays</label>
                <input
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  className="w-full rounded-md border border-slate-200 bg-[#f9fbf9] px-3 py-2 text-xs focus:border-[#1b5241] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Votre besoin *
                </label>
                <select
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full rounded-md border border-slate-200 bg-[#f9fbf9] px-3 py-2 text-xs focus:border-[#1b5241] focus:outline-none"
                >
                  {NEED_SUBJECTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Votre message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Décrivez votre contexte, vos objectifs et les informations utiles..."
                  className="w-full rounded-md border border-slate-200 bg-[#f9fbf9] px-3 py-2 text-xs focus:border-[#1b5241] focus:outline-none"
                />
              </div>

              <div className="flex flex-col justify-between gap-3 pt-2 sm:flex-row sm:items-center">
                <p className="text-[10px] text-slate-400">
                  Vos informations sont utilisées pour répondre à votre demande.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1b5241] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#133b2e] disabled:opacity-50 transition-colors"
                >
                  <span>{submitting ? 'Envoi...' : 'Envoyer ma demande'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
