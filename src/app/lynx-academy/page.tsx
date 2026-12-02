'use client';

import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  FileDown,
  GraduationCap,
  Video,
  X,
} from 'lucide-react';
import { ACADEMY_COURSES, ACADEMY_WEBINARS, LIBRARY_RESOURCES } from '@/lib/data/academy';
import type { AcademyCourse } from '@/types/domain';

export default function LynxAcademyPage() {
  const [selectedCourse, setSelectedCourse] = useState<AcademyCourse | null>(null);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    organization: '',
    country: 'Burkina Faso',
    modalityPreference: 'Hybride' as 'Présentiel' | 'Distanciel' | 'Hybride',
  });
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    reference: string;
    courseCode: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function submitEnrollment(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedCourse) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/academy/enrollments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, courseId: selectedCourse.id }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Erreur lors de l'inscription.");
      } else {
        setConfirmation({
          reference: data.enrollment.reference,
          courseCode: selectedCourse.code,
        });
      }
    } catch {
      setError('Impossible de joindre le serveur.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-slate-50 pb-20">
      {/* Hero */}
      <section className="bg-emerald-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-800 px-3.5 py-1 text-xs font-bold text-emerald-200">
                <GraduationCap className="h-4 w-4" />
                LYNX ACADEMY • 1er Centre Agréé OHTA en Afrique Francophone
              </div>
              <h1 className="text-3xl font-extrabold sm:text-4xl">
                Formations Certifiantes en Hygiène Industrielle &amp; Environnementale
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-emerald-100/90 sm:text-base">
                Accédez au cursus international officiel <strong>iCertOHTA</strong> en français,
                accessible 24h/24 et 7j/7 en ligne, en présentiel à Ouagadougou / Abidjan / Dakar ou
                en intra-entreprise sur site minier.
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-800 bg-emerald-900/50 p-6 text-center lg:col-span-4">
              <img
                src="/images/logo-ohta.png"
                alt="OHTA — Occupational Hygiene Training Association"
                className="mx-auto h-14 w-auto object-contain rounded-lg bg-white p-2"
              />
              <div className="mt-3 text-xs font-bold text-emerald-200">
                Tarif unitaire module OHTA : 150 000 FCFA / XOF
              </div>
              <div className="mt-1 text-[11px] text-emerald-100/75">
                Paiement Mobile Money (Orange Money BF) ou bon de commande entreprise
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="mb-8">
          <h2 className="text-2xl font-extrabold text-slate-900">
            Catalogue des Formations OHTA &amp; Spécialisations
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Parcours complet iCertOHTA (4 modules obligatoires + 2 modules optionnels) et module
            fondamental OHTA 201.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ACADEMY_COURSES.map((course) => (
            <div
              key={course.id}
              id={course.code.toLowerCase().replace(/\s+/g, '-')}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-emerald-100 px-2.5 py-1 text-xs font-extrabold text-emerald-800">
                    {course.code}
                  </span>
                  <span className="text-xs font-bold text-amber-700">
                    {course.priceXof.toLocaleString('fr-FR')} FCFA
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900">{course.title}</h3>
                <div className="mt-1 text-[11px] font-semibold text-emerald-700">
                  {course.categoryName} • {course.durationLabel}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{course.description}</p>

                <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3">
                  {course.learningObjectives.slice(0, 2).map((obj) => (
                    <li key={obj} className="flex items-start gap-2 text-[11px] text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      {obj}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4 space-y-3">
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {course.nextSessionDate}
                  </span>
                  <span className="font-semibold text-slate-700">{course.modality}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCourse(course);
                    setConfirmation(null);
                    setError(null);
                  }}
                  className="w-full rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-800 transition-colors"
                >
                  S&apos;inscrire à ce module
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Webinars */}
      <section className="border-y border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-wider">
            <Video className="h-4 w-4" />
            Webinaires &amp; Recyclage Technique
          </div>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900">Prochains Webinaires</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {ACADEMY_WEBINARS.map((web) => (
              <div
                key={web.id}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-bold text-emerald-800">
                    {web.isFree ? 'Accès Gratuit' : `${web.priceXof} FCFA`}
                  </span>
                  <span className="font-medium text-slate-500">
                    {new Date(web.scheduledAt).toLocaleDateString('fr-FR')} • {web.durationMinutes}{' '}
                    min
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900">{web.title}</h3>
                <p className="text-xs text-slate-600">{web.description}</p>
                <div className="text-xs font-semibold text-slate-800 pt-1">
                  Intervenant : {web.speakerName} ({web.speakerTitle})
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Library */}
      <section id="bibliotheque" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-wider">
          <BookOpen className="h-4 w-4" />
          Ressources Réglementaires &amp; Guides SST
        </div>
        <h2 className="mt-1 text-2xl font-extrabold text-slate-900">Bibliothèque Virtuelle</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {LIBRARY_RESOURCES.map((res) => (
            <div
              key={res.id}
              className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div className="space-y-1">
                <span className="inline-block rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-700">
                  {res.category}
                </span>
                <h3 className="text-sm font-bold text-slate-900">{res.title}</h3>
                <p className="text-xs text-slate-600">{res.description}</p>
                <div className="text-[11px] text-slate-400">
                  {res.authorOrOrganization} • {res.fileSizeLabel}
                </div>
              </div>
              <a
                href="/demande-de-devis?mode=besoins"
                className="shrink-0 inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-50"
              >
                <FileDown className="h-4 w-4" />
                Accéder
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Enrollment Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <div className="text-xs font-bold text-emerald-700">{selectedCourse.code}</div>
                <h3 className="text-lg font-extrabold text-slate-900">{selectedCourse.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {confirmation ? (
              <div className="space-y-4 py-4">
                <div className="flex items-center gap-2 text-emerald-700 font-bold">
                  <Award className="h-6 w-6" />
                  Pré-inscription confirmée : {confirmation.reference}
                </div>
                <p className="text-xs text-slate-600">
                  Votre dossier pour le module <strong>{confirmation.courseCode}</strong> a été
                  enregistré. Notre coordination pédagogique vous transmettra les modalités
                  d&apos;accès et de règlement (Orange Money BF / Facture entreprise).
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedCourse(null)}
                  className="w-full rounded-xl bg-slate-900 py-2.5 text-xs font-bold text-white"
                >
                  Fermer
                </button>
              </div>
            ) : (
              <form onSubmit={submitEnrollment} className="space-y-3">
                {error && (
                  <div className="rounded-lg bg-red-50 p-3 text-xs font-semibold text-red-700">
                    {error}
                  </div>
                )}
                <div className="grid grid-cols-2 gap-3">
                  <input
                    required
                    placeholder="Prénom *"
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                  <input
                    required
                    placeholder="Nom *"
                    value={form.lastName}
                    onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <input
                  type="email"
                  required
                  placeholder="E-mail professionnel *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    required
                    placeholder="Téléphone / WhatsApp *"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Entreprise / Mine"
                    value={form.organization}
                    onChange={(e) => setForm({ ...form, organization: e.target.value })}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <select
                  value={form.modalityPreference}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      modalityPreference: e.target.value as 'Présentiel' | 'Distanciel' | 'Hybride',
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="Hybride">Modalité Hybride</option>
                  <option value="Distanciel">Live Online (Distanciel)</option>
                  <option value="Présentiel">Présentiel</option>
                </select>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-xl bg-emerald-700 py-3 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-50"
                >
                  {submitting
                    ? 'Inscription en cours...'
                    : `Confirmer mon inscription (${selectedCourse.priceXof.toLocaleString('fr-FR')} FCFA)`}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
