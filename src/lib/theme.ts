// Token desain editorial (sharp, low-noise) untuk mode terang/gelap.
import type { TabId, ThemeTokens } from '../types';

export function getThemeTokens(darkMode: boolean): ThemeTokens {
  return darkMode
    ? {
        canvas: 'bg-[#111110] text-[#EDEDE8]',
        surface: 'bg-[#191918] border-[#2A2A27]',
        surfaceSub: 'bg-[#151514] border-[#2A2A27]',
        border: 'border-[#2A2A27]',
        muted: 'text-[#9A9A92]',
        primaryBtn: 'bg-[#34D399] text-[#0B1F17] hover:bg-[#4ADEAA]',
        activeTab: 'text-[#EDEDE8] border-[#34D399]',
        inactiveTab: 'text-[#9A9A92] border-transparent hover:text-[#EDEDE8]',
        svgStroke: '#EDEDE8',
        svgAccent: '#34D399',
      }
    : {
        canvas: 'bg-[#F7F7F5] text-[#1A1A18]',
        surface: 'bg-[#FFFFFF] border-[#E4E3DE]',
        surfaceSub: 'bg-[#F2F2EE] border-[#E4E3DE]',
        border: 'border-[#E4E3DE]',
        muted: 'text-[#6B6B65]',
        primaryBtn: 'bg-[#14533C] text-[#FFFFFF] hover:bg-[#196649]',
        activeTab: 'text-[#1A1A18] border-[#14533C]',
        inactiveTab: 'text-[#6B6B65] border-transparent hover:text-[#1A1A18]',
        svgStroke: '#1A1A18',
        svgAccent: '#14533C',
      };
}

export const NAV_ITEMS: { id: TabId; label: string }[] = [
  { id: 'ringkasan', label: 'Ringkasan' },
  { id: 'cat-setup', label: 'Simulasi CAT' },
  { id: 'bank-soal', label: 'Bank Soal' },
  { id: 'materi', label: 'Materi 2026' },
  { id: 'strategi', label: 'Strategi Waktu' },
  { id: 'evaluasi', label: 'Evaluasi' },
  { id: 'tentang', label: 'Tentang' },
];

/** Preferensi kenyamanan membaca: mode sepia + font serif.
 *  Dikelola TopBar secara mandiri (kelas di <html>), terpisah dari
 *  darkMode milik App.tsx agar mode terang/gelap tidak berubah. */
export interface ReadingPrefs {
  sepia: boolean;
  serif: boolean;
}

export const READING_PREFS_KEY = 'skdprep_reading';

export function loadReadingPrefs(): ReadingPrefs {
  try {
    const raw = localStorage.getItem(READING_PREFS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ReadingPrefs>;
      return { sepia: parsed.sepia === true, serif: parsed.serif === true };
    }
  } catch {
    // Data rusak / localStorage tidak tersedia: pakai default.
  }
  return { sepia: false, serif: false };
}

export function applyReadingPrefs(prefs: ReadingPrefs): void {
  document.documentElement.classList.toggle('sepia-mode', prefs.sepia);
  document.documentElement.classList.toggle('font-serif-mode', prefs.serif);
  try {
    localStorage.setItem(READING_PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Abaikan: mode privat / kuota penuh.
  }
}
