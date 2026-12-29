// Pendalaman materi per subtopik: langkah pengerjaan + contoh soal
// terbahas. Kunci materialId merujuk StudyMaterial.id di materials.ts.
// Konten orisinal; contoh soal dibuat baru, bukan dari bank soal.
import { MATERIAL_EXTRAS_TIU } from './materialExtras-tiu';
import { MATERIAL_EXTRAS_TKP } from './materialExtras-tkp';
import { MATERIAL_EXTRAS_TWK } from './materialExtras-twk';

export interface MaterialExtra {
  materialId: string;
  /** Langkah pengerjaan soal subtopik ini, urut dan konkret. */
  langkah: string[];
  /** Satu contoh soal mini + pembahasan langkah demi langkah. */
  contoh: {
    soal: string;
    pembahasan: string;
  };
}

export const MATERIAL_EXTRAS: MaterialExtra[] = [
  ...MATERIAL_EXTRAS_TWK,
  ...MATERIAL_EXTRAS_TIU,
  ...MATERIAL_EXTRAS_TKP,
];

export const materialExtraById = new Map(MATERIAL_EXTRAS.map((e) => [e.materialId, e]));
