// Modal profil lokal. CATATAN: ini bukan akun server — data hanya
// tersimpan di localStorage browser ini, password tidak disimpan dan
// tidak diverifikasi ke server mana pun.
import { useState, type Dispatch, type FormEvent, type SetStateAction } from 'react';
import { User, X } from 'lucide-react';
import { supabaseConfig } from '../config/supabase';
import type { ThemeTokens } from '../types';

export type AuthMode = 'login' | 'signup';

interface AuthModalProps {
  c: ThemeTokens;
  authMode: AuthMode;
  setAuthMode: Dispatch<SetStateAction<AuthMode>>;
  authEmail: string;
  setAuthEmail: Dispatch<SetStateAction<string>>;
  authPassword: string;
  setAuthPassword: Dispatch<SetStateAction<string>>;
  authName: string;
  setAuthName: Dispatch<SetStateAction<string>>;
  authError: string;
  setAuthError: Dispatch<SetStateAction<string>>;
  onClose: () => void;
  onSubmit: (e: FormEvent) => void;
  onGoogleLogin: () => Promise<void>;
  onGuestLogin: () => void;
}

export default function AuthModal({
  c,
  authMode,
  setAuthMode,
  authEmail,
  setAuthEmail,
  authPassword,
  setAuthPassword,
  authName,
  setAuthName,
  authError,
  setAuthError,
  onClose,
  onSubmit,
  onGoogleLogin,
  onGuestLogin,
}: AuthModalProps) {
  const [googleLoading, setGoogleLoading] = useState(false);
  const handleAuthSubmit = onSubmit;
  const handleGuestLogin = onGuestLogin;
  const setAuthModalOpen = (_open: boolean) => onClose();

  const handleGoogleClick = async () => {
    setGoogleLoading(true);
    await onGoogleLogin();
    setGoogleLoading(false);
  };
  return (
    <div className="backdrop-enter fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className={`modal-enter max-w-md w-full border rounded-sm overflow-hidden ${c.surface}`}>
        <div className={`px-5 py-4 border-b flex items-center justify-between ${c.border}`}>
          <div>
            <h2 className="font-bold text-base">
              {authMode === 'login'
                ? 'Masuk ke SKDPrep'
                : supabaseConfig.isConfigured
                  ? 'Buat Akun'
                  : 'Buat Profil Lokal'}
            </h2>
            <p className={`text-[11px] mt-0.5 ${c.muted}`}>
              {supabaseConfig.isConfigured
                ? 'Akun cloud — riwayat & bookmark tersinkron antar perangkat'
                : 'Profil lokal — tersimpan di browser ini saja, tanpa server'}
            </p>
          </div>
          <button
            onClick={() => setAuthModalOpen(false)}
            className={`p-1 rounded hover:bg-black/5 dark:hover:bg-white/5 ${c.muted}`}
            aria-label="Tutup modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className={`grid grid-cols-2 border-b text-xs font-semibold ${c.border}`}>
          <button
            onClick={() => {
              setAuthMode('login');
              setAuthError('');
            }}
            className={`py-2.5 border-b-2 transition-colors ${
              authMode === 'login' ? c.activeTab : c.inactiveTab
            }`}
          >
            Masuk
          </button>
          <button
            onClick={() => {
              setAuthMode('signup');
              setAuthError('');
            }}
            className={`py-2.5 border-b-2 transition-colors ${
              authMode === 'signup' ? c.activeTab : c.inactiveTab
            }`}
          >
            Daftar
          </button>
        </div>

        <form onSubmit={handleAuthSubmit} className="p-5 space-y-3.5">
          <button
            type="button"
            onClick={() => void handleGoogleClick()}
            disabled={googleLoading}
            className={`w-full py-2 rounded-sm border text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60 ${c.surfaceSub}`}
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            {googleLoading
              ? 'Mengarahkan ke Google...'
              : authMode === 'login'
                ? 'Masuk dengan Google'
                : 'Daftar dengan Google'}
          </button>

          <div className="relative py-1">
            <div className={`border-t ${c.border}`} />
            <span
              className={`absolute left-1/2 -translate-x-1/2 -top-1.5 px-2 text-[10px] uppercase tracking-wider ${c.surface} ${c.muted}`}
            >
              atau
            </span>
          </div>

          {authMode === 'signup' && (
            <div className="space-y-1">
              <label className={`text-xs font-medium ${c.muted}`}>Nama Panggilan</label>
              <input
                type="text"
                value={authName}
                onChange={(e) => setAuthName(e.target.value)}
                placeholder="Contoh: Budi"
                className={`w-full px-3 py-2 rounded-sm border text-sm outline-none ${c.surfaceSub}`}
              />
            </div>
          )}

          <div className="space-y-1">
            <label className={`text-xs font-medium ${c.muted}`}>Email</label>
            <input
              type="email"
              value={authEmail}
              onChange={(e) => setAuthEmail(e.target.value)}
              placeholder="nama@email.com"
              className={`w-full px-3 py-2 rounded-sm border text-sm outline-none ${c.surfaceSub}`}
              required
            />
          </div>

          <div className="space-y-1">
            <label className={`text-xs font-medium ${c.muted}`}>Password</label>
            <input
              type="password"
              value={authPassword}
              onChange={(e) => setAuthPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              className={`w-full px-3 py-2 rounded-sm border text-sm outline-none ${c.surfaceSub}`}
              required
            />
          </div>

          {authError && (
            <div className="text-xs text-[#991B1B] dark:text-[#F87171] font-medium">
              {authError}
            </div>
          )}

          <button
            type="submit"
            className={`w-full py-2 rounded-sm text-sm font-semibold transition-colors ${c.primaryBtn}`}
          >
            {authMode === 'login' ? 'Masuk' : 'Simpan Profil'}
          </button>

          <div className="relative py-1">
            <div className={`border-t ${c.border}`} />
            <span
              className={`absolute left-1/2 -translate-x-1/2 -top-1.5 px-2 text-[10px] uppercase tracking-wider ${c.surface} ${c.muted}`}
            >
              atau
            </span>
          </div>

          <button
            type="button"
            onClick={handleGuestLogin}
            className={`w-full py-2 rounded-sm border text-xs font-semibold inline-flex items-center justify-center gap-1.5 ${c.surfaceSub}`}
          >
            <User className="w-3.5 h-3.5" /> Lanjut sebagai Tamu (Lokal)
          </button>
        </form>
      </div>
    </div>
  );
}
