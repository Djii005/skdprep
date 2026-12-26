// Paket 3 TIU — 35 soal orisinal.
// Provenance: 6 soal Berhitung/Deret dari Gemini Helium (terverifikasi ulang),
// 2 soal Gemini diganti karena templatnya berulang, 27 soal ditulis agen.
// Figural memakai figure spec SVG, bukan simbol teks.
import type { Question } from '../types';

export const PAKET3_TIU: Question[] = [
  // --- Silogisme (4) ---
  {
    id: 'p3-tiu-1',
    category: 'TIU',
    subtopic: 'Silogisme',
    question:
      'Semua arsip yang sudah didigitalisasi diberi kode QR. Sebagian dokumen keuangan belum diberi kode QR. Kesimpulan yang pasti benar adalah ...',
    options: [
      'Sebagian dokumen keuangan belum didigitalisasi',
      'Semua dokumen keuangan belum didigitalisasi',
      'Sebagian arsip berkode QR adalah dokumen keuangan',
      'Tidak ada dokumen keuangan yang didigitalisasi',
      'Semua dokumen keuangan pasti berkode QR',
    ],
    correct: 0,
    explanation:
      'Dokumen keuangan yang belum berkode QR pasti belum didigitalisasi, karena semua yang sudah didigitalisasi berkode QR (kontraposisi).',
  },
  {
    id: 'p3-tiu-2',
    category: 'TIU',
    subtopic: 'Silogisme',
    question:
      'Jika bendungan dibuka, debit sungai meningkat. Debit sungai tidak meningkat. Kesimpulan yang sah adalah ...',
    options: [
      'Bendungan pasti dibuka',
      'Bendungan tidak dibuka',
      'Debit sungai akan meningkat besok',
      'Bendungan dibuka sebagian',
      'Tidak ada kesimpulan yang sah',
    ],
    correct: 1,
    explanation: 'Modus tollens: P → Q dan ¬Q, maka ¬P. Bendungan tidak dibuka.',
  },
  {
    id: 'p3-tiu-3',
    category: 'TIU',
    subtopic: 'Silogisme',
    question:
      'Semua peserta yang lulus SKD mengikuti SKB. Rina tidak mengikuti SKB. Kesimpulan yang pasti benar adalah ...',
    options: [
      'Rina lulus SKD tetapi mengundurkan diri',
      'Rina mungkin lulus SKD',
      'Rina tidak lulus SKD',
      'Rina mengikuti SKB di instansi lain',
      'Semua peserta SKB adalah Rina',
    ],
    correct: 2,
    explanation:
      'Kontraposisi premis: yang tidak mengikuti SKB pasti bukan peserta yang lulus SKD.',
  },
  {
    id: 'p3-tiu-4',
    category: 'TIU',
    subtopic: 'Silogisme',
    question:
      'Sebagian relawan adalah mahasiswa. Semua mahasiswa relawan mendapat sertifikat. Kesimpulan yang pasti benar adalah ...',
    options: [
      'Semua relawan mendapat sertifikat',
      'Semua mahasiswa adalah relawan',
      'Tidak ada relawan yang mendapat sertifikat',
      'Sebagian relawan mendapat sertifikat',
      'Sebagian mahasiswa bukan relawan',
    ],
    correct: 3,
    explanation:
      'Relawan yang mahasiswa pasti mendapat sertifikat, jadi sebagian relawan mendapat sertifikat.',
  },
  // --- Penalaran Induktif (4) ---
  {
    id: 'p3-tiu-5',
    category: 'TIU',
    subtopic: 'Penalaran Induktif',
    question:
      'Data 5 tahun menunjukkan setiap kali harga pupuk naik lebih dari 10%, luas tanam padi di kabupaten itu turun pada musim berikutnya. Tahun ini harga pupuk naik 15%. Kesimpulan induktif yang paling kuat adalah ...',
    options: [
      'Luas tanam padi pasti turun tahun ini',
      'Harga pupuk tidak berpengaruh pada luas tanam',
      'Petani akan berhenti menanam padi selamanya',
      'Kenaikan harga pupuk disebabkan turunnya luas tanam',
      'Luas tanam padi kemungkinan turun musim berikutnya',
    ],
    correct: 4,
    explanation:
      'Induksi dari pola berulang memberi kesimpulan probabilistik (kemungkinan), bukan kepastian.',
  },
  {
    id: 'p3-tiu-6',
    category: 'TIU',
    subtopic: 'Penalaran Induktif',
    question:
      'Seorang peneliti mewawancarai 8 pengunjung kafe di dekat kampus dan menyimpulkan semua anak muda Indonesia menyukai kopi susu. Kelemahan utama penalaran itu adalah ...',
    options: [
      'Sampel terlalu kecil dan tidak mewakili populasi',
      'Wawancara bukan metode penelitian',
      'Kopi susu tidak disukai anak muda',
      'Peneliti seharusnya mewawancarai pemilik kafe',
      'Kesimpulan induktif selalu salah',
    ],
    correct: 0,
    explanation:
      'Generalisasi dari 8 orang di satu lokasi ke seluruh anak muda Indonesia adalah sampel bias dan terlalu kecil.',
  },
  {
    id: 'p3-tiu-7',
    category: 'TIU',
    subtopic: 'Penalaran Induktif',
    question:
      'Tiga lampu lalu lintas yang dipasang tahun 2020 di kota itu rusak setelah 4 tahun. Lampu keempat dipasang tahun 2020 dengan merek dan kondisi sama. Prediksi paling masuk akal adalah ...',
    options: [
      'Lampu keempat pasti rusak tepat hari ini',
      'Lampu keempat kemungkinan rusak sekitar tahun 2024',
      'Semua lampu lalu lintas rusak dalam 4 tahun',
      'Lampu keempat tidak akan pernah rusak',
      'Merek lampu menentukan warna cahaya',
    ],
    correct: 1,
    explanation:
      'Kasus serupa memberi prediksi probabilistik sekitar 4 tahun setelah pemasangan, bukan kepastian mutlak.',
  },
  {
    id: 'p3-tiu-8',
    category: 'TIU',
    subtopic: 'Penalaran Induktif',
    question:
      'Setiap kali tim A memakai formasi 4-3-3 mereka menang, dan 6 kemenangan terakhir semuanya memakai formasi itu. Namun lawan pada 6 laga itu adalah tim peringkat bawah. Penjelasan alternatif yang paling melemahkan kesimpulan "formasi menyebabkan kemenangan" adalah ...',
    options: [
      'Formasi 4-3-3 dipakai banyak tim',
      'Tim A berlatih setiap hari',
      'Kemenangan bisa disebabkan lemahnya lawan, bukan formasi',
      'Penonton menyukai formasi itu',
      'Wasit memimpin 6 laga tersebut',
    ],
    correct: 2,
    explanation:
      'Ada variabel pengganggu: kualitas lawan yang rendah dapat menjelaskan kemenangan tanpa peran formasi.',
  },
  // --- Penalaran Analitis (4) ---
  {
    id: 'p3-tiu-9',
    category: 'TIU',
    subtopic: 'Penalaran Analitis',
    question:
      'Lima berkas A, B, C, D, E antre diproses. B sebelum D. A tepat sebelum C. E paling akhir. D sebelum A. Urutan yang mungkin adalah ...',
    options: ['A, C, B, D, E', 'D, B, A, C, E', 'B, A, D, C, E', 'B, D, A, C, E', 'E, B, D, A, C'],
    correct: 3,
    explanation:
      'B<D<A<C berurutan dengan A tepat sebelum C dan E terakhir hanya dipenuhi B, D, A, C, E.',
  },
  {
    id: 'p3-tiu-10',
    category: 'TIU',
    subtopic: 'Penalaran Analitis',
    question:
      'Empat kota P, Q, R, S. P lebih utara dari Q. R lebih selatan dari Q. S di antara P dan Q. Urutan dari paling utara adalah ...',
    options: ['Q, S, P, R', 'P, Q, S, R', 'S, P, Q, R', 'P, R, S, Q', 'P, S, Q, R'],
    correct: 4,
    explanation: 'P paling utara, lalu S di antara P dan Q, kemudian Q, dan R paling selatan.',
  },
  {
    id: 'p3-tiu-11',
    category: 'TIU',
    subtopic: 'Penalaran Analitis',
    question:
      'Jadwal piket Senin–Jumat diisi Ani, Budi, Citra, Dedi, Eka masing-masing satu hari. Ani sebelum Budi. Citra Rabu. Dedi setelah Citra. Eka Senin. Siapa piket Selasa?',
    options: ['Ani', 'Budi', 'Dedi', 'Eka', 'Tidak dapat ditentukan'],
    correct: 0,
    explanation:
      'Eka Senin, Citra Rabu, Dedi Kamis/Jumat. Ani dan Budi mengisi Selasa dan sisa hari setelah Rabu dengan Ani sebelum Budi, jadi Ani Selasa dan Budi hari lain setelah Rabu.',
  },
  {
    id: 'p3-tiu-12',
    category: 'TIU',
    subtopic: 'Penalaran Analitis',
    question:
      'Tiga kotak berisi bola merah, putih, biru (satu warna per kotak). Kotak 1 bukan merah. Kotak 2 bukan putih dan bukan biru. Kotak 3 bukan biru. Warna kotak 3 adalah ...',
    options: ['Merah', 'Putih', 'Biru', 'Merah atau putih', 'Tidak dapat ditentukan'],
    correct: 1,
    explanation:
      'Kotak 2 bukan putih/biru jadi merah. Kotak 3 bukan biru dan bukan merah (sudah di kotak 2), jadi putih. Kotak 1 biru.',
  },
  // --- Berhitung (4) ---
  {
    id: 'p3-tiu-13',
    category: 'TIU',
    subtopic: 'Berhitung',
    question: 'Hasil dari 0,375 × 1⅓ + 12,5% : 0,25 − 3/4 adalah ...',
    options: ['0,15', '0,25', '0,35', '0,50', '0,75'],
    correct: 1,
    explanation: '0,375 × 4/3 = 0,5 dan 12,5% : 0,25 = 0,5. Jadi 0,5 + 0,5 − 0,75 = 0,25.',
  },
  {
    id: 'p3-tiu-14',
    category: 'TIU',
    subtopic: 'Berhitung',
    question: 'Nilai dari (186² − 174²) / (124² − 116²) adalah ...',
    options: ['1,50', '1,75', '2,00', '2,25', '2,50'],
    correct: 3,
    explanation: 'Selisih kuadrat: (360 × 12) / (240 × 8) = 4.320 / 1.920 = 2,25.',
  },
  {
    id: 'p3-tiu-15',
    category: 'TIU',
    subtopic: 'Berhitung',
    question: 'Jika a = 3 dan b = −2, nilai a³ − 2ab + b² adalah ...',
    options: ['31', '35', '39', '41', '43'],
    correct: 4,
    explanation: '27 − 2(3)(−2) + 4 = 27 + 12 + 4 = 43.',
  },
  {
    id: 'p3-tiu-16',
    category: 'TIU',
    subtopic: 'Berhitung',
    question:
      'Rata-rata 6 bilangan adalah 14. Jika satu bilangan 26 dikeluarkan, rata-rata 5 bilangan sisanya adalah ...',
    options: ['11,6', '12,0', '12,4', '13,0', '13,6'],
    correct: 0,
    explanation: 'Jumlah awal 84. Sisa jumlah 84 − 26 = 58, rata-rata 58/5 = 11,6.',
  },
  // --- Deret Angka (4) ---
  {
    id: 'p3-tiu-17',
    category: 'TIU',
    subtopic: 'Deret Angka',
    question: 'Tentukan dua angka selanjutnya: 5, 9, 16, 26, 39, 55, ..., ...',
    options: ['71, 90', '73, 94', '74, 96', '75, 98', '76, 99'],
    correct: 2,
    explanation: 'Selisih 4, 7, 10, 13, 16 naik 3; berikutnya +19 = 74 lalu +22 = 96.',
  },
  {
    id: 'p3-tiu-18',
    category: 'TIU',
    subtopic: 'Deret Angka',
    question: 'Tentukan dua angka selanjutnya: 3, 40, 6, 35, 12, 29, 24, 22, ..., ...',
    options: ['36, 14', '48, 14', '48, 15', '48, 16', '50, 14'],
    correct: 1,
    explanation:
      'Posisi ganjil dikali 2: 3, 6, 12, 24, 48. Posisi genap berkurang 5, 6, 7, 8: 40, 35, 29, 22, 14.',
  },
  {
    id: 'p3-tiu-19',
    category: 'TIU',
    subtopic: 'Deret Angka',
    question: 'Tentukan dua angka selanjutnya: 4, 6, 12, 16, 32, 38, 76, ..., ...',
    options: ['82, 164', '84, 164', '84, 166', '84, 168', '86, 172'],
    correct: 3,
    explanation: 'Pola +2, ×2, +4, ×2, +6, ×2, lalu +8 = 84 dan ×2 = 168.',
  },
  {
    id: 'p3-tiu-20',
    category: 'TIU',
    subtopic: 'Deret Angka',
    question: 'Isilah bagian kosong: 7, 11, 20, 36, ..., 97, 146',
    options: ['57', '59', '61', '63', '65'],
    correct: 2,
    explanation: 'Selisih adalah kuadrat: 4, 9, 16, 25, 36, 49. Jadi 36 + 25 = 61.',
  },
  // --- Perbandingan Kuantitatif (4) ---
  {
    id: 'p3-tiu-21',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    question: 'P = 18% dari 350. Q = 24% dari 250. R = 55. Urutan dari yang terbesar adalah ...',
    options: ['P > Q > R', 'Q > P > R', 'P > R > Q', 'R > P > Q', 'Q > R > P'],
    correct: 0,
    explanation: 'P = 63, Q = 60, R = 55, jadi urutannya P > Q > R.',
  },
  {
    id: 'p3-tiu-22',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    question: 'x > 0. P = (x + 3)². Q = x² + 6x + 8. Hubungan yang benar adalah ...',
    options: ['P < Q', 'P = Q', 'Tidak dapat ditentukan', 'P > Q', 'P = 2Q'],
    correct: 3,
    explanation: 'P = x² + 6x + 9, lebih besar 1 dari Q, jadi P > Q.',
  },
  {
    id: 'p3-tiu-23',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    question: 'P = 5/6. Q = 0,83. R = 84%. Urutan dari yang terkecil adalah ...',
    options: ['P < Q < R', 'Q < P < R', 'R < Q < P', 'Q < R < P', 'P < R < Q'],
    correct: 1,
    explanation: 'P ≈ 0,833, Q = 0,83, R = 0,84. Terkecil ke terbesar: Q < P < R.',
  },
  {
    id: 'p3-tiu-24',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    question:
      'Sebuah persegi sisi 10 cm (P = kelilingnya) dan persegi panjang 12 cm × 8 cm (Q = kelilingnya). Hubungan P dan Q adalah ...',
    options: ['P > Q', 'P < Q', 'P = Q', 'Tidak dapat ditentukan', 'P = 2Q'],
    correct: 2,
    explanation: 'P = 40 cm dan Q = 2(12 + 8) = 40 cm, jadi P = Q.',
  },
  // --- Soal Cerita (4) ---
  {
    id: 'p3-tiu-25',
    category: 'TIU',
    subtopic: 'Soal Cerita',
    question:
      'Tangki berisi 240 liter. Keran A mengisi 15 liter/menit, keran B mengosongkan 9 liter/menit. Jika keduanya dibuka bersamaan saat tangki kosong, waktu tangki penuh adalah ...',
    options: ['30 menit', '35 menit', '38 menit', '40 menit', '45 menit'],
    correct: 3,
    explanation: 'Debit bersih 15 − 9 = 6 liter/menit. Waktu = 240/6 = 40 menit.',
  },
  {
    id: 'p3-tiu-26',
    category: 'TIU',
    subtopic: 'Soal Cerita',
    question:
      'Harga 3 buku dan 2 pensil Rp46.000. Harga 1 buku dan 2 pensil Rp22.000. Harga 1 buku adalah ...',
    options: ['Rp10.000', 'Rp11.000', 'Rp12.000', 'Rp13.000', 'Rp14.000'],
    correct: 2,
    explanation: 'Selisih kedua persamaan: 2 buku = Rp24.000, jadi 1 buku Rp12.000.',
  },
  {
    id: 'p3-tiu-27',
    category: 'TIU',
    subtopic: 'Soal Cerita',
    question:
      'Sebuah bus berangkat pukul 06.30 dengan kecepatan rata-rata 60 km/jam. Jarak tempuh 210 km dan istirahat 30 menit di tengah. Bus tiba pukul ...',
    options: ['09.30', '10.00', '10.30', '11.00', '11.30'],
    correct: 2,
    explanation: 'Waktu jalan 210/60 = 3,5 jam + istirahat 0,5 jam = 4 jam. Tiba 10.30.',
  },
  {
    id: 'p3-tiu-28',
    category: 'TIU',
    subtopic: 'Soal Cerita',
    question:
      'Dalam kelas 40 siswa, 25 suka matematika, 18 suka bahasa, 8 suka keduanya. Siswa yang tidak suka keduanya ada ...',
    options: ['3 orang', '4 orang', '5 orang', '6 orang', '7 orang'],
    correct: 2,
    explanation: 'Suka minimal satu = 25 + 18 − 8 = 35. Tidak suka keduanya = 40 − 35 = 5.',
  },
  // --- Serial (3, figural SVG) ---
  {
    id: 'p3-tiu-29',
    category: 'TIU',
    subtopic: 'Serial',
    question: 'Tentukan kelanjutan pola gambar berikut:',
    options: ['panah 90°', 'panah 135°', 'panah 0°', 'panah 225°', 'panah 180°'],
    correct: 4,
    explanation:
      'Panah berputar 45° searah jarum jam setiap langkah: 0°, 45°, 90°, 135°, berikutnya 180°.',
    figure: {
      kind: 'sequence',
      label: 'Deret panah berputar 45 derajat tiap langkah, lalu tanda tanya',
      cells: [
        { shapes: [{ shape: 'arrow', filled: true, rotate: 0 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 45 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 90 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 135 }] },
        '?',
      ],
      optionFigures: [
        { shapes: [{ shape: 'arrow', filled: true, rotate: 90 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 135 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 0 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 225 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 180 }] },
      ],
    },
  },
  {
    id: 'p3-tiu-30',
    category: 'TIU',
    subtopic: 'Serial',
    question: 'Tentukan kelanjutan pola gambar berikut:',
    options: [
      '3 bintang terisi, 1 persegi kosong',
      '2 bintang terisi, 2 persegi kosong',
      '5 bintang terisi, 0 persegi',
      '4 bintang terisi, 1 persegi kosong',
      '4 bintang terisi, 0 persegi',
    ],
    correct: 4,
    explanation:
      'Bintang terisi bertambah 1 tiap langkah (1, 2, 3, lalu 4) dan persegi kosong berkurang 1 (3, 2, 1, lalu 0), jadi berikutnya 4 bintang terisi tanpa persegi.',
    figure: {
      kind: 'sequence',
      label:
        'Kelompok: 1 bintang terisi dan 3 persegi kosong; 2 bintang dan 2 persegi; 3 bintang dan 1 persegi; lalu tanda tanya',
      cells: [
        {
          shapes: [
            { shape: 'star', filled: true },
            { shape: 'square', count: 3 },
          ],
        },
        {
          shapes: [
            { shape: 'star', filled: true, count: 2 },
            { shape: 'square', count: 2 },
          ],
        },
        { shapes: [{ shape: 'star', filled: true, count: 3 }, { shape: 'square' }] },
        '?',
      ],
      optionFigures: [
        { shapes: [{ shape: 'star', filled: true, count: 3 }, { shape: 'square' }] },
        {
          shapes: [
            { shape: 'star', filled: true, count: 2 },
            { shape: 'square', count: 2 },
          ],
        },
        { shapes: [{ shape: 'star', filled: true, count: 5 }] },
        { shapes: [{ shape: 'star', filled: true, count: 4 }, { shape: 'square' }] },
        { shapes: [{ shape: 'star', filled: true, count: 4 }] },
      ],
    },
  },
  {
    id: 'p3-tiu-31',
    category: 'TIU',
    subtopic: 'Serial',
    question: 'Tentukan kelanjutan pola gambar berikut:',
    options: [
      '3 belah ketupat terisi',
      '3 belah ketupat kosong',
      '2 belah ketupat terisi',
      '4 belah ketupat kosong',
      '1 belah ketupat terisi',
    ],
    correct: 0,
    explanation:
      'Jumlah naik berpasangan (1, lalu 2 dua kali, lalu 3) dan isian berganti kosong-terisi-kosong, jadi berikutnya 3 belah ketupat terisi.',
    figure: {
      kind: 'sequence',
      label: 'Deret belah ketupat: 1 kosong, 2 terisi, 2 kosong, lalu tanda tanya',
      cells: [
        { shapes: [{ shape: 'diamond' }] },
        { shapes: [{ shape: 'diamond', filled: true, count: 2 }] },
        { shapes: [{ shape: 'diamond', count: 2 }] },
        '?',
      ],
      optionFigures: [
        { shapes: [{ shape: 'diamond', filled: true, count: 3 }] },
        { shapes: [{ shape: 'diamond', count: 3 }] },
        { shapes: [{ shape: 'diamond', filled: true, count: 2 }] },
        { shapes: [{ shape: 'diamond', count: 4 }] },
        { shapes: [{ shape: 'diamond', filled: true }] },
      ],
    },
  },
  // --- Analogi (2, figural SVG) ---
  {
    id: 'p3-tiu-32',
    category: 'TIU',
    subtopic: 'Analogi',
    question: 'Lengkapi analogi gambar berikut:',
    options: ['segitiga', 'persegi', 'lingkaran', 'bintang', 'segi enam'],
    correct: 1,
    explanation:
      'Segi lima (5 sisi) menjadi segi enam (6 sisi): jumlah sisi bertambah 1. Segitiga (3 sisi) menjadi persegi (4 sisi).',
    figure: {
      kind: 'analogy',
      label: 'Segi lima berbanding segi enam sama dengan segitiga berbanding tanda tanya',
      cells: [
        { shapes: [{ shape: 'pentagon' }] },
        ':',
        { shapes: [{ shape: 'hexagon' }] },
        '=',
        { shapes: [{ shape: 'triangle' }] },
        ':',
        '?',
      ],
      optionFigures: [
        { shapes: [{ shape: 'triangle' }] },
        { shapes: [{ shape: 'square' }] },
        { shapes: [{ shape: 'circle' }] },
        { shapes: [{ shape: 'star' }] },
        { shapes: [{ shape: 'hexagon' }] },
      ],
    },
  },
  {
    id: 'p3-tiu-33',
    category: 'TIU',
    subtopic: 'Analogi',
    question: 'Lengkapi analogi gambar berikut:',
    options: [
      'persegi terisi',
      'lingkaran kosong',
      'segitiga terisi',
      'persegi kosong',
      'belah ketupat terisi',
    ],
    correct: 3,
    explanation:
      'Lingkaran terisi menjadi lingkaran kosong: bentuk sama, isian dibalik. Persegi terisi menjadi persegi kosong.',
    figure: {
      kind: 'analogy',
      label:
        'Lingkaran terisi berbanding lingkaran kosong sama dengan persegi terisi berbanding tanda tanya',
      cells: [
        { shapes: [{ shape: 'circle', filled: true }] },
        ':',
        { shapes: [{ shape: 'circle' }] },
        '=',
        { shapes: [{ shape: 'square', filled: true }] },
        ':',
        '?',
      ],
      optionFigures: [
        { shapes: [{ shape: 'square', filled: true }] },
        { shapes: [{ shape: 'circle' }] },
        { shapes: [{ shape: 'triangle', filled: true }] },
        { shapes: [{ shape: 'square' }] },
        { shapes: [{ shape: 'diamond', filled: true }] },
      ],
    },
  },
  // --- Penalaran Matriks (2, figural SVG) ---
  {
    id: 'p3-tiu-34',
    category: 'TIU',
    subtopic: 'Penalaran Matriks',
    question: 'Amati pola pada grid 3×3 berikut. Opsi mana yang mengisi tanda "?"',
    options: [
      '1 lingkaran terisi',
      '2 lingkaran terisi',
      '3 persegi terisi',
      '2 segitiga terisi',
      '3 lingkaran terisi',
    ],
    correct: 4,
    explanation:
      'Setiap baris memakai satu bentuk (segitiga, persegi, lingkaran) dengan jumlah 1, 2, 3. Baris lingkaran kekurangan 3 lingkaran.',
    figure: {
      kind: 'matrix',
      label: 'Grid 3x3: baris segitiga 1 2 3, baris persegi 1 2 3, baris lingkaran 1 2 tanda tanya',
      cells: [
        { shapes: [{ shape: 'triangle', filled: true }] },
        { shapes: [{ shape: 'triangle', filled: true, count: 2 }] },
        { shapes: [{ shape: 'triangle', filled: true, count: 3 }] },
        { shapes: [{ shape: 'square', filled: true }] },
        { shapes: [{ shape: 'square', filled: true, count: 2 }] },
        { shapes: [{ shape: 'square', filled: true, count: 3 }] },
        { shapes: [{ shape: 'circle', filled: true }] },
        { shapes: [{ shape: 'circle', filled: true, count: 2 }] },
        '?',
      ],
      optionFigures: [
        { shapes: [{ shape: 'circle', filled: true }] },
        { shapes: [{ shape: 'circle', filled: true, count: 2 }] },
        { shapes: [{ shape: 'square', filled: true, count: 3 }] },
        { shapes: [{ shape: 'triangle', filled: true, count: 2 }] },
        { shapes: [{ shape: 'circle', filled: true, count: 3 }] },
      ],
    },
  },
  {
    id: 'p3-tiu-35',
    category: 'TIU',
    subtopic: 'Penalaran Matriks',
    question: 'Amati pola panah pada grid 3×3 berikut. Manakah pengganti tanda "?"',
    options: ['panah 0°', 'panah 90°', 'panah 180°', 'panah 270°', 'panah 45°'],
    correct: 0,
    explanation:
      'Setiap langkah ke kanan atau ke bawah panah berputar 90°. Sel terakhir dari kiri 270° + 90° = 360° = 0°, sama dari atas.',
    figure: {
      kind: 'matrix',
      label:
        'Grid panah berputar 90 derajat tiap langkah kanan dan bawah, sel terakhir tanda tanya',
      cells: [
        { shapes: [{ shape: 'arrow', filled: true, rotate: 0 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 90 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 180 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 90 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 180 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 270 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 180 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 270 }] },
        '?',
      ],
      optionFigures: [
        { shapes: [{ shape: 'arrow', filled: true, rotate: 0 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 90 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 180 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 270 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 45 }] },
      ],
    },
  },
];
