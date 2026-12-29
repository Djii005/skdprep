// Paket 5 TIU — 35 soal orisinal.
// Figural memakai figure spec SVG, bukan simbol teks.
import type { Question } from '../types';

export const PAKET5_TIU: Question[] = [
  // --- Silogisme (4) ---
  {
    id: 'p5-tiu-1',
    category: 'TIU',
    subtopic: 'Silogisme',
    question:
      'Semua buku referensi diberi label kuning. Sebagian buku di rak C tidak berlabel kuning. Kesimpulan yang pasti benar adalah ...',
    options: [
      'Semua buku di rak C bukan buku referensi',
      'Sebagian buku referensi berada di rak C',
      'Sebagian buku di rak C bukan buku referensi',
      'Semua buku berlabel kuning ada di rak C',
      'Tidak ada buku referensi di rak C sama sekali',
    ],
    correct: 2,
    explanation:
      'Buku di rak C yang tidak berlabel kuning pasti bukan buku referensi, karena semua buku referensi berlabel kuning (kontraposisi).',
  },
  {
    id: 'p5-tiu-2',
    category: 'TIU',
    subtopic: 'Silogisme',
    question:
      'Panitia memilih tepat satu tema kegiatan: lingkungan atau kesehatan. Tema lingkungan tidak dipilih. Kesimpulan yang pasti benar adalah ...',
    options: [
      'Tema kesehatan pasti dipilih oleh panitia',
      'Tema lingkungan mungkin tetap dipilih panitia',
      'Kedua tema kegiatan pasti dipilih panitia',
      'Tidak ada tema kegiatan yang dipilih panitia',
      'Kegiatan panitia pasti dibatalkan seluruhnya',
    ],
    correct: 0,
    explanation:
      'Tepat satu tema dipilih dan tema lingkungan tidak dipilih, jadi yang dipilih pasti tema kesehatan.',
  },
  {
    id: 'p5-tiu-3',
    category: 'TIU',
    subtopic: 'Silogisme',
    question:
      'Semua anggota tim yang mengikuti pelatihan mendapat modul. Dita adalah anggota tim dan ia mendapat modul. Kesimpulan yang pasti benar adalah ...',
    options: [
      'Dita pasti mengikuti pelatihan tim tersebut',
      'Dita pasti tidak mengikuti pelatihan apa pun',
      'Semua anggota tim pasti mengikuti pelatihan',
      'Modul hanya diberikan kepada Dita seorang diri',
      'Tidak dapat dipastikan Dita ikut pelatihan itu',
    ],
    correct: 4,
    explanation:
      'Mendapat modul adalah akibat mengikuti pelatihan, bukan bukti pasti seseorang mengikutinya; Dita bisa saja mendapat modul dengan cara lain.',
  },
  {
    id: 'p5-tiu-4',
    category: 'TIU',
    subtopic: 'Silogisme',
    question:
      'Tidak ada kendaraan dinas yang boleh diparkir semalaman. Sebagian kendaraan di halaman adalah kendaraan dinas. Kesimpulan yang pasti benar adalah ...',
    options: [
      'Semua kendaraan di halaman adalah kendaraan dinas',
      'Sebagian kendaraan itu tak boleh parkir semalaman',
      'Sebagian kendaraan dinas boleh diparkir semalaman',
      'Tidak ada kendaraan apa pun di halaman tersebut',
      'Seluruh kendaraan di halaman wajib parkir semalaman',
    ],
    correct: 1,
    explanation:
      'Kendaraan dinas yang ada di halaman termasuk yang tidak boleh diparkir semalaman, jadi sebagian kendaraan di halaman tidak boleh parkir semalaman.',
  },
  // --- Penalaran Induktif (4) ---
  {
    id: 'p5-tiu-5',
    category: 'TIU',
    subtopic: 'Penalaran Induktif',
    question:
      'Dalam 12 musim terakhir, setiap musim kemarau yang berlangsung lebih dari 4 bulan selalu diikuti penurunan permukaan air sumur warga. Tahun ini kemarau sudah berlangsung 5 bulan. Prediksi yang paling kuat adalah ...',
    options: [
      'Permukaan air sumur pasti naik musim ini',
      'Kemarau tahun ini pasti berhenti besok pagi',
      'Sumur warga tidak dipengaruhi musim kemarau',
      'Permukaan air sumur kemungkinan akan menurun',
      'Semua sumur warga pasti kering selamanya nanti',
    ],
    correct: 3,
    explanation:
      'Pola berulang pada 12 musim memberi prediksi probabilistik bahwa permukaan air sumur kemungkinan menurun, bukan kepastian mutlak.',
  },
  {
    id: 'p5-tiu-6',
    category: 'TIU',
    subtopic: 'Penalaran Induktif',
    question:
      'Sebuah toko menyurvei hanya pelanggan yang memberi ulasan bintang lima, lalu menyimpulkan seluruh pelanggannya puas. Kelemahan utama penalaran itu adalah ...',
    options: [
      'Ulasan bintang lima tidak pernah bisa dipercaya',
      'Responden terseleksi dari pelanggan yang puas saja',
      'Toko seharusnya tidak melakukan survei pelanggan',
      'Kepuasan pelanggan tidak dapat diukur dengan survei',
      'Kesimpulan induktif dari survei selalu keliru total',
    ],
    correct: 1,
    explanation:
      'Sampel hanya berasal dari pelanggan yang sudah puas (bintang lima), sehingga tidak mewakili seluruh pelanggan.',
  },
  {
    id: 'p5-tiu-7',
    category: 'TIU',
    subtopic: 'Penalaran Induktif',
    question:
      'Tiga mesin fotokopi dengan merek, usia, dan beban kerja yang sama mulai sering macet setelah 60.000 lembar. Mesin keempat yang identik kini mencapai 58.000 lembar. Prediksi paling masuk akal adalah ...',
    options: [
      'Mesin keempat kemungkinan akan sering macet',
      'Mesin keempat pasti macet tepat hari ini juga',
      'Semua mesin fotokopi pasti macet pada 60.000',
      'Mesin keempat tidak akan pernah mengalami macet',
      'Beban kerja tidak berpengaruh pada kondisi mesin',
    ],
    correct: 0,
    explanation:
      'Tiga kasus serupa memberi dasar prediksi probabilistik bahwa mesin keempat kemungkinan mulai sering macet di sekitar 60.000 lembar.',
  },
  {
    id: 'p5-tiu-8',
    category: 'TIU',
    subtopic: 'Penalaran Induktif',
    question:
      'Data menunjukkan penjualan payung dan jumlah kecelakaan lalu lintas sama-sama meningkat pada bulan-bulan tertentu. Kesimpulan bahwa membeli payung menyebabkan kecelakaan paling lemah karena ...',
    options: [
      'Payung dijual di banyak toko yang berbeda-beda',
      'Kecelakaan lalu lintas terjadi setiap bulan selalu',
      'Penjualan payung tidak pernah tercatat dengan rapi',
      'Pengendara tidak pernah membeli payung sama sekali',
      'Keduanya sama-sama dipicu musim hujan yang deras',
    ],
    correct: 4,
    explanation:
      'Musim hujan adalah variabel ketiga: hujan menaikkan penjualan payung sekaligus risiko kecelakaan, jadi korelasinya bukan sebab-akibat langsung.',
  },
  // --- Penalaran Analitis (4) ---
  {
    id: 'p5-tiu-9',
    category: 'TIU',
    subtopic: 'Penalaran Analitis',
    question:
      'Bima, Sinta, Raka, Dewi, dan Agus finis lomba lari tanpa ada yang bersamaan. Bima tepat sebelum Sinta, Sinta tepat sebelum Raka, Agus sebelum Bima, dan Raka sebelum Dewi. Siapa yang finis ketiga?',
    options: ['Bima', 'Raka', 'Sinta', 'Dewi', 'Agus'],
    correct: 2,
    explanation:
      'Urutan yang memenuhi semua syarat adalah Agus, Bima, Sinta, Raka, Dewi. Yang finis ketiga adalah Sinta.',
  },
  {
    id: 'p5-tiu-10',
    category: 'TIU',
    subtopic: 'Penalaran Analitis',
    question:
      'Rani, Sari, dan Tono masing-masing memilih satu minuman berbeda: teh, kopi, atau susu. Rani tidak memilih kopi. Sari tidak memilih teh dan tidak memilih susu. Tono tidak memilih susu. Minuman Rani adalah ...',
    options: ['Teh', 'Kopi', 'Tidak tentu', 'Susu', 'Teh atau susu'],
    correct: 3,
    explanation:
      'Sari bukan teh dan bukan susu, jadi Sari memilih kopi. Tono bukan susu dan kopi sudah diambil, jadi Tono memilih teh. Rani memilih susu.',
  },
  {
    id: 'p5-tiu-11',
    category: 'TIU',
    subtopic: 'Penalaran Analitis',
    question:
      'Maya lebih tinggi daripada Nina. Nina lebih tinggi daripada Ocha. Putri lebih tinggi daripada Maya. Qori lebih pendek daripada Nina tetapi lebih tinggi daripada Ocha. Urutan dari yang paling tinggi adalah ...',
    options: [
      'Maya, Putri, Nina, Qori, Ocha',
      'Putri, Maya, Nina, Qori, Ocha',
      'Putri, Nina, Maya, Ocha, Qori',
      'Maya, Nina, Putri, Qori, Ocha',
      'Putri, Maya, Qori, Nina, Ocha',
    ],
    correct: 1,
    explanation:
      'Putri > Maya > Nina, dan Nina > Qori > Ocha, sehingga urutannya Putri, Maya, Nina, Qori, Ocha.',
  },
  {
    id: 'p5-tiu-12',
    category: 'TIU',
    subtopic: 'Penalaran Analitis',
    question:
      'Ari, Beni, Cici, Dodi, dan Eli duduk sebaris pada lima kursi. Beni di ujung kiri, Eli di ujung kanan, Ari tepat di kanan Beni, dan Dodi tepat di kiri Eli. Siapa yang duduk di tengah?',
    options: ['Cici', 'Ari', 'Beni', 'Dodi', 'Eli'],
    correct: 0,
    explanation:
      'Susunannya Beni, Ari, kursi tengah, Dodi, Eli. Satu-satunya yang belum ditempatkan adalah Cici, jadi Cici di tengah.',
  },
  // --- Berhitung (4) ---
  {
    id: 'p5-tiu-13',
    category: 'TIU',
    subtopic: 'Berhitung',
    question: 'Hasil dari 2,4 × 1,25 − 7/8 + 0,375 adalah ...',
    options: ['2,15', '2,25', '2,35', '2,75', '2,50'],
    correct: 4,
    explanation: '2,4 × 1,25 = 3,00 dan −7/8 + 0,375 = −0,875 + 0,375 = −0,50. Hasilnya 3,00 − 0,50 = 2,50.',
  },
  {
    id: 'p5-tiu-14',
    category: 'TIU',
    subtopic: 'Berhitung',
    question: 'Nilai dari √625 − ∛512 + 3³ adalah ...',
    options: ['38', '41', '44', '47', '50'],
    correct: 2,
    explanation: '√625 = 25, ∛512 = 8, dan 3³ = 27. Jadi 25 − 8 + 27 = 44.',
  },
  {
    id: 'p5-tiu-15',
    category: 'TIU',
    subtopic: 'Berhitung',
    question: 'Hasil dari 5/12 + 3/8 − 1/6 adalah ...',
    options: ['5/8', '7/12', '2/3', '13/24', '3/4'],
    correct: 0,
    explanation: 'Samakan penyebut 24: 10/24 + 9/24 − 4/24 = 15/24 = 5/8.',
  },
  {
    id: 'p5-tiu-16',
    category: 'TIU',
    subtopic: 'Berhitung',
    question: 'Nilai dari 15% × 480 + 2/3 × 270 − √144 adalah ...',
    options: ['220', '230', '235', '240', '250'],
    correct: 3,
    explanation: '15% × 480 = 72, 2/3 × 270 = 180, dan √144 = 12. Jadi 72 + 180 − 12 = 240.',
  },
  // --- Deret Angka (4) ---
  {
    id: 'p5-tiu-17',
    category: 'TIU',
    subtopic: 'Deret Angka',
    question: 'Tentukan angka berikutnya: 4, 9, 18, 33, 56, ...',
    options: ['83', '89', '91', '95', '97'],
    correct: 1,
    explanation:
      'Selisihnya 5, 9, 15, 23; kenaikan selisih adalah 4, 6, 8, berikutnya 10. Selisih berikutnya 33, jadi 56 + 33 = 89.',
  },
  {
    id: 'p5-tiu-18',
    category: 'TIU',
    subtopic: 'Deret Angka',
    question: 'Tentukan dua angka berikutnya: 2, 30, 6, 26, 18, 22, 54, 18, ..., ...',
    options: ['108, 14', '162, 12', '108, 12', '162, 16', '162, 14'],
    correct: 4,
    explanation:
      'Posisi ganjil dikali 3: 2, 6, 18, 54, 162. Posisi genap berkurang 4: 30, 26, 22, 18, 14.',
  },
  {
    id: 'p5-tiu-19',
    category: 'TIU',
    subtopic: 'Deret Angka',
    question: 'Tentukan angka berikutnya: 3, 7, 15, 31, 63, ...',
    options: ['127', '95', '111', '119', '125'],
    correct: 0,
    explanation: 'Setiap suku adalah suku sebelumnya dikali 2 lalu ditambah 1: 63 × 2 + 1 = 127.',
  },
  {
    id: 'p5-tiu-20',
    category: 'TIU',
    subtopic: 'Deret Angka',
    question: 'Tentukan angka berikutnya: 100, 95, 85, 70, 50, ...',
    options: ['15', '20', '25', '30', '35'],
    correct: 2,
    explanation: 'Pengurangannya 5, 10, 15, 20, berikutnya 25. Jadi 50 − 25 = 25.',
  },
  // --- Perbandingan Kuantitatif (4) ---
  {
    id: 'p5-tiu-21',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    question: 'P = 35% dari 260. Q = 28% dari 325. R = 90. Hubungan yang benar adalah ...',
    options: ['P > Q > R', 'Q > P > R', 'R > P = Q', 'P = Q > R', 'P = Q < R'],
    correct: 3,
    explanation: 'P = 0,35 × 260 = 91 dan Q = 0,28 × 325 = 91, sedangkan R = 90. Jadi P = Q > R.',
  },
  {
    id: 'p5-tiu-22',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    question: 'x adalah bilangan real. P = (x − 1)(x + 1). Q = x² − 2. Hubungan yang benar adalah ...',
    options: ['P > Q', 'P < Q', 'P = Q', 'P = 2Q', 'Tidak dapat ditentukan'],
    correct: 0,
    explanation: 'P = x² − 1, lebih besar 1 daripada Q = x² − 2 untuk semua x. Jadi P > Q.',
  },
  {
    id: 'p5-tiu-23',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    question: 'P = 11/15. Q = 73%. R = 0,74. Urutan dari yang terbesar adalah ...',
    options: ['P > R > Q', 'Q > P > R', 'R > Q > P', 'P > Q > R', 'R > P > Q'],
    correct: 4,
    explanation: 'P = 11/15 ≈ 0,733, Q = 0,73, dan R = 0,74. Urutan terbesar: R > P > Q.',
  },
  {
    id: 'p5-tiu-24',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    question:
      'P adalah keliling segitiga sama sisi dengan sisi 13 cm. Q adalah keliling persegi dengan sisi 10 cm. Hubungan P dan Q adalah ...',
    options: ['P > Q', 'P < Q', 'P = Q', 'P = 2Q', 'Tidak dapat ditentukan'],
    correct: 1,
    explanation: 'P = 3 × 13 = 39 cm dan Q = 4 × 10 = 40 cm. Jadi P < Q.',
  },
  // --- Soal Cerita (4) ---
  {
    id: 'p5-tiu-25',
    category: 'TIU',
    subtopic: 'Soal Cerita',
    question:
      'Sebanyak 20 liter larutan mengandung 10% garam. Berapa liter air murni harus ditambahkan agar kadar garamnya menjadi 8%?',
    options: ['2 liter', '3 liter', '5 liter', '4 liter', '6 liter'],
    correct: 2,
    explanation:
      'Garamnya 10% × 20 = 2 liter dan tidak berubah. Agar 2 liter adalah 8%, total larutan harus 2/0,08 = 25 liter, jadi air yang ditambah 5 liter.',
  },
  {
    id: 'p5-tiu-26',
    category: 'TIU',
    subtopic: 'Soal Cerita',
    question:
      'Suatu pekerjaan dapat diselesaikan 10 pekerja dalam 18 hari. Setelah bekerja 6 hari, 2 pekerja berhenti. Berapa hari lagi pekerjaan selesai oleh pekerja yang tersisa?',
    options: ['12 hari', '13 hari', '14 hari', '15 hari', '16 hari'],
    correct: 3,
    explanation:
      'Total pekerjaan 10 × 18 = 180 satuan. Enam hari pertama menyelesaikan 60, tersisa 120. Dengan 8 pekerja, waktu tersisa 120/8 = 15 hari.',
  },
  {
    id: 'p5-tiu-27',
    category: 'TIU',
    subtopic: 'Soal Cerita',
    question:
      'Umur ayah sekarang 4 kali umur anaknya. Enam tahun lagi, umur ayah 3 kali umur anaknya. Umur anak sekarang adalah ...',
    options: ['12 tahun', '10 tahun', '9 tahun', '14 tahun', '15 tahun'],
    correct: 0,
    explanation:
      'Misalkan umur anak a, maka 4a + 6 = 3(a + 6), sehingga 4a + 6 = 3a + 18 dan a = 12 tahun.',
  },
  {
    id: 'p5-tiu-28',
    category: 'TIU',
    subtopic: 'Soal Cerita',
    question:
      'Sebuah mobil pergi ke kota lain dengan kecepatan rata-rata 40 km/jam dan kembali melalui jalan yang sama dengan kecepatan rata-rata 60 km/jam. Kecepatan rata-rata seluruh perjalanan adalah ...',
    options: ['44 km/jam', '45 km/jam', '50 km/jam', '52 km/jam', '48 km/jam'],
    correct: 4,
    explanation:
      'Untuk jarak yang sama, rata-ratanya 2 × 40 × 60/(40 + 60) = 4.800/100 = 48 km/jam, bukan rata-rata hitung 50.',
  },
  // --- Serial (3, figural SVG) ---
  {
    id: 'p5-tiu-29',
    category: 'TIU',
    subtopic: 'Serial',
    question: 'Tentukan kelanjutan pola gambar berikut:',
    options: [
      '4 lingkaran terisi',
      '5 lingkaran terisi',
      '5 lingkaran kosong',
      '6 lingkaran terisi',
      '4 lingkaran kosong',
    ],
    correct: 1,
    explanation:
      'Jumlah lingkaran naik 1 tiap langkah (1, 2, 3, 4, lalu 5) dan isiannya berganti terisi-kosong, jadi berikutnya 5 lingkaran terisi.',
    figure: {
      kind: 'sequence',
      label:
        'Deret lingkaran: 1 terisi, 2 kosong, 3 terisi, 4 kosong, lalu tanda tanya',
      cells: [
        { shapes: [{ shape: 'circle', filled: true }] },
        { shapes: [{ shape: 'circle', count: 2 }] },
        { shapes: [{ shape: 'circle', filled: true, count: 3 }] },
        { shapes: [{ shape: 'circle', count: 4 }] },
        '?',
      ],
      optionFigures: [
        { shapes: [{ shape: 'circle', filled: true, count: 4 }] },
        { shapes: [{ shape: 'circle', filled: true, count: 5 }] },
        { shapes: [{ shape: 'circle', count: 5 }] },
        { shapes: [{ shape: 'circle', filled: true, count: 6 }] },
        { shapes: [{ shape: 'circle', count: 4 }] },
      ],
    },
  },
  {
    id: 'p5-tiu-30',
    category: 'TIU',
    subtopic: 'Serial',
    question: 'Tentukan kelanjutan pola gambar berikut:',
    options: ['panah 90°', 'panah 45°', 'panah 0°', 'panah 315°', 'panah 180°'],
    correct: 2,
    explanation:
      'Panah berputar 45° berlawanan arah jarum jam setiap langkah: 180°, 135°, 90°, 45°, berikutnya 0°.',
    figure: {
      kind: 'sequence',
      label: 'Deret panah berputar mundur 45 derajat tiap langkah, lalu tanda tanya',
      cells: [
        { shapes: [{ shape: 'arrow', filled: true, rotate: 180 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 135 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 90 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 45 }] },
        '?',
      ],
      optionFigures: [
        { shapes: [{ shape: 'arrow', filled: true, rotate: 90 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 45 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 0 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 315 }] },
        { shapes: [{ shape: 'arrow', filled: true, rotate: 180 }] },
      ],
    },
  },
  {
    id: 'p5-tiu-31',
    category: 'TIU',
    subtopic: 'Serial',
    question: 'Tentukan kelanjutan pola gambar berikut:',
    options: [
      'persegi kecil terisi',
      'persegi besar terisi',
      'persegi kecil kosong',
      'persegi besar kosong',
      'persegi sedang kosong',
    ],
    correct: 3,
    explanation:
      'Ukuran persegi membesar selangkah demi selangkah dan isiannya berganti kosong-terisi, jadi berikutnya persegi paling besar yang kosong.',
    figure: {
      kind: 'sequence',
      label:
        'Deret persegi membesar bertahap: paling kecil kosong, lebih besar terisi, lebih besar kosong, lebih besar terisi, lalu tanda tanya',
      cells: [
        { shapes: [{ shape: 'square', size: 0.55 }] },
        { shapes: [{ shape: 'square', filled: true, size: 0.75 }] },
        { shapes: [{ shape: 'square', size: 0.95 }] },
        { shapes: [{ shape: 'square', filled: true, size: 1.15 }] },
        '?',
      ],
      optionFigures: [
        { shapes: [{ shape: 'square', filled: true, size: 0.55 }] },
        { shapes: [{ shape: 'square', filled: true, size: 1.35 }] },
        { shapes: [{ shape: 'square', size: 0.55 }] },
        { shapes: [{ shape: 'square', size: 1.35 }] },
        { shapes: [{ shape: 'square', size: 0.95 }] },
      ],
    },
  },
  // --- Analogi (2, figural SVG) ---
  {
    id: 'p5-tiu-32',
    category: 'TIU',
    subtopic: 'Analogi',
    question: 'Lengkapi analogi gambar berikut:',
    options: ['segitiga', 'persegi', 'lingkaran', 'segi lima', 'bintang'],
    correct: 0,
    explanation:
      'Segi enam (6 sisi) menjadi segi lima (5 sisi): jumlah sisi berkurang 1. Persegi (4 sisi) menjadi segitiga (3 sisi).',
    figure: {
      kind: 'analogy',
      label: 'Segi enam berbanding segi lima sama dengan persegi berbanding tanda tanya',
      cells: [
        { shapes: [{ shape: 'hexagon' }] },
        ':',
        { shapes: [{ shape: 'pentagon' }] },
        '=',
        { shapes: [{ shape: 'square' }] },
        ':',
        '?',
      ],
      optionFigures: [
        { shapes: [{ shape: 'triangle' }] },
        { shapes: [{ shape: 'square' }] },
        { shapes: [{ shape: 'circle' }] },
        { shapes: [{ shape: 'pentagon' }] },
        { shapes: [{ shape: 'star' }] },
      ],
    },
  },
  {
    id: 'p5-tiu-33',
    category: 'TIU',
    subtopic: 'Analogi',
    question: 'Lengkapi analogi gambar berikut:',
    options: [
      '4 persegi kecil',
      '1 persegi besar',
      '2 persegi kecil',
      '8 persegi kecil',
      '2 persegi besar',
    ],
    correct: 4,
    explanation:
      'Dua lingkaran kecil menjadi satu lingkaran besar: jumlahnya separuh dan ukurannya membesar. Empat persegi kecil menjadi dua persegi besar.',
    figure: {
      kind: 'analogy',
      label:
        'Dua lingkaran kecil berbanding satu lingkaran besar sama dengan empat persegi kecil berbanding tanda tanya',
      cells: [
        { shapes: [{ shape: 'circle', size: 0.6, count: 2 }] },
        ':',
        { shapes: [{ shape: 'circle', size: 1.2 }] },
        '=',
        { shapes: [{ shape: 'square', size: 0.6, count: 4 }] },
        ':',
        '?',
      ],
      optionFigures: [
        { shapes: [{ shape: 'square', size: 0.6, count: 4 }] },
        { shapes: [{ shape: 'square', size: 1.2 }] },
        { shapes: [{ shape: 'square', size: 0.6, count: 2 }] },
        { shapes: [{ shape: 'square', size: 0.6, count: 8 }] },
        { shapes: [{ shape: 'square', size: 1.2, count: 2 }] },
      ],
    },
  },
  // --- Penalaran Matriks (2, figural SVG) ---
  {
    id: 'p5-tiu-34',
    category: 'TIU',
    subtopic: 'Penalaran Matriks',
    question: 'Amati pola pada grid 3×3 berikut. Opsi mana yang mengisi tanda "?"',
    options: [
      'lingkaran terisi',
      'segitiga terisi',
      'persegi terisi',
      'bintang terisi',
      'belah ketupat terisi',
    ],
    correct: 1,
    explanation:
      'Setiap baris dan kolom memuat lingkaran, segitiga, dan persegi tepat satu kali. Baris ketiga sudah punya persegi dan lingkaran, jadi sel terakhir segitiga.',
    figure: {
      kind: 'matrix',
      label:
        'Grid 3x3 bentuk terisi: lingkaran segitiga persegi; segitiga persegi lingkaran; persegi lingkaran tanda tanya',
      cells: [
        { shapes: [{ shape: 'circle', filled: true }] },
        { shapes: [{ shape: 'triangle', filled: true }] },
        { shapes: [{ shape: 'square', filled: true }] },
        { shapes: [{ shape: 'triangle', filled: true }] },
        { shapes: [{ shape: 'square', filled: true }] },
        { shapes: [{ shape: 'circle', filled: true }] },
        { shapes: [{ shape: 'square', filled: true }] },
        { shapes: [{ shape: 'circle', filled: true }] },
        '?',
      ],
      optionFigures: [
        { shapes: [{ shape: 'circle', filled: true }] },
        { shapes: [{ shape: 'triangle', filled: true }] },
        { shapes: [{ shape: 'square', filled: true }] },
        { shapes: [{ shape: 'star', filled: true }] },
        { shapes: [{ shape: 'diamond', filled: true }] },
      ],
    },
  },
  {
    id: 'p5-tiu-35',
    category: 'TIU',
    subtopic: 'Penalaran Matriks',
    question: 'Amati pola angka pada grid 3×3 berikut. Angka yang tepat untuk menggantikan tanda "?" adalah ...',
    options: ['18', '19', '20', '21', '22'],
    correct: 3,
    explanation:
      'Kolom ketiga adalah hasil kali dua kolom pertama ditambah 1: 2 × 3 + 1 = 7 dan 3 × 4 + 1 = 13. Baris ketiga: 4 × 5 + 1 = 21.',
    figure: {
      kind: 'matrix',
      label: 'Grid angka 3x3: 2 3 7; 3 4 13; 4 5 tanda tanya',
      cells: [
        { text: '2' },
        { text: '3' },
        { text: '7' },
        { text: '3' },
        { text: '4' },
        { text: '13' },
        { text: '4' },
        { text: '5' },
        '?',
      ],
      optionFigures: [null, null, null, null, null],
    },
  },
];
