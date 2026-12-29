// Sinkronisasi cloud (Supabase). Semua helper: no-op / null bila
// Supabase belum dikonfigurasi, dan tidak pernah throw ke UI —
// kegagalan jaringan tidak boleh mengganggu latihan lokal.
import { supabase } from './supabaseClient';
import { QUESTION_BANK } from '../data/questions';
import type { Attempt, AttemptDetail, ExamMode } from '../types';

export interface SyncResult {
  error: string | null;
}

export interface UserState {
  streak?: unknown;
  wrongBook?: unknown;
  settings?: unknown;
  [key: string]: unknown;
}

export interface LeaderboardEntry {
  nickname: string;
  best_score: number;
  attempts_count: number;
  last_at: string;
}

const ok: SyncResult = { error: null };
const fail = (e: unknown): SyncResult => ({
  error: e instanceof Error ? e.message : 'Sinkronisasi gagal.',
});

// ------------------------------------------------------------- attempts
// details disimpan ramping (tanpa objek soal utuh); saat pull, soal
// dipulihkan dari QUESTION_BANK lokal berdasarkan question_id.
interface SlimDetail {
  question_id: string;
  userAns: number | null;
  isFlagged: boolean;
  timeSpentSec: number;
  earned: number;
  isPerfect: boolean;
}

export async function pushAttempt(
  userId: string,
  attempt: Attempt,
  mode: ExamMode | string,
): Promise<SyncResult> {
  if (!supabase) return ok;
  try {
    const details: SlimDetail[] = attempt.details.map((d) => ({
      question_id: d.question.id,
      userAns: d.userAns ?? null,
      isFlagged: d.isFlagged,
      timeSpentSec: d.timeSpentSec,
      earned: d.earned,
      isPerfect: d.isPerfect,
    }));
    const { error } = await supabase.from('attempts').upsert(
      {
        user_id: userId,
        client_id: attempt.id,
        mode,
        title: attempt.title,
        formasi_id: attempt.formasiId,
        total_score: attempt.totalScore,
        total_max: attempt.totalMax,
        total_time_sec: attempt.totalTimeSec,
        details,
      },
      { onConflict: 'user_id,client_id' },
    );
    return error ? { error: error.message } : ok;
  } catch (e) {
    return fail(e);
  }
}

export async function pullAttempts(userId: string): Promise<Attempt[] | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from('attempts')
      .select('client_id,title,formasi_id,total_score,total_max,total_time_sec,details,created_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: true });
    if (error || !data) return null;
    const byId = new Map(QUESTION_BANK.map((q) => [q.id, q]));
    return data.map((row): Attempt => {
      const slim = (Array.isArray(row.details) ? row.details : []) as SlimDetail[];
      const details: AttemptDetail[] = slim.flatMap((d) => {
        const question = byId.get(d.question_id);
        if (!question) return []; // soal sudah tidak ada di bank lokal
        return [
          {
            question,
            userAns: d.userAns ?? undefined,
            isFlagged: Boolean(d.isFlagged),
            timeSpentSec: d.timeSpentSec ?? 0,
            earned: d.earned ?? 0,
            isPerfect: Boolean(d.isPerfect),
          },
        ];
      });
      return {
        id: Number(row.client_id),
        date: row.created_at,
        title: row.title,
        formasiId: row.formasi_id,
        totalScore: row.total_score,
        totalMax: row.total_max,
        totalTimeSec: row.total_time_sec,
        details,
      };
    });
  } catch {
    return null;
  }
}

// ------------------------------------------------------------ bookmarks
export async function pushBookmarks(userId: string, questionIds: string[]): Promise<SyncResult> {
  if (!supabase) return ok;
  try {
    // Ganti total: hapus milik user, lalu insert daftar terbaru.
    const { error: delError } = await supabase.from('bookmarks').delete().eq('user_id', userId);
    if (delError) return { error: delError.message };
    if (questionIds.length === 0) return ok;
    const { error } = await supabase
      .from('bookmarks')
      .insert(questionIds.map((question_id) => ({ user_id: userId, question_id })));
    return error ? { error: error.message } : ok;
  } catch (e) {
    return fail(e);
  }
}

export async function pullBookmarks(userId: string): Promise<string[] | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from('bookmarks')
      .select('question_id')
      .eq('user_id', userId);
    if (error || !data) return null;
    return data.map((r) => r.question_id as string);
  } catch {
    return null;
  }
}

