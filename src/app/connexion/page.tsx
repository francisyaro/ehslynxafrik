'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, ShieldCheck } from 'lucide-react';

const QUICK_ACCOUNTS = [
  { label: 'Administrateur', email: 'admin@ehslynx.com', pass: 'AdminLynx@2026' },
  { label: 'Commercial', email: 'commercial@ehslynx.com', pass: 'SalesLynx@2026' },
  { label: 'Rédacteur', email: 'redacteur@ehslynx.com', pass: 'EditorLynx@2026' },
  { label: 'Apprenant OHTA', email: 'apprenant@ehslynx.com', pass: 'ApprenantLynx@2026' },
  { label: 'Client Devis', email: 'client@ehslynx.com', pass: 'ClientLynx@2026' },
];

export default function ConnexionPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Connexion refusée');
      } else {
        router.push('/admin');
        router.refresh();
      }
    } catch {
      setError('Erreur réseau');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[75vh] bg-slate-50 py-14 px-4">
      <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">Portail EHS LYNX AFRIK</h1>
          <p className="text-xs text-slate-500">
            Accès sécurisé : Administration, Commercial, Rédaction, Apprenants OHTA &amp; Clients
          </p>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">E-mail</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              placeholder="nom@ehslynx.com"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Mot de passe</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 py-3 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-50"
          >
            <Lock className="h-4 w-4" />
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>

        <div className="border-t border-slate-100 pt-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
            Comptes de démonstration RBAC (Staging / Local)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_ACCOUNTS.map((acc) => (
              <button
                key={acc.email}
                type="button"
                onClick={() => {
                  setEmail(acc.email);
                  setPassword(acc.pass);
                }}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-800"
              >
                {acc.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
