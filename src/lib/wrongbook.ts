// Buku soal salah: daftar id soal yang terakhir dijawab tidak sempurna,
// untuk diulang lewat mode "Ulangi Soal Salah". Tersimpan lokal saja.
const KEY = 'skdprep_wrongbook';

function save(ids: string[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {}
}

/** Baca daftar id soal salah (terdeduplikasi, urutan terjaga). */
export function loadWrongIds(): string[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) || '[]');
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter((id): id is string => typeof id === 'string'))];
  } catch {
    return [];
  }
}

/** Tambahkan id soal salah (yang sudah ada tidak diduplikasi). */
export function recordWrong(ids: string[]): void {
  if (ids.length === 0) return;
  save([...new Set([...loadWrongIds(), ...ids])]);
}

/** Hapus id yang sudah dijawab sempurna dari buku soal salah. */
export function removeWrong(ids: string[]): void {
  if (ids.length === 0) return;
  const drop = new Set(ids);
  save(loadWrongIds().filter((id) => !drop.has(id)));
}

/** Kosongkan buku soal salah. */
export function clearWrong(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {}
}
