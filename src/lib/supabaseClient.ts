// Client Supabase + helper auth. Null bila env belum diisi:
// mode guest/lokal berjalan seperti sebelumnya, tanpa perubahan perilaku.
import { createClient } from '@supabase/supabase-js';
import type { SupabaseClient, User } from '@supabase/supabase-js';
import { supabaseConfig } from '../config/supabase';
import type { AppUser } from '../types';

export const supabase: SupabaseClient | null = supabaseConfig.isConfigured
  ? createClient(supabaseConfig.url, supabaseConfig.anonKey)
  : null;

// ------------------------------------------------------- scrub token di URL
// Setelah redirect OAuth (Google), Supabase menaruh access_token,
// refresh_token, dll. di hash URL. Bila dibiarkan, token tersimpan di
// riwayat browser dan muncul lagi saat pengguna menekan Back — siapa pun
// yang melihat layar/riwayat bisa mengambil alih sesi. Karena itu param
// auth dibersihkan dari URL dengan history.replaceState (mengganti entri
// riwayat saat ini, bukan menambah entri baru) segera setelah Supabase
// selesai membaca URL. Param non-auth (mis. ?tantang=…, hash biasa)
// dipertahankan. Token tidak pernah dicatat ke log.
const AUTH_HASH_PARAMS = [
  'access_token',
  'refresh_token',
  'provider_token',
  'provider_refresh_token',
  'expires_in',
  'expires_at',
  'token_type',
  'error',
  'error_code',
  'error_description',
] as const;

// Param query dari alur PKCE / error OAuth. Aplikasi ini hanya memakai
// ?tantang=… di query, jadi param ini aman dibersihkan.
const AUTH_QUERY_PARAMS = ['code', 'error', 'error_code', 'error_description', 'state'] as const;

export function scrubAuthParamsFromUrl(): void {
  if (typeof window === 'undefined') return;
  try {
    const { pathname, search, hash } = window.location;
    let changed = false;

    let nextSearch = search;
    const query = new URLSearchParams(search);
    if (AUTH_QUERY_PARAMS.some((key) => query.has(key))) {
      for (const key of AUTH_QUERY_PARAMS) query.delete(key);
      const serialized = query.toString();
      nextSearch = serialized ? `?${serialized}` : '';
      changed = true;
    }

    let nextHash = hash;
    if (hash.length > 1 && hash.includes('=')) {
      const hashParams = new URLSearchParams(hash.slice(1));
      if (AUTH_HASH_PARAMS.some((key) => hashParams.has(key))) {
        for (const key of AUTH_HASH_PARAMS) hashParams.delete(key);
        // `type` (mis. type=recovery) hanya bermakna dalam callback auth,
        // jadi ikut dibersihkan hanya bila param auth lain ditemukan.
        hashParams.delete('type');
        const serialized = hashParams.toString();
        nextHash = serialized ? `#${serialized}` : '';
        changed = true;
      }
    }

    if (changed) {
      window.history.replaceState(window.history.state, '', `${pathname}${nextSearch}${nextHash}`);
    }
  } catch {
    // URL tidak bisa diproses — jangan sampai mengganggu aplikasi.
  }
}

// createClient di atas memulai deteksi sesi dari URL (detectSessionInUrl).
// getSession() menunggu proses inisialisasi itu selesai, jadi scrub di
// finally tidak akan menghapus token sebelum sempat dibaca Supabase —
// dan tetap berjalan walau parsing sesi gagal, supaya token tidak
// tertinggal di URL/riwayat. Bila Supabase tak terkonfigurasi, tidak ada
// yang perlu dibaca: langsung bersihkan.
if (supabase) {
  void supabase.auth
    .getSession()
    .catch(() => undefined)
    .finally(scrubAuthParamsFromUrl);
} else {
  scrubAuthParamsFromUrl();
}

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
  if (!supabase) {
    scrubAuthParamsFromUrl();
    return null;
  }
  try {
    const { data } = await supabase.auth.getSession();
    return data.session?.user ? toAppUser(data.session.user) : null;
  } catch {
    return null;
  } finally {
    // Sesi sudah dibaca Supabase di titik ini; token di hash tidak boleh
    // tertinggal di URL/riwayat browser.
    scrubAuthParamsFromUrl();
  }
}

/** Berlangganan perubahan auth. Mengembalikan fungsi unsubscribe (no-op bila tak terkonfigurasi). */
export function onAuthChange(callback: (user: AppUser | null) => void): () => void {
  if (!supabase) return () => undefined;
  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    // Event auth (termasuk INITIAL_SESSION setelah redirect OAuth) berarti
    // Supabase sudah memproses URL — bersihkan sisa token di hash/query.
    scrubAuthParamsFromUrl();
    callback(session?.user ? toAppUser(session.user) : null);
  });
  return () => data.subscription.unsubscribe();
}
