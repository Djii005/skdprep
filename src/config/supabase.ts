// Konfigurasi Supabase (opsional).
//
// Tanpa VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY, aplikasi berjalan
// 100% lokal (guest/localStorage) — perilaku tidak berubah sama sekali.
//
// KEAMANAN: hanya anon key yang boleh masuk variabel VITE_*.
// Semua VITE_* di-inline ke bundle browser dan bisa dibaca siapa pun.
// Anon key aman terekspos karena Row Level Security membatasi akses
// per pengguna. Sebaliknya service_role key MELEWATI RLS (akses penuh
// ke seluruh database) — JANGAN PERNAH menaruhnya di VITE_* atau kode
// frontend apa pun; key itu hanya untuk server tepercaya.
const url = import.meta.env.VITE_SUPABASE_URL ?? '';
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY ?? '';

export const supabaseConfig = {
  url,
  anonKey,
  get isConfigured() {
    return Boolean(this.url && this.anonKey);
  },
};
