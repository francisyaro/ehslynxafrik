import { NextResponse } from 'next/server';
import { isSupabaseConfigured } from '@/lib/supabase/client';

export async function GET() {
  return NextResponse.json(
    {
      status: 'ok',
      service: 'ehs-lynx-afrik',
      environment: process.env.NEXT_PUBLIC_APP_ENV || 'development',
      supabaseConnected: isSupabaseConfigured(),
      commitSha: process.env.VERCEL_GIT_COMMIT_SHA || process.env.GITHUB_SHA || 'local',
      timestamp: new Date().toISOString(),
    },
    { status: 200 },
  );
}
