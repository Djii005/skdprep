// Bilah atas 56px (disembunyikan saat ujian CAT aktif).
import { useEffect, useRef, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import {
  BookOpen,
  Check,
  Compass,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Pause,
  Sun,
  Timer,
  Type,
  X,
} from 'lucide-react';
import { FORMASI_OPTIONS } from '../data/official';
import { NAV_ITEMS, applyReadingPrefs, loadReadingPrefs, type ReadingPrefs } from '../lib/theme';
import Onboarding, { openOnboardingTour } from './Onboarding';
import type { AppUser, TabId, ThemeTokens } from '../types';

const POMODORO_KEY = 'skdprep_pomodoro';
const POMODORO_SECONDS = 25 * 60;

interface PomodoroState {
  remaining: number;
  running: boolean;
  /** Epoch ms saat timer selesai (hanya bila running), agar refresh tidak mengulang. */
  endsAt: number | null;
  done: boolean;
}

function loadPomodoro(): PomodoroState {
  try {
    const raw = localStorage.getItem(POMODORO_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PomodoroState>;
      if (parsed.running && typeof parsed.endsAt === 'number') {
        const remaining = Math.ceil((parsed.endsAt - Date.now()) / 1000);
        if (remaining > 0) return { remaining, running: true, endsAt: parsed.endsAt, done: false };
        return { remaining: 0, running: false, endsAt: null, done: true };
      }
      if (typeof parsed.remaining === 'number' && parsed.remaining > 0) {
        return {
          remaining: Math.min(POMODORO_SECONDS, Math.floor(parsed.remaining)),
          running: false,
          endsAt: null,
          done: false,
        };
      }
      if (parsed.done) return { remaining: 0, running: false, endsAt: null, done: true };
    }
  } catch {
    // Data rusak / localStorage tidak tersedia: mulai dari 25:00.
  }
  return { remaining: POMODORO_SECONDS, running: false, endsAt: null, done: false };
}

function savePomodoro(state: PomodoroState): void {
  try {
    localStorage.setItem(POMODORO_KEY, JSON.stringify(state));
  } catch {
    // Abaikan: mode privat / kuota penuh.
  }
}

/** Timer fokus 25 menit. Klik: mulai/jeda (klik saat selesai: reset).
 *  Tahan (long-press) atau klik kanan: reset ke 25:00. */
function Pomodoro({ c, darkMode }: { c: ThemeTokens; darkMode: boolean }) {
  const [state, setState] = useState<PomodoroState>(loadPomodoro);
  const pressTimer = useRef<number | null>(null);
  const longPressed = useRef(false);

  useEffect(() => {
    if (!state.running || state.endsAt === null) return;
    const endsAt = state.endsAt;
    const tick = () => {
      const remaining = Math.ceil((endsAt - Date.now()) / 1000);
      if (remaining <= 0) {
        const doneState: PomodoroState = { remaining: 0, running: false, endsAt: null, done: true };
        setState(doneState);
        savePomodoro(doneState);
      } else {
        setState((s) => (s.running ? { ...s, remaining } : s));
      }
    };
    tick();
    const id = window.setInterval(tick, 500);
    return () => window.clearInterval(id);
  }, [state.running, state.endsAt]);

  const reset = () => {
    const fresh: PomodoroState = {
      remaining: POMODORO_SECONDS,
      running: false,
      endsAt: null,
      done: false,
    };
    setState(fresh);
    savePomodoro(fresh);
  };

  const toggle = () => {
    if (state.done) {
      reset();
      return;
    }
    const next: PomodoroState = state.running
      ? { remaining: state.remaining, running: false, endsAt: null, done: false }
      : {
          remaining: state.remaining,
          running: true,
          endsAt: Date.now() + state.remaining * 1000,
          done: false,
        };
    setState(next);
    savePomodoro(next);
  };

  const mm = String(Math.floor(state.remaining / 60)).padStart(2, '0');
  const ss = String(state.remaining % 60).padStart(2, '0');
  const label = state.done
    ? 'Pomodoro selesai, klik untuk reset'
    : state.running
      ? `Pomodoro berjalan ${mm}:${ss}, klik untuk jeda, tahan untuk reset`
      : `Pomodoro ${mm}:${ss}, klik untuk mulai, tahan untuk reset`;

  return (
    <button
      type="button"
      aria-label={label}
      title="Timer fokus 25 menit — klik: mulai/jeda · tahan: reset"
      onClick={() => {
        if (longPressed.current) {
          longPressed.current = false;
          return;
        }
        toggle();
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        reset();
      }}
      onPointerDown={() => {
        longPressed.current = false;
        pressTimer.current = window.setTimeout(() => {
          longPressed.current = true;
          reset();
        }, 600);
      }}
      onPointerUp={() => {
        if (pressTimer.current !== null) window.clearTimeout(pressTimer.current);
      }}
      onPointerLeave={() => {
        if (pressTimer.current !== null) window.clearTimeout(pressTimer.current);
      }}
      className={`hidden min-h-10 items-center gap-1.5 rounded-md border px-2.5 py-2 font-mono text-xs font-semibold tabular-nums sm:inline-flex ${
        state.done
          ? darkMode
            ? 'border-[#34D399] bg-[#34D399]/15 text-[#34D399]'
            : 'border-[#14533C] bg-[#14533C]/10 text-[#14533C]'
          : c.surfaceSub
      }`}
    >
      {state.done ? (
        <Check className="h-4 w-4" />
      ) : state.running ? (
        <Pause className="h-4 w-4" />
      ) : (
        <Timer className="h-4 w-4" aria-hidden="true" />
      )}
      {(state.done || state.running || state.remaining < POMODORO_SECONDS) && (
        <span>{state.done ? 'Selesai' : `${mm}:${ss}`}</span>
      )}
    </button>
  );
}

interface TopBarProps {
  c: ThemeTokens;
  darkMode: boolean;
  setDarkMode: Dispatch<SetStateAction<boolean>>;
  formasiId: string;
  setFormasiId: Dispatch<SetStateAction<string>>;
  tab: TabId;
  setTab: Dispatch<SetStateAction<TabId>>;
  mobileNavOpen: boolean;
  setMobileNavOpen: Dispatch<SetStateAction<boolean>>;
  user: AppUser | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export default function TopBar({
  c,
  darkMode,
  setDarkMode,
  formasiId,
  setFormasiId,
  tab,
  setTab,
  mobileNavOpen,
  setMobileNavOpen,
  user,
  onOpenAuth,
  onLogout,
}: TopBarProps) {
  const navItems = NAV_ITEMS;
  const handleLogout = onLogout;
  const [reading, setReading] = useState<ReadingPrefs>(loadReadingPrefs);
  const [readingOpen, setReadingOpen] = useState(false);

  useEffect(() => {
    applyReadingPrefs(reading);
  }, [reading]);

  const toggleReading = (key: keyof ReadingPrefs) => setReading((r) => ({ ...r, [key]: !r[key] }));

  return (
    <>
      <header className={`sticky top-0 z-40 h-14 border-b ${c.surface}`}>
        {/* Grid 3 kolom di lg (1fr auto 1fr) agar nav benar-benar di tengah,
          tidak tergantung lebar logo/kontrol. Di bawah lg: logo | kontrol. */}
        <div className="mx-auto grid h-full max-w-[92rem] grid-cols-[minmax(0,1fr)_auto] items-stretch gap-2 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-4">
          {/* Tombol home tersembunyi: seluruh sel kiri (setinggi header,
            memanjang ke ruang kosong menuju nav) bisa diklik. Margin
            negatif memperluas area klik sampai tepi header tanpa
            menggeser posisi logo. */}
          <button
            type="button"
            onClick={() => setTab('ringkasan')}
            aria-label="SKDPrep — kembali ke Ringkasan"
            title="SKDPrep — kembali ke Ringkasan"
            className={`group -ml-4 flex h-full w-[calc(100%+1rem)] min-w-0 cursor-pointer items-center justify-start gap-2.5 pl-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset sm:-ml-6 sm:w-[calc(100%+1.5rem)] sm:pl-6 ${
              darkMode ? 'focus-visible:ring-[#34D399]' : 'focus-visible:ring-[#14533C]'
            }`}
          >
            {/* Mark: kotak hijau dengan centang tegas (jawaban benar/lulus)
              dan titik aksen. Sama dengan public/favicon.svg. */}
            <span
              aria-hidden="true"
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-[5px] transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-105 motion-reduce:transform-none ${
                darkMode ? 'bg-[#34D399] text-[#0B1F17]' : 'bg-[#14533C] text-white'
              }`}
            >
              <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none">
                <path
                  d="M4 13l5 5L17.5 7.5"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                />
                <circle cx="20" cy="4.5" r="1.7" fill={darkMode ? '#14533C' : '#34D399'} />
              </svg>
            </span>
            <span className="flex items-center gap-2 whitespace-nowrap">
              <span className="flex items-baseline leading-none tracking-tight">
                <span className="text-[17px] font-extrabold">SKD</span>
                <span className="text-[17px] font-medium">Prep</span>
              </span>
            </span>
          </button>

          <nav
            aria-label="Navigasi utama"
            className="hidden h-full items-stretch gap-3 lg:flex xl:gap-3.5"
          >
            {navItems.map((item) => {
              const isActive = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  data-active={isActive}
                  aria-current={isActive ? 'page' : undefined}
                  className={`nav-link relative h-full cursor-pointer px-0.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset ${
                    darkMode ? 'focus-visible:ring-[#34D399]' : 'focus-visible:ring-[#14533C]'
                  } ${
                    isActive
                      ? darkMode
                        ? 'text-[#34D399]'
                        : 'text-[#14533C]'
                      : `${c.muted} ${darkMode ? 'hover:text-[#EDEDE8]' : 'hover:text-[#1A1A18]'}`
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center justify-end gap-2">
            <select
              value={formasiId}
              onChange={(e) => setFormasiId(e.target.value)}
              aria-label="Pilih Formasi"
              className={`max-w-[96px] xl:max-w-[112px] min-h-10 cursor-pointer truncate rounded-md border px-2.5 py-2 text-sm font-medium outline-none ${c.surfaceSub}`}
            >
              {FORMASI_OPTIONS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>

            <Pomodoro c={c} darkMode={darkMode} />

            <div className="relative">
              <button
                type="button"
                onClick={() => setReadingOpen((v) => !v)}
                aria-label="Tampilan (tema, sepia, font serif)"
                aria-expanded={readingOpen}
                title="Tampilan"
                className={`grid min-h-10 min-w-10 place-items-center rounded-md border p-2 transition-transform duration-200 hover:scale-105 motion-reduce:transform-none ${
                  reading.sepia || reading.serif
                    ? darkMode
                      ? 'border-[#34D399] bg-[#34D399]/15 text-[#34D399]'
                      : 'border-[#14533C] bg-[#14533C]/10 text-[#14533C]'
                    : c.surfaceSub
                }`}
              >
                <BookOpen className="h-4 w-4" />
              </button>
              {readingOpen && (
                <>
                  <button
                    type="button"
                    aria-label="Tutup menu kenyamanan membaca"
                    className="fixed inset-0 z-40 cursor-default"
                    onClick={() => setReadingOpen(false)}
                  />
                  <div
                    className={`absolute top-full right-0 z-50 mt-2 w-56 rounded-md border p-2 shadow-lg ${c.surface}`}
                  >
                    <button
                      type="button"
                      onClick={() => setDarkMode(!darkMode)}
                      aria-pressed={darkMode}
                      className={`flex min-h-10 w-full items-center justify-between gap-2 rounded-md px-2.5 py-2 text-left text-sm font-medium ${
                        darkMode ? 'hover:bg-[#262623]' : 'hover:bg-[#F1F1EE]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        {darkMode ? (
                          <Sun className="h-3.5 w-3.5" />
                        ) : (
                          <Moon className="h-3.5 w-3.5" />
                        )}
                        Mode gelap
                      </span>
                      {darkMode && <Check className="h-3.5 w-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleReading('sepia')}
                      aria-pressed={reading.sepia}
                      className={`flex min-h-10 w-full items-center justify-between gap-2 rounded-md px-2.5 py-2 text-left text-sm font-medium ${
                        darkMode ? 'hover:bg-[#262623]' : 'hover:bg-[#F1F1EE]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <BookOpen className="h-3.5 w-3.5" /> Mode sepia
                      </span>
                      {reading.sepia && <Check className="h-3.5 w-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleReading('serif')}
                      aria-pressed={reading.serif}
                      className={`flex min-h-10 w-full items-center justify-between gap-2 rounded-md px-2.5 py-2 text-left text-sm font-medium ${
                        darkMode ? 'hover:bg-[#262623]' : 'hover:bg-[#F1F1EE]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <Type className="h-3.5 w-3.5" /> Font serif
                      </span>
                      {reading.serif && <Check className="h-3.5 w-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setReadingOpen(false);
                        openOnboardingTour();
                      }}
                      className={`flex min-h-10 w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-sm font-medium ${
                        darkMode ? 'hover:bg-[#262623]' : 'hover:bg-[#F1F1EE]'
                      }`}
                    >
                      <Compass className="h-3.5 w-3.5" /> Putar ulang tur
                    </button>
                  </div>
                </>
              )}
            </div>

            {user ? (
              <div
                className={`hidden items-center gap-2 rounded-md border py-1 pr-1.5 pl-2 sm:flex ${c.surfaceSub}`}
              >
                <div
                  className={`flex h-5 w-5 items-center justify-center rounded-sm text-[10px] font-bold uppercase ${
                    darkMode ? 'bg-[#34D399] text-[#0B1F17]' : 'bg-[#14533C] text-white'
                  }`}
                >
                  {user.name.charAt(0)}
                </div>
                <span className="max-w-[96px] truncate text-xs font-medium">{user.name}</span>
                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Keluar"
                  title="Keluar"
                  className={`rounded p-0.5 hover:opacity-80 ${c.muted}`}
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className={`hidden min-h-10 items-center gap-1.5 rounded-md px-4 py-2 text-sm font-semibold transition-colors sm:inline-flex ${c.primaryBtn}`}
              >
                <LogIn className="h-3.5 w-3.5" /> Masuk
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileNavOpen((v) => !v)}
              aria-label={mobileNavOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileNavOpen}
              className={`grid min-h-10 min-w-10 place-items-center rounded-md border p-2 lg:hidden ${c.surfaceSub}`}
            >
              {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div className={`space-y-1 border-b px-4 py-2 lg:hidden ${c.surface}`}>
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  setMobileNavOpen(false);
                }}
                aria-current={tab === item.id ? 'page' : undefined}
                className={`w-full rounded-md px-3 py-2.5 text-left text-sm font-medium transition-colors duration-200 ${
                  tab === item.id
                    ? darkMode
                      ? 'bg-[#262623] text-[#34D399]'
                      : 'bg-[#F1F1EE] text-[#14533C]'
                    : c.muted
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className={`mt-2 space-y-1 border-t pt-2 ${c.border}`}>
              <button
                type="button"
                onClick={() => {
                  setMobileNavOpen(false);
                  openOnboardingTour();
                }}
                className={`inline-flex w-full items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm font-medium ${c.muted}`}
              >
                <Compass className="h-4 w-4" /> Tur pengenalan
              </button>
              <button
                type="button"
                onClick={() => toggleReading('sepia')}
                aria-pressed={reading.sepia}
                className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-sm font-medium ${c.muted}`}
              >
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="h-4 w-4" /> Mode sepia
                </span>
                {reading.sepia && <Check className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => toggleReading('serif')}
                aria-pressed={reading.serif}
                className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-sm font-medium ${c.muted}`}
              >
                <span className="inline-flex items-center gap-2">
                  <Type className="h-4 w-4" /> Font serif
                </span>
                {reading.serif && <Check className="h-4 w-4" />}
              </button>
            </div>
            <div className={`mt-2 border-t pt-2 ${c.border}`}>
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    handleLogout();
                    setMobileNavOpen(false);
                  }}
                  className="inline-flex w-full items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm font-medium text-[#991B1B] dark:text-[#F87171]"
                >
                  <LogOut className="h-4 w-4" /> Keluar ({user.name})
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onOpenAuth();
                    setMobileNavOpen(false);
                  }}
                  className={`w-full rounded-md px-3 py-2 text-center text-sm font-semibold ${c.primaryBtn}`}
                >
                  Masuk / Daftar
                </button>
              )}
            </div>
          </div>
        )}
      </header>
      <Onboarding c={c} darkMode={darkMode} />
    </>
  );
}
