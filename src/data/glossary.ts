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
  // --- TWK tambahan ---
  {
    term: 'Konstitusi',
    category: 'TWK',
    definition:
      'Hukum dasar tertinggi yang mengatur bentuk negara, pembagian kekuasaan, dan hak warga negara; di Indonesia adalah UUD 1945.',
  },
  {
    term: 'Pembukaan UUD 1945',
    category: 'TWK',
    definition:
      'Bagian awal UUD 1945 yang memuat pernyataan kemerdekaan, cita-cita bangsa, dasar negara Pancasila, dan tujuan negara.',
  },
  {
    term: 'Amandemen UUD 1945',
    category: 'TWK',
    definition:
      'Perubahan pasal-pasal UUD 1945 yang dilakukan MPR pada 1999–2002 tanpa mengubah Pembukaan dan bentuk negara kesatuan.',
  },
  {
    term: 'Demokrasi Pancasila',
    category: 'TWK',
    definition:
      'Demokrasi yang berlandaskan nilai Pancasila: kedaulatan rakyat dijalankan dengan musyawarah, keadilan, dan penghormatan HAM.',
  },
  {
    term: 'Kedaulatan Rakyat',
    category: 'TWK',
    definition:
      'Prinsip bahwa kekuasaan tertinggi negara berada di tangan rakyat dan dilaksanakan menurut UUD 1945, antara lain lewat pemilu.',
  },
  {
    term: 'Supremasi Hukum',
    category: 'TWK',
    definition:
      'Prinsip bahwa hukum adalah kekuasaan tertinggi: semua orang dan lembaga negara tunduk pada hukum yang berlaku.',
  },
  {
    term: 'Pemisahan Kekuasaan',
    category: 'TWK',
    definition:
      'Pembagian kekuasaan negara ke legislatif, eksekutif, dan yudikatif agar saling mengawasi dan mengimbangi (checks and balances).',
  },
  {
    term: 'Sistem Presidensial',
    category: 'TWK',
    definition:
      'Sistem pemerintahan dengan presiden sebagai kepala negara sekaligus kepala pemerintahan; menteri diangkat dan bertanggung jawab kepada presiden.',
  },
  {
    term: 'Desentralisasi',
    category: 'TWK',
    definition:
      'Penyerahan urusan pemerintahan oleh pemerintah pusat kepada daerah otonom untuk diatur dan diurus sendiri.',
  },
  {
    term: 'Dekonsentrasi',
    category: 'TWK',
    definition:
      'Pelimpahan sebagian urusan pemerintahan pusat kepada gubernur sebagai wakil pemerintah pusat atau instansi vertikal di wilayah tertentu.',
  },
  {
    term: 'Tugas Pembantuan',
    category: 'TWK',
    definition:
      'Penugasan dari pemerintah pusat kepada daerah, atau dari pemerintah daerah kepada desa, untuk melaksanakan sebagian urusan pemerintahan.',
  },
  {
    term: 'Pilkada',
    category: 'TWK',
    definition:
      'Pemilihan kepala daerah (gubernur, bupati, wali kota) secara langsung oleh rakyat di daerah yang bersangkutan.',
  },
  {
    term: 'Proklamasi Kemerdekaan',
    category: 'TWK',
    definition:
      'Pernyataan kemerdekaan Indonesia yang dibacakan Soekarno pada 17 Agustus 1945, menandai lahirnya negara Indonesia.',
  },
  {
    term: 'AGHT',
    category: 'TWK',
    definition:
      'Ancaman, Gangguan, Hambatan, dan Tantangan: bentuk-bentuk gangguan terhadap ketahanan nasional yang harus dihadapi bangsa.',
  },
  {
    term: 'Komponen Utama Pertahanan',
    category: 'TWK',
    definition:
      'Kekuatan pertahanan yang siap digunakan, yaitu Tentara Nasional Indonesia (TNI) sebagai alat pertahanan negara.',
  },
  {
    term: 'Komponen Pendukung Pertahanan',
    category: 'TWK',
    definition:
      'Sumber daya nasional yang dapat meningkatkan kekuatan dan kemampuan komponen utama dan komponen cadangan pertahanan negara.',
  },
  {
    term: 'Kata Baku',
    category: 'TWK',
    definition:
      'Kata yang penulisannya sesuai kaidah bahasa Indonesia resmi, misalnya "apotek", "ijazah", dan "praktik" sebagai kata benda.',
  },
  {
    term: 'Imbuhan',
    category: 'TWK',
    definition:
      'Afiks yang ditambahkan pada kata dasar untuk membentuk kata baru: awalan (me-, ber-), sisipan (-em-), akhiran (-kan, -i), dan gabungannya.',
  },
  {
    term: 'Kalimat Majemuk',
    category: 'TWK',
    definition:
      'Kalimat dengan dua klausa atau lebih; setara bila dihubungkan kata seperti "dan", bertingkat bila memakai kata seperti "karena" atau "ketika".',
  },
  {
    term: 'Kohesi dan Koherensi',
    category: 'TWK',
    definition:
      'Kohesi adalah kepaduan bentuk antarkalimat (kata hubung, rujukan), koherensi adalah kepaduan makna sehingga paragraf mudah dipahami.',
  },
  // --- TIU tambahan ---
  {
    term: 'Kesimpulan',
    category: 'TIU',
    definition:
      'Pernyataan akhir yang ditarik dari premis-premis; pada silogisme kesimpulan yang valid harus mengikuti premis secara pasti.',
  },
  {
    term: 'Kontraposisi',
    category: 'TIU',
    definition:
      'Bentuk setara implikasi "jika P maka Q", yaitu "jika bukan Q maka bukan P"; keduanya selalu bernilai sama.',
  },
  {
    term: 'Konvers',
    category: 'TIU',
    definition:
      'Kebalikan implikasi "jika P maka Q" menjadi "jika Q maka P"; tidak selalu setara, jadi tidak otomatis benar.',
  },
  {
    term: 'Diagram Venn',
    category: 'TIU',
    definition:
      'Gambar lingkaran himpunan untuk memvisualkan hubungan "semua", "sebagian", dan "tidak ada" pada soal silogisme.',
  },
  {
    term: 'Himpunan',
    category: 'TIU',
    definition:
      'Kumpulan objek yang terdefinisi jelas; soal TIU sering memakai irisan dan gabungan untuk menghitung anggota bersama.',
  },
  {
    term: 'Peluang',
    category: 'TIU',
    definition:
      'Kemungkinan terjadinya suatu kejadian: banyak hasil yang diinginkan dibagi banyak seluruh hasil yang mungkin, bernilai 0 sampai 1.',
  },
  {
    term: 'Permutasi',
    category: 'TIU',
    definition:
      'Susunan objek dengan memperhatikan urutan, misalnya menyusun 3 orang dari 5 untuk posisi berbeda.',
  },
  {
    term: 'Kombinasi',
    category: 'TIU',
    definition:
      'Pemilihan objek tanpa memperhatikan urutan, misalnya memilih 3 anggota tim dari 5 orang.',
  },
  {
    term: 'Median',
    category: 'TIU',
    definition:
      'Nilai tengah data yang sudah diurutkan; untuk data genap, rata-rata dua nilai di tengah.',
  },
  {
    term: 'Modus (Statistika)',
    category: 'TIU',
    definition: 'Nilai yang paling sering muncul dalam sekumpulan data.',
  },
  {
    term: 'Kecepatan',
    category: 'TIU',
    definition:
      'Jarak yang ditempuh per satuan waktu; jarak = kecepatan × waktu, dan kecepatan rata-rata = total jarak dibagi total waktu.',
  },
  {
    term: 'Debit',
    category: 'TIU',
    definition:
      'Volume zat cair yang mengalir per satuan waktu, misalnya liter per menit; volume = debit × waktu.',
  },
  {
    term: 'Skala',
    category: 'TIU',
    definition:
      'Perbandingan jarak pada peta atau gambar dengan jarak sebenarnya, misalnya 1 : 50.000 berarti 1 cm mewakili 500 m.',
  },
  {
    term: 'Aritmetika Sosial',
    category: 'TIU',
    definition:
      'Hitungan keuangan sehari-hari: harga beli, harga jual, untung, rugi, diskon, bruto, neto, dan tara.',
  },
  {
    term: 'Bunga Tunggal',
    category: 'TIU',
    definition:
      'Bunga yang dihitung hanya dari modal awal setiap periode, sehingga besarnya tetap selama jangka waktu yang sama.',
  },
  {
    term: 'Barisan Aritmetika',
    category: 'TIU',
    definition:
      'Barisan bilangan dengan selisih tetap antar suku berurutan, misalnya 3, 7, 11, 15 dengan beda 4.',
  },
  {
    term: 'Barisan Geometri',
    category: 'TIU',
    definition:
      'Barisan bilangan dengan rasio tetap antar suku berurutan, misalnya 2, 6, 18, 54 dengan rasio 3.',
  },
  {
    term: 'Persamaan Linear',
    category: 'TIU',
    definition:
      'Persamaan berpangkat satu, misalnya 2x + 3 = 11; soal cerita sering diubah menjadi persamaan lalu diselesaikan untuk x.',
  },
  // --- TKP tambahan ---
  {
    term: 'Pelayanan Prima',
    category: 'TKP',
    definition:
      'Pelayanan yang cepat, tepat, ramah, dan tuntas melampaui harapan pengguna layanan, tanpa diskriminasi.',
  },
  {
    term: 'Standar Pelayanan',
    category: 'TKP',
    definition:
      'Tolok ukur layanan yang wajib dipenuhi penyelenggara, meliputi persyaratan, prosedur, waktu, dan biaya layanan.',
  },
  {
    term: 'Pengaduan Masyarakat',
    category: 'TKP',
    definition:
      'Laporan warga atas layanan atau dugaan pelanggaran yang wajib diterima, ditindaklanjuti, dan dijawab secara bertanggung jawab.',
  },
  {
    term: 'KKN',
    category: 'TKP',
    definition:
      'Korupsi, Kolusi, dan Nepotisme: penyalahgunaan jabatan untuk keuntungan pribadi, persekongkolan melawan hukum, dan pengutamaan keluarga/kerabat.',
  },
  {
    term: 'Suap',
    category: 'TKP',
    definition:
      'Pemberian uang atau fasilitas untuk memengaruhi keputusan pejabat agar menguntungkan pemberi secara tidak sah.',
  },
  {
    term: 'Pungutan Liar',
    category: 'TKP',
    definition:
      'Pungutan biaya di luar ketentuan resmi dalam pelayanan, sering disebut pungli; ASN wajib menolak dan melaporkannya.',
  },
  {
    term: 'Keamanan Siber',
    category: 'TKP',
    definition:
      'Upaya melindungi sistem, jaringan, dan data dari serangan digital, termasuk kata sandi kuat dan kewaspadaan tautan palsu.',
  },
  {
    term: 'Data Pribadi',
    category: 'TKP',
    definition:
      'Data tentang individu yang teridentifikasi, seperti nama, nomor telepon, dan NIK; wajib dilindungi dan tidak dibagikan tanpa dasar hukum.',
  },
  {
    term: 'Jejak Digital',
    category: 'TKP',
    definition:
      'Rekam aktivitas seseorang di internet yang dapat bertahan lama; ASN perlu bijak agar unggahan tidak merusak kepercayaan publik.',
  },
  {
    term: 'Etika Bermedia Sosial',
    category: 'TKP',
    definition:
      'Kesantunan dan tanggung jawab saat berinteraksi di media sosial: saring sebelum membagikan, hindari ujaran kebencian dan hoaks.',
  },
  {
    term: 'Disinformasi',
    category: 'TKP',
    definition:
      'Informasi salah yang disebarkan dengan sengaja untuk menyesatkan; berbeda dari misinformasi yang tersebar tanpa niat jahat.',
  },
  {
    term: 'Moderasi Beragama',
    category: 'TKP',
    definition:
      'Cara beragama jalan tengah yang mengedepankan komitmen kebangsaan, toleransi, anti-kekerasan, dan penghargaan pada budaya lokal.',
  },
  {
    term: 'Toleransi',
    category: 'TKP',
    definition:
      'Sikap menghargai perbedaan keyakinan, pendapat, dan kebiasaan orang lain tanpa memaksakan pandangan sendiri.',
  },
  {
    term: 'Inklusivitas',
    category: 'TKP',
    definition:
      'Keterbukaan layanan dan lingkungan kerja bagi semua orang, termasuk penyandang disabilitas dan kelompok rentan.',
  },
  {
    term: 'Manajemen Konflik',
    category: 'TKP',
    definition:
      'Cara mengelola perbedaan pendapat di tempat kerja secara konstruktif: dengarkan, fokus pada masalah, cari solusi bersama.',
  },
  {
    term: 'Kecerdasan Emosional',
    category: 'TKP',
    definition:
      'Kemampuan mengenali dan mengelola emosi diri serta memahami emosi orang lain dalam bekerja dan melayani.',
  },
  {
    term: 'Berorientasi Pelayanan',
    category: 'TKP',
    definition:
      'Nilai BerAKHLAK: memahami dan memenuhi kebutuhan masyarakat dengan ramah, cekatan, solutif, dan dapat diandalkan.',
  },
  {
    term: 'Prioritas Kerja',
    category: 'TKP',
    definition:
      'Pengurutan tugas berdasarkan urgensi dan dampaknya, misalnya mendahulukan layanan yang menyangkut keselamatan atau tenggat resmi.',
  },
  // --- Umum tambahan 2 ---
  {
    term: 'NIP',
    category: 'Umum',
    definition:
      'Nomor Induk Pegawai: nomor identitas 18 digit bagi PNS yang memuat tanggal lahir, tahun-bulan pengangkatan CPNS, jenis kelamin, dan nomor urut.',
  },
  {
    term: 'Pemberkasan',
    category: 'Umum',
    definition:
      'Pengumpulan dan pengunggahan dokumen oleh peserta lulus akhir sebagai syarat penetapan NIP dan pengangkatan CPNS.',
  },
  {
    term: 'Seleksi Administrasi',
    category: 'Umum',
    definition:
      'Tahap pemeriksaan kelengkapan dan kesesuaian dokumen pendaftaran dengan syarat formasi sebelum peserta mengikuti SKD.',
  },
  {
    term: 'e-Meterai',
    category: 'Umum',
    definition:
      'Meterai elektronik resmi untuk dokumen digital, dibubuhkan melalui sistem yang ditunjuk pemerintah dan dapat diverifikasi keasliannya.',
  },
  {
    term: 'Akreditasi',
    category: 'Umum',
    definition:
      'Penilaian kelayakan perguruan tinggi atau program studi oleh lembaga akreditasi; peringkatnya sering menjadi syarat formasi cumlaude.',
  },
  {
    term: 'Kualifikasi Pendidikan',
    category: 'Umum',
    definition:
      'Jenjang dan program studi yang disyaratkan untuk melamar suatu formasi; ijazah pelamar harus sesuai dengan yang ditetapkan.',
  },
  {
    term: 'Formasi Khusus',
    category: 'Umum',
    definition:
      'Jalur kebutuhan khusus dalam seleksi CPNS, antara lain cumlaude, disabilitas, diaspora, putra/putri Papua, dan olahragawan berprestasi.',
  },
  {
    term: 'Jabatan Fungsional',
    category: 'Umum',
    definition:
      'Jabatan berbasis keahlian atau keterampilan tertentu, misalnya auditor, guru, dan perawat, dengan jenjang karier fungsional.',
  },
  {
    term: 'Jabatan Pelaksana',
    category: 'Umum',
    definition:
      'Jabatan yang melaksanakan tugas pelayanan dan administrasi pemerintahan sesuai bidang tugas unit kerja.',
  },
  {
    term: 'Pangkat dan Golongan',
    category: 'Umum',
    definition:
      'Kedudukan PNS dalam susunan kepegawaian, dinyatakan dalam golongan ruang dari I/a sampai IV/e sesuai pendidikan dan masa kerja.',
  },
  {
    term: 'Pengembangan Kompetensi',
    category: 'Umum',
    definition:
      'Upaya meningkatkan pengetahuan dan keterampilan ASN melalui pelatihan, kursus, seminar, atau tugas belajar.',
  },
  {
    term: 'Penilaian Kinerja',
    category: 'Umum',
    definition:
      'Evaluasi capaian hasil kerja dan perilaku ASN secara berkala sebagai dasar pengembangan karier dan pemberian tunjangan.',
  },
  {
    term: 'Sasaran Kinerja Pegawai',
    category: 'Umum',
    definition:
      'Rencana dan target kinerja yang harus dicapai ASN dalam satu periode, disusun selaras dengan target organisasi.',
  },
  {
    term: 'Tunjangan Kinerja',
    category: 'Umum',
    definition:
      'Penghasilan tambahan ASN yang besarnya dikaitkan dengan capaian kinerja dan kelas jabatan, berbeda antarinstansi.',
  },
  {
    term: 'Mutasi',
    category: 'Umum',
    definition:
      'Perpindahan tugas atau lokasi kerja ASN antarunit atau antarinstansi sesuai kebutuhan organisasi dan ketentuan yang berlaku.',
  },
];
