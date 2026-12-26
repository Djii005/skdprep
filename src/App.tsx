// SKDPrep — ruang latihan & diagnostik SKD CPNS (KepmenPANRB 674/2026).
// App hanya memegang state dan merangkai view; data di src/data,
// logika murni di src/lib, tampilan per tab di src/views.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import AuthModal from './components/AuthModal';
import type { AuthMode } from './components/AuthModal';
import TopBar from './components/TopBar';
import Leaderboard from './components/Leaderboard';
import {
  getSessionUser,
  onAuthChange,
  signIn,
  signInWithGoogle,
  signOut,
  signUp,
} from './lib/supabaseClient';
import { pullAttempts, pullBookmarks, pushAttempt, pushBookmarks } from './lib/sync';
import { supabaseConfig } from './config/supabase';
import { FORMASI_OPTIONS } from './data/official';
import { PAKET1, PAKET2, PAKET3, QUESTION_BANK } from './data/questions';
import { computeDiagnostics } from './lib/diagnostics';
import { STORAGE } from './lib/storage';
import { loadWrongIds, recordWrong, removeWrong } from './lib/wrongbook';
import { getThemeTokens } from './lib/theme';
import type { Alloc, AppUser, Attempt, ExamDraft, ExamMode, Question, TabId } from './types';
import BankSoalView from './views/BankSoalView';
import CatExamView from './views/CatExamView';
import CatSetupView from './views/CatSetupView';
import EvaluasiView from './views/EvaluasiView';
import MateriView from './views/MateriView';
import RingkasanView from './views/RingkasanView';
import StrategiView from './views/StrategiView';
import TentangView from './views/TentangView';

const DRAFT_TTL_MS = 24 * 60 * 60 * 1000;

/** Hash FNV-1a: seed string tantangan -> angka untuk PRNG. */
function hashSeed(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = out[i] as T;
    out[i] = out[j] as T;
    out[j] = tmp;
  }
  return out;
}

/**
 * 15 soal tantangan dari seed: 5 TWK + 5 TIU + 5 TKP, lalu dicampur.
 * Bank diurutkan per id dulu agar seed yang sama selalu menghasilkan
 * soal dan urutan yang identik untuk kedua pemain.
 */
function challengeQuestions(seed: string): Question[] {
  const rng = mulberry32(hashSeed(seed));
  const canonical = [...QUESTION_BANK].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const picked = (['TWK', 'TIU', 'TKP'] as const).flatMap((cat) =>
    shuffle(
      canonical.filter((q) => q.category === cat),
      rng,
    ).slice(0, 5),
  );
  return shuffle(picked, rng);
}

function clearStoredDraft() {
  try {
    localStorage.removeItem(STORAGE.examDraft);
  } catch {}
}

