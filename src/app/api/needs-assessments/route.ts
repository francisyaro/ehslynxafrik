import { NextRequest, NextResponse } from 'next/server';
import { needsAssessmentSchema } from '@/lib/validation/schemas';
import { createNeedsAssessment, listNeedsAssessments } from '@/lib/services/store';
import { getCurrentSession, hasRole } from '@/lib/auth/session';

export async function GET() {
  const session = await getCurrentSession();
  if (!session || !hasRole(session, ['admin', 'sales'])) {
    return NextResponse.json({ error: 'Accès non autorisé' }, { status: 403 });
  }
  return NextResponse.json({ assessments: listNeedsAssessments() });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = needsAssessmentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Données invalides' },
        { status: 400 },
      );
    }
    const assessment = createNeedsAssessment(parsed.data);
    return NextResponse.json({ assessment }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Requête JSON invalide' }, { status: 400 });
  }
}
