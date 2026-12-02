import { NextRequest, NextResponse } from 'next/server';
import { contactMessageSchema } from '@/lib/validation/schemas';
import { createContactMessage } from '@/lib/services/store';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactMessageSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Données invalides' },
        { status: 400 },
      );
    }
    const record = createContactMessage(parsed.data);
    return NextResponse.json({ message: record }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Requête JSON invalide' }, { status: 400 });
  }
}
