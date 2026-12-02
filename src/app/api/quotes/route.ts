import { NextRequest, NextResponse } from 'next/server';
import { quoteRequestSchema } from '@/lib/validation/schemas';
import {
  createQuoteRequest,
  listQuoteRequests,
  listQuoteRequestsByEmail,
} from '@/lib/services/store';
import { getCurrentSession, hasRole } from '@/lib/auth/session';

export async function GET() {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: 'Authentification requise' }, { status: 401 });
  }
  if (hasRole(session, ['admin', 'sales'])) {
    return NextResponse.json({ quotes: listQuoteRequests() });
  }
  return NextResponse.json({ quotes: listQuoteRequestsByEmail(session.email) });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = quoteRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Données invalides' },
        { status: 400 },
      );
    }
    const quote = createQuoteRequest(parsed.data);
    return NextResponse.json({ quote }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Requête JSON invalide' }, { status: 400 });
  }
}
