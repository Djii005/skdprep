// Soal TIU tambahan (23 soal) agar bank mencapai 35 TIU sesuai komposisi SKD.
// Semua soal orisinal; jawaban telah diverifikasi ulang secara manual.
import type { Question } from '../types';

export const TIU_EXTRA: Question[] = [
  {
    id: 'tiu-13',
    category: 'TIU',
    subtopic: 'Silogisme',
    question:
      'Jika suatu instansi menerapkan sistem layanan terpadu secara penuh, maka waktu pengurusan izin di instansi tersebut kurang dari tiga hari. Jika waktu pengurusan izin di suatu instansi kurang dari tiga hari, maka seluruh petugas layanan di instansi tersebut memiliki sertifikasi literasi digital. Di Dinas Perizinan Kabupaten Maju, sebagian petugas layanan belum memiliki sertifikasi literasi digital. Simpulan yang paling tepat berdasarkan pernyataan tersebut adalah ....',
    options: [
      'Dinas Perizinan Kabupaten Maju sedang dalam proses penerapan sistem layanan terpadu.',
      'Tidak ada petugas layanan di Dinas Perizinan Kabupaten Maju yang memiliki sertifikasi literasi digital.',
      'Dinas Perizinan Kabupaten Maju tidak menerapkan sistem layanan terpadu secara penuh.',
      'Sebagian jenis izin di Dinas Perizinan Kabupaten Maju membutuhkan waktu pengurusan kurang dari tiga hari.',
      'Waktu pengurusan izin di Dinas Perizinan Kabupaten Maju pasti lebih dari tiga hari.',
    ],
    correct: 2,
    explanation:
      'Layanan terpadu penuh → izin <3 hari → seluruh petugas bersertifikasi. Sebagian petugas belum bersertifikasi, jadi dengan modus tollens instansi tidak menerapkan layanan terpadu secara penuh.',
  },
  {
    id: 'tiu-14',
    category: 'TIU',
    subtopic: 'Silogisme',
    question:
      'Semua pejabat fungsional yang diusulkan naik jenjang telah lulus uji kompetensi. Tidak ada pegawai yang sedang menjalani sanksi disiplin berat yang telah lulus uji kompetensi. Sebagian pegawai di Bagian Keuangan merupakan pejabat fungsional yang diusulkan naik jenjang. Simpulan yang pasti benar dari ketiga pernyataan tersebut adalah ....',
    options: [
      'Ada pegawai di Bagian Keuangan yang tidak sedang menjalani sanksi disiplin berat.',
      'Ada pegawai di Bagian Keuangan yang sedang menjalani sanksi disiplin berat.',
      'Tidak ada pegawai di Bagian Keuangan yang sedang menjalani sanksi disiplin berat.',
      'Semua pegawai yang tidak sedang menjalani sanksi disiplin berat telah lulus uji kompetensi.',
      'Semua pegawai yang telah lulus uji kompetensi diusulkan naik jenjang sebagai pejabat fungsional.',
    ],
    correct: 0,
    explanation:
      'Sebagian pegawai Bagian Keuangan diusulkan naik jenjang → mereka lulus uji kompetensi → mereka tidak sedang menjalani sanksi disiplin berat. Jadi ada pegawai Bagian Keuangan yang tidak menjalani sanksi tersebut.',
  },
  {
    id: 'tiu-15',
    category: 'TIU',
    subtopic: 'Silogisme',
    question:
      'Jika suatu unit kerja lolos evaluasi Zona Integritas pada suatu triwulan, maka tingkat kepuasan masyarakatnya berada di atas 85 atau tingkat penyelesaian aduannya mencapai 100% pada triwulan tersebut. Jika tingkat kepuasan masyarakat suatu unit kerja berada di atas 85 pada suatu triwulan, maka tidak ada antrean layanan yang melebihi standar waktu pada triwulan tersebut. Pada triwulan ini, di Unit Layanan Terpadu Y terdapat antrean layanan yang melebihi standar waktu dan tingkat penyelesaian aduannya hanya 92%. Simpulan yang tepat adalah ....',
    options: [
      'Tingkat kepuasan masyarakat Unit Layanan Terpadu Y berada di atas 85, namun tidak lolos evaluasi.',
      'Unit Layanan Terpadu Y tetap lolos evaluasi Zona Integritas jika aduan tersisa diselesaikan triwulan berikutnya.',
      'Tingkat kepuasan masyarakat Unit Layanan Terpadu Y tepat berada di angka 85 pada triwulan ini.',
      'Jika tingkat penyelesaian aduan Unit Layanan Terpadu Y mencapai 100% pada triwulan ini, maka unit tersebut pasti lolos evaluasi Zona Integritas.',
      'Unit Layanan Terpadu Y tidak lolos evaluasi Zona Integritas pada triwulan ini.',
    ],
    correct: 4,
    explanation:
      'Ada antrean melebihi standar → kepuasan tidak di atas 85 (modus tollens). Ditambah penyelesaian aduan hanya 92% (bukan 100%), kedua syarat lolos tidak terpenuhi, jadi unit tidak lolos evaluasi.',
  },
  {
    id: 'tiu-16',
    category: 'TIU',
    subtopic: 'Penalaran Induktif',
    question:
      'Selama enam bulan terakhir, pengelola angkutan bus kota mencatat tren operasional harian. Pada bulan-bulan dengan curah hujan tinggi, rata-rata keterlambatan armada meningkat sekitar 15% dan jumlah penumpang harian turun sekitar 10%. Sebaliknya, pada bulan yang relatif kering, ketepatan waktu meningkat dan jumlah penumpang cenderung stabil atau naik tipis. Selain itu, hasil survei singkat menunjukkan sebagian penumpang beralih ke moda transportasi lain ketika antrean di halte memanjang saat hujan. Simpulan yang paling tepat berdasarkan informasi tersebut adalah ....',
    options: [
      'Curah hujan tinggi merupakan satu-satunya faktor yang menyebabkan penurunan jumlah penumpang bus kota',
      'Seluruh penumpang bus kota selalu beralih ke kendaraan pribadi setiap kali terjadi hujan di kota tersebut',
      'Peningkatan curah hujan cenderung berkaitan dengan menurunnya ketepatan waktu dan jumlah penumpang bus kota',
      'Ketepatan waktu armada bus kota pada bulan kering pasti mencapai seratus persen tanpa kendala operasional',
      'Penurunan jumlah penumpang bus kota terutama disebabkan oleh kenaikan tarif yang tidak disosialisasikan',
    ],
    correct: 2,
    explanation:
      "Pola enam bulan menunjukkan hujan tinggi berkaitan dengan keterlambatan naik dan penumpang turun. Simpulan moderat dengan kata 'cenderung berkaitan' paling didukung data; opsi lain mutlak atau di luar teks.",
  },
  {
    id: 'tiu-17',
    category: 'TIU',
    subtopic: 'Penalaran Induktif',
    question:
      'Lima tim proyek di sebuah perusahaan teknologi menguji coba jadwal kerja hibrida selama satu kuartal. Empat tim melaporkan penyelesaian target lebih cepat dibanding kuartal sebelumnya disertai penurunan keluhan kelelahan pegawai. Namun, satu tim yang sebagian besar tugasnya menuntut pengoperasian perangkat keras secara langsung di laboratorium justru mengalami sedikit keterlambatan jadwal. Simpulan yang paling tepat berdasarkan hasil uji coba tersebut adalah ....',
    options: [
      'Jadwal kerja hibrida berpotensi mendukung pencapaian target, tetapi efektivitasnya bergantung pada karakteristik pekerjaan',
      'Semua tim di perusahaan teknologi pasti bekerja lebih lambat apabila diwajibkan hadir penuh di kantor setiap hari',
      'Penerapan jadwal kerja hibrida terbukti tidak efektif sehingga harus segera dihapuskan dari seluruh divisi perusahaan',
      'Tim yang bekerja di laboratorium selalu memiliki kinerja paling rendah dibanding tim lainnya pada setiap kuartal',
      'Penurunan kelelahan pegawai hanya dapat dicapai melalui kerja hibrida tanpa adanya pengawasan dari pimpinan',
    ],
    correct: 0,
    explanation:
      'Empat tim membaik dengan kerja hibrida, tetapi tim laboratorium justru terlambat. Jadi kerja hibrida berpotensi membantu, bergantung pada karakteristik pekerjaan.',
  },
  {
    id: 'tiu-18',
    category: 'TIU',
    subtopic: 'Penalaran Analitis',
    question:
      'Lima pegawai, yaitu Ardi, Bela, Candra, Dini, dan Eka, mendapat jadwal piket masing-masing tepat satu hari dari Senin hingga Jumat tanpa ada jadwal yang bertumpuk. Ketentuannya adalah sebagai berikut: (1) Candra piket tepat satu hari sebelum Bela; (2) Ardi piket dua hari setelah Dini sehingga terdapat tepat satu pegawai yang piket di antara mereka; (3) Eka piket lebih awal daripada Ardi; (4) Ardi tidak piket pada hari Jumat. Berdasarkan ketentuan tersebut, siapa yang mendapat jadwal piket pada hari Selasa?',
    options: ['Ardi', 'Bela', 'Candra', 'Dini', 'Eka'],
    correct: 4,
    explanation:
      'Pasangan (Dini, Ardi) berjarak dua hari dan Ardi bukan Jumat; hanya susunan Senin–Rabu yang menyisakan hari berurutan untuk (Candra, Bela) di Kamis–Jumat. Maka Eka piket Selasa.',
  },
  {
    id: 'tiu-19',
    category: 'TIU',
    subtopic: 'Penalaran Analitis',
    question:
      'Sebuah perpustakaan menata enam jenis buku berbeda pada rak bernomor 1 hingga 6 secara berjejer dari kiri ke kanan, dengan satu jenis buku pada setiap rak. Ketentuan penataannya adalah: (1) Rak buku Teknologi berada tepat di sebelah kiri rak buku Ekonomi; (2) Rak buku Sejarah berada tepat di sebelah kiri rak buku Filsafat; (3) Rak buku Komik berada di sebelah kanan rak buku Ekonomi dan tidak berada di rak nomor 6; (4) Rak buku Hukum berada di salah satu ujung, yaitu rak nomor 1 atau nomor 6; (5) Nomor rak buku Ekonomi lebih besar daripada nomor rak buku Filsafat. Jenis buku apakah yang diletakkan pada rak nomor 3?',
    options: ['Sejarah', 'Filsafat', 'Ekonomi', 'Teknologi', 'Komik'],
    correct: 3,
    explanation:
      'Blok [Sejarah–Filsafat] di kiri blok [Teknologi–Ekonomi] dan Komik di kanan Ekonomi tetapi bukan rak 6, sehingga Hukum di rak 6. Urutannya: Sejarah, Filsafat, Teknologi, Ekonomi, Komik, Hukum — rak 3 adalah Teknologi.',
  },
  {
    id: 'tiu-20',
    category: 'TIU',
    subtopic: 'Penalaran Analitis',
    question:
      'Enam orang peserta rapat, yaitu Intan, Joko, Kartika, Lukman, Maya, dan Nando, duduk melingkar mengelilingi meja bundar dengan posisi menghadap ke pusat meja. Ketentuan tempat duduk mereka adalah: (1) Intan duduk berhadapan dengan Lukman; (2) Joko duduk tepat di sebelah kanan Intan; (3) Maya tidak duduk bersebelahan dengan Intan maupun dengan Joko; (4) Nando duduk bersebelahan dengan Intan. Berdasarkan ketentuan tersebut, siapa yang duduk berhadapan dengan Kartika?',
    options: ['Intan', 'Nando', 'Maya', 'Joko', 'Lukman'],
    correct: 1,
    explanation:
      'Intan berhadapan Lukman dan Joko di kanan Intan. Maya tidak boleh bersebelahan dengan Intan maupun Joko sehingga menempati kursi di seberang Joko; Nando bersebelahan Intan di sisi lain, Kartika di sisa kursi. Kartika berhadapan dengan Nando.',
  },
  {
    id: 'tiu-21',
    category: 'TIU',
    subtopic: 'Berhitung',
    question: 'Hasil dari 5/8 × 480 + 35% × 400 - 1,25 × 120 adalah ...',
    options: ['260', '275', '290', '305', '320'],
    correct: 2,
    explanation:
      'Hitung setiap perkalian secara terpisah sesuai urutan operasi: 5/8 × 480 = 5 × 60 = 300; 35% × 400 = (35/100) × 400 = 140; 1,25 × 120 = (5/4) × 120 = 150. Lalu jumlahkan dan kurangkan: 300 + 140 - 150 = 440 - 150 = 290.',
  },
  {
    id: 'tiu-22',
    category: 'TIU',
    subtopic: 'Berhitung',
    question: 'Nilai dari (18² - 14²) ÷ √256 + ∛3375 adalah ...',
    options: ['23', '25', '27', '29', '31'],
    correct: 0,
    explanation:
      'Gunakan sifat selisih kuadrat: 18² - 14² = (18 - 14)(18 + 14) = 4 × 32 = 128. Diketahui √256 = 16 dan ∛3375 = 15 (karena 15³ = 3375). Maka: (128 ÷ 16) + 15 = 8 + 15 = 23.',
  },
  {
    id: 'tiu-23',
    category: 'TIU',
    subtopic: 'Berhitung',
    question:
      'Panitia bakti sosial menyiapkan 108 kantong beras, 144 botol minyak goreng, dan 180 bungkus mi instan. Semua barang akan dikemas ke dalam paket, setiap paket berisi komposisi yang sama dan semua barang habis terbagi. Jika dibagikan kepada sebanyak-banyaknya kepala keluarga (masing-masing menerima satu paket), berapakah total isi barang dalam satu paket?',
    options: ['9', '10', '11', '12', '15'],
    correct: 3,
    explanation:
      'Cari jumlah paket terbanyak dengan FPB dari 108, 144, dan 180. Faktorisasi prima: 108 = 2² × 3³, 144 = 2⁴ × 3², 180 = 2² × 3² × 5. Maka FPB = 2² × 3² = 36 paket. Isi per paket: beras = 108 ÷ 36 = 3, minyak goreng = 144 ÷ 36 = 4, dan mi instan = 180 ÷ 36 = 5. Total isi barang per paket = 3 + 4 + 5 = 12.',
  },
  {
    id: 'tiu-24',
    category: 'TIU',
    subtopic: 'Berhitung',
    question:
      'Rata-rata nilai ujian matematika 14 siswa adalah 78. Setelah nilai 2 siswa peserta ujian susulan digabungkan, rata-ratanya naik menjadi 80. Jika selisih nilai kedua siswa susulan tersebut adalah 6, berapakah nilai tertinggi dari keduanya?',
    options: ['89', '91', '93', '95', '97'],
    correct: 4,
    explanation:
      'Total nilai awal 14 siswa = 14 × 78 = 1092. Total nilai akhir 16 siswa = 16 × 80 = 1280. Jumlah nilai 2 siswa susulan = 1280 - 1092 = 188. Misalkan nilai kedua siswa adalah a dan b (a > b), maka a + b = 188 dan a - b = 6. Dengan menjumlahkan kedua persamaan diperoleh 2a = 194, sehingga a = 97 (dan b = 91). Jadi, nilai tertinggi adalah 97.',
  },
  {
    id: 'tiu-25',
    category: 'TIU',
    subtopic: 'Deret Angka',
    question: '5, 8, 15, 26, 41, 60, ...',
    options: ['79', '83', '85', '87', '91'],
    correct: 1,
    explanation:
      'Pola selisih bertingkat. Selisih tingkat pertama: 8 - 5 = 3, 15 - 8 = 7, 26 - 15 = 11, 41 - 26 = 15, 60 - 41 = 19. Selisih tingkat kedua selalu tetap yaitu +4 (7 - 3 = 4, 11 - 7 = 4, 15 - 11 = 4, 19 - 15 = 4). Maka selisih berikutnya adalah 19 + 4 = 23, sehingga suku selanjutnya adalah 60 + 23 = 83.',
  },
  {
    id: 'tiu-26',
    category: 'TIU',
    subtopic: 'Deret Angka',
    question: '2, 5, 12, 27, 58, ...',
    options: ['117', '119', '121', '123', '125'],
    correct: 2,
    explanation:
      'Pola kali-tambah dengan penambah naik 1 setiap langkah: 2 × 2 + 1 = 5; 5 × 2 + 2 = 12; 12 × 2 + 3 = 27; 27 × 2 + 4 = 58. Jadi, suku berikutnya adalah 58 × 2 + 5 = 116 + 5 = 121.',
  },
  {
    id: 'tiu-27',
    category: 'TIU',
    subtopic: 'Deret Angka',
    question: '5, 52, 10, 45, 20, 38, 40, 31, ..., ...',
    options: ['60 dan 24', '80 dan 26', '75 dan 25', '80 dan 24', '60 dan 23'],
    correct: 3,
    explanation:
      'Dua pola selang-seling. Suku ganjil (5, 10, 20, 40, ...) memiliki pola dikali 2, sehingga suku ke-9 adalah 40 × 2 = 80. Suku genap (52, 45, 38, 31, ...) memiliki pola dikurang 7, sehingga suku ke-10 adalah 31 - 7 = 24. Jadi, jawabannya adalah 80 dan 24.',
  },
  {
    id: 'tiu-28',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    question:
      'Perhatikan tiga kuantitas berikut:\nP = harga akhir sebuah printer seharga Rp400.000 setelah mendapat diskon bertingkat 20% kemudian 10%.\nQ = harga akhir sebuah printer seharga Rp400.000 setelah mendapat diskon tunggal 30%.\nR = harga akhir sebuah printer seharga Rp360.000 setelah mendapat diskon tunggal 20%.\nManakah hubungan yang benar antara P, Q, dan R?',
    options: ['P > Q > R', 'Q > P = R', 'P = R > Q', 'P > R > Q', 'P = Q = R'],
    correct: 2,
    explanation:
      'Hitung masing-masing kuantitas:\nP = 400.000 × (1 − 0,20) × (1 − 0,10) = 400.000 × 0,8 × 0,9 = 320.000 × 0,9 = Rp288.000.\nQ = 400.000 × (1 − 0,30) = 400.000 × 0,7 = Rp280.000.\nR = 360.000 × (1 − 0,20) = 360.000 × 0,8 = Rp288.000.\nPerbandingannya adalah 288.000 = 288.000 > 280.000, sehingga P = R > Q.',
  },
  {
    id: 'tiu-29',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    question:
      'Diketahui x dan y adalah dua bilangan bulat positif yang memenuhi persamaan 2x + y = 8.\nJika P = x × y dan Q = 7, manakah hubungan yang benar antara kuantitas P dan Q?',
    options: [
      'P > Q',
      'P < Q',
      'P = Q',
      'P = 2Q',
      'Informasi yang diberikan tidak cukup untuk menentukan hubungan antara P dan Q',
    ],
    correct: 4,
    explanation:
      'Uji pasangan bilangan bulat positif (x, y) yang memenuhi 2x + y = 8:\nKasus 1: x = 1 dan y = 6, maka 2(1) + 6 = 8. Nilai P = 1 × 6 = 6, sehingga P < Q (6 < 7).\nKasus 2: x = 2 dan y = 4, maka 2(2) + 4 = 8. Nilai P = 2 × 4 = 8, sehingga P > Q (8 > 7).\nKarena diperoleh dua hubungan berbeda (P < Q dan P > Q), hubungan antara P dan Q tidak dapat ditentukan secara tunggal.',
  },
  {
    id: 'tiu-30',
    category: 'TIU',
    subtopic: 'Soal Cerita',
    question:
      'Dinas Pekerjaan Umum menargetkan perbaikan sebuah jembatan desa selesai dalam waktu 24 hari dengan 15 pekerja. Setelah bekerja selama 8 hari, pekerjaan terpaksa dihentikan selama 4 hari akibat cuaca ekstrem. Agar perbaikan jembatan tetap selesai tepat waktu sesuai target awal, berapa banyak pekerja tambahan yang dibutuhkan?',
    options: ['3 pekerja', '4 pekerja', '5 pekerja', '6 pekerja', '20 pekerja'],
    correct: 2,
    explanation:
      'Total beban kerja = 24 hari × 15 pekerja = 360 orang-hari.\nPekerjaan yang sudah selesai = 8 hari × 15 pekerja = 120 orang-hari.\nSisa beban kerja = 360 − 120 = 240 orang-hari.\nSisa waktu = 24 − 8 − 4 = 12 hari.\nJumlah pekerja yang diperlukan = 240 ÷ 12 = 20 pekerja.\nTambahan pekerja = 20 − 15 = 5 pekerja.',
  },
  {
    id: 'tiu-31',
    category: 'TIU',
    subtopic: 'Soal Cerita',
    question:
      'Dua kantor cabang pemerintah terpisah jarak 210 km. Seorang kurir berangkat dari Kantor A menuju Kantor B pukul 08.00 dengan kecepatan rata-rata 60 km/jam. Setengah jam kemudian, kurir lain berangkat dari Kantor B menuju Kantor A melalui jalur yang sama dengan kecepatan rata-rata 75 km/jam. Pada pukul berapa kedua kurir tersebut berpapasan?',
    options: ['09.20', '09.30', '09.40', '09.50', '10.00'],
    correct: 3,
    explanation:
      'Dari pukul 08.00 sampai 08.30 (0,5 jam), kurir dari Kantor A telah menempuh jarak 60 × 0,5 = 30 km.\nSisa jarak pukul 08.30 = 210 − 30 = 180 km.\nKecepatan gabungan = 60 + 75 = 135 km/jam.\nWaktu hingga berpapasan setelah 08.30 = 180 ÷ 135 = 4/3 jam = 1 jam 20 menit.\nWaktu berpapasan = 08.30 + 1 jam 20 menit = 09.50.',
  },
  {
    id: 'tiu-32',
    category: 'TIU',
    subtopic: 'Serial',
    question: 'Tentukan suku berikutnya dari pola gambar berikut:',
    options: ['△△△△', '□□□□', '△△△', '△△△△△', '□□□'],
    figure: {
      kind: 'sequence',
      label:
        'Deret: 1 segitiga, 1 persegi, 2 segitiga, 2 persegi, 3 segitiga, 3 persegi, lalu tanda tanya',
      cells: [
        { shapes: [{ shape: 'triangle', count: 1 }] },
        { shapes: [{ shape: 'square', count: 1 }] },
        { shapes: [{ shape: 'triangle', count: 2 }] },
        { shapes: [{ shape: 'square', count: 2 }] },
        { shapes: [{ shape: 'triangle', count: 3 }] },
        { shapes: [{ shape: 'square', count: 3 }] },
        '?',
      ],
      optionFigures: [
        { shapes: [{ shape: 'triangle', count: 4 }] },
        { shapes: [{ shape: 'square', count: 4 }] },
        { shapes: [{ shape: 'triangle', count: 3 }] },
        { shapes: [{ shape: 'triangle', count: 5 }] },
        { shapes: [{ shape: 'square', count: 3 }] },
      ],
    },
    correct: 0,
    explanation:
      'Dua pola selang-seling: segitiga bertambah satu tiap kemunculan (△, △△, △△△, ...) dan persegi juga (□, □□, □□□). Setelah □□□ giliran segitiga dengan 4 buah: △△△△.',
  },
  {
    id: 'tiu-33',
    category: 'TIU',
    subtopic: 'Serial',
    question: 'Tentukan huruf berikutnya dari deret berikut:',
    figure: {
      kind: 'sequence',
      label: 'Deret huruf: B, D, G, K, P, lalu tanda tanya',
      cells: [{ text: 'B' }, { text: 'D' }, { text: 'G' }, { text: 'K' }, { text: 'P' }, '?'],
    },
    options: ['U', 'V', 'W', 'T', 'X'],
    correct: 1,
    explanation:
      'Lompatan huruf bertambah satu: B→D (+2), D→G (+3), G→K (+4), K→P (+5). Berikutnya +6 dari P (huruf ke-16) adalah huruf ke-22, yaitu V.',
  },
  {
    id: 'tiu-34',
    category: 'TIU',
    subtopic: 'Serial',
    question: 'Tentukan suku berikutnya dari pola gambar berikut:',
    options: ['☆☆☆☆☆', '★★★★', '☆☆☆☆', '★★★★★★', '★★★★★'],
    figure: {
      kind: 'sequence',
      label:
        'Deret: 1 bintang terisi, 2 bintang kosong, 3 bintang terisi, 4 bintang kosong, lalu tanda tanya',
      cells: [
        { shapes: [{ shape: 'star', filled: true, count: 1 }] },
        { shapes: [{ shape: 'star', count: 2 }] },
        { shapes: [{ shape: 'star', filled: true, count: 3 }] },
        { shapes: [{ shape: 'star', count: 4 }] },
        '?',
      ],
      optionFigures: [
        { shapes: [{ shape: 'star', count: 5 }] },
        { shapes: [{ shape: 'star', filled: true, count: 4 }] },
        { shapes: [{ shape: 'star', count: 4 }] },
        { shapes: [{ shape: 'star', filled: true, count: 6 }] },
        { shapes: [{ shape: 'star', filled: true, count: 5 }] },
      ],
    },
    correct: 4,
    explanation:
      'Jumlah bintang naik 1, 2, 3, 4, ... dan jenisnya bergantian terisi (★) dan kosong (☆). Suku kelima berisi 5 bintang terisi: ★★★★★.',
  },
  {
    id: 'tiu-35',
    category: 'TIU',
    subtopic: 'Analogi',
    question:
      'Perhatikan analogi gambar berikut. Gambar yang tepat untuk menggantikan tanda tanya adalah ...',
    options: ['□□', '■■■', '□□□', '□□□□', '■■'],
    figure: {
      kind: 'analogy',
      label:
        'Analogi: 2 lingkaran terisi berbanding 3 lingkaran kosong, sama dengan 2 persegi terisi berbanding tanda tanya',
      cells: [
        { shapes: [{ shape: 'circle', filled: true, count: 2 }] },
        { shapes: [{ shape: 'circle', count: 3 }] },
        { shapes: [{ shape: 'square', filled: true, count: 2 }] },
        '?',
      ],
      optionFigures: [
        { shapes: [{ shape: 'square', count: 2 }] },
        { shapes: [{ shape: 'square', filled: true, count: 3 }] },
        { shapes: [{ shape: 'square', count: 3 }] },
        { shapes: [{ shape: 'square', count: 4 }] },
        { shapes: [{ shape: 'square', filled: true, count: 2 }] },
      ],
    },
    correct: 2,
    explanation:
      'Hubungannya: bentuk yang sama berubah dari terisi menjadi kosong dan jumlahnya bertambah satu (2 ● menjadi 3 ○). Maka 2 ■ menjadi 3 □.',
  },
];