/** Baca draft ujian; buang yang rusak/kedaluwarsa/soalnya sudah tidak ada. */
function loadStoredDraft(): ExamDraft | null {
  let parsed: unknown;
  try {
    const raw = localStorage.getItem(STORAGE.examDraft);
    if (!raw) return null;
    parsed = JSON.parse(raw);
  } catch {
    clearStoredDraft();
    return null;
  }
  if (!parsed || typeof parsed !== 'object') {
    clearStoredDraft();
    return null;
  }
  const d = parsed as Partial<Record<keyof ExamDraft, unknown>>;
  const bankIds = new Set(QUESTION_BANK.map((q) => q.id));
  const questionIds = Array.isArray(d.questionIds)
    ? d.questionIds.filter((id): id is string => typeof id === 'string' && bankIds.has(id))
    : [];
  const stale =
    typeof d.savedAt !== 'number' ||
    Date.now() - d.savedAt > DRAFT_TTL_MS ||
    d.savedAt > Date.now();
  if (
    stale ||
    questionIds.length === 0 ||
    typeof d.timeLeft !== 'number' ||
    d.timeLeft <= 0 ||
    typeof d.examTitle !== 'string' ||
    typeof d.formasiId !== 'string'
  ) {
    clearStoredDraft();
    return null;
  }
  const valid = new Set(questionIds);
  const answers: Record<string, number> = {};
  if (d.answers && typeof d.answers === 'object') {
    for (const [k, v] of Object.entries(d.answers)) {
      if (valid.has(k) && typeof v === 'number') answers[k] = v;
    }
  }
  const flagged: Record<string, boolean> = {};
  if (d.flagged && typeof d.flagged === 'object') {
    for (const [k, v] of Object.entries(d.flagged)) {
      if (valid.has(k) && typeof v === 'boolean') flagged[k] = v;
    }
  }
  const rawIdx = typeof d.currentIdx === 'number' ? d.currentIdx : 0;
  return {
    questionIds,
    answers,
    flagged,
    currentIdx: Math.min(Math.max(0, rawIdx), questionIds.length - 1),
    timeLeft: typeof d.timeLeft === 'number' ? d.timeLeft : 0,
    examTitle: typeof d.examTitle === 'string' ? d.examTitle : '',
    formasiId: typeof d.formasiId === 'string' ? d.formasiId : 'umum',
    savedAt: typeof d.savedAt === 'number' ? d.savedAt : Date.now(),
  };
}

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem(STORAGE.theme) === 'dark';
    } catch {
      return false;
    }
  });
  const [formasiId, setFormasiId] = useState(() => {
    try {
      return localStorage.getItem(STORAGE.formasi) || 'umum';
    } catch {
      return 'umum';
    }
  });

  // Seed tantangan dari link ?tantang=<seed> (stateless, tanpa backend)
  const [challengeSeed] = useState<string | null>(() => {
    try {
      const seed = new URLSearchParams(window.location.search).get('tantang');
      return seed && /^[A-Za-z0-9_-]{1,64}$/.test(seed) ? seed : null;
    } catch {
      return null;
    }
  });

  // Navigation: 'ringkasan' | 'cat-setup' | 'cat-exam' | 'bank-soal' | 'materi' | 'strategi' | 'evaluasi' | 'tentang'
  const [tab, setTab] = useState<TabId>(challengeSeed ? 'cat-setup' : 'ringkasan');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Auth & Sync state (Supabase-ready with instant local fallback)
  const [user, setUser] = useState<AppUser | null>(() => {
    try {
      return (JSON.parse(localStorage.getItem(STORAGE.auth) || 'null') as AppUser | null) || null;
    } catch {
      return null;
    }
  });
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authError, setAuthError] = useState('');

  // History & Bookmarks
  const [history, setHistory] = useState<Attempt[]>(() => {
    try {
      return (JSON.parse(localStorage.getItem(STORAGE.history) || '[]') as Attempt[]) || [];
    } catch {
      return [];
    }
  });
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      return (JSON.parse(localStorage.getItem(STORAGE.bookmarks) || '[]') as string[]) || [];
    } catch {
      return [];
    }
  });

  // Bank Soal state
  const [bankCat, setBankCat] = useState('ALL');
  const [bankSubtopic, setBankSubtopic] = useState('ALL');
  const [bankSearch, setBankSearch] = useState('');
  const [bankOnlyBookmark, setBankOnlyBookmark] = useState(false);
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, number>>({});
  const [openExplain, setOpenExplain] = useState<Record<string, boolean>>({});

  // Materi accordion state
  const [openMateri, setOpenMateri] = useState<string | null>('tiu-ind');

  // Evaluasi state
  const [selectedAttemptId, setSelectedAttemptId] = useState<number | null>(null);
  const [reviewFilter, setReviewFilter] = useState('ALL');

  // CAT Exam state
  const [examTitle, setExamTitle] = useState('');
  const [examMode, setExamMode] = useState<ExamMode>('full110');
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  // Draft ujian tersimpan (autosave) untuk resume setelah tab tertutup/refresh
  const [draft, setDraft] = useState<ExamDraft | null>(() => loadStoredDraft());

  // Per-question elapsed time tracking (ref agar tidak memicu re-render setiap detik)
  const qTimeRef = useRef<Record<string, number>>({});
  const qEnterTimestampRef = useRef(Date.now());
  const examActiveRef = useRef(false);

  // Strategi Waktu state
  const formasiObj = useMemo(
    () => FORMASI_OPTIONS.find((f) => f.id === formasiId) || FORMASI_OPTIONS[0],
    [formasiId],
  );
  const [alloc, setAlloc] = useState<Alloc>({ TWK: 22, TIU: 38, TKP: 30, Review: 10 });

  // Effects
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem(STORAGE.theme, darkMode ? 'dark' : 'light');
    } catch {}
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE.formasi, formasiId);
    } catch {}
  }, [formasiId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE.bookmarks, JSON.stringify(bookmarks));
    } catch {}
  }, [bookmarks]);

  useEffect(() => {
    try {
      if (user) localStorage.setItem(STORAGE.auth, JSON.stringify(user));
      else localStorage.removeItem(STORAGE.auth);
    } catch {}
  }, [user]);

  // Sesi Supabase: pulihkan login + tarik riwayat/bookmark cloud (merge lokal).
  useEffect(() => {
    if (!supabaseConfig.isConfigured) return;
    let cancelled = false;
    const applyCloud = async (cloudUser: AppUser | null) => {
      if (cancelled || !cloudUser) return;
      setUser(cloudUser);
      const [cloudAttempts, cloudBookmarks] = await Promise.all([
        pullAttempts(cloudUser.id),
        pullBookmarks(cloudUser.id),
      ]);
      if (cancelled) return;
      if (cloudAttempts?.length) {
        setHistory((prev) => {
          const byId = new Map(prev.map((h) => [h.id, h]));
          cloudAttempts.forEach((h) => byId.set(h.id, h));
          return [...byId.values()].sort((a, b) => b.id - a.id).slice(0, 20);
        });
      }
      if (cloudBookmarks?.length) {
        setBookmarks((prev) => [...new Set([...prev, ...cloudBookmarks])]);
      }
    };
    void getSessionUser().then(applyCloud);
    const unsub = onAuthChange((u) => void applyCloud(u));
    return () => {
      cancelled = true;
      unsub();
    };
  }, []);

  // Bookmark -> cloud saat login Supabase.
  useEffect(() => {
    if (user?.mode === 'supabase') void pushBookmarks(user.id, bookmarks);
  }, [bookmarks, user]);

  const handleAuthSubmit = (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (!authEmail.trim() || !authEmail.includes('@')) {
      setAuthError('Masukkan alamat email yang valid.');
      return;
    }
    if (authPassword.length < 6) {
      setAuthError('Password minimal 6 karakter.');
      return;
    }
    const displayName =
      authMode === 'signup' && authName.trim() ? authName.trim() : authEmail.split('@')[0];

    if (supabaseConfig.isConfigured) {
      void (async () => {
        const res =
          authMode === 'signup'
            ? await signUp(authEmail.trim(), authPassword, displayName)
            : await signIn(authEmail.trim(), authPassword);
        if (res.error) {
          setAuthError(res.error);
          return;
        }
        if (res.needsEmailConfirmation) {
          setAuthError('Cek email kamu untuk konfirmasi akun, lalu masuk.');
          return;
        }
        if (res.user) setUser(res.user);
        setAuthPassword('');
        setAuthModalOpen(false);
      })();
      return;
    }

    setUser({
      id: `local-${Date.now()}`,
      name: displayName,
      email: authEmail.trim(),
      mode: 'local',
    });
    setAuthPassword('');
    setAuthModalOpen(false);
  };

  const handleGuestLogin = () => {
    setUser({
      id: 'guest-local',
      name: 'Tamu',
      email: 'Penyimpanan Lokal',
      mode: 'guest',
    });
    setAuthError('');
    setAuthModalOpen(false);
  };

  const handleGoogleLogin = async () => {
    setAuthError('');
    const { error } = await signInWithGoogle();
    if (error) setAuthError(error);
  };

  const handleLogout = () => {
    void signOut();
    setUser(null);
  };

  // Simpan durasi yang telah dihabiskan pada soal aktif
  const flushCurrentQuestionTime = useCallback(() => {
    const q = examQuestions[currentIdx];
    if (!q) return;
    const elapsed = (Date.now() - qEnterTimestampRef.current) / 1000;
    qTimeRef.current[q.id] = (qTimeRef.current[q.id] || 0) + Math.max(0, elapsed);
    qEnterTimestampRef.current = Date.now();
  }, [examQuestions, currentIdx]);

  const navigateExamQuestion = useCallback(
    (nextIdx: number) => {
      flushCurrentQuestionTime();
      setCurrentIdx(nextIdx);
      qEnterTimestampRef.current = Date.now();
    },
    [flushCurrentQuestionTime],
  );

  const startExam = useCallback(
    (mode: ExamMode) => {
      let qs: Question[] = [];
      let title = '';
      let minutes = 25;

      if (mode === 'full110' || mode === 'paket2' || mode === 'paket3') {
        // Urutan resmi CAT: TWK -> TIU -> TKP, stabil di dalam kategori.
        const paket = mode === 'full110' ? PAKET1 : mode === 'paket2' ? PAKET2 : PAKET3;
        qs = (['TWK', 'TIU', 'TKP'] as const).flatMap((cat) =>
          paket.filter((q) => q.category === cat),
        );
        title =
          mode === 'full110'
            ? 'Simulasi Penuh Paket 1'
            : mode === 'paket2'
              ? 'Simulasi Penuh Paket 2'
              : 'Simulasi Penuh Paket 3';
        minutes = formasiObj.id === 'disabilitas' ? 130 : 100;
      } else if (mode === 'TWK') {
        qs = shuffle(QUESTION_BANK.filter((q) => q.category === 'TWK')).slice(0, 30);
        title = 'Drill Fokus TWK';
        minutes = 27;
      } else if (mode === 'TIU') {
        qs = shuffle(QUESTION_BANK.filter((q) => q.category === 'TIU')).slice(0, 35);
        title = 'Drill Fokus TIU & Matriks 3×3';
        minutes = 40;
      } else if (mode === 'TKP') {
        qs = shuffle(QUESTION_BANK.filter((q) => q.category === 'TKP')).slice(0, 45);
        title = 'Drill Fokus TKP';
        minutes = 33;
      } else if (mode === 'mini') {
        qs = shuffle(QUESTION_BANK.filter((q) => q.category !== 'TKP')).slice(0, 20);
        title = 'Mini TO 20 Soal';
        minutes = 18;
      } else if (mode === 'acak') {
        qs = shuffle(QUESTION_BANK).slice(0, 110);
        title = 'Paket Acak 110 Soal';
        minutes = formasiObj.id === 'disabilitas' ? 130 : 100;
      } else if (mode === 'wrongbook') {
        const byId = new Map(QUESTION_BANK.map((q) => [q.id, q]));
        qs = loadWrongIds()
          .map((id) => byId.get(id))
          .filter((q): q is Question => q !== undefined);
        if (qs.length === 0) return;
        title = 'Ulangi Soal Salah';
        minutes = Math.max(5, qs.length);
      } else if (mode === 'tantang') {
        const seed = challengeSeed ?? Math.random().toString(36).slice(2, 10);
        qs = challengeQuestions(seed);
        title = 'Tantang Teman 15 Soal';
        minutes = 15;
      }

      clearStoredDraft();
      setDraft(null);
      examActiveRef.current = true;
      qTimeRef.current = {};
      qEnterTimestampRef.current = Date.now();
      setExamTitle(title);
      setExamMode(mode);
      setExamQuestions(qs);
      setCurrentIdx(0);
      setAnswers({});
      setFlagged({});
      setTimeLeft(minutes * 60);
      setShowConfirmModal(false);
      setTab('cat-exam');
    },
    [formasiObj.id, challengeSeed],
  );

  const submitExam = useCallback(() => {
    if (examQuestions.length === 0) return;
    flushCurrentQuestionTime();

    const details = examQuestions.map((q) => {
      const userAns = answers[q.id];
      const isFlagged = !!flagged[q.id];
      const timeSpentSec = Math.round(qTimeRef.current[q.id] || 0);
      let earned = 0;
      let isPerfect = false;

      if (q.category === 'TKP') {
        if (userAns !== undefined) {
          earned = q.scores?.[userAns] ?? 0;
          isPerfect = earned === 5;
        }
      } else {
        if (userAns === q.correct) {
          earned = 5;
          isPerfect = true;
        }
      }

      return { question: q, userAns, isFlagged, timeSpentSec, earned, isPerfect };
    });

    // Buku soal salah: yang dijawab tidak sempurna masuk, yang sempurna keluar.
    // Soal yang tidak dijawab tidak mengubah buku.
    recordWrong(
      details.filter((d) => d.userAns !== undefined && !d.isPerfect).map((d) => d.question.id),
    );
    removeWrong(details.filter((d) => d.isPerfect).map((d) => d.question.id));

    const totalScore = details.reduce((acc, d) => acc + d.earned, 0);
    const totalMax = details.length * 5;
    const totalTimeSec = details.reduce((acc, d) => acc + d.timeSpentSec, 0);

    const attempt = {
      id: Date.now(),
      date: new Date().toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      title: examTitle,
      formasiId: formasiObj.id,
      totalScore,
      totalMax,
      totalTimeSec,
      details,
    };

    const nextHistory = [attempt, ...history].slice(0, 20);
    setHistory(nextHistory);
    if (user?.mode === 'supabase') {
      const dbMode =
        examMode === 'TWK' || examMode === 'TIU' || examMode === 'TKP' ? 'drill' : examMode;
      void pushAttempt(user.id, attempt, dbMode);
    }
    try {
      localStorage.setItem(STORAGE.history, JSON.stringify(nextHistory));
    } catch {}

    examActiveRef.current = false;
    clearStoredDraft();
    setDraft(null);
    setSelectedAttemptId(attempt.id);
    setReviewFilter('ALL');
    setShowConfirmModal(false);
    setTab('evaluasi');
  }, [
    examQuestions,
    answers,
    flagged,
    examTitle,
    formasiObj.id,
    history,
    flushCurrentQuestionTime,
    user,
    examMode,
  ]);

  // Autosave draft ujian: simpan saat jawaban/flag/navigasi berubah,
  // plus flush berkala agar sisa waktu tidak tertinggal jauh.
  const draftStateRef = useRef({
    examQuestions,
    answers,
    flagged,
    currentIdx,
    timeLeft,
    examTitle,
    formasiId,
  });
  draftStateRef.current = {
    examQuestions,
    answers,
    flagged,
    currentIdx,
    timeLeft,
    examTitle,
    formasiId,
  };

  const saveDraft = useCallback(() => {
    if (!examActiveRef.current) return;
    const s = draftStateRef.current;
    if (s.examQuestions.length === 0 || s.timeLeft <= 0) return;
    const next: ExamDraft = {
      questionIds: s.examQuestions.map((q) => q.id),
      answers: s.answers,
      flagged: s.flagged,
      currentIdx: s.currentIdx,
      timeLeft: s.timeLeft,
      examTitle: s.examTitle,
      formasiId: s.formasiId,
      savedAt: Date.now(),
    };
    try {
      localStorage.setItem(STORAGE.examDraft, JSON.stringify(next));
      setDraft(next);
    } catch {}
  }, []);

  useEffect(() => {
    if (tab === 'cat-exam') saveDraft();
  }, [tab, examQuestions, answers, flagged, currentIdx, saveDraft]);

  useEffect(() => {
    if (tab !== 'cat-exam') return;
    const id = setInterval(saveDraft, 5000);
    const onPageHide = () => saveDraft();
    window.addEventListener('pagehide', onPageHide);
    return () => {
      clearInterval(id);
      window.removeEventListener('pagehide', onPageHide);
    };
  }, [tab, saveDraft]);

  const resumeDraft = useCallback(() => {
    if (!draft) return;
    const byId = new Map(QUESTION_BANK.map((q) => [q.id, q]));
    const qs = draft.questionIds
      .map((id) => byId.get(id))
      .filter((q): q is Question => q !== undefined);
    if (qs.length === 0) {
      clearStoredDraft();
      setDraft(null);
      return;
    }
    if (FORMASI_OPTIONS.some((f) => f.id === draft.formasiId)) setFormasiId(draft.formasiId);
    examActiveRef.current = true;
    qTimeRef.current = {};
    qEnterTimestampRef.current = Date.now();
    setExamTitle(draft.examTitle);
    setExamQuestions(qs);
    setAnswers(draft.answers);
    setFlagged(draft.flagged);
    setCurrentIdx(Math.min(draft.currentIdx, qs.length - 1));
    setTimeLeft(draft.timeLeft);
    setShowConfirmModal(false);
    setTab('cat-exam');
  }, [draft]);

  const discardDraft = useCallback(() => {
    examActiveRef.current = false;
    clearStoredDraft();
    setDraft(null);
  }, []);

  // Countdown Timer
  useEffect(() => {
    if (tab !== 'cat-exam') return;
    if (timeLeft <= 0) {
      submitExam();
      return;
    }
    const id = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [tab, timeLeft, submitExam]);

  // Keyboard shortcuts during CAT exam
  useEffect(() => {
    if (tab !== 'cat-exam' || showConfirmModal) return;
    const q = examQuestions[currentIdx];
    if (!q) return;

    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toUpperCase();
      if (['A', 'B', 'C', 'D', 'E'].includes(k)) {
        const idx = k.charCodeAt(0) - 65;
        if (idx < q.options.length) setAnswers((p) => ({ ...p, [q.id]: idx }));
      } else if (['1', '2', '3', '4', '5'].includes(k)) {
        const idx = Number(k) - 1;
        if (idx < q.options.length) setAnswers((p) => ({ ...p, [q.id]: idx }));
      } else if (k === 'R') {
        setFlagged((p) => ({ ...p, [q.id]: !p[q.id] }));
      } else if (e.key === 'ArrowRight') {
        if (currentIdx < examQuestions.length - 1) navigateExamQuestion(currentIdx + 1);
      } else if (e.key === 'ArrowLeft') {
        if (currentIdx > 0) navigateExamQuestion(currentIdx - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tab, showConfirmModal, examQuestions, currentIdx, navigateExamQuestion]);

  // 1-Click Remediation jump from Evaluasi -> Bank Soal
  const jumpToDrillSubtopic = (category: string, subtopic: string) => {
    setBankCat(category);
    setBankSubtopic(subtopic);
    setBankSearch('');
    setBankOnlyBookmark(false);
    setTab('bank-soal');
  };

  const toggleBookmark = (qId: string) => {
    setBookmarks((prev) => (prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId]));
  };

  // Current active attempt for Evaluasi
  const activeAttempt = useMemo(() => {
    if (history.length === 0) return null;
    return history.find((h) => h.id === selectedAttemptId) || history[0];
  }, [history, selectedAttemptId]);

  const diagnostics = useMemo(() => {
    if (!activeAttempt) return null;
    return computeDiagnostics(activeAttempt, formasiObj);
  }, [activeAttempt, formasiObj]);

  // Filtered Bank Soal
  const allSubtopics = useMemo(() => {
    const base =
      bankCat === 'ALL' ? QUESTION_BANK : QUESTION_BANK.filter((q) => q.category === bankCat);
    return Array.from(new Set(base.map((q) => q.subtopic)));
  }, [bankCat]);

  const filteredBank = useMemo(() => {
    return QUESTION_BANK.filter((q) => {
      if (bankCat !== 'ALL' && q.category !== bankCat) return false;
      if (bankSubtopic !== 'ALL' && q.subtopic !== bankSubtopic) return false;
      if (bankOnlyBookmark && !bookmarks.includes(q.id)) return false;
      if (bankSearch.trim()) {
        const s = bankSearch.toLowerCase();
        if (!q.question.toLowerCase().includes(s) && !q.subtopic.toLowerCase().includes(s))
          return false;
      }
      return true;
    });
  }, [bankCat, bankSubtopic, bankOnlyBookmark, bankSearch, bookmarks]);

  // Filtered review in Evaluasi
  const filteredReview = useMemo(() => {
    if (!activeAttempt) return [];
    return activeAttempt.details.filter((d) => {
      if (reviewFilter === 'ALL') return true;
      if (reviewFilter === 'WEAK') return !d.isPerfect;
      if (reviewFilter === 'FLAGGED') return d.isFlagged;
      if (['TWK', 'TIU', 'TKP'].includes(reviewFilter)) return d.question.category === reviewFilter;
      return d.question.subtopic === reviewFilter;
    });
  }, [activeAttempt, reviewFilter]);

  const c = getThemeTokens(darkMode);
  const isSupabaseSynced = Boolean(user && user.mode === 'supabase');
  const syncLabel = isSupabaseSynced ? 'Tersinkron ke Supabase' : 'Tersimpan di Lokal';
  const currentQ = examQuestions[currentIdx];
  const totalAlloc = alloc.TWK + alloc.TIU + alloc.TKP + alloc.Review;

  const openAuth = () => {
    setAuthMode('login');
    setAuthError('');
    setAuthModalOpen(true);
  };

  return (
    <div
      className={`min-h-screen font-sans antialiased transition-colors duration-150 ${c.canvas}`}
    >
      {tab !== 'cat-exam' && (
        <TopBar
          c={c}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          formasiId={formasiId}
          setFormasiId={setFormasiId}
          tab={tab}
          setTab={setTab}
          mobileNavOpen={mobileNavOpen}
          setMobileNavOpen={setMobileNavOpen}
          user={user}
          onOpenAuth={openAuth}
          onLogout={handleLogout}
        />
      )}

      <main
        className={tab === 'cat-exam' ? 'w-full' : 'max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8'}
      >
        <div key={tab} className="view-enter">
          {tab === 'ringkasan' && (
            <RingkasanView
              c={c}
              darkMode={darkMode}
              setTab={setTab}
              history={history}
              bookmarks={bookmarks}
              formasiObj={formasiObj}
              startExam={startExam}
              jumpToDrillSubtopic={jumpToDrillSubtopic}
              activeAttempt={activeAttempt}
              diagnostics={diagnostics}
              isSupabaseSynced={isSupabaseSynced}
              syncLabel={syncLabel}
            />
          )}
          {tab === 'cat-setup' && (
            <CatSetupView
              c={c}
              formasiObj={formasiObj}
              startExam={startExam}
              draftSummary={
                draft
                  ? {
                      title: draft.examTitle,
                      answered: Object.keys(draft.answers).length,
                      total: draft.questionIds.length,
                      timeLeftSec: draft.timeLeft,
                    }
                  : null
              }
              onResumeDraft={resumeDraft}
              onDiscardDraft={discardDraft}
              challengeSeed={challengeSeed}
            />
          )}
          {tab === 'cat-setup' && (
            <div className="mt-6">
              <Leaderboard c={c} darkMode={darkMode} />
            </div>
          )}
          {tab === 'cat-exam' && currentQ && (
            <CatExamView
              c={c}
              darkMode={darkMode}
              examTitle={examTitle}
              examQuestions={examQuestions}
              currentIdx={currentIdx}
              currentQ={currentQ}
              answers={answers}
              setAnswers={setAnswers}
              flagged={flagged}
              setFlagged={setFlagged}
              timeLeft={timeLeft}
              showConfirmModal={showConfirmModal}
              setShowConfirmModal={setShowConfirmModal}
              navigateExamQuestion={navigateExamQuestion}
              submitExam={submitExam}
            />
          )}
          {tab === 'bank-soal' && (
            <BankSoalView
              c={c}
              bookmarks={bookmarks}
              bankCat={bankCat}
              setBankCat={setBankCat}
              bankSubtopic={bankSubtopic}
              setBankSubtopic={setBankSubtopic}
              bankSearch={bankSearch}
              setBankSearch={setBankSearch}
              bankOnlyBookmark={bankOnlyBookmark}
              setBankOnlyBookmark={setBankOnlyBookmark}
              practiceAnswers={practiceAnswers}
              setPracticeAnswers={setPracticeAnswers}
              openExplain={openExplain}
              setOpenExplain={setOpenExplain}
              toggleBookmark={toggleBookmark}
              allSubtopics={allSubtopics}
              filteredBank={filteredBank}
            />
          )}
          {tab === 'materi' && (
            <MateriView
              c={c}
              openMateri={openMateri}
              setOpenMateri={setOpenMateri}
              jumpToDrillSubtopic={jumpToDrillSubtopic}
            />
          )}
          {tab === 'strategi' && (
            <StrategiView
              c={c}
              formasiObj={formasiObj}
              alloc={alloc}
              setAlloc={setAlloc}
              totalAlloc={totalAlloc}
            />
          )}
          {tab === 'evaluasi' && (
            <EvaluasiView
              c={c}
              history={history}
              setHistory={setHistory}
              setSelectedAttemptId={setSelectedAttemptId}
              reviewFilter={reviewFilter}
              setReviewFilter={setReviewFilter}
              formasiObj={formasiObj}
              startExam={startExam}
              jumpToDrillSubtopic={jumpToDrillSubtopic}
              activeAttempt={activeAttempt}
              diagnostics={diagnostics}
              filteredReview={filteredReview}
              isSupabaseSynced={isSupabaseSynced}
              syncLabel={syncLabel}
            />
          )}
          {tab === 'tentang' && <TentangView c={c} darkMode={darkMode} />}
        </div>
      </main>

      {authModalOpen && (
        <AuthModal
          c={c}
          authMode={authMode}
          setAuthMode={setAuthMode}
          authEmail={authEmail}
          setAuthEmail={setAuthEmail}
          authPassword={authPassword}
          setAuthPassword={setAuthPassword}
          authName={authName}
          setAuthName={setAuthName}
          authError={authError}
          setAuthError={setAuthError}
          onClose={() => setAuthModalOpen(false)}
          onSubmit={handleAuthSubmit}
          onGoogleLogin={handleGoogleLogin}
          onGuestLogin={handleGuestLogin}
        />
      )}
    </div>
  );
}
