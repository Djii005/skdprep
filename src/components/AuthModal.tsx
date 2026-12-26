// Modal profil lokal. CATATAN: ini bukan akun server — data hanya
// tersimpan di localStorage browser ini, password tidak disimpan dan
// tidak diverifikasi ke server mana pun.
import type { Dispatch, FormEvent, SetStateAction } from 'react';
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
  onGuestLogin,
}: AuthModalProps) {
  const handleAuthSubmit = onSubmit;
  const handleGuestLogin = onGuestLogin;
  const setAuthModalOpen = (_open: boolean) => onClose();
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