// ------------------------------------------------------------ user state
export async function pushUserState(userId: string, state: UserState): Promise<SyncResult> {
  if (!supabase) return ok;
  try {
    const { error } = await supabase
      .from('user_state')
      .upsert(
        {
          user_id: userId,
          streak: state.streak ?? null,
          wrongbook: state.wrongBook ?? null,
          settings: state.settings ?? null,
        },
        { onConflict: 'user_id' },
      );
    return error ? { error: error.message } : ok;
  } catch (e) {
    return fail(e);
  }
}

export async function pullUserState(userId: string): Promise<UserState | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from('user_state')
      .select('streak, wrongbook, settings')
      .eq('user_id', userId)
      .maybeSingle();
    if (error || !data) return null;
    return { streak: data.streak, wrongBook: data.wrongbook, settings: data.settings } as UserState;
  } catch {
    return null;
  }
}

// ------------------------------------------------- profil publik & papan
export interface PublicProfile {
  nickname: string | null;
  isPublic: boolean;
}

/** Baca nickname + status opt-in milik sendiri (RLS: select baris sendiri). */
export async function getPublicProfile(userId: string): Promise<PublicProfile | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('nickname, is_public')
      .eq('id', userId)
      .maybeSingle();
    if (error || !data) return null;
    return {
      nickname: typeof data.nickname === 'string' ? data.nickname : null,
      isPublic: Boolean(data.is_public),
    };
  } catch {
    return null;
  }
}

export async function setPublicProfile(
  userId: string,
  nickname: string,
  isPublic: boolean,
): Promise<SyncResult> {
  if (!supabase) return { error: 'Database belum terhubung.' };
  // Nickname kosong disimpan sebagai null agar lolos constraint format
  // (^[A-Za-z0-9_.-]{3,24}$) saat pengguna mematikan opt-in.
  const cleanNickname = nickname.trim() ? nickname.trim() : null;
  try {
    const { data, error } = await supabase
      .from('profiles')
      .update({ nickname: cleanNickname, is_public: isPublic })
      .eq('id', userId)
      .select('id');
    if (error) return { error: publicProfileError(error) };
    if (!data || data.length === 0) {
      // Baris profil belum ada (trigger signup tidak jalan) — buat sekarang.
      const { error: insertError } = await supabase
        .from('profiles')
        .insert({ id: userId, nickname: cleanNickname, is_public: isPublic });
      if (insertError) return { error: publicProfileError(insertError) };
    }
    return ok;
  } catch (e) {
    return fail(e);
  }
}

function publicProfileError(error: { code?: string; message: string }): string {
  if (error.code === '23505' || /nickname_unique|duplicate key/i.test(error.message)) {
    return 'Nickname sudah dipakai pengguna lain. Pilih nickname lain.';
  }
  if (error.code === '23514' || /nickname_format/i.test(error.message)) {
    return 'Nickname harus 3–24 karakter: huruf, angka, titik, strip, atau underscore.';
  }
  return error.message;
}

export type LeaderboardResult =
  | { status: 'ok'; entries: LeaderboardEntry[] }
  | { status: 'unconfigured' }
  | { status: 'error' };

/**
 * Versi fetchLeaderboard yang membedakan "database belum terhubung" dari
 * "gagal memuat" — keduanya sebelumnya sama-sama null sehingga UI
 * menampilkan pesan yang salah saat jaringan/RPC bermasalah.
 */
export async function fetchLeaderboardResult(
  mode: ExamMode | string,
  limit = 50,
): Promise<LeaderboardResult> {
  if (!supabase) return { status: 'unconfigured' };
  try {
    const { data, error } = await supabase.rpc('leaderboard', {
      p_mode: mode,
      p_limit: limit,
    });
    if (error || !data) return { status: 'error' };
    return {
      status: 'ok',
      entries: (data as Record<string, unknown>[]).map((r) => ({
        nickname: String(r.nickname ?? 'Anonim'),
        best_score: Number(r.best_score ?? 0),
        attempts_count: Number(r.attempts_count ?? 0),
        last_at: String(r.last_at ?? ''),
      })),
    };
  } catch {
    return { status: 'error' };
  }
}

export async function fetchLeaderboard(
  mode: ExamMode | string,
  limit = 50,
): Promise<LeaderboardEntry[] | null> {
  const result = await fetchLeaderboardResult(mode, limit);
  return result.status === 'ok' ? result.entries : null;
}
