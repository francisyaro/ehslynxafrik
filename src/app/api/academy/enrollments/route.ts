import { NextRequest, NextResponse } from 'next/server';
import { academyEnrollmentSchema } from '@/lib/validation/schemas';
import { ACADEMY_COURSES } from '@/lib/data/academy';
import {
  createAcademyEnrollment,
  listAcademyEnrollments,
  listAcademyEnrollmentsByEmail,
} from '@/lib/services/store';
import { getCurrentSession, hasRole } from '@/lib/auth/session';

export async function GET() {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: 'Authentification requise' }, { status: 401 });
  }
  if (hasRole(session, ['admin'])) {
    return NextResponse.json({ enrollments: listAcademyEnrollments() });
  }
  return NextResponse.json({ enrollments: listAcademyEnrollmentsByEmail(session.email) });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = academyEnrollmentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Données invalides' },
        { status: 400 },
      );
    }
    const course = ACADEMY_COURSES.find((c) => c.id === parsed.data.courseId);
    if (!course) {
      return NextResponse.json({ error: 'Formation introuvable' }, { status: 404 });
    }
    const enrollment = createAcademyEnrollment({
      ...parsed.data,
      courseCode: course.code,
      courseTitle: course.title,
      amountXof: course.priceXof,
    });
    return NextResponse.json({ enrollment }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Requête JSON invalide' }, { status: 400 });
  }
}
