// Helper pencarian teks ringan: normalisasi + cocok multi-kata (AND).
// Dipakai MateriView (materi + glosarium) dan BankSoalView.

/** Huruf kecil, buang diakritik, rapikan spasi. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Pecah query jadi token; query kosong = []. */
export function queryTokens(query: string): string[] {
  const n = normalize(query);
  return n ? n.split(' ') : [];
}

/**
 * True jika semua token query muncul di salah satu field.
 * Query kosong selalu cocok (tidak memfilter apa pun).
 */
export function includesQuery(fields: Array<string | undefined>, query: string): boolean {
  const tokens = queryTokens(query);
  if (tokens.length === 0) return true;
  const haystack = normalize(fields.filter(Boolean).join(' \n '));
  return tokens.every((t) => haystack.includes(t));
}

/** Filter daftar item berdasarkan field teks yang dipilih pemanggil. */
export function filterByQuery<T>(
  items: T[],
  query: string,
  getFields: (item: T) => Array<string | undefined>,
): T[] {
  if (!query.trim()) return items;
  return items.filter((item) => includesQuery(getFields(item), query));
}
