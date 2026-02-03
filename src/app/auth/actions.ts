'use server';

import { supabaseClient } from '../../../lib/supabase/server';
import { redirect } from 'next/navigation';

export async function login(formData) {
  const { email, password } = formData;

  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { success: false, error };
  }

  return { success: true, data };
}

export async function signup(formData) {
  const { email, password, fullName } = formData;

  const { data, error } = await supabaseClient.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  });

  if (error) {
    return { success: false, error };
  }

  return { success: true, data };
}