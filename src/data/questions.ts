// Bank soal orisinal 110 soal format SKD penuh: 30 TWK, 35 TIU, 45 TKP,
// mencakup 21 subtopik resmi KepmenPANRB 674/2026.
// TWK/TIU memakai `correct` (index jawaban benar), TKP memakai `scores` (poin 1-5 per opsi).
// Soal tambahan per kategori ada di extra-twk.ts / extra-tiu.ts / extra-tkp.ts.
import type { Question } from '../types';
import { TKP_EXTRA } from './extra-tkp';
import { TIU_EXTRA } from './extra-tiu';
import { TWK_EXTRA } from './extra-twk';
import { PAKET2_TIU } from './paket2-tiu';
import { PAKET2_TKP } from './paket2-tkp';
import { PAKET2_TWK } from './paket2-twk';
import { PAKET3_TIU } from './paket3-tiu';
import { PAKET3_TKP } from './paket3-tkp';
import { PAKET3_TWK } from './paket3-twk';
import { PAKET4_TIU } from './paket4-tiu';
import { PAKET4_TKP } from './paket4-tkp';
import { PAKET4_TWK } from './paket4-twk';
import { PAKET5_TIU } from './paket5-tiu';
import { PAKET5_TKP } from './paket5-tkp';
import { PAKET5_TWK } from './paket5-twk';

