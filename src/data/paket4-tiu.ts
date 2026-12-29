// Paket 4 TIU — 35 soal orisinal.
// Komposisi: Silogisme 4, Penalaran Induktif 4, Penalaran Analitis 4,
// Berhitung 4, Deret Angka 4, Perbandingan Kuantitatif 4, Soal Cerita 4,
// Serial 3, Analogi 2, Penalaran Matriks 2.
// Figural memakai figure spec SVG, bukan simbol teks.
import type { Question } from '../types';

export const PAKET4_TIU: Question[] = [
  // --- Silogisme (4) ---
  {
    id: 'p4-tiu-1',
    category: 'TIU',
    subtopic: 'Silogisme',
    question:
      'Semua kendaraan dinas yang keluar kota wajib membawa surat tugas. Sebagian mobil pool tidak memiliki surat tugas. Kesimpulan yang pasti benar adalah ...',
    options: [
      'Semua mobil pool tidak boleh keluar kota',
      'Sebagian mobil pool pasti sudah keluar kota',
      'Sebagian mobil pool tidak boleh keluar kota',
      'Semua kendaraan bersurat tugas adalah mobil pool',
      'Tidak ada mobil pool yang wajib bersurat tugas',
    ],
    correct: 2,
    explanation:
      'Keluar kota mensyaratkan surat tugas. Mobil pool yang tidak memiliki surat tugas karena itu tidak boleh keluar kota, dan jumlahnya sebagian.',
  },
  {
    id: 'p4-tiu-2',
    category: 'TIU',
    subtopic: 'Silogisme',
    question:
      'Rapat koordinasi besok ditunda atau dipindah menjadi daring. Ternyata rapat besok tidak ditunda. Kesimpulan yang sah adalah ...',
    options: [
      'Rapat besok dipindah menjadi daring',
      'Rapat besok ditunda dan menjadi daring',
      'Rapat besok pasti tetap tatap muka',
      'Rapat besok dibatalkan seluruhnya',
      'Tidak ada kesimpulan yang dapat ditarik',
    ],
    correct: 0,
    explanation:
      'Disjungsi P atau Q dengan ¬P menghasilkan Q: karena tidak ditunda, rapat dipindah menjadi daring.',
  },
  {
    id: 'p4-tiu-3',
    category: 'TIU',
    subtopic: 'Silogisme',
    question:
      'Semua arsip rahasia disimpan di brankas. Semua dokumen di brankas dicatat dalam log akses. Kesimpulan yang pasti benar adalah ...',
    options: [
      'Sebagian arsip rahasia tidak dicatat log akses',
      'Semua dokumen log akses adalah arsip rahasia',
      'Sebagian dokumen brankas bukan arsip rahasia',
      'Tidak ada arsip rahasia di dalam brankas',
      'Semua arsip rahasia dicatat dalam log akses',
    ],
    correct: 4,
    explanation:
      'Rantai himpunan: arsip rahasia ⊆ dokumen brankas ⊆ dokumen yang dicatat log akses, jadi semua arsip rahasia dicatat.',
  },
  {
    id: 'p4-tiu-4',
    category: 'TIU',
    subtopic: 'Silogisme',
    question:
      'Hanya peserta ber-ID resmi yang boleh masuk ruang server. Dimas boleh masuk ruang server. Kesimpulan yang pasti benar adalah ...',
    options: [
      'Semua peserta ber-ID resmi boleh masuk ruang server',
      'Dimas adalah peserta yang ber-ID resmi',
      'Dimas adalah petugas teknologi informasi',
      'ID resmi hanya dimiliki oleh Dimas seorang',
      'Semua yang masuk ruang server adalah Dimas',
    ],
    correct: 1,
    explanation:
      '"Hanya yang ber-ID resmi yang boleh masuk" berarti boleh masuk → ber-ID resmi. Dimas boleh masuk, jadi ia ber-ID resmi. Kebalikannya tidak dijamin.',
  },
  // --- Penalaran Induktif (4) ---
  {
    id: 'p4-tiu-5',
    category: 'TIU',
    subtopic: 'Penalaran Induktif',
    question:
      'Selama dua musim kemarau, penjualan es teh di sebuah warung selalu naik pada hari-hari bersuhu di atas 33°C dan turun pada hari yang lebih sejuk. Hari ini suhu mencapai 35°C. Kesimpulan induktif yang paling kuat adalah ...',
    options: [
      'Suhu tinggi pasti disebabkan penjualan es teh',
      'Penjualan es teh hari ini pasti naik',
      'Warung itu hanya menjual es teh saat kemarau',
      'Penjualan es teh hari ini kemungkinan naik',
      'Suhu tidak berhubungan dengan penjualan',
    ],
    correct: 3,
    explanation:
      'Pola berulang mendukung prediksi probabilistik (kemungkinan naik), bukan kepastian dan bukan hubungan sebab-akibat terbalik.',
  },
  {
    id: 'p4-tiu-6',
    category: 'TIU',
    subtopic: 'Penalaran Induktif',
    question:
      'Sebuah survei kepuasan alumni disebar hanya di grup chat alumni yang masih aktif berkomunikasi dengan kampus. Hasilnya 92% puas, lalu disimpulkan hampir semua alumni puas. Kelemahan utama kesimpulan itu adalah ...',
    options: [
      'Survei kepuasan tidak boleh memakai grup chat',
      'Persentase 92% terlalu tinggi untuk dipercaya',
      'Alumni yang puas tidak pernah mengisi survei',
      'Grup chat bukan sarana komunikasi yang sah',
      'Respondennya hanya alumni yang masih aktif terhubung',
    ],
    correct: 4,
    explanation:
      'Sampel bias: alumni yang masih aktif terhubung cenderung lebih puas, sehingga tidak mewakili seluruh alumni.',
  },
  {
    id: 'p4-tiu-7',
    category: 'TIU',
    subtopic: 'Penalaran Induktif',
    question:
      'Empat mesin cetak merek sama di satu percetakan, dengan beban dan jadwal perawatan yang sama, semuanya memerlukan penggantian rol setelah sekitar 80.000 lembar. Mesin kelima yang identik baru mencetak 78.000 lembar. Prediksi paling masuk akal adalah ...',
    options: [
      'Rol mesin kelima kemungkinan segera perlu diganti',
      'Rol mesin kelima pasti rusak tepat hari ini',
      'Semua mesin cetak rusak setelah 80.000 lembar',
      'Mesin kelima tidak akan pernah memerlukan rol baru',
      'Beban cetak tidak memengaruhi keausan rol',
    ],
    correct: 0,
    explanation:
      'Kesamaan kondisi empat mesin sebelumnya mendukung prediksi probabilistik bahwa mesin kelima mendekati waktu penggantian rol.',
  },
  {
    id: 'p4-tiu-8',
    category: 'TIU',
    subtopic: 'Penalaran Induktif',
    question:
      'Seseorang mengklaim semua kucing di kompleksnya berwarna oranye karena lima kucing yang ia lihat berwarna oranye. Keesokan harinya ia melihat seekor kucing hitam milik tetangga di kompleks yang sama. Pengaruh temuan itu terhadap klaimnya adalah ...',
    options: [
      'Klaimnya menjadi semakin kuat dan pasti',
      'Klaimnya tetap benar karena kucing hitam langka',
      'Klaim "semua" gugur oleh satu contoh penyangkal',
      'Klaimnya berubah menjadi klaim tentang tetangga',
      'Tidak berpengaruh karena induksi mengabaikan data',
    ],
    correct: 2,
    explanation:
      'Klaim universal "semua" cukup digugurkan oleh satu contoh penyangkal yang sah.',
  },
  // --- Penalaran Analitis (4) ---
  {
    id: 'p4-tiu-9',
    category: 'TIU',
    subtopic: 'Penalaran Analitis',
    question:
      'Lima orang antre: Fajar sebelum Gita, Hadi tepat setelah Gita, Intan paling akhir, dan Joko sebelum Fajar. Siapa yang berada di urutan ketiga?',
    options: ['Fajar', 'Gita', 'Hadi', 'Joko', 'Intan'],
    correct: 1,
    explanation:
      'Intan kelima. Rantai Joko–Fajar–Gita–Hadi mengisi urutan 1–4, sehingga urutan ketiga adalah Gita.',
  },
  {
    id: 'p4-tiu-10',
    category: 'TIU',
    subtopic: 'Penalaran Analitis',
    question:
      'Lima siswa — Putri, Rudi, Sari, Tono, dan Umi — duduk di kursi berjajar nomor 1–5. Putri duduk di kursi tengah, Rudi tepat di kiri Putri, Sari di ujung kanan, dan Tono tidak bersebelahan dengan Putri. Siapa yang duduk di kursi nomor 1?',
    options: ['Putri', 'Rudi', 'Sari', 'Tono', 'Umi'],
    correct: 3,
    explanation:
      'Putri di 3, Rudi di 2, Sari di 5. Kursi tersisa 1 dan 4; kursi 4 bersebelahan dengan Putri, jadi Tono di kursi 1 (Umi di 4).',
  },
  {
    id: 'p4-tiu-11',
    category: 'TIU',
    subtopic: 'Penalaran Analitis',
    question:
      'Empat map berwarna merah, kuning, hijau, dan biru diletakkan di rak 1–4, satu map per rak. Map merah di rak 2, map hijau tepat di kanan map merah, dan map biru tidak di rak 4. Map apa yang ada di rak 4?',
    options: ['Biru', 'Merah', 'Kuning', 'Hijau', 'Tidak dapat ditentukan'],
    correct: 2,
    explanation:
      'Merah di 2 dan hijau di 3. Rak tersisa 1 dan 4 untuk biru dan kuning; biru bukan di 4, jadi biru di 1 dan kuning di 4.',
  },
  {
    id: 'p4-tiu-12',
    category: 'TIU',
    subtopic: 'Penalaran Analitis',
    question:
      'Nilai lima siswa berbeda semua. Nilai Vina lebih tinggi dari Wawan, Wawan lebih tinggi dari Xena, Yuda lebih tinggi dari Vina, dan Zaki paling rendah. Siapa yang nilainya tertinggi?',
    options: ['Vina', 'Wawan', 'Xena', 'Zaki', 'Yuda'],
    correct: 4,
    explanation: 'Rantai urutannya Yuda > Vina > Wawan > Xena, dengan Zaki paling rendah. Tertinggi adalah Yuda.',
  },
  // --- Berhitung (4) ---
  {
    id: 'p4-tiu-13',
    category: 'TIU',
    subtopic: 'Berhitung',
    question: 'Hasil dari 7/12 × 360 + 18% × 250 − √196 adalah ...',
    options: ['241', '231', '236', '246', '251'],
    correct: 0,
    explanation: '7/12 × 360 = 210; 18% × 250 = 45; √196 = 14. Jadi 210 + 45 − 14 = 241.',
  },
  {
    id: 'p4-tiu-14',
    category: 'TIU',
    subtopic: 'Berhitung',
    question: 'Nilai dari (25² − 15²) ÷ 20 + 3³ adalah ...',
    options: ['37', '42', '47', '52', '57'],
    correct: 2,
    explanation: '25² − 15² = 625 − 225 = 400; 400 ÷ 20 = 20; 3³ = 27. Jadi 20 + 27 = 47.',
  },
  {
    id: 'p4-tiu-15',
    category: 'TIU',
    subtopic: 'Berhitung',
    question: 'Jika 5x + 12 = 3x + 34, maka nilai x² − 4x adalah ...',
    options: ['57', '62', '67', '72', '77'],
    correct: 4,
    explanation: '5x − 3x = 34 − 12, sehingga 2x = 22 dan x = 11. Nilai x² − 4x = 121 − 44 = 77.',
  },
  {
    id: 'p4-tiu-16',
    category: 'TIU',
    subtopic: 'Berhitung',
    question:
      'Rata-rata 8 bilangan adalah 17. Setelah satu bilangan ditambahkan, rata-rata 9 bilangan menjadi 18. Bilangan yang ditambahkan adalah ...',
    options: ['20', '22', '24', '26', '28'],
    correct: 3,
    explanation:
      'Jumlah awal 8 × 17 = 136; jumlah akhir 9 × 18 = 162. Bilangan yang ditambahkan = 162 − 136 = 26.',
  },
  // --- Deret Angka (4) ---
  {
    id: 'p4-tiu-17',
    category: 'TIU',
    subtopic: 'Deret Angka',
    question: 'Tentukan angka berikutnya: 6, 10, 19, 35, 60, ...',
    options: ['84', '96', '98', '104', '110'],
    correct: 1,
    explanation:
      'Selisihnya 4, 9, 16, 25, yaitu 2², 3², 4², 5². Selisih berikutnya 6² = 36, jadi 60 + 36 = 96.',
  },
  {
    id: 'p4-tiu-18',
    category: 'TIU',
    subtopic: 'Deret Angka',
    question: 'Tentukan angka berikutnya: 2, 9, 28, 65, 126, ...',
    options: ['184', '196', '205', '216', '217'],
    correct: 4,
    explanation:
      'Polanya n³ + 1: 1³+1=2, 2³+1=9, 3³+1=28, 4³+1=65, 5³+1=126. Berikutnya 6³ + 1 = 217.',
  },
  {
    id: 'p4-tiu-19',
    category: 'TIU',
    subtopic: 'Deret Angka',
    question: 'Tentukan dua angka berikutnya: 4, 15, 7, 13, 10, 11, 13, 9, ..., ...',
    options: ['16 dan 7', '15 dan 7', '16 dan 8', '17 dan 7', '16 dan 6'],
    correct: 0,
    explanation:
      'Suku ganjil naik 3: 4, 7, 10, 13, berikutnya 16. Suku genap turun 2: 15, 13, 11, 9, berikutnya 7.',
  },
  {
    id: 'p4-tiu-20',
    category: 'TIU',
    subtopic: 'Deret Angka',
    question: 'Tentukan angka berikutnya: 5, 11, 23, 47, 95, ...',
    options: ['175', '183', '189', '191', '199'],
    correct: 3,
    explanation: 'Setiap suku adalah suku sebelumnya dikali 2 lalu ditambah 1: 95 × 2 + 1 = 191.',
  },
  // --- Perbandingan Kuantitatif (4) ---
  {
    id: 'p4-tiu-21',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    question: 'P = 22% dari 450. Q = 18% dari 550. R = 95. Urutan dari yang terbesar adalah ...',
    options: ['P > Q > R', 'Q > P > R', 'P = Q > R', 'R > P = Q', 'P > R > Q'],
    correct: 2,
    explanation: 'P = 0,22 × 450 = 99 dan Q = 0,18 × 550 = 99, sedangkan R = 95. Jadi P = Q > R.',
  },
  {
    id: 'p4-tiu-22',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    question: 'x > 0. P = (x + 2)(x + 5). Q = x² + 7x + 9. Hubungan yang benar adalah ...',
    options: [
      'P < Q',
      'P > Q',
      'P = Q',
      'Hubungan tidak dapat ditentukan',
      'P = Q − 1',
    ],
    correct: 1,
    explanation:
      'P = x² + 7x + 10, sedangkan Q = x² + 7x + 9. Selisihnya 1, jadi P > Q untuk semua x.',
  },
  {
    id: 'p4-tiu-23',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    question: 'P = 7/8. Q = 0,86. R = 87%. Urutan dari yang terkecil adalah ...',
    options: ['P < R < Q', 'Q < P < R', 'R < Q < P', 'Q < R < P', 'P < Q < R'],
    correct: 3,
    explanation: 'P = 0,875, Q = 0,86, dan R = 0,87. Urutan terkecil ke terbesar: Q < R < P.',
  },
  {
    id: 'p4-tiu-24',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    question:
      'P = luas lingkaran berjari-jari 7 cm (π = 22/7). Q = luas persegi bersisi 12 cm. Hubungan yang benar adalah ...',
    options: [
      'P > Q',
      'P < Q',
      'P = Q',
      'Hubungan tidak dapat ditentukan',
      'P = Q + 20',
    ],
    correct: 0,
    explanation: 'P = 22/7 × 7² = 154 cm² dan Q = 12² = 144 cm², jadi P > Q.',
  },
  // --- Soal Cerita (4) ---
  {
    id: 'p4-tiu-25',
    category: 'TIU',
    subtopic: 'Soal Cerita',
    question:
      'Sebuah pekerjaan direncanakan selesai oleh 18 pekerja dalam 20 hari. Setelah 5 hari bekerja, 3 pekerja berhenti dan sisanya melanjutkan sampai selesai. Berapa hari pekerjaan itu terlambat dari rencana?',
    options: ['1 hari', '2 hari', '4 hari', '5 hari', '3 hari'],
    correct: 4,
    explanation:
      'Sisa pekerjaan setelah 5 hari = 15 hari × 18 pekerja = 270 hari-pekerja. Dikerjakan 15 pekerja perlu 270 ÷ 15 = 18 hari lagi, total 23 hari, jadi terlambat 3 hari.',
  },
  {
    id: 'p4-tiu-26',
    category: 'TIU',
    subtopic: 'Soal Cerita',
    question:
      'Larutan garam 300 ml berkadar 20% akan diencerkan dengan menambah air murni hingga kadarnya 15%. Air yang harus ditambahkan adalah ...',
    options: ['50 ml', '75 ml', '100 ml', '125 ml', '150 ml'],
    correct: 2,
    explanation:
      'Garamnya tetap 20% × 300 = 60 ml. Agar kadar 15%, volume akhir = 60 ÷ 0,15 = 400 ml, jadi air yang ditambah 100 ml.',
  },
  {
    id: 'p4-tiu-27',
    category: 'TIU',
    subtopic: 'Soal Cerita',
    question:
      'Seorang pesepeda berangkat pukul 06.45 menempuh jarak 45 km dengan kecepatan rata-rata 18 km/jam dan beristirahat 20 menit di tengah jalan. Ia tiba pukul ...',
    options: ['09.05', '09.35', '09.15', '09.45', '09.55'],
    correct: 1,
    explanation:
      'Waktu tempuh 45 ÷ 18 = 2,5 jam = 2 jam 30 menit. Ditambah istirahat 20 menit menjadi 2 jam 50 menit dari 06.45, tiba pukul 09.35.',
  },
  {
    id: 'p4-tiu-28',
    category: 'TIU',
    subtopic: 'Soal Cerita',
    question:
      'Tabungan sebesar Rp2.000.000 dikenai bunga tunggal 6% per tahun. Jumlah tabungan setelah 8 bulan adalah ...',
    options: [
      'Rp2.080.000',
      'Rp2.120.000',
      'Rp2.160.000',
      'Rp2.040.000',
      'Rp2.200.000',
    ],
    correct: 0,
    explanation:
      'Bunga 8 bulan = 2.000.000 × 6% × 8/12 = Rp80.000. Jumlah tabungan = Rp2.000.000 + Rp80.000 = Rp2.080.000.',
  },
  // --- Serial (3, figural SVG) ---
  {
    id: 'p4-tiu-29',
    category: 'TIU',
    subtopic: 'Serial',
    question: 'Tentukan kelanjutan pola gambar berikut:',
    options: [
      '4 segi lima terisi',
      '5 segi lima terisi',
      '5 segi lima kosong',
      '6 segi lima terisi',
      '4 segi lima kosong',
    ],
    correct: 1,
    explanation:
      'Jumlah segi lima naik 1 tiap langkah (1, 2, 3, 4) dan isiannya bergantian terisi-kosong, jadi berikutnya 5 segi lima terisi.',
    figure: {
      kind: 'sequence',
      label: 'Deret segi lima: 1 terisi, 2 kosong, 3 terisi, 4 kosong, lalu tanda tanya',
      cells: [
        { shapes: [{ shape: 'pentagon', filled: true }] },
        { shapes: [{ shape: 'pentagon', count: 2 }] },
        { shapes: [{ shape: 'pentagon', filled: true, count: 3 }] },
        { shapes: [{ shape: 'pentagon', count: 4 }] },
        '?',
      ],
      optionFigures: [
        { shapes: [{ shape: 'pentagon', filled: true, count: 4 }] },
        { shapes: [{ shape: 'pentagon', filled: true, count: 5 }] },
        { shapes: [{ shape: 'pentagon', count: 5 }] },
        { shapes: [{ shape: 'pentagon', filled: true, count: 6 }] },
        { shapes: [{ shape: 'pentagon', count: 4 }] },
      ],
    },
  },
  {
    id: 'p4-tiu-30',
    category: 'TIU',
    subtopic: 'Serial',
    question: 'Tentukan kelanjutan pola gambar berikut:',
    options: [
      'lingkaran terisi paling besar',
      'lingkaran kosong paling besar',
      'lingkaran terisi paling kecil',
      'lingkaran kosong ukuran ketiga',
      'lingkaran terisi ukuran kedua',
    ],
    correct: 0,
    explanation:
      'Ukuran lingkaran membesar selangkah demi selangkah dan isiannya bergantian terisi-kosong, jadi berikutnya lingkaran terisi yang paling besar.',
    figure: {
      kind: 'sequence',
      label:
        'Deret lingkaran membesar: terisi kecil, kosong, terisi, kosong lebih besar, lalu tanda tanya',
      cells: [
        { shapes: [{ shape: 'circle', filled: true, size: 0.5 }] },
        { shapes: [{ shape: 'circle', size: 0.75 }] },
        { shapes: [{ shape: 'circle', filled: true, size: 1 }] },
        { shapes: [{ shape: 'circle', size: 1.25 }] },
        '?',
      ],
      optionFigures: [
        { shapes: [{ shape: 'circle', filled: true, size: 1.5 }] },
        { shapes: [{ shape: 'circle', size: 1.5 }] },
        { shapes: [{ shape: 'circle', filled: true, size: 0.5 }] },
        { shapes: [{ shape: 'circle', size: 1 }] },
        { shapes: [{ shape: 'circle', filled: true, size: 0.75 }] },
      ],
    },
  },
  {
    id: 'p4-tiu-31',
    category: 'TIU',
    subtopic: 'Serial',
    question: 'Tentukan kelanjutan pola gambar berikut:',
    options: [
      '1 bintang dan 4 belah ketupat',
      '0 bintang dan 4 belah ketupat',
      '2 bintang dan 5 belah ketupat',
      '0 bintang dan 5 belah ketupat',
      '1 bintang dan 5 belah ketupat',
    ],
    correct: 3,
    explanation:
      'Bintang berkurang 1 tiap langkah (4, 3, 2, 1, lalu 0) dan belah ketupat bertambah 1 (1, 2, 3, 4, lalu 5).',
    figure: {
      kind: 'sequence',
      label:
        'Kelompok: 4 bintang dan 1 belah ketupat; 3 bintang dan 2 belah ketupat; 2 bintang dan 3 belah ketupat; 1 bintang dan 4 belah ketupat; lalu tanda tanya',
      cells: [
        {
          shapes: [
            { shape: 'star', filled: true, count: 4 },
            { shape: 'diamond', filled: true },
          ],
        },
        {
          shapes: [
            { shape: 'star', filled: true, count: 3 },
            { shape: 'diamond', filled: true, count: 2 },
          ],
        },
        {
          shapes: [
            { shape: 'star', filled: true, count: 2 },
            { shape: 'diamond', filled: true, count: 3 },
          ],
        },
        {
          shapes: [
            { shape: 'star', filled: true },
            { shape: 'diamond', filled: true, count: 4 },
          ],
        },
        '?',
      ],
      optionFigures: [
        {
          shapes: [
            { shape: 'star', filled: true },
            { shape: 'diamond', filled: true, count: 4 },
          ],
        },
        { shapes: [{ shape: 'diamond', filled: true, count: 4 }] },
        {
          shapes: [
            { shape: 'star', filled: true, count: 2 },
            { shape: 'diamond', filled: true, count: 5 },
          ],
        },
        { shapes: [{ shape: 'diamond', filled: true, count: 5 }] },
        {
          shapes: [
            { shape: 'star', filled: true },
            { shape: 'diamond', filled: true, count: 5 },
          ],
        },
      ],
    },
  },
  // --- Analogi (2, figural SVG) ---
  {
    id: 'p4-tiu-32',
    category: 'TIU',
    subtopic: 'Analogi',
    question: 'Lengkapi analogi gambar berikut:',
    options: [
      'persegi kosong',
      'persegi terisi penuh',
      'lingkaran ditambah titik',
      'segitiga ditambah titik',
      'persegi ditambah titik',
    ],
    correct: 4,
    explanation:
      'Lingkaran kosong menjadi lingkaran yang sama ditambah satu titik. Persegi kosong menjadi persegi ditambah satu titik.',
    figure: {
      kind: 'analogy',
      label:
        'Lingkaran kosong berbanding lingkaran ditambah titik sama dengan persegi kosong berbanding tanda tanya',
      cells: [
        { shapes: [{ shape: 'circle' }] },
        ':',
        { shapes: [{ shape: 'circle' }, { shape: 'dot', filled: true, size: 0.4 }] },
        '=',
        { shapes: [{ shape: 'square' }] },
        ':',
        '?',
      ],
      optionFigures: [
        { shapes: [{ shape: 'square' }] },
        { shapes: [{ shape: 'square', filled: true }] },
        { shapes: [{ shape: 'circle' }, { shape: 'dot', filled: true, size: 0.4 }] },
        { shapes: [{ shape: 'triangle' }, { shape: 'dot', filled: true, size: 0.4 }] },
        { shapes: [{ shape: 'square' }, { shape: 'dot', filled: true, size: 0.4 }] },
      ],
    },
  },
  {
    id: 'p4-tiu-33',
    category: 'TIU',
    subtopic: 'Analogi',
    question: 'Lengkapi analogi gambar berikut:',
    options: [
      '1 belah ketupat terisi',
      '2 belah ketupat kosong',
      '2 belah ketupat terisi',
      '1 belah ketupat kosong',
      '3 belah ketupat kosong',
    ],
    correct: 1,
    explanation:
      'Dua bintang terisi menjadi tiga bintang kosong: jumlah bertambah 1 dan isian dibalik. Satu belah ketupat terisi menjadi dua belah ketupat kosong.',
    figure: {
      kind: 'analogy',
      label:
        'Dua bintang terisi berbanding tiga bintang kosong sama dengan satu belah ketupat terisi berbanding tanda tanya',
      cells: [
        { shapes: [{ shape: 'star', filled: true, count: 2 }] },
        ':',
        { shapes: [{ shape: 'star', count: 3 }] },
        '=',
        { shapes: [{ shape: 'diamond', filled: true }] },
        ':',
        '?',
      ],
      optionFigures: [
        { shapes: [{ shape: 'diamond', filled: true }] },
        { shapes: [{ shape: 'diamond', count: 2 }] },
        { shapes: [{ shape: 'diamond', filled: true, count: 2 }] },
        { shapes: [{ shape: 'diamond' }] },
        { shapes: [{ shape: 'diamond', count: 3 }] },
      ],
    },
  },
  // --- Penalaran Matriks (2, figural SVG) ---
  {
    id: 'p4-tiu-34',
    category: 'TIU',
    subtopic: 'Penalaran Matriks',
    question: 'Amati pola pada grid 3×3 berikut. Opsi mana yang mengisi tanda "?"',
    options: [
      'persegi terisi',
      'persegi kosong',
      '2 persegi kosong',
      '2 lingkaran kosong',
      '2 segitiga kosong',
    ],
    correct: 2,
    explanation:
      'Setiap baris memakai satu bentuk (lingkaran, persegi, segitiga) dengan pola terisi, kosong, lalu dua bentuk kosong. Baris persegi kekurangan 2 persegi kosong.',
    figure: {
      kind: 'matrix',
      label:
        'Grid 3x3: baris lingkaran terisi, kosong, dua kosong; baris persegi terisi, kosong, tanda tanya; baris segitiga terisi, kosong, dua kosong',
      cells: [
        { shapes: [{ shape: 'circle', filled: true }] },
        { shapes: [{ shape: 'circle' }] },
        { shapes: [{ shape: 'circle', count: 2 }] },
        { shapes: [{ shape: 'square', filled: true }] },
        { shapes: [{ shape: 'square' }] },
        '?',
        { shapes: [{ shape: 'triangle', filled: true }] },
        { shapes: [{ shape: 'triangle' }] },
        { shapes: [{ shape: 'triangle', count: 2 }] },
      ],
      optionFigures: [
        { shapes: [{ shape: 'square', filled: true }] },
        { shapes: [{ shape: 'square' }] },
        { shapes: [{ shape: 'square', count: 2 }] },
        { shapes: [{ shape: 'circle', count: 2 }] },
        { shapes: [{ shape: 'triangle', count: 2 }] },
      ],
    },
  },
  {
    id: 'p4-tiu-35',
    category: 'TIU',
    subtopic: 'Penalaran Matriks',
    question: 'Amati pola angka pada grid 3×3 berikut. Angka yang tepat untuk menggantikan tanda "?" adalah ...',
    options: ['15', '16', '17', '18', '20'],
    correct: 3,
    explanation:
      'Pada setiap baris, angka ketiga adalah jumlah dua angka pertama: 4 + 7 = 11 dan 5 + 9 = 14, jadi 6 + 12 = 18.',
    figure: {
      kind: 'matrix',
      label: 'Grid angka 3x3: baris 4 7 11, baris 5 9 14, baris 6 12 tanda tanya',
      cells: [
        { text: '4' },
        { text: '7' },
        { text: '11' },
        { text: '5' },
        { text: '9' },
        { text: '14' },
        { text: '6' },
        { text: '12' },
        '?',
      ],
      optionFigures: [
        { text: '15' },
        { text: '16' },
        { text: '17' },
        { text: '18' },
        { text: '20' },
      ],
    },
  },
];
