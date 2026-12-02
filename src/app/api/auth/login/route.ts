import { NextRequest, NextResponse } from 'next/server';
import { loginSchema } from '@/lib/validation/schemas';
import { DEMO_USERS, SESSION_COOKIE_NAME, signSessionToken } from '@/lib/auth/session';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Identifiants invalides' },
        { status: 400 },
      );
    }
    const email = parsed.data.email.toLowerCase();
    const match = DEMO_USERS[email];
    if (!match || match.password !== parsed.data.password) {
      return NextResponse.json({ error: 'E-mail ou mot de passe incorrect' }, { status: 401 });
    }

    const token = signSessionToken(match.profile);
    const res = NextResponse.json({ user: match.profile }, { status: 200 });
    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: 'Requête invalide' }, { status: 400 });
  }
}
