'use server';

import { NextResponse } from 'next/server';
import { supabaseServerClient } from '../../../lib/supabase/server';
import { redirect } from 'next/navigation';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const session = await supabaseServerClient.auth.getSessionFromUrl(request.url);

  if (!session) {
    const { data: { user } } = await supabaseServerClient.auth.getUser();
    if (!user) {
      return redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.redirect(new URL('/dashboard', request.url));
}