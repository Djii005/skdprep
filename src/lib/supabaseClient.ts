// Client Supabase + helper auth. Null bila env belum diisi:
// mode guest/lokal berjalan seperti sebelumnya, tanpa perubahan perilaku.
import { createClient } from '@supabase/supabase-js';
import type { SupabaseClient, User } from '@supabase/supabase-js';
import { supabaseConfig } from '../config/supabase';
import type { AppUser } from '../types';

export const supabase: SupabaseClient | null = supabaseConfig.isConfigured
  ? createClient(supabaseConfig.url, supabaseConfig.anonKey)
  : null;

export interface AuthResult {
  user: AppUser | null;
  error: string | null;
  /** true bila signUp butuh konfirmasi email sebelum bisa login. */
  needsEmailConfirmation?: boolean;
}

const NOT_CONFIGURED: AuthResult = { user: null, error: 'Supabase belum dikonfigurasi.' };

export function toAppUser(user: User): AppUser {
  const meta = user.user_metadata ?? {};
  return {
    id: user.id,
    name:
      (typeof meta.full_name === 'string' && meta.full_name) ||
      (typeof meta.name === 'string' && meta.name) ||
      user.email?.split('@')[0] ||
      'Pengguna',
    email: user.email ?? '',
    mode: 'supabase',
  };
}

export async function signUp(email: string, password: string, name?: string): Promise<AuthResult> {
  if (!supabase) return NOT_CONFIGURED;
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: name ? { data: { full_name: name } } : undefined,
    });
    if (error) return { user: null, error: error.message };
    // Bila konfirmasi email aktif, session null sampai email diverifikasi.
    return {
      user: data.user ? toAppUser(data.user) : null,
      error: null,
      needsEmailConfirmation: !data.session,
    };
  } catch (e) {
    return { user: null, error: e instanceof Error ? e.message : 'Gagal mendaftar.' };
  }
}

export async function signIn(email: string, password: string): Promise<AuthResult> {
  if (!supabase) return NOT_CONFIGURED;
  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { user: null, error: error.message };
    return { user: data.user ? toAppUser(data.user) : null, error: null };
  } catch (e) {
    return { user: null, error: e instanceof Error ? e.message : 'Gagal masuk.' };
  }
}

export async function signInWithGoogle(): Promise<{ error: string | null }> {
  if (!supabase) return { error: NOT_CONFIGURED.error };
  try {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin + window.location.pathname },
    });
    return { error: error?.message ?? null };
  } catch (e) {
    return { error: e instanceof Error ? e.message : 'Gagal masuk dengan Google.' };
  }
}

export async function signOut(): Promise<{ error: string | null }> {
  if (!supabase) return { error: null };
  try {
    const { error } = await supabase.auth.signOut();
    return { error: error?.message ?? null };
  } catch (e) {
    return { error: e instanceof Error ? e.message : 'Gagal keluar.' };
  }
}

export async function getSessionUser(): Promise<AppUser | null> {
  if (!supabase) return null;
  try {
    const { data } = await supabase.auth.getSession();
    return data.session?.user ? toAppUser(data.session.user) : null;
  } catch {
    return null;
  }
}

/** Berlangganan perubahan auth. Mengembalikan fungsi unsubscribe (no-op bila tak terkonfigurasi). */
export function onAuthChange(callback: (user: AppUser | null) => void): () => void {
  if (!supabase) return () => undefined;
  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    callback(session?.user ? toAppUser(session.user) : null);
  });
  return () => data.subscription.unsubscribe();
}