const BASE_QUESTION_BANK: Question[] = [
  // --- TWK (8 Soal) ---
  {
    id: 'twk-1',
    category: 'TWK',
    subtopic: 'Nasionalisme',
    question:
      'Di era keterbukaan informasi global, maraknya budaya populer asing membuat sebagian generasi muda mulai meninggalkan kesenian daerah. Wujud nasionalisme yang paling relevan bagi seorang ASN muda adalah...',
    options: [
      'Menolak seluruh bentuk budaya dan teknologi yang berasal dari luar negeri serta melarang masyarakat mengaksesnya dalam kehidupan sehari-hari.',
      'Mengemas dan mempromosikan budaya lokal melalui media digital secara kreatif tanpa menutup diri dari kemajuan global.',
      'Mewajibkan seluruh masyarakat hanya mengenakan pakaian adat setiap hari.',
      'Menganggap budaya daerah sendiri lebih unggul dibanding budaya bangsa lain.',
      'Membiarkan budaya lokal punah karena dianggap sudah tidak mengikuti zaman.',
    ],
    correct: 1,
    explanation:
      'Nasionalisme modern bersifat konstruktif dan adaptif: melestarikan identitas nasional dengan memanfaatkan teknologi global tanpa jatuh pada sikap chauvinisme atau anti-asing.',
  },
  {
    id: 'twk-2',
    category: 'TWK',
    subtopic: 'Integritas',
    question:
      'Setelah Anda menyelesaikan pemrosesan izin usaha seorang pengusaha secara tepat waktu sesuai SOP, ia mengirimkan parsel senilai Rp1.200.000 ke rumah Anda sebagai ucapan terima kasih. Sikap paling berintegritas adalah...',
    options: [
      'Menerimanya karena diberikan setelah layanan selesai, tidak memengaruhi keputusan, dan dianggap sekadar tanda terima kasih pribadi dari pengusaha.',
      'Membagikannya kepada seluruh rekan kerja agar tidak dinikmati sendiri.',
      'Menolak secara sopan dan menjelaskan kode etik ASN; bila terlanjur diterima, melapor ke UPG paling lambat 10 hari kerja atau KPK paling lambat 30 hari kerja.',
      'Menyimpannya di gudang kantor tanpa mencatat atau melaporkannya.',
      'Mengembalikan sebagian nilainya agar pengusaha tidak merasa tersinggung.',
    ],
    correct: 2,
    explanation:
      'Hadiah yang berkaitan dengan jabatan merupakan gratifikasi. Langkah berintegritas adalah menolak secara sopan dan menjelaskan kode etik ASN, atau jika terlanjur diterima, melaporkannya ke UPG paling lambat 10 hari kerja atau langsung ke KPK paling lambat 30 hari kerja.',
  },
  {
    id: 'twk-3',
    category: 'TWK',
    subtopic: 'Integritas',
    question:
      'Seorang pejabat pengadaan mengetahui rekan dekatnya mengikuti tender dengan kualitas baik namun harga sedikit lebih tinggi, sementara peserta lain menawarkan harga terendah dengan rekam jejak buruk. Keputusan terbaik yang berintegritas adalah...',
    options: [
      'Langsung memenangkan rekan dekatnya demi menjaga kualitas proyek.',
      'Memilih harga terendah saja meski kualitasnya diragukan.',
      'Menyatakan benturan kepentingan, tidak ikut menilai, dan memastikan panitia lain mengevaluasi secara objektif dan transparan sesuai dokumen tender.',
      'Membatalkan tender secara diam-diam lalu melakukan penunjukan langsung kepada peserta yang dianggap paling mudah diajak bekerja sama.',
      'Memberi bocoran spesifikasi baru kepada rekan dekatnya.',
    ],
    correct: 2,
    explanation:
      'Pejabat yang rekan dekatnya mengikuti tender wajib menyatakan benturan kepentingan dan tidak ikut menilai; evaluasi objektif dan transparan dilakukan panitia lain sesuai dokumen tender.',
  },
  {
    id: 'twk-4',
    category: 'TWK',
    subtopic: 'Bela Negara',
    question:
      'Ancaman kedaulatan saat ini tidak hanya bersifat militer, tetapi juga disinformasi yang memecah persatuan. Wujud bela negara paling tepat bagi ASN analis data menghadapi disinformasi adalah...',
    options: [
      'Mengikuti latihan fisik militer setiap akhir pekan.',
      'Mengabaikan isu keamanan siber dan disinformasi karena keduanya merupakan tugas eksklusif TNI/Polri serta instansi keamanan lainnya.',
      'Memverifikasi informasi dari sumber resmi, tidak meneruskan kabar yang belum jelas, dan membantu meluruskan hoaks dengan data yang benar.',
      'Mengunggah data internal kantor ke forum publik agar diawasi masyarakat.',
      'Menutup seluruh layanan daring dan kembali ke arsip manual.',
    ],
    correct: 2,
    explanation:
      'Menurut UU No. 23/2019, pengabdian sesuai profesi adalah bentuk bela negara. Memverifikasi dan meluruskan disinformasi menjaga persatuan dan ketahanan informasi bangsa.',
  },
  {
    id: 'twk-5',
    category: 'TWK',
    subtopic: 'Empat Konsensus Kebangsaan',
    question:
      'Pemerintah membangun jaringan logistik dan subsidi distribusi di wilayah 3T guna menekan disparitas harga kebutuhan pokok antarwilayah. Kebijakan ini paling utama mencerminkan pengamalan Pancasila sila ke-...',
    options: [
      'Sila ke-1 (Ketuhanan Yang Maha Esa)',
      'Sila ke-2 (Kemanusiaan yang Adil dan Beradab)',
      'Sila ke-3 (Persatuan Indonesia)',
      'Sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan)',
      'Sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia)',
    ],
    correct: 4,
    explanation:
      'Pemerataan akses infrastruktur dan kesejahteraan ekonomi untuk mengurangi kesenjangan antarwilayah adalah wujud konkret Sila ke-5.',
  },
  {
    id: 'twk-6',
    category: 'TWK',
    subtopic: 'Empat Konsensus Kebangsaan',
    question:
      'Berdasarkan UUD 1945 hasil amandemen, bunyi Pasal 1 Ayat (2) yang tepat mengenai kedaulatan adalah...',
    options: [
      'Kedaulatan berada di tangan MPR dan dilaksanakan sepenuhnya oleh Presiden.',
      'Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar.',
      'Kedaulatan berada di tangan rakyat dan dilaksanakan sepenuhnya oleh MPR melalui sidang umum.',
      'Kedaulatan berada di tangan DPR selaku wakil rakyat.',
      'Kedaulatan berada di tangan negara berdasarkan hukum mutlak.',
    ],
    correct: 1,
    explanation:
      'Pasal 1 Ayat (2) UUD 1945 menegaskan: "Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar."',
  },
  {
    id: 'twk-7',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia',
    question: 'Manakah kalimat berikut ini yang memenuhi kaidah kalimat efektif dan EYD V?',
    options: [
      'Para hadirin sekalian dimohon untuk segera berdiri.',
      'Rapat koordinasi itu membahas tentang peningkatan kualitas layanan.',
      'Meskipun hujan turun deras, peserta tetap hadir tepat waktu.',
      'Bagi pegawai yang terlambat tidak diperbolehkan masuk ruangan.',
      'Atas perhatiannya kami ucapkan banyak-banyak terima kasih.',
    ],
    correct: 2,
    explanation:
      'Opsi C efektif dan logis. Opsi A pleonasme, B kata "tentang" tidak perlu setelah "membahas", D kata "Bagi" menghilangkan subjek, dan E kata "-nya" rancu serta pleonasme.',
  },
  {
    id: 'twk-8',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia',
    question:
      'Bacalah kutipan: "Digitalisasi birokrasi bukan sekadar memindahkan berkas kertas ke layar komputer, melainkan menuntut perubahan pola pikir aparatur agar lebih terbuka terhadap kolaborasi data. Tanpa kesiapan SDM, investasi teknologi mahal tidak akan berdampak optimal." Ide pokok kutipan tersebut adalah...',
    options: [
      'Berkas kertas sudah harus dimusnahkan sepenuhnya.',
      'Investasi teknologi pemerintah selalu menghabiskan anggaran besar tanpa manfaat nyata.',
      'Digitalisasi birokrasi menuntut perubahan pola pikir dan kesiapan SDM.',
      'Masyarakat menolak layanan berbasis komputer.',
      'Kolaborasi data hanya dapat dilakukan di tingkat pusat.',
    ],
    correct: 2,
    explanation:
      'Gagasan utama paragraf terletak pada penekanan bahwa keberhasilan digitalisasi bergantung pada kesiapan SDM dan perubahan pola pikir.',
  },

  // --- TIU (12 Soal termasuk 2 SVG Matriks 3×3) ---
  {
    id: 'tiu-1',
    category: 'TIU',
    subtopic: 'Analogi',
    question: 'ARUS : AMPERE = ... : ...',
    options: [
      'Suhu : Termometer',
      'Gaya : Newton',
      'Panjang : Penggaris',
      'Waktu : Jam Tangan',
      'Massa : Timbangan',
    ],
    correct: 1,
    explanation: 'Hubungan Besaran : Satuan SI. Arus satuannya Ampere, Gaya satuannya Newton.',
  },
  {
    id: 'tiu-2',
    category: 'TIU',
    subtopic: 'Penalaran Induktif',
    question:
      'Data evaluasi pada 4 kantor layanan menunjukkan: Kantor A, B, dan C yang menerapkan antrean daring mengalami penurunan keluhan warga rata-rata 38%, sedangkan Kantor D yang masih manual mencatat keluhan tetap tinggi. Simpulan induktif paling tepat adalah...',
    options: [
      'Seluruh kantor layanan di Indonesia telah menggunakan antrean daring.',
      'Penerapan antrean daring cenderung efektif menurunkan keluhan warga.',
      'Antrean daring pasti menghilangkan 100% keluhan masyarakat.',
      'Keluhan warga semata-mata disebabkan oleh antrean manual.',
      'Kantor D tidak akan mampu memberikan pelayanan apa pun.',
    ],
    correct: 1,
    explanation:
      'Penalaran induktif menarik kecenderungan moderat dari data sampel tanpa membuat klaim mutlak di luar fakta.',
  },
  {
    id: 'tiu-3',
    category: 'TIU',
    subtopic: 'Penalaran Induktif',
    question:
      'Dalam tiga tahun terakhir, setiap kali curah hujan bulanan di Kota X melampaui 300 mm, debit sungai utama naik di atas batas siaga dalam 48 jam. Bulan ini diprediksi turun hujan 345 mm. Simpulan paling didukung data adalah...',
    options: [
      'Seluruh Kota X dipastikan tenggelam bulan ini.',
      'Terdapat kemungkinan besar debit sungai utama naik di atas batas siaga.',
      'Sungai utama tidak pernah meluap pada tahun sebelumnya.',
      'Curah hujan 345 mm adalah rekor tertinggi sepanjang masa.',
      'Mitigasi bencana tidak diperlukan karena hujan sudah biasa.',
    ],
    correct: 1,
    explanation:
      'Berdasarkan pola historis 3 tahun terakhir, curah hujan >300 mm diikuti peningkatan debit sungai di atas batas siaga.',
  },
  {
    id: 'tiu-4',
    category: 'TIU',
    subtopic: 'Silogisme',
    question:
      'Premis 1: Semua peserta yang lulus SKD memiliki skor di atas nilai ambang batas.\nPremis 2: Sebagian peserta ruang B tidak memiliki skor di atas nilai ambang batas.\nKesimpulan yang sah adalah...',
    options: [
      'Semua peserta ruang B tidak lulus SKD.',
      'Sebagian peserta ruang B tidak lulus SKD.',
      'Sebagian peserta ruang B pasti lulus SKD.',
      'Sebagian peserta ruang B berada di atas ambang batas.',
      'Semua peserta ruang B berada di atas ambang batas.',
    ],
    correct: 1,
    explanation:
      'Kontraposisi Premis 1: Jika tidak di atas ambang batas → tidak lulus SKD. Digabung Premis 2, maka sebagian peserta ruang B tidak lulus SKD.',
  },
  {
    id: 'tiu-5',
    category: 'TIU',
    subtopic: 'Penalaran Analitis',
    question:
      'Lima peserta—Andi, Budi, Citra, Dina, dan Eka—mengantre loket. Citra tepat di depan Budi. Eka paling belakang. Dina tepat di depan Andi, dan Andi tepat di depan Citra. Siapa yang berada di urutan pertama?',
    options: ['Andi', 'Budi', 'Citra', 'Dina', 'Eka'],
    correct: 3,
    explanation:
      'Susunan dari depan ke belakang: Dina (1) - Andi (2) - Citra (3) - Budi (4) - Eka (5). Jadi urutan pertama adalah Dina.',
  },
  {
    id: 'tiu-6',
    category: 'TIU',
    subtopic: 'Deret Angka',
    question: 'Tentukan dua angka berikutnya: 4, 7, 12, 19, 28, ..., ...',
    options: ['37, 48', '39, 52', '38, 50', '40, 54', '36, 47'],
    correct: 1,
    explanation:
      'Selisih berpola bilangan ganjil: +3, +5, +7, +9. Maka selanjutnya +11 (28+11=39) dan +13 (39+13=52).',
  },
  {
    id: 'tiu-7',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    question:
      'Diketahui P = 1/4 × 240, Q = 30% × 200, dan R = 2^6 − 4. Hubungan P, Q, dan R yang benar adalah...',
    options: ['P > Q > R', 'P < Q < R', 'P = Q = R', 'P = Q < R', 'Q < P = R'],
    correct: 2,
    explanation: 'P = 60, Q = 60, R = 64 − 4 = 60. Maka P = Q = R.',
  },
  {
    id: 'tiu-8',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    question:
      'Jika x adalah bilangan bulat dengan 2 < x < 5, serta P = 2x + 3 dan Q = x^2, hubungan P dan Q adalah...',
    options: ['P > Q', 'P < Q', 'P = Q', '2P = Q', 'Hubungan tidak dapat ditentukan'],
    correct: 4,
    explanation:
      'Untuk x = 3: P = 9, Q = 9 (P = Q). Untuk x = 4: P = 11, Q = 16 (P < Q). Karena menghasilkan dua hubungan berbeda, tidak dapat ditentukan.',
  },
  {
    id: 'tiu-9',
    category: 'TIU',
    subtopic: 'Soal Cerita',
    question:
      'Proyek jalan dapat selesai oleh 12 pekerja dalam 20 hari. Jika dipercepat agar selesai dalam 15 hari, berapa tambahan pekerja yang diperlukan?',
    options: ['3 pekerja', '4 pekerja', '5 pekerja', '6 pekerja', '16 pekerja'],
    correct: 1,
    explanation:
      'Beban kerja = 12 × 20 = 240 hari-pekerja. Untuk 15 hari butuh 240/15 = 16 pekerja. Tambahan = 16 − 12 = 4 pekerja.',
  },
  {
    id: 'tiu-10',
    category: 'TIU',
    subtopic: 'Soal Cerita',
    question:
      'Rina berangkat pukul 07.00 dengan kecepatan rata-rata 60 km/jam menempuh jarak 150 km. Ia beristirahat 15 menit di perjalanan. Pukul berapa ia tiba?',
    options: ['09.15', '09.30', '09.45', '10.00', '10.15'],
    correct: 2,
    explanation:
      'Waktu tempuh = 150 / 60 = 2 jam 30 menit. Ditambah istirahat 15 menit = 2 jam 45 menit. Tiba pukul 09.45.',
  },
  {
    id: 'tiu-11',
    category: 'TIU',
    subtopic: 'Penalaran Matriks',
    question: 'Amati pola pada grid 3×3 berikut. Opsi mana yang paling tepat mengisi tanda "?"',
    matrix: [
      { type: 'dots', count: 1, filled: true },
      { type: 'dots', count: 2, filled: true },
      { type: 'dots', count: 3, filled: true },
      { type: 'dots', count: 2, filled: false },
      { type: 'dots', count: 2, filled: false },
      { type: 'dots', count: 4, filled: false },
      { type: 'dots', count: 2, filled: true },
      { type: 'dots', count: 3, filled: true },
      '?',
    ],
    options: [
      '4 titik berisi (hitam)',
      '5 titik berisi (hitam)',
      '5 titik kosong (putih)',
      '6 titik berisi (hitam)',
      '3 titik kosong (putih)',
    ],
    correct: 1,
    explanation:
      'Pola baris: Jumlah titik Kolom 1 + Kolom 2 = Kolom 3 dengan jenis arsiran tetap. Baris 1: 1+2=3 (hitam). Baris 2: 2+2=4 (putih). Baris 3: 2+3=5 titik berisi (hitam).',
  },
  {
    id: 'tiu-12',
    category: 'TIU',
    subtopic: 'Penalaran Matriks',
    question: 'Amati pola panah pada grid 3×3 berikut. Manakah pengganti tanda "?"',
    matrix: [
      { type: 'arrow', angle: 0, bars: 0 },
      { type: 'arrow', angle: 45, bars: 1 },
      { type: 'arrow', angle: 90, bars: 2 },
      { type: 'arrow', angle: 90, bars: 0 },
      { type: 'arrow', angle: 135, bars: 1 },
      { type: 'arrow', angle: 180, bars: 2 },
      { type: 'arrow', angle: 180, bars: 0 },
      { type: 'arrow', angle: 225, bars: 1 },
      '?',
    ],
    options: [
      'Panah menghadap 270° (kiri) dengan 2 garis batang',
      'Panah menghadap 270° (kiri) dengan 1 garis batang',
      'Panah menghadap 315° dengan 2 garis batang',
      'Panah menghadap 180° (bawah) dengan 2 garis batang',
      'Panah menghadap 90° (kanan) dengan 0 garis batang',
    ],
    correct: 0,
    explanation:
      'Setiap berpindah ke kanan pada baris yang sama, panah berputar +45° searah jarum jam dan garis batang bertambah +1 (0 → 1 → 2). Dari 225° (+45° = 270°/kiri) dengan 2 garis batang.',
  },

  // --- TKP (6 Soal, Skor 1–5) ---
  {
    id: 'tkp-1',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Menjelang jam layanan tutup, seorang lansia datang dengan berkas fotokopi yang kurang satu lembar untuk keperluan berobat anaknya besok pagi. Tindakan Anda adalah...',
    options: [
      'Memintanya kembali besok pagi-pagi sekali dan mengambil nomor antrean baru karena jam layanan sudah hampir selesai dan petugas akan segera menutup loket.',
      'Menolak berkas dengan tegas karena SOP mewajibkan kelengkapan penuh.',
      'Menerima sementara berkasnya, mencatat kekurangan fotokopinya, dan memintanya menunggu tanpa memberi penjelasan pasti kapan selesai diproses.',
      'Menyapa ramah, membantu fotokopi jika fasilitas tersedia, dan memproses berkas hingga tuntas sesuai SOP.',
      'Mengarahkannya ke loket pengaduan saja.',
    ],
    scores: [2, 3, 4, 5, 1],
    explanation:
      'Opsi D (poin 5) mengutamakan empati, komunikasi ramah, dan solusi nyata tanpa melanggar prosedur.',
  },
  {
    id: 'tkp-2',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Instansi menerapkan sistem pelaporan berbasis cloud baru. Beberapa rekan senior kesulitan beradaptasi. Sebagai pegawai yang lebih akrab dengan teknologi, sikap Anda adalah...',
    options: [
      'Membiarkan mereka belajar sendiri karena merupakan tanggung jawab individu.',
      'Mengusulkan agar kembali ke formulir kertas selamanya.',
      'Ikut mengeluh di grup kantor bahwa sistem baru rumit.',
      'Mengajari mereka secara sabar dengan sesi panduan singkat dan ringkasan langkah praktis.',
      'Mengambil alih pekerjaan pelaporan mereka seluruhnya agar laporan tetap terkirim tepat waktu.',
    ],
    scores: [3, 1, 2, 5, 4],
    explanation:
      'Opsi D (poin 5) menunjukkan adaptasi TIK yang kolaboratif dan memberdayakan seluruh tim.',
  },
  {
    id: 'tkp-3',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Anda menerima email yang mengatasnamakan admin pusat meminta memasukkan kata sandi akun dinas melalui tautan pembaruan. Tindakan Anda adalah...',
    options: [
      'Segera mengisi data agar akun tidak terblokir.',
      'Meneruskan tautan ke grup kerja agar rekan lain ikut memperbarui kata sandi sebelum akun mereka terblokir.',
      'Tidak mengklik tautan, memverifikasi alamat pengirim, dan melaporkannya ke tim IT/keamanan siber.',
      'Membalas email menanyakan kata sandi mana yang diminta.',
      'Menghapus email tanpa memberi tahu siapa pun.',
    ],
    scores: [2, 1, 5, 3, 4],
    explanation:
      'Opsi C (poin 5) adalah prosedur keamanan siber terbaik menghadapi indikasi phishing.',
  },
  {
    id: 'tkp-4',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Terjadi perbedaan pendapat tajam antara divisi Anda dan divisi lain mengenai pembagian tugas proyek lintas unit sehingga progres melambat. Sikap Anda adalah...',
    options: [
      'Mempertahankan pendapat divisi sendiri dalam setiap rapat koordinasi agar terlihat dominan dan tidak dianggap mengalah oleh divisi lain.',
      'Mengusulkan rapat koordinasi terbuka untuk menyepakati pembagian tugas berbasis target proyek bersama.',
      'Diam dan menunggu instruksi tertulis pimpinan puncak.',
      'Mengerjakan bagian divisi sendiri sesuai jadwal internal tanpa peduli keterlambatan atau kebutuhan koordinasi dari divisi lain.',
      'Melaporkan divisi lain ke pimpinan karena dianggap menghambat.',
    ],
    scores: [2, 5, 3, 4, 1],
    explanation: 'Opsi B (poin 5) membangun kolaborasi efektif dan fokus pada win-win solution.',
  },
  {
    id: 'tkp-5',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Menjelang batas waktu laporan tahunan, komputer kantor mengalami gangguan teknis sementara Anda memiliki janji acara keluarga malam ini. Langkah Anda adalah...',
    options: [
      'Menyalahkan tim IT karena perangkat tidak dirawat.',
      'Mengirim laporan apa adanya meski data belum lengkap, dengan catatan kekurangan akan menyusul setelah acara keluarga selesai malam ini.',
      'Memulihkan data di perangkat cadangan, mengabari keluarga untuk menyusul/menunda, dan menuntaskan laporan secara akurat.',
      'Langsung pulang tepat waktu karena acara keluarga lebih penting.',
      'Meminta rekan kerja mengambil alih seluruh laporan.',
    ],
    scores: [1, 2, 5, 3, 4],
    explanation:
      'Opsi C (poin 5) mencerminkan tanggung jawab, ketenangan mencari solusi, dan orientasi mutu kerja.',
  },
  {
    id: 'tkp-6',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Di grup percakapan kerja informal, seorang anggota membagikan berita provokatif yang menyudutkan kelompok agama tertentu. Sikap Anda adalah...',
    options: [
      'Ikut menyebarkan karena dikirim oleh rekan senior.',
      'Keluar grup diam-diam tanpa mengatakan apa pun.',
      'Berdebat kasar di grup untuk mempermalukan pengirim di hadapan anggota lain agar ia kapok dan menghapus unggahan provokatif tersebut.',
      'Mengingatkan dengan sopan agar tidak menyebar info belum terverifikasi dan menjaga kerukunan, serta melapor melalui jalur resmi bila berlanjut.',
      'Mengabaikan karena dianggap candaan biasa.',
    ],
    scores: [1, 3, 4, 5, 2],
    explanation:
      'Opsi D (poin 5) tegas menolak intoleransi/hoaks secara santun sekaligus menempuh jalur pelaporan resmi jika diperlukan.',
  },
];

export const PAKET1: Question[] = [...BASE_QUESTION_BANK, ...TWK_EXTRA, ...TIU_EXTRA, ...TKP_EXTRA];

export const PAKET2: Question[] = [...PAKET2_TWK, ...PAKET2_TIU, ...PAKET2_TKP];

export const PAKET3: Question[] = [...PAKET3_TWK, ...PAKET3_TIU, ...PAKET3_TKP];

export const PAKET4: Question[] = [...PAKET4_TWK, ...PAKET4_TIU, ...PAKET4_TKP];

export const PAKET5: Question[] = [...PAKET5_TWK, ...PAKET5_TIU, ...PAKET5_TKP];

/** Seluruh bank soal (Paket 1-5 = 550 soal). */
export const QUESTION_BANK: Question[] = [...PAKET1, ...PAKET2, ...PAKET3, ...PAKET4, ...PAKET5];
