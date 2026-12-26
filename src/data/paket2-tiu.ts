// Paket 2 TIU — 35 soal orisinal (Silogisme/Induktif/Analogi via Gemini Helium,
// sisanya ditulis dan diverifikasi manual setelah Gemini 503 dua kali).
import type { Question } from '../types';

export const PAKET2_TIU: Question[] = [
  {
    id: 'p2-tiu-1',
    category: 'TIU',
    subtopic: 'Silogisme',
    question:
      'Semua pegawai yang lulus sertifikasi internasional menguasai bahasa Python. Tidak ada pegawai yang menguasai bahasa Python yang gagap menggunakan basis data relasional. Sebagian pegawai divisi riset masih gagap menggunakan basis data relasional. Simpulan yang paling tepat adalah...',
    options: [
      'Sebagian pegawai divisi riset lulus sertifikasi internasional tetapi belum menguasai bahasa Python.',
      'Tidak ada pegawai divisi riset yang lulus sertifikasi internasional.',
      'Sebagian pegawai divisi riset tidak lulus sertifikasi internasional.',
      'Semua pegawai yang tidak gagap menggunakan basis data relasional pasti lulus sertifikasi internasional.',
      'Sebagian pegawai yang lulus sertifikasi internasional masih gagap menggunakan basis data relasional.',
    ],
    correct: 2,
    explanation:
      'Dari premis 1 dan 2 (S → P dan P → ~G), diperoleh S → ~G (kontraposisinya: G → ~S). Artinya, setiap pegawai yang gagap menggunakan basis data relasional pasti tidak lulus sertifikasi internasional. Karena sebagian pegawai divisi riset masih gagap (G), maka sebagian pegawai divisi riset tidak lulus sertifikasi internasional (~S).',
  },
  {
    id: 'p2-tiu-2',
    category: 'TIU',
    subtopic: 'Silogisme',
    question:
      'Jika anggaran daerah mengalami defisit, maka pembangunan jembatan ditunda atau subsidi transportasi umum dikurangi. Jika subsidi transportasi umum dikurangi, maka jumlah penumpang angkutan umum menurun drastis. Faktanya, pembangunan jembatan tidak ditunda dan jumlah penumpang angkutan umum tidak menurun drastis. Simpulan yang paling tepat adalah...',
    options: [
      'Anggaran daerah mengalami surplus besar pada tahun berjalan.',
      'Anggaran daerah tidak mengalami defisit.',
      'Pembangunan jembatan selesai lebih cepat dari jadwal semula.',
      'Subsidi transportasi umum mengalami kenaikan signifikan.',
      'Anggaran daerah tetap mengalami defisit karena dialihkan ke sektor lain.',
    ],
    correct: 1,
    explanation:
      'Misalkan D = defisit, J = jembatan ditunda, S = subsidi dikurangi, T = penumpang menurun drastis. Premis: D → (J ∨ S), S → T, serta ~J ∧ ~T. Dari ~T dan S → T (modus tollens) diperoleh ~S. Karena ~J dan ~S benar, maka ~(J ∨ S). Dengan modus tollens pada premis pertama, diperoleh ~D (anggaran daerah tidak mengalami defisit). Tidak defisit tidak serta-merta berarti surplus besar karena bisa saja berimbang.',
  },
  {
    id: 'p2-tiu-3',
    category: 'TIU',
    subtopic: 'Silogisme',
    question:
      'Hanya proposal yang lolos uji etik yang berhak menerima dana hibah. Semua proposal yang berhak menerima dana hibah dipublikasikan di jurnal nasional terakreditasi. Sebagian proposal tim pengabdian tidak dipublikasikan di jurnal nasional terakreditasi. Simpulan yang paling tepat adalah...',
    options: [
      'Sebagian proposal tim pengabdian tidak lolos uji etik.',
      'Semua proposal yang lolos uji etik dipublikasikan di jurnal nasional terakreditasi.',
      'Tidak ada proposal tim pengabdian yang berhak menerima dana hibah.',
      'Sebagian proposal yang lolos uji etik tidak dipublikasikan di jurnal nasional terakreditasi.',
      'Sebagian proposal tim pengabdian tidak berhak menerima dana hibah.',
    ],
    correct: 4,
    explanation:
      "Pernyataan 'Hanya E yang D' berarti D → E (bukan E → D). Premis kedua menyatakan D → J (kontraposisinya: ~J → ~D). Karena sebagian proposal tim pengabdian tidak dipublikasikan (~J), maka sebagian proposal tim pengabdian tidak berhak menerima dana hibah (~D). Status uji etik (E) tidak dapat disimpulkan dari ~D.",
  },
  {
    id: 'p2-tiu-4',
    category: 'TIU',
    subtopic: 'Silogisme',
    question:
      'Sistem keamanan gedung akan terkunci otomatis, kecuali jika petugas mengaktifkan mode pemeliharaan. Petugas mengaktifkan mode pemeliharaan hanya jika terdapat pemberitahuan resmi dari manajer fasilitas. Hari ini, sistem keamanan gedung tidak terkunci otomatis. Simpulan yang pasti benar mengenai kondisi hari ini adalah...',
    options: [
      'Terdapat pemberitahuan resmi dari manajer fasilitas.',
      'Terdapat pemberitahuan resmi dari manajer fasilitas, tetapi petugas lupa mengaktifkan mode pemeliharaan.',
      'Petugas mengaktifkan mode pemeliharaan tanpa adanya pemberitahuan resmi dari manajer fasilitas.',
      'Tidak terdapat pemberitahuan resmi dari manajer fasilitas karena sistem keamanan sedang rusak.',
      'Jika manajer fasilitas tidak mengeluarkan pemberitahuan resmi, petugas akan tetap mengaktifkan mode pemeliharaan.',
    ],
    correct: 0,
    explanation:
      "'K kecuali jika M' berarti ~M → K (kontraposisinya: ~K → M). 'M hanya jika P' berarti M → P. Karena hari ini sistem tidak terkunci otomatis (~K), maka pasti petugas mengaktifkan mode pemeliharaan (M). Dari M dan M → P (modus ponens), disimpulkan pasti terdapat pemberitahuan resmi dari manajer fasilitas (P).",
  },
  {
    id: 'p2-tiu-5',
    category: 'TIU',
    subtopic: 'Penalaran Induktif',
    question:
      'Sebuah perpustakaan daerah memperpanjang jam layanan digitalnya dari pukul 08.00–16.00 menjadi 08.00–21.00 selama tiga bulan. Kunjungan ke katalog daring naik 35% dan peminjaman e-book naik 28%, tetapi kunjungan fisik ke gedung perpustakaan justru turun 12% pada periode yang sama. Simpulan yang paling mungkin benar berdasarkan data tersebut adalah...',
    options: [
      'Perpanjangan jam layanan digital selalu menaikkan kunjungan fisik ke gedung perpustakaan.',
      'Kenaikan peminjaman e-book pasti disebabkan semata-mata oleh perpanjangan jam layanan digital.',
      'Jumlah pengunjung perpustakaan secara keseluruhan pasti naik 35% setelah jam layanan diperpanjang.',
      'Perpanjangan jam layanan digital berkaitan dengan naiknya pemanfaatan layanan daring, tetapi belum tentu menaikkan kunjungan fisik.',
      'Perpustakaan sebaiknya menutup layanan fisik karena pengunjung lebih menyukai layanan digital.',
    ],
    correct: 3,
    explanation:
      'Data menunjukkan kunjungan katalog daring dan peminjaman e-book naik setelah jam layanan digital diperpanjang, sedangkan kunjungan fisik turun. Hanya opsi D yang merangkum kedua temuan secara akurat dan hati-hati tanpa generalisasi berlebihan atau klaim sebab-akibat mutlak.',
  },
  {
    id: 'p2-tiu-6',
    category: 'TIU',
    subtopic: 'Penalaran Induktif',
    question:
      'Pemerintah Kota X melarang penggunaan kantong plastik sekali pakai di seluruh pasar modern sejak Januari 2024. Pada akhir tahun 2024, volume sampah plastik yang masuk ke Tempat Pemrosesan Akhir (TPA) Kota X turun sebesar 18% dibanding tahun sebelumnya. Berdasarkan hal tersebut, Kepala Dinas Lingkungan Hidup menyimpulkan bahwa kebijakan pelarangan kantong plastik di pasar modern adalah faktor utama penyebab turunnya volume sampah plastik di TPA Kota X. Pernyataan berikut yang PALING MEMPERLEMAH simpulan tersebut adalah...',
    options: [
      'Sejak awal tahun 2024, jumlah penduduk Kota X mengalami kenaikan sekitar 3% akibat urbanisasi.',
      'Pada pertengahan tahun 2024, beroperasi fasilitas daur ulang swasta berkapasitas besar yang mengolah sebagian besar limbah plastik dari permukiman warga sebelum dikirim ke TPA.',
      'Sebagian konsumen di pasar tradisional masih menggunakan kantong plastik sekali pakai karena larangan hanya berlaku di pasar modern.',
      'Penjualan tas belanja ramah lingkungan berbahan kain di pasar modern meningkat tiga kali lipat selama tahun 2024.',
      'Pada tahun 2023, volume sampah plastik di TPA Kota X sempat meningkat sebesar 5% dibandingkan tahun 2022.',
    ],
    correct: 1,
    explanation:
      'Adanya fasilitas daur ulang swasta berkapasitas besar pada pertengahan 2024 memberikan penyebab alternatif yang sangat kuat atas penurunan volume sampah plastik di TPA, sehingga menggugurkan klaim bahwa larangan kantong plastik di pasar modern adalah faktor utama.',
  },
  {
    id: 'p2-tiu-7',
    category: 'TIU',
    subtopic: 'Penalaran Induktif',
    question:
      'Dalam tiga bulan terakhir, jumlah keluhan pelanggan terkait keterlambatan pengiriman di Perusahaan Logistik A meningkat dari 120 kasus menjadi 180 kasus per bulan. Pada periode yang sama, total paket yang dikirim Perusahaan Logistik A melonjak dari 10.000 paket menjadi 25.000 paket per bulan karena adanya promo akhir tahun. Sementara itu, kompetitor utamanya, Perusahaan Logistik B, mempertahankan jumlah keluhan di angka tetap 90 kasus per bulan dengan total pengiriman stabil sebanyak 9.000 paket per bulan. Pernyataan yang paling tepat berdasarkan data tersebut adalah...',
    options: [
      'Kinerja ketepatan pengiriman Perusahaan Logistik A menurun drastis selama promo akhir tahun karena jumlah keluhan meningkat 50%.',
      'Perusahaan Logistik B memiliki rasio keluhan pelanggan yang lebih baik dibandingkan Perusahaan Logistik A pada periode terakhir.',
      'Meskipun jumlah absolut keluhan meningkat, proporsi keluhan terhadap total pengiriman di Perusahaan Logistik A justru membaik dan kini lebih rendah daripada Perusahaan Logistik B.',
      'Jika volume pengiriman Perusahaan Logistik A kembali ke angka 10.000 paket per bulan, jumlah keluhannya pasti akan langsung turun di bawah 50 kasus.',
      'Promo akhir tahun terbukti menurunkan kualitas layanan Perusahaan Logistik B sehingga tidak mampu bersaing dengan Perusahaan Logistik A.',
    ],
    correct: 2,
    explanation:
      'Rasio keluhan Logistik A turun dari 120/10.000 (1,2%) menjadi 180/25.000 (0,72%). Sementara itu, rasio keluhan Logistik B stabil di 90/9.000 (1,0%). Jadi, secara proporsional kinerja Logistik A membaik dan kini lebih rendah rasio keluhannya daripada Logistik B.',
  },
  {
    id: 'p2-tiu-8',
    category: 'TIU',
    subtopic: 'Penalaran Induktif',
    question:
      'Hasil survei di empat kota besar menunjukkan bahwa 78% warga yang beralih dari kendaraan pribadi ke kereta komuter melakukannya setelah jalur khusus pengumpan (feeder) di dekat permukiman mereka terintegrasi dengan jadwal keberangkatan kereta. Di Kota M, pemerintah daerah baru saja menambah 30 armada bus pengumpan menuju stasiun kereta komuter, tetapi tingkat okupansi kereta komuter selama dua bulan pertama belum mengalami peningkatan berarti. Pernyataan berikut yang paling logis untuk menjelaskan ketidakselarasan kondisi di Kota M dengan tren survei tersebut adalah...',
    options: [
      'Jumlah penduduk Kota M lebih sedikit dibandingkan empat kota besar yang menjadi objek survei.',
      'Keempat kota survei memiliki luas wilayah yang lebih besar dibandingkan Kota M.',
      'Sebagian besar warga di empat kota survei memang tidak memiliki kendaraan pribadi sejak awal.',
      'Pemerintah Kota M belum membangun jembatan penyeberangan baru di sekitar stasiun utama.',
      'Jadwal kedatangan 30 armada bus pengumpan baru di Kota M belum disinkronkan dengan jadwal keberangkatan kereta komuter sehingga warga harus menunggu terlalu lama di stasiun.',
    ],
    correct: 4,
    explanation:
      "Premis survei menekankan bahwa peralihan terjadi setelah armada pengumpan 'terintegrasi dengan jadwal keberangkatan kereta'. Oleh karena itu, belum adanya sinkronisasi jadwal menjadi penjelasan paling logis mengapa penambahan armada di Kota M belum meningkatkan okupansi.",
  },
  {
    id: 'p2-tiu-9',
    category: 'TIU',
    subtopic: 'Penalaran Analitis',
    question:
      'Lima peserta seleksi (Rani, Sinta, Tono, Umar, Vina) antre wawancara. Rani tepat sebelum Sinta. Tono tidak di urutan pertama maupun terakhir. Umar setelah Vina, dan Vina bukan yang pertama. Urutan yang mungkin adalah ...',
    options: [
      'Vina, Umar, Rani, Sinta, Tono',
      'Tono, Rani, Sinta, Vina, Umar',
      'Rani, Sinta, Vina, Umar, Tono',
      'Vina, Rani, Sinta, Tono, Umar',
      'Umar, Vina, Rani, Sinta, Tono',
    ],
    correct: 3,
    explanation:
      'Uji tiap opsi: A Tono terakhir (salah). B Tono pertama (salah). C Tono terakhir (salah). D: Rani tepat sebelum Sinta, Tono ke-4, Umar setelah Vina, Vina bukan pertama — semua terpenuhi. E Umar sebelum Vina (salah).',
  },
  {
    id: 'p2-tiu-10',
    category: 'TIU',
    subtopic: 'Penalaran Analitis',
    question:
      'Empat divisi (A, B, C, D) presentasi dalam empat sesi berurutan. A presentasi sebelum C. B presentasi tepat setelah D. Jika D sesi pertama, maka urutan presentasi adalah ...',
    options: ['D, B, A, C', 'D, A, B, C', 'D, B, C, A', 'A, D, B, C', 'D, A, C, B'],
    correct: 0,
    explanation:
      'D pertama dan B tepat setelah D, jadi D-B di sesi 1-2. Sisa A dan C dengan A sebelum C, jadi A sesi 3, C sesi 4. Urutan D, B, A, C.',
  },
  {
    id: 'p2-tiu-11',
    category: 'TIU',
    subtopic: 'Penalaran Analitis',
    question:
      'Di sebuah gudang, kotak merah di sebelah kiri kotak biru tetapi tidak bersebelahan. Kotak hijau tepat di antara kotak merah dan biru. Kotak kuning di ujung paling kanan. Jika ada tepat 5 kotak dan kotak ungu di ujung paling kiri, posisi kotak hijau adalah ...',
    options: [
      'Ke-2 dari kiri',
      'Ke-3 dari kiri',
      'Ke-4 dari kiri',
      'Ke-2 dari kanan',
      'Tidak dapat ditentukan',
    ],
    correct: 1,
    explanation:
      'Kotak ungu paling kiri (1), kuning paling kanan (5). Merah-hijau-biru berurutan menempati posisi 2-3-4, jadi kotak hijau posisi ke-3 dari kiri.',
  },
  {
    id: 'p2-tiu-12',
    category: 'TIU',
    subtopic: 'Penalaran Analitis',
    question:
      'Jadwal jaga loket Senin-Jumat diisi Rani, Sinta, Tono, Umar, Vina masing-masing satu hari. Tono jaga Rabu. Rani jaga sebelum Sinta. Umar jaga tepat setelah Tono. Vina jaga Jumat. Siapa yang jaga Senin?',
    options: ['Rani', 'Sinta', 'Umar', 'Vina', 'Tidak dapat ditentukan'],
    correct: 0,
    explanation:
      'Tono Rabu, Umar Kamis (tepat setelah Tono), Vina Jumat. Sisa Senin-Selasa untuk Rani dan Sinta, dengan Rani sebelum Sinta, jadi Rani Senin dan Sinta Selasa.',
  },
  {
    id: 'p2-tiu-13',
    category: 'TIU',
    subtopic: 'Berhitung',
    question: 'Hasil dari 4³ − √196 × 3 + 15% × 200 adalah ...',
    options: ['46', '49', '52', '55', '58'],
    correct: 2,
    explanation:
      '4³ = 64. √196 = 14, sehingga √196 × 3 = 42. 15% × 200 = 30. Jadi 64 − 42 + 30 = 52.',
  },
  {
    id: 'p2-tiu-14',
    category: 'TIU',
    subtopic: 'Berhitung',
    question: 'Nilai dari 2⅓ + ⅚ − ½ adalah ...',
    options: ['2⅙', '2⅓', '2½', '2⅔', '2⅚'],
    correct: 3,
    explanation:
      'Samakan penyebut menjadi 6: 2⅓ = 14/6, ⅚ = 5/6, dan ½ = 3/6. Jadi (14 + 5 − 3)/6 = 16/6 = 2⅔.',
  },
  {
    id: 'p2-tiu-15',
    category: 'TIU',
    subtopic: 'Berhitung',
    question: 'FPB dan KPK dari 36 dan 48 berturut-turut adalah ...',
    options: ['6 dan 144', '12 dan 144', '12 dan 96', '18 dan 144', '12 dan 288'],
    correct: 1,
    explanation: '36 = 2²×3², 48 = 2⁴×3. FPB = 2²×3 = 12. KPK = 2⁴×3² = 144.',
  },
  {
    id: 'p2-tiu-16',
    category: 'TIU',
    subtopic: 'Berhitung',
    question: 'Jika 3x − 7 = 2x + 9, maka nilai 4x − 15 adalah ...',
    options: ['41', '45', '53', '49', '57'],
    correct: 3,
    explanation: '3x − 7 = 2x + 9 → x = 16. Maka 4x − 15 = 64 − 15 = 49.',
  },
  {
    id: 'p2-tiu-17',
    category: 'TIU',
    subtopic: 'Deret Angka',
    question: 'Tentukan angka berikutnya: 2, 3, 7, 16, 32, ...',
    options: ['48', '52', '57', '63', '64'],
    correct: 2,
    explanation:
      'Selisihnya adalah bilangan kuadrat: +1, +4, +9, +16, berikutnya +25, jadi 32 + 25 = 57.',
  },
  {
    id: 'p2-tiu-18',
    category: 'TIU',
    subtopic: 'Deret Angka',
    question: 'Tentukan angka berikutnya: 2, 6, 12, 20, 30, ...',
    options: ['36', '40', '48', '44', '42'],
    correct: 4,
    explanation: 'Pola n(n+1): 1×2, 2×3, 3×4, 4×5, 5×6, berikutnya 6×7 = 42.',
  },
  {
    id: 'p2-tiu-19',
    category: 'TIU',
    subtopic: 'Deret Angka',
    question: 'Tentukan dua angka berikutnya: 5, 8, 13, 21, 34, ..., ...',
    options: ['55 dan 90', '54 dan 88', '55 dan 89', '53 dan 87', '56 dan 91'],
    correct: 2,
    explanation:
      'Setiap suku adalah jumlah dua suku sebelumnya (Fibonacci): 21+34=55, lalu 34+55=89.',
  },
  {
    id: 'p2-tiu-20',
    category: 'TIU',
    subtopic: 'Deret Angka',
    question: 'Tentukan angka berikutnya: 81, 27, 9, 3, ...',
    options: ['2', '0', '1', '1,5', '1/3'],
    correct: 2,
    explanation: 'Setiap suku dibagi 3: 81, 27, 9, 3, berikutnya 3 ÷ 3 = 1.',
  },
  {
    id: 'p2-tiu-21',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    question: 'P = 15% dari 240. Q = 12% dari 300. Hubungan yang benar adalah ...',
    options: ['P > Q', 'P < Q', 'Tidak dapat ditentukan', 'P = 2Q', 'P = Q'],
    correct: 4,
    explanation: 'P = 0,15 × 240 = 36. Q = 0,12 × 300 = 36. Jadi P = Q.',
  },
  {
    id: 'p2-tiu-22',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    question: 'P = 7/9. Q = 0,77. R = 76%. Urutan dari yang terbesar adalah ...',
    options: ['P > Q > R', 'Q > P > R', 'P > R > Q', 'R > Q > P', 'Q > R > P'],
    correct: 0,
    explanation: 'P = 7/9 ≈ 0,778. Q = 0,77. R = 0,76. Jadi P > Q > R.',
  },
  {
    id: 'p2-tiu-23',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    question: 'x adalah bilangan positif. P = x + 1/x. Q = 2. Hubungan yang benar adalah ...',
    options: ['P < Q selalu', 'P = Q selalu', 'P ≥ Q', 'P > Q selalu', 'Tidak dapat ditentukan'],
    correct: 2,
    explanation:
      'Untuk x > 0, x + 1/x ≥ 2 (AM-GM), dengan kesamaan saat x = 1. Jadi P ≥ Q, tidak selalu lebih besar.',
  },
  {
    id: 'p2-tiu-24',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    question:
      'Sebuah barang didiskon 25% lalu didiskon lagi 20% dari harga setelah diskon pertama (P = harga akhir sebagai persen harga awal). Q = 70%. Hubungan yang benar adalah ...',
    options: ['P > Q', 'P < Q', 'P = Q', 'P = 55%', 'Tidak dapat ditentukan'],
    correct: 1,
    explanation: 'Harga akhir = 100% × 0,75 × 0,8 = 60% dari harga awal. Jadi P = 60% < Q = 70%.',
  },
  {
    id: 'p2-tiu-25',
    category: 'TIU',
    subtopic: 'Soal Cerita',
    question:
      'Sebuah tangki diisi pipa A dalam 6 jam dan pipa B dalam 4 jam. Jika kedua pipa dibuka bersama, tangki penuh dalam ...',
    options: ['5 jam', '2 jam 30 menit', '2 jam 40 menit', '3 jam', '2 jam 24 menit'],
    correct: 4,
    explanation:
      'Laju gabungan = 1/6 + 1/4 = 5/12 tangki/jam. Waktu = 12/5 jam = 2,4 jam = 2 jam 24 menit.',
  },
  {
    id: 'p2-tiu-26',
    category: 'TIU',
    subtopic: 'Soal Cerita',
    question:
      'Harga sebuah laptop setelah diskon 25% adalah Rp6.000.000. Harga sebelum diskon adalah ...',
    options: ['Rp7.500.000', 'Rp7.800.000', 'Rp8.000.000', 'Rp8.250.000', 'Rp9.000.000'],
    correct: 2,
    explanation:
      'Harga setelah diskon = 75% harga awal. Harga awal = 6.000.000 ÷ 0,75 = Rp8.000.000.',
  },
  {
    id: 'p2-tiu-27',
    category: 'TIU',
    subtopic: 'Soal Cerita',
    question: 'Median dari data 15, 7, 20, 9, 12, 18, 9 adalah ...',
    options: ['9', '10,5', '12', '13', '15'],
    correct: 2,
    explanation:
      'Urutkan data: 7, 9, 9, 12, 15, 18, 20. Nilai tengah (data ke-4 dari 7 data) adalah 12, jadi mediannya 12.',
  },
  {
    id: 'p2-tiu-28',
    category: 'TIU',
    subtopic: 'Soal Cerita',
    question:
      'Sebuah mobil menempuh 240 km dengan 16 liter bensin. Jika harga bensin Rp10.000 per liter, biaya bensin untuk perjalanan 450 km adalah ...',
    options: ['Rp270.000', 'Rp280.000', 'Rp290.000', 'Rp300.000', 'Rp320.000'],
    correct: 3,
    explanation:
      'Konsumsi = 240/16 = 15 km/liter. Untuk 450 km perlu 30 liter. Biaya = 30 × Rp10.000 = Rp300.000.',
  },
  {
    id: 'p2-tiu-29',
    category: 'TIU',
    subtopic: 'Serial',
    question: 'Tentukan kelanjutan pola gambar berikut:',
    options: ['●●●○○○', '●●●●○○', '○○○●●●●', '●●●●●○○○', '●●●●○○○'],
    figure: {
      kind: 'sequence',
      label:
        'Deret kelompok: 1 lingkaran terisi; 2 terisi dan 1 kosong; 3 terisi dan 2 kosong; lalu tanda tanya',
      cells: [
        { shapes: [{ shape: 'circle', filled: true }] },
        { shapes: [{ shape: 'circle', filled: true, count: 2 }, { shape: 'circle' }] },
        {
          shapes: [
            { shape: 'circle', filled: true, count: 3 },
            { shape: 'circle', count: 2 },
          ],
        },
        '?',
      ],
      optionFigures: [
        {
          shapes: [
            { shape: 'circle', filled: true, count: 3 },
            { shape: 'circle', count: 3 },
          ],
        },
        {
          shapes: [
            { shape: 'circle', filled: true, count: 4 },
            { shape: 'circle', count: 2 },
          ],
        },
        {
          shapes: [
            { shape: 'circle', count: 3 },
            { shape: 'circle', filled: true, count: 4 },
          ],
        },
        {
          shapes: [
            { shape: 'circle', filled: true, count: 5 },
            { shape: 'circle', count: 3 },
          ],
        },
        {
          shapes: [
            { shape: 'circle', filled: true, count: 4 },
            { shape: 'circle', count: 3 },
          ],
        },
      ],
    },
    correct: 4,
    explanation:
      'Lingkaran terisi bertambah satu tiap kelompok (1, 2, 3, ...) dan lingkaran kosong selalu satu lebih sedikit (0, 1, 2, ...). Kelompok berikutnya berisi 4 lingkaran terisi dan 3 kosong: ●●●●○○○.',
  },
  {
    id: 'p2-tiu-30',
    category: 'TIU',
    subtopic: 'Serial',
    question: 'Tentukan huruf berikutnya dari deret berikut:',
    figure: {
      kind: 'sequence',
      label: 'Deret huruf: Z, X, U, Q, L, lalu tanda tanya',
      cells: [{ text: 'Z' }, { text: 'X' }, { text: 'U' }, { text: 'Q' }, { text: 'L' }, '?'],
    },
    options: ['G', 'H', 'F', 'E', 'I'],
    correct: 2,
    explanation:
      'Lompatan mundur bertambah satu: Z→X (−2), X→U (−3), U→Q (−4), Q→L (−5). Berikutnya −6 dari L (huruf ke-12) adalah huruf ke-6, yaitu F.',
  },
  {
    id: 'p2-tiu-31',
    category: 'TIU',
    subtopic: 'Serial',
    question: 'Tentukan kelanjutan pola gambar berikut:',
    options: [
      'Segitiga ke atas terisi',
      'Segitiga ke atas kosong',
      'Segitiga ke kanan terisi',
      'Segitiga ke bawah terisi',
      'Segitiga ke kiri kosong',
    ],
    figure: {
      kind: 'sequence',
      label:
        'Deret segitiga: ke atas terisi, ke kanan kosong, ke bawah terisi, ke kiri kosong, lalu tanda tanya',
      cells: [
        { shapes: [{ shape: 'triangle', filled: true, rotate: 0 }] },
        { shapes: [{ shape: 'triangle', rotate: 90 }] },
        { shapes: [{ shape: 'triangle', filled: true, rotate: 180 }] },
        { shapes: [{ shape: 'triangle', rotate: 270 }] },
        '?',
      ],
      optionFigures: [
        { shapes: [{ shape: 'triangle', filled: true, rotate: 0 }] },
        { shapes: [{ shape: 'triangle', rotate: 0 }] },
        { shapes: [{ shape: 'triangle', filled: true, rotate: 90 }] },
        { shapes: [{ shape: 'triangle', filled: true, rotate: 180 }] },
        { shapes: [{ shape: 'triangle', rotate: 270 }] },
      ],
    },
    correct: 0,
    explanation:
      'Segitiga berputar 90° searah jarum jam setiap langkah (atas → kanan → bawah → kiri → atas) dan arsirannya bergantian terisi, kosong, terisi, kosong. Berikutnya segitiga ke atas terisi.',
  },
  {
    id: 'p2-tiu-32',
    category: 'TIU',
    subtopic: 'Analogi',
    question: 'KARIKATUR : POTRET = ... : ...',
    options: [
      'PARODI : KARYA',
      'BIOGRAFI : TOKOH',
      'MONOLOG : AKTOR',
      'SKETSA : LUKISAN',
      'KLIPING : BERITA',
    ],
    correct: 0,
    explanation:
      'Hubungan kedua kata adalah versi tiruan yang dilebih-lebihkan secara jenaka atau satiris dari objek aslinya. Karikatur merupakan penggambaran dilebih-lebihkan dari sebuah potret, sebagaimana parodi merupakan tiruan jenaka atau satiris dari sebuah karya.',
  },
  {
    id: 'p2-tiu-33',
    category: 'TIU',
    subtopic: 'Analogi',
    question: 'HIPOTESIS : EKSPERIMEN = ... : ...',
    options: [
      'VONIS : PENGADILAN',
      'TEORI : BUKU',
      'SAKSI : INVESTIGASI',
      'DAKWAAN : PERSIDANGAN',
      'REGULASI : PEMERINTAH',
    ],
    correct: 3,
    explanation:
      'Hipotesis adalah pernyataan/dugaan sementara yang kebenarannya harus diuji melalui proses eksperimen. Analogi yang sejajar adalah dakwaan, yakni tuduhan/pernyataan awal yang kebenarannya harus diuji dan dibuktikan melalui proses persidangan. Vonis adalah hasil akhir pengadilan, bukan dugaan yang diuji; teori dan buku juga tidak berelasi dugaan–pengujian.',
  },
  {
    id: 'p2-tiu-34',
    category: 'TIU',
    subtopic: 'Penalaran Matriks',
    question:
      'Perhatikan pola matriks 3×3 berikut. Gambar yang tepat untuk menggantikan tanda tanya adalah ...',
    options: ['Tidak dapat ditentukan', '○', '◐', '●', '●○'],
    figure: {
      kind: 'matrix',
      label:
        'Matriks 3 kali 3 berisi lingkaran terisi dan lingkaran kosong berselang-seling, sel kanan bawah tanda tanya',
      cells: [
        { shapes: [{ shape: 'circle', filled: true }] },
        { shapes: [{ shape: 'circle' }] },
        { shapes: [{ shape: 'circle', filled: true }] },
        { shapes: [{ shape: 'circle' }] },
        { shapes: [{ shape: 'circle', filled: true }] },
        { shapes: [{ shape: 'circle' }] },
        { shapes: [{ shape: 'circle', filled: true }] },
        { shapes: [{ shape: 'circle' }] },
        '?',
      ],
      optionFigures: [
        null,
        { shapes: [{ shape: 'circle' }] },
        { shapes: [{ shape: 'circle', filled: 'half' }] },
        { shapes: [{ shape: 'circle', filled: true }] },
        { shapes: [{ shape: 'circle', filled: true }, { shape: 'circle' }] },
      ],
    },
    correct: 3,
    explanation:
      'Pola catur (checkerboard): ● dan ○ berselang-seling. Posisi (3,3) sewarna dengan (1,1) dan (1,3), yaitu ●.',
  },
  {
    id: 'p2-tiu-35',
    category: 'TIU',
    subtopic: 'Penalaran Matriks',
    question:
      'Perhatikan pola matriks 3×3 berikut. Angka yang tepat untuk menggantikan tanda tanya adalah ...',
    figure: {
      kind: 'matrix',
      label:
        'Matriks angka 3 kali 3: baris pertama 1 2 3, baris kedua 2 3 4, baris ketiga 3 4 tanda tanya',
      cells: [
        { text: '1' },
        { text: '2' },
        { text: '3' },
        { text: '2' },
        { text: '3' },
        { text: '4' },
        { text: '3' },
        { text: '4' },
        '?',
      ],
    },
    options: ['4', '5', '6', '7', '3'],
    correct: 1,
    explanation: 'Setiap baris dan kolom bertambah 1: baris ketiga 3, 4, berikutnya 5.',
  },
];
