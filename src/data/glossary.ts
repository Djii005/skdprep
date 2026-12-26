// Glosarium istilah SKD/CPNS. Definisi orisinal, 1-2 kalimat per istilah.
import type { Category } from '../types';

export interface GlossaryEntry {
  term: string;
  category: Category | 'Umum';
  definition: string;
}

export const GLOSSARY: GlossaryEntry[] = [
  // --- Umum / seleksi ---
  {
    term: 'CAT',
    category: 'Umum',
    definition:
      'Computer Assisted Test: ujian berbasis komputer dengan soal dan penilaian oleh sistem, digunakan terutama untuk SKD dan komponen SKB tertentu.',
  },
  {
    term: 'SKD',
    category: 'Umum',
    definition:
      'Seleksi Kompetensi Dasar: tahap awal CPNS berisi TWK, TIU, dan TKP, total 110 soal dalam 100 menit, atau 130 menit bagi penyandang disabilitas sensorik netra.',
  },
  {
    term: 'SKB',
    category: 'Umum',
    definition:
      'Seleksi Kompetensi Bidang: tahap lanjutan setelah SKD, materinya sesuai jabatan/formasi yang dilamar.',
  },
  {
    term: 'Passing Grade',
    category: 'Umum',
    definition:
      'Nilai minimum SKD menurut kategori formasi. Umum: TWK ≥ 65, TIU ≥ 80, TKP ≥ 166. Cumlaude/diaspora: TIU ≥ 85 dan total ≥ 311. Disabilitas/Papua: TIU ≥ 60 dan total ≥ 286. Olahragawan berprestasi tidak mempunyai angka ambang tetap. Lolos ambang belum berarti lulus karena peserta tetap diranking.',
  },
  {
    term: 'Formasi',
    category: 'Umum',
    definition:
      'Kebutuhan jabatan dan jumlah kursi yang dibuka instansi pada seleksi CPNS, lengkap dengan kualifikasi pendidikan.',
  },
  {
    term: 'SSCASN',
    category: 'Umum',
    definition:
      'Portal resmi pendaftaran seleksi ASN (sscasn.bkn.go.id) untuk membuat akun, memilih formasi, dan mengunggah dokumen.',
  },
  {
    term: 'BKN',
    category: 'Umum',
    definition:
      'Badan Kepegawaian Negara: lembaga yang menyelenggarakan seleksi CPNS dan mengelola kepegawaian ASN.',
  },
  {
    term: 'KemenPANRB',
    category: 'Umum',
    definition:
      'Kementerian Pendayagunaan Aparatur Negara dan Reformasi Birokrasi: menetapkan kebijakan seleksi, termasuk kisi-kisi SKD.',
  },
  {
    term: 'KepmenPANRB 674/2026',
    category: 'Umum',
    definition:
      'Keputusan Menteri PANRB yang menetapkan materi pokok soal SKD CPNS edisi 2026: 30 TWK, 35 TIU, 45 TKP.',
  },
  {
    term: 'ASN',
    category: 'Umum',
    definition:
      'Aparatur Sipil Negara: pegawai pemerintah yang terdiri dari PNS dan PPPK, terikat kode etik dan disiplin.',
  },
  {
    term: 'HOTS',
    category: 'Umum',
    definition:
      'Higher Order Thinking Skills: soal yang menuntut analisis dan penerapan konsep pada kasus, bukan sekadar hafalan.',
  },
  {
    term: 'Ambang Batas',
    category: 'Umum',
    definition:
      'Nilai minimum SKD menurut kategori formasi (istilah resmi untuk passing grade). Umum: TWK ≥ 65, TIU ≥ 80, TKP ≥ 166; kategori khusus memakai ambang total/TIU tersendiri, dan olahragawan berprestasi tidak mempunyai angka ambang tetap.',
  },
  {
    term: 'Ranking',
    category: 'Umum',
    definition:
      'Pemeringkatan peserta berdasarkan nilai; yang berhak ikut SKB maksimal tiga kali jumlah kebutuhan formasi.',
  },
  {
    term: 'SOP',
    category: 'Umum',
    definition:
      'Standar Operasional Prosedur: tata cara baku pelaksanaan tugas/layanan yang wajib diikuti ASN.',
  },
  {
    term: 'Kode Etik ASN',
    category: 'Umum',
    definition:
      'Pedoman sikap dan perilaku ASN dalam menjalankan tugas, termasuk integritas, netralitas, dan profesionalisme.',
  },
  // --- TWK ---
  {
    term: 'Pancasila',
    category: 'TWK',
    definition:
      'Dasar negara Indonesia berisi lima sila, dari Ketuhanan Yang Maha Esa sampai Keadilan Sosial bagi Seluruh Rakyat Indonesia.',
  },
  {
    term: 'Empat Konsensus Kebangsaan',
    category: 'TWK',
    definition: 'Kesepakatan dasar berbangsa: Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika.',
  },
  {
    term: 'NKRI',
    category: 'TWK',
    definition:
      'Negara Kesatuan Republik Indonesia: bentuk negara kesatuan dengan otonomi daerah dalam bingkai persatuan.',
  },
  {
    term: 'Bhinneka Tunggal Ika',
    category: 'TWK',
    definition:
      'Semboyan negara yang berarti berbeda-beda tetapi tetap satu: keberagaman suku, agama, dan budaya dalam persatuan.',
  },
  {
    term: 'Nasionalisme',
    category: 'TWK',
    definition:
      'Cinta tanah air yang konstruktif: mengutamakan kepentingan bangsa tanpa merendahkan bangsa lain.',
  },
  {
    term: 'Chauvinisme',
    category: 'TWK',
    definition:
      'Nasionalisme berlebihan yang menganggap bangsa sendiri paling unggul dan merendahkan bangsa lain.',
  },
  {
    term: 'Integritas',
    category: 'TWK',
    definition:
      'Keselarasan pikiran, perkataan, dan perbuatan dengan nilai serta aturan; fondasi antikorupsi ASN.',
  },
  {
    term: 'Gratifikasi',
    category: 'TWK',
    definition:
      'Pemberian dalam arti luas kepada pegawai negeri terkait jabatan. Tolak gratifikasi yang terkait jabatan; bila terlanjur diterima, laporkan kepada UPG paling lambat 10 hari kerja atau langsung ke KPK paling lambat 30 hari kerja sejak diterima.',
  },
  {
    term: 'Whistleblowing',
    category: 'TWK',
    definition:
      'Pelaporan pelanggaran (korupsi, penyalahgunaan wewenang) melalui saluran resmi dengan perlindungan pelapor.',
  },
  {
    term: 'Konflik Kepentingan',
    category: 'TWK',
    definition:
      'Situasi ketika kepentingan pribadi/keluarga berpotensi memengaruhi objektivitas keputusan jabatan.',
  },
  {
    term: 'Bela Negara',
    category: 'TWK',
    definition:
      'Tekad dan tindakan warga negara mempertahankan kedaulatan dan keutuhan negara, militer maupun non-militer.',
  },
  {
    term: 'Wawasan Nusantara',
    category: 'TWK',
    definition:
      'Cara pandang bangsa Indonesia tentang diri dan lingkungannya sebagai satu kesatuan wilayah, ideologi, dan budaya.',
  },
  {
    term: 'Ketahanan Nasional',
    category: 'TWK',
    definition:
      'Keuletan dan ketangguhan bangsa menghadapi ancaman, gangguan, hambatan, dan tantangan dari dalam maupun luar.',
  },
  {
    term: 'Komponen Cadangan',
    category: 'TWK',
    definition:
      'Sumber daya nasional yang disiapkan untuk memperkuat komponen utama pertahanan negara, meliputi warga negara terlatih yang bergabung secara sukarela, sumber daya alam, serta sarana dan prasarana.',
  },
  {
    term: 'Sumpah Pemuda',
    category: 'TWK',
    definition:
      'Ikrar pemuda 28 Oktober 1928: satu tanah air, satu bangsa, dan menjunjung bahasa persatuan Indonesia.',
  },
  {
    term: 'Musyawarah Mufakat',
    category: 'TWK',
    definition:
      'Pengambilan keputusan melalui permusyawaratan untuk mencapai kesepakatan bersama, pengamalan sila ke-4.',
  },
  {
    term: 'HAM',
    category: 'TWK',
    definition:
      'Hak Asasi Manusia: hak dasar setiap orang yang diatur dalam Pasal 28A–28J UUD 1945.',
  },
  {
    term: 'Otonomi Daerah',
    category: 'TWK',
    definition:
      'Kewenangan daerah mengatur urusan pemerintahannya sendiri dalam kerangka NKRI dan peraturan perundang-undangan.',
  },
  {
    term: 'Pleonasme',
    category: 'TWK',
    definition:
      'Pemakaian kata berlebihan yang maknanya sudah terkandung kata lain, misalnya "naik ke atas".',
  },
  {
    term: 'Kalimat Efektif',
    category: 'TWK',
    definition:
      'Kalimat yang menyampaikan gagasan secara tepat, hemat, sejajar, dan logis dengan struktur minimal subjek-predikat.',
  },
  {
    term: 'EYD',
    category: 'TWK',
    definition:
      'Ejaan Bahasa Indonesia yang Disempurnakan: pedoman resmi penulisan huruf, kata, dan tanda baca.',
  },
  {
    term: 'Ide Pokok',
    category: 'TWK',
    definition:
      'Gagasan utama paragraf yang biasanya dinyatakan dalam kalimat utama dan didukung kalimat penjelas.',
  },
  // --- TIU ---
  {
    term: 'Silogisme',
    category: 'TIU',
    definition:
      'Penalaran deduktif dari dua premis menuju satu kesimpulan yang pasti, misalnya semua A adalah B.',
  },
  {
    term: 'Premis',
    category: 'TIU',
    definition:
      'Pernyataan dasar yang menjadi landasan penarikan kesimpulan dalam penalaran logis.',
  },
  {
    term: 'Modus Ponens',
    category: 'TIU',
    definition: 'Pola: jika P maka Q; P benar; maka Q benar.',
  },
  {
    term: 'Modus Tollens',
    category: 'TIU',
    definition: 'Pola: jika P maka Q; Q salah; maka P salah.',
  },
  {
    term: 'Penalaran Induktif',
    category: 'TIU',
    definition:
      'Menarik kecenderungan umum dari fakta-fakta khusus; kesimpulannya bersifat probabilistik, bukan mutlak.',
  },
  {
    term: 'Korelasi',
    category: 'TIU',
    definition:
      'Hubungan keterkaitan dua hal yang bergerak bersama; tidak otomatis berarti sebab-akibat.',
  },
  {
    term: 'Penalaran Analitis',
    category: 'TIU',
    definition:
      'Menyusun urutan atau posisi berdasarkan syarat-syarat yang diberikan, seperti posisi duduk dan jadwal.',
  },
  {
    term: 'Deret Angka',
    category: 'TIU',
    definition:
      'Barisan bilangan berpola (selisih, rasio, atau pola lain) yang suku berikutnya harus ditentukan.',
  },
  {
    term: 'Perbandingan Kuantitatif',
    category: 'TIU',
    definition:
      'Soal membandingkan dua atau tiga besaran (P, Q, R) untuk menentukan mana yang lebih besar, lebih kecil, sama, atau tidak dapat ditentukan.',
  },
  {
    term: 'FPB',
    category: 'TIU',
    definition:
      'Faktor Persekutuan Terbesar: bilangan terbesar yang membagi habis dua bilangan atau lebih.',
  },
  {
    term: 'KPK',
    category: 'TIU',
    definition:
      'Kelipatan Persekutuan Terkecil: kelipatan bersama paling kecil, untuk kejadian berulang yang bertemu.',
  },
  {
    term: 'Rasio',
    category: 'TIU',
    definition:
      'Perbandingan dua besaran sejenis yang dinyatakan dalam bentuk paling sederhana, misalnya 3 : 5.',
  },
  {
    term: 'Perbandingan Berbalik Nilai',
    category: 'TIU',
    definition:
      'Hubungan ketika satu besaran naik, besaran lain turun secara sebanding, misalnya pekerja dan waktu.',
  },
  {
    term: 'Analogi',
    category: 'TIU',
    definition:
      'Analogi figural: kesepadanan hubungan gambar, yaitu menerapkan aturan perubahan dari pasangan pertama ke pasangan kedua.',
  },
  {
    term: 'Serial',
    category: 'TIU',
    definition: 'Urutan gambar atau simbol berpola; tugasnya menentukan gambar/simbol berikutnya.',
  },
  {
    term: 'Penalaran Matriks',
    category: 'TIU',
    definition:
      'Menemukan pola perubahan visual dalam grid 3×3 secara baris atau kolom untuk mengisi sel terakhir.',
  },
  {
    term: 'Rotasi',
    category: 'TIU',
    definition:
      'Perputaran gambar dengan sudut dan arah tertentu, sering menjadi pola soal figural.',
  },
  {
    term: 'Pencerminan',
    category: 'TIU',
    definition:
      'Pembalikan gambar seperti bayangan cermin terhadap sumbu tertentu; hasilnya bergantung pada sumbu cermin (vertikal menukar kiri-kanan, horizontal menukar atas-bawah) dan berbeda dari rotasi.',
  },
  {
    term: 'Rata-rata',
    category: 'TIU',
    definition:
      'Jumlah seluruh data dibagi banyaknya data; rata-rata gabungan harus ditimbang jumlah tiap kelompok.',
  },
  {
    term: 'Persen',
    category: 'TIU',
    definition:
      'Perbandingan per seratus; perubahan persen umumnya dihitung dari nilai awal sebagai basis, kecuali soal menetapkan basis lain.',
  },
  {
    term: 'Diskon Bertingkat',
    category: 'TIU',
    definition:
      'Potongan harga berurutan yang dikalikan, bukan dijumlahkan: harga × (1 − a) × (1 − b), dengan a dan b dalam bentuk desimal; misalnya diskon 20% ditulis a = 0,20.',
  },
  {
    term: 'Bilangan Prima',
    category: 'TIU',
    definition:
      'Bilangan lebih dari 1 yang hanya habis dibagi 1 dan dirinya sendiri: 2, 3, 5, 7, 11, dan seterusnya.',
  },
  {
    term: 'Negasi',
    category: 'TIU',
    definition:
      "Ingkaran pernyataan. Dalam logika kuantor, 'sebagian' berarti sekurang-kurangnya satu; negasinya adalah 'tidak ada'. 'Sebagian' tidak dengan sendirinya berarti 'sebagian tidak'. Negasi 'semua' adalah 'ada yang tidak'.",
  },
  // --- TKP ---
  {
    term: 'TKP',
    category: 'TKP',
    definition:
      'Tes Karakteristik Pribadi: mengukur kecenderungan perilaku ASN; tiap opsi bernilai 1–5, tidak ada jawaban salah mutlak.',
  },
  {
    term: 'TWK',
    category: 'TWK',
    definition:
      'Tes Wawasan Kebangsaan: mengukur nasionalisme, integritas, bela negara, empat konsensus kebangsaan, dan bahasa Indonesia.',
  },
  {
    term: 'TIU',
    category: 'TIU',
    definition:
      'Tes Intelegensia Umum: mengukur kemampuan verbal, numerik, dan figural, termasuk penalaran induktif dan penalaran matriks.',
  },
  {
    term: 'CPNS',
    category: 'Umum',
    definition:
      'Calon Pegawai Negeri Sipil: peserta yang lulus seleksi dan diangkat dalam masa percobaan sebelum menjadi PNS.',
  },
  {
    term: 'PNS',
    category: 'Umum',
    definition:
      'Pegawai Negeri Sipil: warga negara Indonesia yang memenuhi syarat dan diangkat secara tetap oleh pejabat pembina kepegawaian.',
  },
  {
    term: 'Pelayanan Publik',
    category: 'TKP',
    definition:
      'Kegiatan memenuhi kebutuhan layanan masyarakat sesuai peraturan; dinilai dari keramahan, kecepatan, dan solusi.',
  },
  {
    term: 'Jejaring Kerja',
    category: 'TKP',
    definition:
      'Kemampuan membangun dan memelihara hubungan kerja produktif di dalam dan luar organisasi.',
  },
  {
    term: 'Sosial Budaya',
    category: 'TKP',
    definition:
      'Kepekaan dan kemampuan beradaptasi dengan keberagaman sosial budaya masyarakat dan lingkungan kerja.',
  },
  {
    term: 'Adaptasi TIK',
    category: 'TKP',
    definition:
      'Kemampuan menyesuaikan diri dengan perkembangan teknologi informasi, termasuk belajar sistem baru dan keamanan data.',
  },
  {
    term: 'Profesionalisme',
    category: 'TKP',
    definition:
      'Sikap bekerja kompeten, bertanggung jawab, disiplin, dan berorientasi hasil sesuai standar profesi.',
  },
  {
    term: 'Anti-Radikalisme',
    category: 'TKP',
    definition:
      'Sikap menolak paham radikal/intoleran dan menjaga persatuan dengan cara edukatif dan sesuai hukum.',
  },
  {
    term: 'Radikalisme',
    category: 'TKP',
    definition:
      'Dalam konteks SKD, paham intoleran yang memaksakan pandangan dan membenarkan kekerasan serta bertentangan dengan Pancasila dan konstitusi.',
  },
  {
    term: 'Intoleransi',
    category: 'TKP',
    definition: 'Sikap tidak menghargai perbedaan keyakinan, budaya, atau pendapat orang lain.',
  },
  {
    term: 'Hoaks',
    category: 'TKP',
    definition:
      'Informasi palsu yang disebarkan seolah benar; ASN wajib memverifikasi sebelum meneruskan.',
  },
  {
    term: 'Phishing',
    category: 'TKP',
    definition:
      'Penipuan digital yang menyamar sebagai pihak resmi untuk mencuri data; waspadai tautan dan lampiran mencurigakan.',
  },
  {
    term: 'Literasi Digital',
    category: 'TKP',
    definition:
      'Kemampuan menggunakan teknologi digital secara cakap, aman, dan bertanggung jawab.',
  },
  {
    term: 'Empati',
    category: 'TKP',
    definition:
      'Kemampuan memahami perasaan dan kebutuhan orang lain, dasar pelayanan yang humanis.',
  },
  {
    term: 'Kolaborasi',
    category: 'TKP',
    definition:
      'Kerja sama lintas pihak untuk mencapai tujuan bersama dengan berbagi peran dan informasi.',
  },
  {
    term: 'Inisiatif',
    category: 'TKP',
    definition:
      'Kemauan bertindak dan mengusulkan solusi tanpa menunggu perintah, dalam batas kewenangan.',
  },
  {
    term: 'Akuntabilitas',
    category: 'TKP',
    definition:
      'Kewajiban mempertanggungjawabkan kinerja dan penggunaan sumber daya kepada publik dan atasan.',
  },
  {
    term: 'Transparansi',
    category: 'TKP',
    definition:
      'Keterbukaan informasi dan proses kerja sehingga dapat diawasi dan dipercaya masyarakat.',
  },
  {
    term: 'Netralitas ASN',
    category: 'TKP',
    definition:
      'Sikap tidak memihak partai politik atau calon tertentu dalam menjalankan tugas sebagai abdi negara.',
  },
  {
    term: 'Disiplin ASN',
    category: 'TKP',
    definition:
      'Ketaatan ASN pada kewajiban dan larangan jabatan; pelanggaran dikenai hukuman disiplin bertingkat.',
  },
  {
    term: 'BerAKHLAK',
    category: 'TKP',
    definition:
      'Nilai dasar ASN: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif.',
  },
  {
    term: 'Loyalitas',
    category: 'TKP',
    definition:
      'Kesetiaan pada Pancasila, UUD 1945, negara, dan pemerintah yang sah — bukan pada pribadi atau kelompok.',
  },
  {
    term: 'Adaptif',
    category: 'TKP',
    definition: 'Cepat menyesuaikan diri dengan perubahan dan terus berinovasi dalam bekerja.',
  },
  {
    term: 'Kompeten',
    category: 'TKP',
    definition:
      'Memiliki dan terus meningkatkan pengetahuan serta keterampilan untuk menjalankan tugas dengan baik.',
  },
  {
    term: 'Harmonis',
    category: 'TKP',
    definition:
      'Menghargai perbedaan dan membangun lingkungan kerja yang kondusif bagi semua pihak.',
  },
  {
    term: 'Kelompok Rentan',
    category: 'TKP',
    definition:
      'Masyarakat yang memerlukan perhatian khusus dalam layanan, seperti lansia, disabilitas, dan ibu hamil.',
  },
  {
    term: 'Umpan Balik',
    category: 'TKP',
    definition:
      'Masukan atas kinerja atau layanan yang dipakai untuk perbaikan; diterima secara terbuka dan profesional.',
  },
  // --- Umum tambahan ---
  {
    term: 'Tryout',
    category: 'Umum',
    definition:
      'Latihan ujian simulasi menyerupai kondisi SKD sebenarnya untuk mengukur kesiapan dan strategi waktu.',
  },
  {
    term: 'Pembahasan',
    category: 'Umum',
    definition:
      'Penjelasan alasan jawaban benar dan pola soal; kunci belajar dari kesalahan setelah tryout.',
  },
  {
    term: 'Kisi-kisi',
    category: 'Umum',
    definition:
      'Materi pokok resmi yang menjadi acuan penyusunan soal SKD, ditetapkan melalui KepmenPANRB.',
  },
  {
    term: 'Verifikasi',
    category: 'Umum',
    definition:
      'Pemeriksaan kebenaran data/dokumen; pada seleksi CPNS termasuk verifikasi berkas administrasi.',
  },
  {
    term: 'Sanggah',
    category: 'Umum',
    definition:
      'Masa pengajuan keberatan peserta atas hasil seleksi (misalnya administrasi) jika merasa ada kesalahan penilaian; sanggahan tidak boleh menambah atau mengubah dokumen yang telah diunggah.',
  },
  {
    term: 'Instansi',
    category: 'Umum',
    definition:
      'Lembaga pemerintah pusat atau daerah yang membuka formasi dan menjadi tempat penempatan ASN.',
  },
  {
    term: 'Penempatan',
    category: 'Umum',
    definition:
      'Lokasi/unit kerja tempat ASN bertugas setelah lulus; ditentukan instansi sesuai kebutuhan.',
  },
  {
    term: 'Masa Percobaan',
    category: 'Umum',
    definition:
      'Tahap awal pengangkatan CPNS (latsar dan penilaian) sebelum diangkat menjadi PNS penuh.',
  },
  {
    term: 'Latsar',
    category: 'Umum',
    definition: 'Pelatihan Dasar CPNS: pembentukan karakter dan nilai dasar ASN bagi calon PNS.',
  },
  {
    term: 'PPPK',
    category: 'Umum',
    definition:
      'Pegawai Pemerintah dengan Perjanjian Kerja: ASN yang diangkat berdasarkan perjanjian kerja jangka waktu tertentu.',
  },
  {
    term: 'Kuantor',
    category: 'TIU',
    definition:
      'Kata penentu jumlah dalam logika: "semua", "sebagian", "tidak ada", "ada" — menentukan validitas kesimpulan.',
  },
  {
    term: 'Implikasi',
    category: 'TIU',
    definition: 'Pernyataan jika–maka (P → Q); hanya salah bila P benar tetapi Q salah.',
  },
  {
    term: 'Gotong Royong',
    category: 'TWK',
    definition:
      'Kerja bersama secara sukarela untuk kepentingan umum; pengamalan nilai Pancasila dalam kehidupan bermasyarakat.',
  },
  {
    term: 'Resiliensi',
    category: 'TKP',
    definition:
      'Kemampuan bangkit dan tetap produktif menghadapi tekanan, kegagalan, atau perubahan mendadak.',
  },
  {
    term: 'Manajemen Waktu',
    category: 'Umum',
    definition:
      'Pengaturan alokasi waktu per soal saat ujian: kerjakan yang mudah dulu, tandai yang sulit untuk kembali lagi.',
  },
];
