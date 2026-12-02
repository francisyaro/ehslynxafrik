import { redirect } from 'next/navigation';
import Link from 'next/link';
import { getCurrentSession, hasRole } from '@/lib/auth/session';
import {
  listAcademyEnrollments,
  listAcademyEnrollmentsByEmail,
  listNeedsAssessments,
  listQuoteRequests,
  listQuoteRequestsByEmail,
} from '@/lib/services/store';
import { LogoutButton } from '@/components/LogoutButton';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const user = await getCurrentSession();
  if (!user) {
    redirect('/connexion');
  }

  const isStaff = hasRole(user, ['admin', 'sales']);
  const quotes = isStaff ? listQuoteRequests() : listQuoteRequestsByEmail(user.email);
  const assessments = isStaff ? listNeedsAssessments() : [];
  const enrollments = hasRole(user, ['admin'])
    ? listAcademyEnrollments()
    : listAcademyEnrollmentsByEmail(user.email);

  return (
    <div className="bg-slate-50 py-10 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-bold uppercase text-emerald-800">
              Rôle : {user.role}
            </div>
            <h1 className="mt-2 text-2xl font-extrabold text-slate-900">
              Bienvenue, {user.firstName} {user.lastName}
            </h1>
            <p className="text-xs text-slate-500">
              {user.jobTitle || user.organization || user.email}
            </p>
          </div>
          <LogoutButton />
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-bold uppercase text-slate-500">
              Demandes de Devis (RFQ)
            </div>
            <div className="mt-2 text-3xl font-extrabold text-slate-900">{quotes.length}</div>
          </div>
          {isStaff && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="text-xs font-bold uppercase text-slate-500">Fiches de Besoins</div>
              <div className="mt-2 text-3xl font-extrabold text-emerald-700">
                {assessments.length}
              </div>
            </div>
          )}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-bold uppercase text-slate-500">
              Inscriptions LYNX Academy
            </div>
            <div className="mt-2 text-3xl font-extrabold text-slate-900">{enrollments.length}</div>
          </div>
        </div>

        {/* Quotes Table */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-slate-900">
              {isStaff ? 'Toutes les Demandes de Cotation (RFQ)' : 'Mes Demandes de Cotation'}
            </h2>
            <Link href="/produits" className="text-xs font-bold text-emerald-700 hover:underline">
              + Nouvelle demande
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2.5 pr-4">Référence</th>
                  <th className="py-2.5 pr-4">Entreprise</th>
                  <th className="py-2.5 pr-4">Pays</th>
                  <th className="py-2.5 pr-4">Articles</th>
                  <th className="py-2.5 pr-4">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {quotes.map((q) => (
                  <tr key={q.id}>
                    <td className="py-3 pr-4 font-bold text-emerald-800">{q.reference}</td>
                    <td className="py-3 pr-4 font-semibold text-slate-900">{q.companyName}</td>
                    <td className="py-3 pr-4 text-slate-600">{q.country}</td>
                    <td className="py-3 pr-4 text-slate-600">{q.items.length} ligne(s)</td>
                    <td className="py-3 pr-4">
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-bold text-slate-800">
                        {q.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Needs Assessments for Staff */}
        {isStaff && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              Fiches d&apos;Expression de Besoins Reçues
            </h2>
            <div className="space-y-3">
              {assessments.map((a) => (
                <div
                  key={a.id}
                  className="rounded-xl border border-slate-200 p-4 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between font-bold">
                    <span className="text-emerald-700">
                      {a.reference} — {a.companyName}
                    </span>
                    <span className="rounded bg-amber-100 px-2 py-0.5 text-amber-800 uppercase">
                      {a.urgencyLevel}
                    </span>
                  </div>
                  <div className="text-slate-600">
                    {a.siteLocation} ({a.country}) • {a.contactName}
                  </div>
                  <div className="text-slate-700">{a.description}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
