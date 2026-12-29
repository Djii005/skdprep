// Bank soal TKP tambahan (39 soal orisinal) — melengkapi bank menjadi 45 TKP.
// Skor per opsi adalah permutasi 1-5; poin 5 = tindakan paling ideal.
import type { Question } from '../types';

export const TKP_EXTRA: Question[] = [
  // --- Pelayanan Publik ---
  {
    id: 'tkp-7',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang warga meminta nomor antrean titipan untuk saudaranya yang belum datang, sementara antrean di loket Anda cukup panjang. Tindakan Anda adalah...',
    options: [
      'Menolak dengan sopan, menjelaskan antrean berlaku adil untuk semua, dan menawarkan bantuan saat saudaranya tiba.',
      'Memberikan nomor antrean tetapi meminta saudaranya datang sebelum nomornya dipanggil.',
      'Memberikan nomor antrean karena kasihan dan agar tidak terjadi keributan.',
      'Meminta warga tersebut bernegosiasi sendiri dengan pengantre lain.',
      'Menolak titipan nomor antrean dan meminta saudaranya mengambil nomor sendiri saat datang.',
    ],
    scores: [5, 3, 1, 2, 4],
    explanation: 'Opsi A (poin 5) menjaga keadilan antrean sambil tetap ramah dan solutif.',
  },
  {
    id: 'tkp-8',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Warga lanjut usia kesulitan membaca formulir permohonan karena hurufnya kecil dan ia tidak membawa kacamata. Sikap Anda adalah...',
    options: [
      'Meminta warga pulang mengambil kacamata bacanya terlebih dahulu agar pengisian formulir tidak salah dan petugas tidak perlu membacakan isinya.',
      'Membacakan isi formulir, membantu mengisikan sesuai jawaban warga, lalu memintanya memeriksa dan menandatangani.',
      'Mengisikan formulir berdasarkan perkiraan agar proses cepat selesai.',
      'Mengarahkan warga ke loket lain tanpa penjelasan.',
      'Meminjamkan kacamata baca kantor, menunjukkan kolom yang harus diisi, dan menunggu warga mengisi formulirnya sendiri sampai selesai.',
    ],
    scores: [3, 5, 1, 2, 4],
    explanation:
      'Opsi B (poin 5) memberi pendampingan inklusif tanpa mengambil alih keputusan warga.',
  },
  {
    id: 'tkp-9',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Ruang layanan berada di lantai dua tanpa lift, dan seorang pemohon berkursi roda datang untuk mengurus dokumen. Tindakan Anda adalah...',
    options: [
      'Menjadwalkan ulang kunjungannya sampai fasilitas lift tersedia.',
      'Meminta petugas keamanan dan beberapa warga membantunya naik tangga dengan kursi roda menuju ruang layanan di lantai dua.',
      'Turun menemuinya di lantai dasar, melayani di ruang yang aksesibel, dan mengusulkan perbaikan akses ke pimpinan.',
      'Menyatakan layanan tidak dapat diberikan karena keterbatasan gedung.',
      'Meminta keluarganya saja yang naik mengurus dokumen tanpa surat kuasa.',
    ],
    scores: [3, 4, 5, 1, 2],
    explanation:
      'Opsi C (poin 5) memastikan layanan tetap dapat diakses dan mendorong perbaikan fasilitas.',
  },
  {
    id: 'tkp-10',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang pemohon bertanya apakah ada biaya tambahan agar berkasnya diproses lebih cepat dari standar waktu layanan. Jawaban Anda adalah...',
    options: [
      'Mengisyaratkan berkas bisa dibantu lebih cepat asal ada uang lelah untuk petugas yang memprosesnya di luar antrean resmi pada hari yang sama.',
      'Mengatakan biaya resmi sesuai tarif, tetapi proses cepat tergantung kelengkapan berkas.',
      'Menjawab tidak ada biaya tambahan dan memproses berkas sesuai antrean.',
      'Menjelaskan layanan tidak dipungut biaya di luar ketentuan resmi, menunjukkan standar waktu, dan memberi kanal pengaduan bila ada pungutan.',
      'Menyarankan pemohon bertanya kepada petugas lain yang lebih tahu.',
    ],
    scores: [1, 3, 4, 5, 2],
    explanation: 'Opsi D (poin 5) menegakkan transparansi dan menolak pungutan liar secara jelas.',
  },
  {
    id: 'tkp-11',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Keluhan warga tentang lambatnya layanan kantor Anda viral di media sosial, padahal sebagian informasinya tidak akurat. Sikap Anda adalah...',
    options: [
      'Ikut berkomentar memakai akun pribadi untuk membela diri.',
      'Meminta admin menghapus unggahan karena dianggap mencemarkan nama kantor.',
      'Mengabaikan keluhan tersebut karena media sosial bukan kanal pengaduan resmi dan warga seharusnya datang langsung ke kantor untuk menyampaikan laporan.',
      'Membalas komentar dengan penjelasan singkat bahwa layanan sudah sesuai SOP, tanpa menindaklanjuti substansi keluhan warga tersebut.',
      'Mengumpulkan fakta, menyampaikan klarifikasi sopan melalui kanal resmi, dan menindaklanjuti keluhan yang benar.',
    ],
    scores: [3, 1, 2, 4, 5],
    explanation: 'Opsi E (poin 5) merespons terbuka berbasis fakta sekaligus memperbaiki layanan.',
  },
  {
    id: 'tkp-12',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Berkas pemohon kurang satu syarat, tetapi dokumen itu sangat mendesak untuk pendaftaran sekolah anaknya besok. Tindakan Anda adalah...',
    options: [
      'Menjelaskan syarat yang kurang, memberi daftar tertulis dan jalur pengiriman susulan resmi, serta memprioritaskan pemeriksaan saat lengkap.',
      'Menyarankan pemohon memakai jasa calo agar cepat beres.',
      'Menerima berkas dan berjanji memprosesnya meski syarat belum lengkap.',
      'Menolak berkas tanpa menjelaskan syarat yang kurang.',
      'Meminta pemohon melengkapi syarat yang kurang terlebih dahulu, lalu kembali mengambil nomor antrean dan mengantre lagi dari awal seperti pemohon lain.',
    ],
    scores: [5, 1, 2, 3, 4],
    explanation:
      'Opsi A (poin 5) membantu secara maksimal tanpa melanggar ketentuan kelengkapan berkas.',
  },
  {
    id: 'tkp-13',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Jadwal layanan keliling ke desa terpencil terancam batal karena hujan deras dan jalan licin. Langkah Anda adalah...',
    options: [
      'Tetap berangkat seperti jadwal tanpa mempertimbangkan keselamatan tim.',
      'Berkoordinasi dengan perangkat desa, mengumumkan penjadwalan ulang melalui kanal resmi, dan menyiapkan layanan daring/telepon sementara.',
      'Meminta warga desa datang sendiri ke kantor kabupaten.',
      'Menunda keberangkatan sambil menunggu hujan reda dan jalan aman dilalui, tanpa memberi kabar atau kepastian jadwal baru kepada warga desa.',
      'Membatalkan layanan keliling bulan itu tanpa pengumuman.',
    ],
    scores: [3, 5, 1, 4, 2],
    explanation:
      'Opsi B (poin 5) mengutamakan keselamatan sambil menjaga kepastian informasi bagi warga.',
  },
  // --- Jejaring Kerja ---
  {
    id: 'tkp-14',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Data dari instansi lain yang Anda butuhkan untuk laporan bersama belum juga dikirim menjelang tenggat. Langkah Anda adalah...',
    options: [
      'Mengirim surat pengingat resmi dan menunggu balasannya.',
      'Menyusun laporan dengan data lama tanpa memberi tahu atasan.',
      'Menghubungi narahubung instansi tersebut, menjelaskan kebutuhan dan tenggat, serta menawarkan format data yang memudahkan mereka.',
      'Membatalkan bagian laporan yang membutuhkan data itu.',
      'Mengeluhkan instansi tersebut di grup percakapan antarpegawai.',
    ],
    scores: [4, 1, 5, 3, 2],
    explanation: 'Opsi C (poin 5) membangun koordinasi aktif dan memudahkan pihak mitra.',
  },
  {
    id: 'tkp-15',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Rekan satu tim jarang membalas pesan koordinasi sehingga pekerjaan bersama sering terlambat. Sikap Anda adalah...',
    options: [
      'Mengambil alih seluruh tugasnya tanpa memberi tahu siapa pun.',
      'Mengirim pengingat berkali-kali di grup agar ia merasa tertekan.',
      'Membalas dengan mengabaikan pesan-pesannya juga.',
      'Mengajaknya berdiskusi empat mata, memahami kendalanya, dan menyepakati kanal serta waktu respons yang jelas.',
      'Melaporkannya langsung ke pimpinan tanpa pernah menegur secara baik-baik atau menanyakan kendala yang sedang ia hadapi.',
    ],
    scores: [3, 2, 1, 5, 4],
    explanation:
      'Opsi D (poin 5) menyelesaikan hambatan komunikasi secara langsung dan konstruktif.',
  },
  {
    id: 'tkp-16',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Pegawai baru di unit Anda tampak kebingungan memahami alur kerja dan malu bertanya. Sikap Anda adalah...',
    options: [
      'Menganggap kebingungannya bukan urusan Anda.',
      'Menjawab hanya jika ia berani bertanya lebih dulu, tanpa menawarkan pendampingan atau penjelasan alur kerja secara proaktif kepadanya.',
      'Memberinya tugas paling sulit agar cepat belajar.',
      'Memberinya dokumen SOP yang tebal beserta contoh berkas lama untuk dipelajari sendiri sebelum mulai mengerjakan tugas pertamanya.',
      'Menawarkan diri menjadi pendamping awal, menjelaskan alur kerja bertahap, dan memperkenalkannya kepada rekan terkait.',
    ],
    scores: [1, 3, 2, 4, 5],
    explanation:
      'Opsi E (poin 5) mendampingi adaptasi pegawai baru dan membangun jejaring internalnya.',
  },
  {
    id: 'tkp-17',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Dua rapat lintas unit yang sama-sama penting dijadwalkan pada jam yang sama dan Anda dibutuhkan di keduanya. Langkah Anda adalah...',
    options: [
      'Menghubungi kedua penyelenggara, mengusulkan penyesuaian jadwal atau delegasi dengan bahan yang sudah Anda siapkan.',
      'Meminta rekan menggantikan tanpa memberi bekal informasi apa pun.',
      'Menghadiri keduanya bergantian tanpa persiapan bahan.',
      'Tidak menghadiri keduanya dan menunggu notulensi.',
      'Memilih rapat yang atasannya lebih senior dan dianggap lebih penting, tanpa memberi kabar atau mengirim perwakilan ke rapat lainnya.',
    ],
    scores: [5, 1, 4, 2, 3],
    explanation: 'Opsi A (poin 5) mengelola konflik jadwal secara proaktif dan bertanggung jawab.',
  },
  {
    id: 'tkp-18',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Program penyuluhan kantor Anda sepi peminat karena warga kurang percaya pada instansi pemerintah. Langkah Anda adalah...',
    options: [
      'Mengganti tema penyuluhan dengan topik yang dianggap lebih menarik tanpa menanyakan kebutuhan dan persoalan yang dihadapi warga setempat.',
      'Menggandeng tokoh masyarakat dan komunitas setempat untuk merancang penyuluhan sesuai kebutuhan warga.',
      'Meminta perangkat desa mewajibkan warga hadir.',
      'Menghentikan program karena dianggap warga tidak peduli.',
      'Menambah jumlah spanduk dan pengumuman resmi di kantor serta balai desa tentang jadwal dan tema penyuluhan tersebut.',
    ],
    scores: [3, 5, 2, 1, 4],
    explanation: 'Opsi B (poin 5) membangun kepercayaan melalui kemitraan dengan komunitas.',
  },
  {
    id: 'tkp-19',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Anda akan cuti seminggu, sementara ada pekerjaan bersama yang tenggatnya jatuh saat Anda pergi. Langkah Anda adalah...',
    options: [
      'Menyelesaikan sebagian pekerjaan yang paling mendesak sebelum cuti dan berharap sisanya dapat menunggu sampai Anda kembali bekerja minggu depan.',
      'Tetap bekerja penuh selama cuti agar tidak ada yang terganggu.',
      'Menyiapkan catatan serah terima, mendelegasikan kepada rekan yang disepakati, dan memberi tahu pihak terkait siapa penggantinya.',
      'Berangkat cuti tanpa memberi tahu rekan satu tim.',
      'Meminta atasan menunda tenggat karena Anda cuti.',
    ],
    scores: [4, 3, 5, 1, 2],
    explanation: 'Opsi C (poin 5) menjaga keberlanjutan kerja tim melalui serah terima yang jelas.',
  },
  {
    id: 'tkp-20',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Di grup percakapan kerja, dua rekan berdebat panas soal pembagian tugas dan suasana mulai tidak kondusif. Sikap Anda adalah...',
    options: [
      'Mengirim pesan pribadi kepada salah satu pihak untuk mendukungnya dan menyarankan argumen balasan yang lebih meyakinkan dalam perdebatan.',
      'Ikut menyindir pihak yang menurut Anda salah.',
      'Keluar dari grup sampai perdebatan selesai.',
      'Menenangkan suasana, mengajak membahasnya dalam rapat singkat dengan data beban kerja, dan fokus pada solusi.',
      'Menyebarkan tangkapan layar perdebatan ke grup lain.',
    ],
    scores: [3, 2, 4, 5, 1],
    explanation:
      'Opsi D (poin 5) meredakan konflik dan mengarahkan tim pada penyelesaian berbasis data.',
  },
  // --- Sosial Budaya ---
  {
    id: 'tkp-21',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Rapat unit dijadwalkan bertepatan dengan waktu ibadah sebagian pegawai. Sebagai penyusun jadwal, sikap Anda adalah...',
    options: [
      'Meminta pegawai yang beribadah mengorbankan waktu ibadahnya demi rapat.',
      'Mengadakan rapat hanya dengan pegawai yang tidak beribadah.',
      'Membatalkan rapat tanpa menjadwalkan ulang.',
      'Memulai rapat tepat waktu dan membiarkan yang beribadah menyusul.',
      'Menggeser jadwal rapat agar semua dapat beribadah dengan tenang tanpa mengurangi target pembahasan.',
    ],
    scores: [2, 1, 3, 4, 5],
    explanation:
      'Opsi E (poin 5) menghormati keberagaman keyakinan sambil menjaga efektivitas kerja.',
  },
  {
    id: 'tkp-22',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Saat acara makan bersama kantor, seorang rekan tidak dapat menyantap menu utama karena pantangan keyakinannya. Sikap Anda adalah...',
    options: [
      'Memastikan tersedia menu alternatif yang layak dan menyajikannya tanpa membuatnya merasa dibedakan.',
      'Memaksanya mencicipi sedikit agar tidak menyinggung tuan rumah.',
      'Menyarankan ia membawa makanan sendiri yang sesuai pantangannya pada acara makan bersama berikutnya agar tidak merepotkan panitia.',
      'Bercanda tentang pantangannya agar suasana cair.',
      'Menawarkan menu lain yang tersedia di meja secara spontan.',
    ],
    scores: [5, 1, 3, 2, 4],
    explanation: 'Opsi A (poin 5) menghargai perbedaan dengan penyediaan yang inklusif dan wajar.',
  },
  {
    id: 'tkp-23',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Warga yang Anda layani lebih nyaman berbahasa daerah, sementara Anda hanya memahami sebagian. Tindakan Anda adalah...',
    options: [
      'Menyerahkan warga tersebut kepada rekan lain yang lebih memahami bahasa daerahnya tanpa penjelasan atau pendampingan lebih lanjut.',
      'Berusaha memahami dengan bahasa sederhana, meminta bantuan rekan yang menguasai bahasa tersebut, dan tetap melayani dengan ramah.',
      'Meminta warga kembali bersama penerjemah dari keluarganya.',
      'Berpura-pura paham dan melanjutkan proses layanan.',
      'Meminta warga menggunakan bahasa Indonesia sebisanya.',
    ],
    scores: [3, 5, 2, 1, 4],
    explanation: 'Opsi B (poin 5) menghormati bahasa warga sambil memastikan layanan tetap akurat.',
  },
  {
    id: 'tkp-24',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Kantor menganjurkan pakaian adat pada hari tertentu, tetapi seorang rekan merasa keberatan karena alasan pribadi. Sikap Anda adalah...',
    options: [
      'Menjelaskan makna dan tujuan kegiatan pakaian adat tersebut, lalu membiarkan ia memutuskan sendiri tanpa mengajaknya berpartisipasi lebih jauh.',
      'Mengucilkannya dari foto bersama kantor.',
      'Menghormati pilihannya, tidak memaksa, dan tetap mengajaknya berpartisipasi dalam kegiatan lain.',
      'Melaporkannya ke atasan agar diberi sanksi.',
      'Menyindirnya sebagai tidak cinta budaya di depan rekan lain.',
    ],
    scores: [4, 1, 5, 3, 2],
    explanation: 'Opsi C (poin 5) menghargai keberagaman pilihan tanpa paksaan.',
  },
  {
    id: 'tkp-25',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Dalam rapat, seorang rekan melontarkan stereotip negatif tentang suku asal pegawai lain. Sikap Anda adalah...',
    options: [
      'Diam saja dan melanjutkan rapat seolah tidak terjadi apa-apa karena yang disinggung bukan Anda dan menegur hanya akan memperpanjang pembahasan.',
      'Mengalihkan pembicaraan ke agenda rapat berikutnya agar suasana tidak semakin tegang, tanpa menegur stereotip yang baru saja dilontarkan.',
      'Tertawa mengikuti candaan tersebut.',
      'Menegur dengan sopan saat itu juga, mengingatkan pentingnya saling menghormati, dan mengembalikan fokus rapat.',
      'Membalas dengan stereotip tentang suku rekan tersebut.',
    ],
    scores: [3, 4, 2, 5, 1],
    explanation: 'Opsi D (poin 5) menolak prasangka secara tegas namun tetap santun.',
  },
  {
    id: 'tkp-26',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Acara adat di lingkungan tempat tinggal Anda berlangsung hingga larut malam dan Anda harus bekerja pagi harinya. Sikap Anda adalah...',
    options: [
      'Menghadiri acara adat tersebut sebentar untuk menghormati warga sekitar, lalu pulang dan beristirahat tanpa membuat keributan.',
      'Memasang pengeras suara balasan untuk menyaingi kebisingan.',
      'Melaporkan acara tersebut agar segera dibubarkan.',
      'Mengeluh di media sosial dengan menyebut nama kampung tersebut.',
      'Menghormati acara warga, mengatur waktu istirahat Anda, dan bila perlu berkomunikasi baik-baik dengan panitia setempat.',
    ],
    scores: [4, 2, 3, 1, 5],
    explanation:
      'Opsi E (poin 5) menyeimbangkan penghormatan budaya dan kebutuhan pribadi secara bijak.',
  },
  {
    id: 'tkp-27',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Anda baru dipindahkan ke daerah dengan budaya kerja dan kebiasaan masyarakat yang berbeda dari daerah asal. Langkah Anda adalah...',
    options: [
      'Mempelajari kebiasaan setempat, bertanya dengan rendah hati, dan menyesuaikan cara berkomunikasi tanpa meninggalkan aturan kerja.',
      'Mengamati dulu selama beberapa minggu sebelum berinteraksi dengan warga, sambil mempelajari kebiasaan dan budaya kerja di daerah penugasan baru.',
      'Mengeluh bahwa daerah baru tidak senyaman daerah asal.',
      'Menolak penugasan lapangan yang bersentuhan dengan masyarakat setempat.',
      'Mempertahankan cara lama karena merasa paling benar.',
    ],
    scores: [5, 4, 2, 1, 3],
    explanation: 'Opsi A (poin 5) beradaptasi secara terbuka dan menghormati budaya setempat.',
  },
  // --- Adaptasi TIK ---
  {
    id: 'tkp-28',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Atasan meminta kode OTP yang masuk ke ponsel Anda untuk mempercepat persetujuan di aplikasi dinas. Sikap Anda adalah...',
    options: [
      'Memberikan OTP karena yang meminta adalah atasan langsung.',
      'Menolak membagikan OTP, menjelaskan risikonya, dan menawarkan cara persetujuan resmi yang aman.',
      'Memasukkan sendiri kode OTP tanpa memberitahukannya kepada atasan.',
      'Mengirim tangkapan layar SMS berisi OTP ke grup kerja.',
      'Mengabaikan permintaan atasan tanpa penjelasan apa pun.',
    ],
    scores: [2, 5, 4, 1, 3],
    explanation: 'Opsi B (poin 5) menjaga keamanan akun dan menawarkan jalur resmi yang aman.',
  },
  {
    id: 'tkp-29',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Data pribadi warga selama ini tersimpan di spreadsheet pribadi pegawai agar mudah diakses. Sikap Anda adalah...',
    options: [
      'Mengunduh data warga ke laptop pribadi sebagai cadangan.',
      'Tetap memakai spreadsheet pribadi tersebut tetapi memberi kata sandi pada berkasnya dan membatasi tautan hanya untuk pegawai tertentu.',
      'Mengusulkan pemindahan ke sistem resmi berakses terbatas, menghapus salinan pribadi, dan mengingatkan risiko kebocoran data.',
      'Membagikan tautan spreadsheet ke seluruh pegawai agar transparan.',
      'Mengabaikan karena selama ini tidak pernah ada masalah.',
    ],
    scores: [2, 4, 5, 1, 3],
    explanation:
      'Opsi C (poin 5) melindungi data pribadi warga melalui sistem resmi dan akses terbatas.',
  },
  {
    id: 'tkp-30',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Anda ingin memakai layanan AI publik untuk menyusun draf surat yang memuat data pribadi pemohon. Langkah Anda adalah...',
    options: [
      'Menyerahkan keputusan akhir surat sepenuhnya kepada AI.',
      'Memakai AI untuk draf umum tanpa memasukkan data pemohon sama sekali, lalu langsung menggunakan hasilnya tanpa pemeriksaan ulang.',
      'Memasukkan seluruh berkas pemohon agar drafnya akurat.',
      'Menghapus data pribadi dari bahan, memakai AI hanya untuk kerangka bahasa, lalu memeriksa hasilnya sebelum digunakan.',
      'Meminta AI membuatkan tanda tangan digital pimpinan sekalian.',
    ],
    scores: [3, 4, 2, 5, 1],
    explanation:
      'Opsi D (poin 5) memanfaatkan teknologi secara bijak tanpa membocorkan data pribadi.',
  },
  {
    id: 'tkp-31',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Aplikasi layanan error saat antrean warga sedang panjang dan teknisi belum dapat dihubungi. Tindakan Anda adalah...',
    options: [
      'Menyalahkan vendor aplikasi di depan warga.',
      'Menutup loket lebih awal karena sistem bermasalah.',
      'Menyuruh warga pulang dan datang lagi besok pagi setelah aplikasi diperbaiki, tanpa mencatat permohonan atau memberi kepastian tindak lanjut apa pun.',
      'Meminta warga tetap menunggu di ruang layanan tanpa kepastian waktu sampai aplikasi pulih dan teknisi dapat dihubungi kembali oleh petugas.',
      'Menginformasikan gangguan secara jujur, mencatat permohonan secara manual sesuai prosedur darurat, dan memberi kepastian tindak lanjut.',
    ],
    scores: [2, 1, 3, 4, 5],
    explanation:
      'Opsi E (poin 5) menjaga layanan tetap berjalan dengan prosedur darurat dan komunikasi jujur.',
  },
  {
    id: 'tkp-32',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Agar cepat, rekan Anda memotret KTP warga dengan ponsel pribadinya untuk diunggah nanti. Sikap Anda adalah...',
    options: [
      'Mengingatkan risiko data pribadi, menyarankan pemindaian lewat perangkat/sistem resmi, dan memastikan foto di ponsel dihapus.',
      'Membiarkan karena tujuannya mempercepat layanan.',
      'Mengunggah foto KTP itu ke grup kerja agar mudah dicari.',
      'Meminta kiriman foto tersebut ke ponsel Anda sebagai cadangan.',
      'Mengingatkannya agar segera menghapus foto KTP tersebut dari ponsel pribadi setelah selesai diunggah ke sistem layanan kantor.',
    ],
    scores: [5, 3, 1, 2, 4],
    explanation: 'Opsi A (poin 5) mengutamakan perlindungan data warga di atas kecepatan sesaat.',
  },
  {
    id: 'tkp-33',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Layanan kini wajib daring, tetapi banyak warga lansia di wilayah Anda tidak memiliki ponsel pintar. Langkah Anda adalah...',
    options: [
      'Menyatakan layanan hanya dapat diakses secara daring mulai sekarang.',
      'Menyediakan pendampingan di kantor/desa, panduan bergambar sederhana, dan tetap membuka jalur layanan tatap muka sesuai ketentuan.',
      'Membuat video tutorial daring berbahasa sederhana untuk dibagikan melalui grup keluarga dan perangkat desa kepada warga lansia setempat.',
      'Mengabaikan keluhan karena digitalisasi adalah kebijakan pusat.',
      'Meminta warga lansia meminta bantuan anaknya masing-masing.',
    ],
    scores: [2, 5, 4, 1, 3],
    explanation:
      'Opsi B (poin 5) memastikan transformasi digital tidak meninggalkan warga yang rentan.',
  },
  // --- Profesionalisme ---
  {
    id: 'tkp-34',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda menyadari ada angka keliru pada laporan yang sudah terkirim ke instansi pembina kemarin. Langkah Anda adalah...',
    options: [
      'Mengubah salinan arsip kantor agar sesuai dengan angka yang benar.',
      'Menyalahkan rekan yang membantu menyusun laporan.',
      'Segera melapor ke atasan, mengirim koreksi resmi beserta penjelasan, dan memeriksa proses agar kesalahan tidak berulang.',
      'Mengirim berkas revisi berisi angka yang sudah diperbaiki tanpa penjelasan mengenai perubahan dan penyebab kesalahan sebelumnya.',
      'Menunggu apakah instansi pembina menyadari kesalahan itu.',
    ],
    scores: [2, 1, 5, 4, 3],
    explanation:
      'Opsi C (poin 5) bertanggung jawab atas kesalahan dan memperbaikinya secara transparan.',
  },
  {
    id: 'tkp-35',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Vendor yang sedang mengikuti pengadaan di kantor Anda mengirim parsel mahal ke rumah Anda. Sikap Anda adalah...',
    options: [
      'Menerima dan menjanjikan kemudahan dalam proses pengadaan.',
      'Mengembalikan parsel tanpa melapor karena merasa sudah cukup.',
      'Menerimanya karena dikirim ke rumah, bukan ke kantor.',
      'Menolak/mengembalikan parsel, mencatatnya, dan melaporkannya sesuai ketentuan gratifikasi.',
      'Membagikan isi parsel kepada rekan agar tidak dinikmati sendiri.',
    ],
    scores: [1, 4, 2, 5, 3],
    explanation: 'Opsi D (poin 5) menolak gratifikasi dan melaporkannya melalui mekanisme resmi.',
  },
  {
    id: 'tkp-36',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Atasan meminta Anda mengubah data capaian agar terlihat mencapai target, padahal data sebenarnya belum tercapai. Sikap Anda adalah...',
    options: [
      'Mengusulkan menuliskan data sebenarnya pada laporan disertai catatan penjelasan mengenai kendala pencapaian target periode tersebut.',
      'Mengubah data sedikit saja agar tidak terlalu mencolok.',
      'Mengubah data sesuai permintaan karena atasan yang bertanggung jawab.',
      'Membocorkan permintaan atasan ke media sosial.',
      'Menolak dengan sopan, menyajikan data apa adanya beserta analisis kendala dan rencana perbaikan.',
    ],
    scores: [4, 2, 1, 3, 5],
    explanation:
      'Opsi E (poin 5) menjaga integritas data sambil menawarkan solusi perbaikan kinerja.',
  },
  {
    id: 'tkp-37',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Dua tugas penting dari atasan berbeda jatuh tempo pada hari yang sama dan keduanya tidak mungkin selesai sempurna. Langkah Anda adalah...',
    options: [
      'Mengomunikasikan beban kerja kepada kedua atasan, menyepakati prioritas, dan menyusun rencana penyelesaian yang realistis.',
      'Memilih tugas dari atasan yang lebih Anda sukai.',
      'Mengerjakan keduanya bergantian semampunya mengikuti urutan tenggat, tanpa memberi tahu kedua atasan mengenai benturan beban kerja tersebut.',
      'Meminta rekan mengambil alih salah satu tugas tanpa izin atasan.',
      'Menunda keduanya sampai ada yang menegur.',
    ],
    scores: [5, 3, 4, 2, 1],
    explanation: 'Opsi A (poin 5) mengelola prioritas secara terbuka dan profesional.',
  },
  {
    id: 'tkp-38',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Dalam evaluasi kinerja, atasan menilai komunikasi Anda dengan warga masih kurang ramah. Respons Anda adalah...',
    options: [
      'Membalas dengan menilai balik atasan di depan rekan kerja.',
      'Menerima masukan, meminta contoh konkret, dan menyusun langkah perbaikan yang dapat diukur.',
      'Membela diri bahwa warga memang sering menyebalkan.',
      'Menganggap penilaian itu tidak adil dan mengabaikannya.',
      'Menerima penilaian tanpa bertanya lebih lanjut.',
    ],
    scores: [1, 5, 3, 2, 4],
    explanation: 'Opsi B (poin 5) terbuka terhadap evaluasi dan berorientasi pada perbaikan diri.',
  },
  {
    id: 'tkp-39',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Kompetensi digital yang dituntut jabatan Anda berkembang cepat dan Anda merasa tertinggal dari rekan lain. Langkah Anda adalah...',
    options: [
      'Menghindari tugas-tugas yang membutuhkan kompetensi digital tersebut dan menyerahkannya kepada rekan lain setiap kali pekerjaan semacam itu muncul.',
      'Belajar dari rekan yang lebih mahir saat ada waktu luang di sela pekerjaan, tanpa rencana belajar atau target kompetensi yang jelas.',
      'Menyusun rencana belajar mandiri, mengikuti pelatihan yang relevan, dan mempraktikkannya dalam pekerjaan.',
      'Meminta rekan selalu mengerjakan bagian digital pekerjaan Anda.',
      'Menunggu kantor mengirim Anda ke pelatihan resmi.',
    ],
    scores: [2, 4, 5, 1, 3],
    explanation: 'Opsi C (poin 5) proaktif mengembangkan kompetensi sesuai tuntutan jabatan.',
  },
  // --- Anti-Radikalisme ---
  {
    id: 'tkp-40',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Di meja kerja rekan Anda terpajang stiker berisi ujaran kebencian terhadap kelompok tertentu. Sikap Anda adalah...',
    options: [
      'Memotret dan menyebarkannya ke media sosial untuk mempermalukannya.',
      'Menempel stiker balasan yang menyudutkan kelompoknya.',
      'Mengajaknya berdiskusi secara pribadi dan baik-baik tentang dampak ujaran kebencian tersebut bagi rekan kerja serta citra kantor.',
      'Mengingatkan dengan sopan agar dilepas karena kantor adalah ruang publik yang netral, dan melapor bila tidak diindahkan.',
      'Diam saja karena itu meja pribadinya.',
    ],
    scores: [2, 1, 4, 5, 3],
    explanation:
      'Opsi D (poin 5) menolak ujaran kebencian secara santun dan melalui jalur yang benar.',
  },
  {
    id: 'tkp-41',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Anda diajak bergabung ke grup daring yang menyebarkan paham ingin mengganti dasar negara dengan kekerasan. Sikap Anda adalah...',
    options: [
      'Ikut berdiskusi membenarkan paham tersebut.',
      'Tetap bergabung untuk memantau percakapan mereka tanpa ikut menyebarkan, tetapi juga tanpa melaporkan ajakan itu kepada pihak berwenang.',
      'Meneruskan undangan itu kepada rekan yang mungkin berminat.',
      'Keluar dari grup tersebut dan menghapus undangannya tanpa melaporkan ajakan itu kepada pihak mana pun yang berwenang.',
      'Menolak ajakan, tidak menyebarkan kontennya, dan melaporkan ajakan tersebut melalui jalur resmi yang berwenang.',
    ],
    scores: [1, 3, 2, 4, 5],
    explanation: 'Opsi E (poin 5) menolak paham radikal dan melaporkannya kepada pihak berwenang.',
  },
  {
    id: 'tkp-42',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Rekan Anda enggan melayani pemohon dari kelompok minoritas dan meminta Anda menggantikannya. Sikap Anda adalah...',
    options: [
      'Tetap melayani pemohon dengan setara, mengingatkan rekan tentang kewajiban pelayanan tanpa diskriminasi, dan melaporkan bila berulang.',
      'Meminta pemohon datang lain waktu saat petugas lain bertugas.',
      'Menyuruh pemohon mengurus ke kantor lain saja.',
      'Menggantikan rekan melayani pemohon tersebut sampai selesai tanpa menegur atau mengingatkan kewajiban pelayanan yang setara kepadanya.',
      'Ikut menolak melayani agar kompak dengan rekan.',
    ],
    scores: [5, 3, 1, 4, 2],
    explanation: 'Opsi A (poin 5) menjamin pelayanan yang adil dan menolak diskriminasi.',
  },
  {
    id: 'tkp-43',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Video ceramah provokatif yang menghasut kebencian antarumat beragama beredar di grup percakapan kantor. Sikap Anda adalah...',
    options: [
      'Menonton dan menyimpannya sebagai bahan diskusi.',
      'Mengingatkan anggota grup untuk tidak menyebarkannya, meluruskan dengan informasi tepercaya, dan melapor ke admin/pimpinan bila berlanjut.',
      'Meneruskannya ke grup keluarga agar mereka waspada.',
      'Ikut mengomentari dengan nada membenarkan isi ceramah.',
      'Menghapus video tersebut dari ponsel Anda sendiri dan keluar dari percakapan tanpa berkomentar atau mengingatkan anggota grup lainnya sama sekali.',
    ],
    scores: [3, 5, 2, 1, 4],
    explanation: 'Opsi B (poin 5) menghentikan penyebaran hasutan dan menjaga kerukunan.',
  },
  {
    id: 'tkp-44',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Pada acara kantor, seorang peserta mengenakan atribut organisasi yang telah dilarang pemerintah. Tindakan Anda adalah...',
    options: [
      'Memotretnya dan mengunggahnya dengan komentar mengejek.',
      'Mengingatkan peserta tersebut secara pribadi dan sopan.',
      'Berkoordinasi dengan panitia/keamanan untuk menegur secara tertib dan meminta atribut dilepas sesuai aturan acara.',
      'Membiarkan karena acara bersifat terbuka untuk umum.',
      'Ikut mengenakan atribut serupa sebagai bentuk solidaritas.',
    ],
    scores: [2, 4, 5, 3, 1],
    explanation: 'Opsi C (poin 5) menegakkan aturan secara tertib tanpa memicu keributan.',
  },
  {
    id: 'tkp-45',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Seorang warga di loket menyebarkan kabar bohong bernada SARA kepada pengantre lain dan suasana mulai memanas. Sikap Anda adalah...',
    options: [
      'Meminta warga tersebut berbicara lebih pelan dan berpindah ke sudut ruangan agar tidak mengganggu pengantre lain di sekitarnya.',
      'Mengusir warga tersebut dari ruang layanan tanpa penjelasan.',
      'Ikut menimpali dengan kabar serupa yang pernah Anda dengar.',
      'Menenangkan suasana, meluruskan informasi dengan fakta, dan meminta warga tidak menyebarkan kabar yang belum terverifikasi.',
      'Membiarkan karena itu urusan antarwarga.',
    ],
    scores: [4, 1, 2, 5, 3],
    explanation: 'Opsi D (poin 5) meredakan ketegangan dan melawan hoaks SARA dengan fakta.',
  },
];
