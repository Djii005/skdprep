// Paket 2 — TKP (45 soal). Skenario orisinal; scores adalah permutasi 1-5,
// 5 = respons paling ideal. Sebagian dihasilkan Gemini Helium lalu dicek manual,
// sebagian ditulis langsung (lihat laporan build).
// 2026-12-29: panjang opsi diseimbangkan (poin-5 tidak lagi terpanjang unik).
import type { Question } from '../types';

export const PAKET2_TKP: Question[] = [
  {
    id: 'p2-tkp-1',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang pemohon layanan penyandang disabilitas rungu datang sendirian ke loket pelayanan tanpa pendamping untuk mengurus surat keterangan domisili usaha, sedangkan Anda belum menguasai bahasa isyarat. Tindakan Anda yang paling tepat adalah...',
    options: [
      'Memintanya menulis keperluannya di kertas, lalu langsung memproses berkasnya tanpa banyak interaksi agar antrean di loket tetap bergerak cepat.',
      'Memintanya pulang dulu dan kembali bersama keluarga yang bisa menerjemahkan, karena Anda khawatir salah memahami kebutuhan surat yang ia ajukan.',
      'Sambut ramah, pakai tulisan/teks yang jelas, pastikan ia paham tiap tahap, usulkan media visual dan pelatihan isyarat.',
      'Berkomunikasi tertulis di kertas dengan sabar, menulis pertanyaan sederhana, hingga kebutuhannya selesai dengan baik.',
      'Mengalihkan pemohon ke meja belakang agar antrean utama tidak melambat, lalu membiarkannya menunggu petugas lain yang mungkin membantunya nanti.',
    ],
    scores: [3, 2, 5, 4, 1],
    explanation:
      'Opsi C paling tepat karena menjamin hak pelayanan yang setara melalui media komunikasi alternatif yang jelas dan memastikan pemahaman pemohon. Selain itu, langkah ini menunjukkan inisiatif perbaikan sistemik bagi instansi melalui usulan alat bantu maupun pelatihan.',
  },
  {
    id: 'p2-tkp-2',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang warga datang ke loket Anda dan meminta didahulukan dari antrean panjang dengan alasan ia mengenal dekat salah satu pejabat di instansi Anda. Sikap Anda adalah...',
    options: [
      'Jelaskan santun layanan mengikuti nomor antrean dan prioritas SOP, lalu bantu periksa berkasnya selama menunggu.',
      'Mendahulukannya diam-diam lewat jalur belakang agar tidak menimbulkan masalah dengan pejabat yang ia kenal, meski warga lain sudah lama menunggu.',
      'Menolak dengan ketus di depan antrean dan memintanya tidak membawa-bawa nama pejabat, lalu menyuruhnya duduk tanpa menjelaskan aturan prioritas.',
      'Memintanya menunggu di ruang terpisah yang lebih nyaman dan memanggilnya diam-diam setelah antrean mulai sepi agar tidak terlihat warga lain.',
      'Menjelaskan aturan antrean secara singkat, lalu memintanya mengambil nomor dan menunggu seperti warga lain.',
    ],
    scores: [5, 2, 3, 1, 4],
    explanation:
      'Opsi A terbaik karena menolak perlakuan istimewa secara santun, menegakkan keadilan antrean sesuai SOP, dan tetap membantu warga menyiapkan berkasnya.',
  },
  {
    id: 'p2-tkp-3',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang warga lanjut usia tampak kebingungan di ruang tunggu karena tidak dapat membaca tampilan nomor antrean di layar dan takut terlewat gilirannya. Sikap Anda adalah...',
    options: [
      'Membiarkannya duduk di ruang tunggu karena petugas pemanggil akan menyebut nomor lewat pengeras suara, tanpa mengecek apakah ia mendengarnya.',
      'Catat nomor antreannya, minta ia duduk dekat loket, dan janjikan memanggilnya langsung saat gilirannya tiba sambil sesekali mengecek keadaannya.',
      'Memintanya meminta bantuan warga di sebelahnya untuk membacakan layar dan memberi tahu bila nomornya muncul.',
      'Memberinya nomor antrean baru untuk besok pagi agar ia bisa pulang lebih dulu dan kembali saat ruang tunggu tidak terlalu ramai seperti hari ini.',
      'Dampingi ke kursi tunggu, bacakan nomornya jelas, dan pastikan petugas memanggil namanya langsung saat giliran tiba.',
    ],
    scores: [1, 4, 2, 3, 5],
    explanation:
      'Opsi E terbaik karena memberi pendampingan langsung dan memastikan pemanggilan personal, sehingga warga rentan tidak kehilangan giliran layanan.',
  },
  {
    id: 'p2-tkp-4',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Mulai pagi ini, tarif retribusi resmi pada layanan instansi Anda mengalami penyesuaian berdasarkan peraturan baru yang telah ditetapkan. Namun, spanduk dan layar informasi di ruang tunggu masih menampilkan tarif lama sehingga warga mulai mempertanyakan selisih biaya. Tindakan Anda adalah...',
    options: [
      'Menjelaskan tarif baru hanya kepada warga yang bertanya di loket saat pembayaran, spanduk lama tetap terpasang.',
      'Tunjukkan peraturan baru santun, pasang pemberitahuan sementara, koordinasikan humas memperbarui spanduk/layar hari ini.',
      'Tetap menerapkan tarif baru tanpa banyak penjelasan kepada warga yang protes, karena peraturan pemerintah dianggap sudah berlaku otomatis bagi semua.',
      'Menjelaskan dasar hukum tarif baru kepada warga di ruang tunggu, lalu melepas spanduk lama agar tidak lagi menyesatkan pemohon yang datang berikutnya.',
      'Menunda penerapan tarif baru sampai spanduk dan layar selesai diperbarui minggu depan, agar terhindar dari perdebatan panjang dengan pemohon di loket.',
    ],
    scores: [3, 5, 2, 4, 1],
    explanation:
      'Opsi B paling tepat karena menegakkan kepatuhan terhadap regulasi baru sekaligus menjamin keterbukaan informasi secara cepat dan santun. Koordinasi pembaruan media informasi pada hari yang sama mencegah kesalahpahaman berkelanjutan.',
  },
  {
    id: 'p2-tkp-5',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Dokumen yang baru saja Anda serahkan kepada warga ternyata salah kategori prioritas sehingga warga harus membayar selisih biaya yang bukan kesalahannya. Warga menyadarinya di loket dan memprotes. Sikap Anda adalah...',
    options: [
      'Memintanya membayar selisih biaya dulu hari ini, lalu mengajukan pengembalian lewat prosedur persetujuan yang memakan waktu beberapa minggu.',
      'Menyalahkan sistem komputer di hadapannya dan memintanya datang lagi minggu depan untuk perbaikan, tanpa kepastian siapa yang menanganinya.',
      'Meminta maaf sekilas, lalu menyuruhnya mengurus koreksi ke bagian lain sendiri dengan membawa berkas yang salah.',
      'Minta maaf, akui kesalahan kategori, koreksi dokumen dan batalkan selisih biaya sesuai prosedur, catat untuk perbaikan.',
      'Memperbaiki dokumennya saat itu juga di loket, tetapi tetap memintanya membayar selisih biaya agar pembukuan administrasi tidak menjadi rumit.',
    ],
    scores: [2, 1, 3, 5, 4],
    explanation:
      'Opsi D terbaik karena mengakui kesalahan instansi, mengoreksi dokumen dan biaya tanpa membebani warga, dan mencatatnya sebagai bahan perbaikan layanan.',
  },
  {
    id: 'p2-tkp-6',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang pemohon kembali ke loket dengan sopan karena menemukan kesalahan pengetikan satu huruf pada nama belakang di dokumen resmi yang baru diterbitkan instansi Anda. Sementara itu, pejabat penandatangan perbaikan sedang dinas luar hingga besok sore. Tindakan Anda yang paling bertanggung jawab adalah...',
    options: [
      'Minta maaf, verifikasi data sumber, siapkan draf perbaikan, cek kewenangan Plh sesuai SOP, beri kepastian waktu ambil.',
      'Meminta maaf dan menyarankan pemohon datang lagi dua hari lagi setelah pejabat penandatangan pulang dinas luar.',
      'Menyalahkan petugas entri sebelumnya di hadapan pemohon dan menyatakan perbaikan harus menunggu pejabat kembali, tanpa kepastian tanggal selesainya.',
      'Meminta maaf dengan tulus, menyiapkan draf dokumen perbaikan hari itu juga, dan mencatat nomor kontak pemohon untuk dikabari setelah ditandatangani.',
      'Menyarankan pemohon membiarkan saja kesalahan satu huruf pada nama belakangnya karena menurut Anda masih bisa dipahami saat dokumen dibaca pihak lain.',
    ],
    scores: [5, 3, 1, 4, 2],
    explanation:
      'Opsi A paling tepat karena menunjukkan akuntabilitas atas kesalahan instansi, proaktif mencari solusi administratif yang sah melalui mekanisme Plh, dan memberi kepastian layanan kepada pemohon.',
  },
  {
    id: 'p2-tkp-7',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Pendingin ruangan (AC) di ruang tunggu pelayanan publik mati mendadak pada jam sibuk di siang hari yang terik. Teknisi baru dapat tiba dua jam lagi, sementara ibu hamil dan anak-anak mulai tampak kepanasan dan gelisah. Langkah terbaik Anda adalah...',
    options: [
      'Menjelaskan AC sedang rusak dan meminta warga bersabar menunggu teknisi dua jam lagi, tanpa upaya penyejukan sementara bagi ibu hamil dan anak-anak.',
      'Membuka pintu dan jendela untuk sirkulasi, memindahkan kipas cadangan ke ruang tunggu, lalu melanjutkan pelayanan.',
      'Menutup sementara loket pelayanan hingga AC selesai diperbaiki teknisi, demi menjaga kenyamanan petugas dan pengunjung, meski antrean harus bubar.',
      'Buka ventilasi, pasang kipas cadangan, beri air minum, dahulukan kursi teduh kelompok rentan, percepat layanan SOP.',
      'Menyampaikan permintaan maaf lewat pengeras suara dan berjanji menghubungi teknisi lagi agar datang lebih cepat, tanpa mengubah kondisi ruang tunggu.',
    ],
    scores: [2, 4, 1, 5, 3],
    explanation:
      'Opsi D paling tepat karena mengambil tindakan mitigasi cepat yang berpusat pada kenyamanan masyarakat, terutama kelompok rentan, sekaligus menjaga keberlangsungan layanan sesuai prosedur.',
  },
  {
    id: 'p2-tkp-8',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang pelaku usaha mikro menerima surat penolakan izin lokasi usahanya karena lahan tersebut berada di zona hijau sesuai peraturan tata ruang. Dengan nada kecewa tetapi tertib, ia menanyakan prosedur pengajuan keberatan atau alternatif lokasi yang diperbolehkan. Sikap Anda adalah...',
    options: [
      'Memberinya salinan peraturan tata ruang tebal agar ia mempelajarinya sendiri di rumah, tanpa menunjukkan pasal atau peta zona yang relevan baginya.',
      'Mengatakan keputusan penolakan bersifat mutlak dan final sehingga ia tidak perlu mengajukan keberatan tertulis atau bertanya tentang lokasi lain.',
      'Menjelaskan alasan penolakan dari peta tata ruang secara ramah dan memberi info umum mekanisme keberatan.',
      'Memintanya langsung menemui atasan di lantai atas tanpa penjelasan awal tentang prosedur resmi, tenggat keberatan, maupun dokumen yang perlu dibawa.',
      'Jelaskan dasar hukumnya empatik, paparkan prosedur/tenggat keberatan tertulis, beri akses peta zona alternatif.',
    ],
    scores: [3, 1, 4, 2, 5],
    explanation:
      'Opsi E paling tepat karena menjunjung transparansi hukum dan hak informasi pemohon secara empatik. Penyediaan informasi peta zona resmi membantu masyarakat menemukan solusi usaha yang tetap patuh pada regulasi.',
  },
  {
    id: 'p2-tkp-9',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Instansi Anda sedang mengintegrasikan basis data layanan sosial bersama dua dinas lain. Pada tahap uji coba, sistem terus gagal melakukan sinkronisasi karena standar penulisan kode wilayah dan format tanggal di masing-masing dinas berbeda. Sebagai koordinator teknis dari instansi Anda, tindakan terbaik adalah...',
    options: [
      'Menarik diri sementara dari proyek integrasi dan tetap memakai basis data internal sendiri agar laporan rutin instansi Anda tidak ikut terganggu.',
      'Rapat teknis ketiga dinas, petakan beda format, sepakati standar interoperabilitas tertulis, atur uji ulang.',
      'Mengirimkan panduan format data versi instansi Anda lewat email resmi agar kedua dinas lain menyesuaikan sistem mereka sebelum uji coba berikutnya.',
      'Mengajak tim IT dinas lain berdiskusi informal menyamakan format kolom pemicu galat saja.',
      'Menunggu salah satu dinas lain mengambil inisiatif perbaikan lebih dulu karena Anda merasa format kode wilayah di instansi Anda sudah paling benar.',
    ],
    scores: [1, 5, 3, 4, 2],
    explanation:
      'Opsi B paling tepat karena mengedepankan kolaborasi lintas instansi yang terstruktur untuk menyepakati standar bersama secara terdokumentasi. Langkah ini menyelesaikan akar masalah teknis sekaligus memperkuat sinergi jangka panjang.',
  },
  {
    id: 'p2-tkp-10',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Dalam rapat koordinasi program bersama, mitra instansi Anda mengirim perwakilan pengganti yang tidak memiliki kewenangan mengambil keputusan, padahal beberapa keputusan penting harus disepakati hari itu. Langkah Anda adalah...',
    options: [
      'Tetap memaksakan pengambilan keputusan hari itu dan meminta perwakilan pengganti menandatangani kesepakatan meski ia menyatakan tidak berwenang.',
      'Membatalkan rapat dan menyalahkan mitra di depan peserta lain karena mengirim pengganti.',
      'Menyambut perwakilan, klarifikasi kewenangannya, sepakati hal teknis, dan jadwalkan konfirmasi pejabat berwenang mitra.',
      'Menunda seluruh pembahasan rapat tanpa menetapkan jadwal tindak lanjut maupun penanggung jawab konfirmasi keputusan berikutnya.',
      'Melanjutkan rapat hanya untuk membahas hal teknis dan mencatat keputusan penting sebagai pending menunggu arahan atasan masing-masing.',
    ],
    scores: [2, 1, 5, 3, 4],
    explanation:
      'Opsi C terbaik karena menghormati perwakilan mitra, memaksimalkan hal yang bisa diputuskan, dan memastikan keputusan strategis dikonfirmasi pihak berwenang.',
  },
  {
    id: 'p2-tkp-11',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Rombongan studi banding dari instansi daerah lain datang sesuai jadwal untuk mempelajari inovasi sistem arsip digital unit Anda. Mendadak pagi itu koordinator tim inovasi jatuh sakit dan tidak dapat hadir memandu presentasi. Langkah terbaik Anda sebagai anggota tim inti adalah...',
    options: [
      'Koordinasi dengan atasan dan tim, bagi peran paparan dan demo, sambut tamu profesional, catat tindak lanjutnya.',
      'Meminta rombongan membaca brosur profil inovasi di ruang rapat dan menunggu penjelasan tertulis dari koordinator setelah ia kembali bekerja.',
      'Mengambil alih seluruh paparan dan simulasi sistem secara mandiri sebaik mungkin, meski rincian lintas bidang belum disinkronkan dengan tim.',
      'Membatalkan kunjungan di tempat dan meminta tamu menjadwalkan ulang bulan depan.',
      'Menyambut tamu seadanya, menyampaikan gambaran umum inovasi, dan menjanjikan jawaban teknis melalui email beberapa hari kemudian.',
    ],
    scores: [5, 2, 4, 1, 3],
    explanation:
      'Opsi A paling tepat karena mengoptimalkan kerja sama tim dan pembagian peran yang jelas sehingga hubungan antarinstansi tetap terjaga profesional. Pencatatan tindak lanjut juga memastikan kesinambungan informasi internal.',
  },
  {
    id: 'p2-tkp-12',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Program kolaborasi pendampingan UMKM antara instansi Anda dan sebuah perguruan tinggi baru saja selesai dengan hasil memuaskan dan akan dilanjutkan tahun depan. Namun, Anda memperoleh informasi bahwa pimpinan unit kerja mitra di kampus tersebut akan segera berganti bulan depan. Tindakan paling strategis untuk menjaga keberlanjutan jejaring kerja adalah...',
    options: [
      'Menyimpan arsip laporan proyek dengan rapi di unit Anda dan menunggu pihak kampus menghubungi kembali setelah pimpinan barunya resmi menjabat.',
      'Dokumentasikan capaian bersama, perkenalkan diri ke calon pengganti saat silaturahmi, dan sepakati serah terima program.',
      'Menganggap kerja sama selesai dan menghentikan komunikasi dengan tim kampus.',
      'Mengirimkan laporan akhir resmi kepada pimpinan lama dan meminta kontak pejabat baru untuk dihubungi kembali saat program tahun depan dimulai.',
      'Mengirim pesan terima kasih pribadi kepada pimpinan lama tanpa menyiapkan dokumentasi keberlanjutan program kolaborasi tersebut.',
    ],
    scores: [3, 5, 1, 4, 2],
    explanation:
      'Opsi B paling tepat karena melembagakan kemitraan melalui dokumentasi bersama dan transisi hubungan yang proaktif kepada pejabat pengganti. Strategi ini mencegah putusnya jejaring kerja akibat rotasi pimpinan di pihak mitra.',
  },
  {
    id: 'p2-tkp-13',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Dua unit mitra sama-sama mengklaim satu mata anggaran program bersama sehingga kegiatan lapangan terancam tertunda. Langkah Anda sebagai penghubung adalah...',
    options: [
      'Memihak unit yang lebih dulu menghubungi Anda dan memberi mereka prioritas memakai anggaran agar kegiatan lapangan dapat segera berjalan.',
      'Meminta kedua unit berunding menyelesaikan klaim anggaran itu sendiri dan melaporkan hasilnya kepada Anda sebelum kegiatan lapangan dimulai.',
      'Membagi anggaran sama rata kepada kedua unit tanpa memeriksa dokumen perencanaan, agar keduanya merasa diperlakukan adil dan kegiatan berjalan.',
      'Menunda kegiatan tanpa batas waktu sampai salah satu unit mengalah.',
      'Periksa dokumen perencanaan bersama kedua unit, sepakati anggaran sesuai dokumen, dan catat kesepakatannya tertulis.',
    ],
    scores: [2, 4, 3, 1, 5],
    explanation:
      'Opsi E terbaik karena menyelesaikan klaim anggaran berdasarkan dokumen perencanaan secara transparan dan tertulis, bukan keberpihakan.',
  },
  {
    id: 'p2-tkp-14',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Hasil kerja tim lintas unit yang Anda koordinasikan dipresentasikan rekan dari unit lain seolah-olah capaian unitnya sendiri, tanpa menyebut kontribusi tim Anda. Sikap Anda adalah...',
    options: [
      'Hubungi rekan itu secara pribadi dan santun, sampaikan fakta kontribusi tim, usulkan penyebutan bersama berikutnya.',
      'Membalas dengan mempresentasikan capaian unitnya sebagai capaian unit Anda pada forum berikutnya.',
      'Diam saja dan membiarkan presentasi itu berlalu demi menjaga hubungan antarunit, sambil berharap kontribusi tim diakui pada kesempatan lain.',
      'Mengeluhkan hal itu kepada rekan-rekan satu unit agar mereka waspada, tanpa mengonfirmasi langsung kepada rekan yang mempresentasikannya.',
      'Melaporkan langsung ke pimpinan tertinggi dengan melampirkan bukti kontribusi tim, tanpa konfirmasi terlebih dahulu ke yang bersangkutan.',
    ],
    scores: [5, 1, 4, 2, 3],
    explanation:
      'Opsi A terbaik karena menegur secara profesional dan berorientasi solusi bersama, menjaga jejaring kerja tanpa membiarkan pengakuan yang tidak adil.',
  },
  {
    id: 'p2-tkp-15',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Mitra komunitas yang membantu program instansi Anda meminta data penerima manfaat program untuk keperluan penggalangan dana organisasinya sendiri. Langkah Anda adalah...',
    options: [
      'Meminta waktu memeriksa aturan dan berkonsultasi kepada atasan sebelum memberi jawaban, tanpa menjelaskan sementara batasan data kepada mitra.',
      'Memutus kerja sama saat itu juga tanpa memberi penjelasan kepada mitra komunitas.',
      'Memberikan seluruh data penerima manfaat karena mitra sudah banyak membantu program dan data itu akan dipakai untuk penggalangan dana mereka.',
      'Jelaskan perlindungan data, tolak data pribadi penerima, tawarkan agregat anonim dan surat dukungan resmi.',
      'Memberikan data sebagian saja, hanya nama dan nomor telepon penerima manfaat, agar mitra tetap terbantu tanpa menerima seluruh berkas program.',
    ],
    scores: [3, 1, 2, 5, 4],
    explanation:
      'Opsi D terbaik karena melindungi data pribadi penerima manfaat sambil tetap mendukung mitra melalui data agregat anonim dan dukungan resmi yang sah.',
  },
  {
    id: 'p2-tkp-16',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Jejaring alumni pelatihan yang Anda ikuti menawarkan sesi berbagi gratis tentang pengelolaan data untuk pegawai instansi Anda. Sikap Anda adalah...',
    options: [
      'Menolak tawaran sesi berbagi tersebut karena berada di luar program resmi instansi dan belum tercantum dalam rencana pelatihan tahunan pegawai.',
      'Meminta alumni mengganti materi sesuai keinginan pribadi Anda sebelum sesi diumumkan.',
      'Menghadiri sesi itu sendiri untuk menambah wawasan, lalu membagikan ringkasannya kepada rekan satu unit bila materi dirasa bermanfaat bagi pekerjaan.',
      'Sampaikan tawaran ke atasan dan unit terkait, usulkan jadwal dan peserta relevan, bantu koordinasi pelaksanaannya.',
      'Menunggu instruksi atasan tanpa meneruskan informasi tawaran, karena khawatir sesi gratis itu mengganggu jadwal kerja pegawai yang sudah padat.',
    ],
    scores: [2, 1, 4, 5, 3],
    explanation:
      'Opsi D terbaik karena memanfaatkan jejaring profesional untuk peningkatan kapasitas tim melalui jalur koordinasi yang tepat.',
  },
  {
    id: 'p2-tkp-17',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Di grup percakapan kantor, beberapa rekan menertawakan logat daerah pegawai baru yang berbeda dari mayoritas. Sikap Anda adalah...',
    options: [
      'Ikut menertawakan logatnya agar suasana grup tetap akrab dengan rekan lain.',
      'Diam saja dan tidak ikut menertawakan, karena menganggap candaan di grup kantor bukan urusan Anda selama tidak ditujukan kepada Anda pribadi.',
      'Menghubungi pegawai baru secara pribadi untuk memberi dukungan moral dan menyarankannya melapor kepada atasan bila ejekan serupa masih berlanjut.',
      'Meminta pegawai baru menyesuaikan logatnya saat berbicara di kantor agar tidak lagi menjadi bahan candaan rekan-rekan mayoritas.',
      'Ingatkan santun bahwa logat patut dihormati, hentikan candaan itu, dan sapa pegawai baru dengan ramah di grup.',
    ],
    scores: [1, 3, 4, 2, 5],
    explanation:
      'Opsi E terbaik karena berani menghentikan ejekan, menghormati identitas daerah, dan merangkul pegawai baru.',
  },
  {
    id: 'p2-tkp-18',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Seorang warga menolak dilayani pegawai perempuan dan meminta diganti pegawai laki-laki tanpa alasan terkait layanan. Sikap Anda adalah...',
    options: [
      'Segera mengganti petugas dengan pegawai laki-laki agar warga tidak marah dan antrean layanan tetap berjalan lancar tanpa perdebatan berkepanjangan.',
      'Mengabaikan warga tersebut untuk sementara dan memanggil nomor antrean berikutnya, berharap ia bersedia dilayani petugas yang tersedia kemudian.',
      'Meminta pegawai perempuan itu mengalah dan bertukar tempat demi kenyamanan warga, agar suasana ruang layanan kembali tenang.',
      'Jelaskan santun semua petugas kompeten dan setara, layani sesuai antrean, pastikan pegawai tidak direndahkan.',
      'Mencatat nama warga itu untuk dipersulit pada layanan berikutnya.',
    ],
    scores: [4, 2, 3, 5, 1],
    explanation:
      'Opsi D terbaik karena menegakkan kesetaraan dan martabat pegawai sambil tetap melayani warga secara profesional.',
  },
  {
    id: 'p2-tkp-19',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Rekan Anda meminta bertukar jadwal piket akhir pekan karena bertepatan dengan hari raya agamanya, sementara jadwal sudah ditetapkan. Sikap Anda adalah...',
    options: [
      'Menolak pertukaran tersebut karena jadwal piket resmi yang sudah ditetapkan atasan tidak boleh diubah dengan alasan apa pun.',
      'Menyuruhnya mengajukan cuti tahunan saja agar jadwal piket akhir pekan tetap berjalan tanpa perlu mencari petugas pengganti.',
      'Mengabaikan permintaannya dan berharap persoalan itu selesai sendiri ketika jadwal piket akhir pekan tersebut tiba nanti.',
      'Bersedia bertukar, tetapi ia harus mengganti dua kali lipat pada akhir pekan berikutnya.',
      'Bersedia bertukar bila memungkinkan, membantu persetujuan atasan dan pencatatan jadwal agar tetap tertib.',
    ],
    scores: [3, 4, 1, 2, 5],
    explanation:
      'Opsi E terbaik karena menghormati hari raya rekan sambil menjaga ketertiban administrasi jadwal piket.',
  },
  {
    id: 'p2-tkp-20',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Materi promosi program kantor Anda memakai motif dan simbol budaya suatu komunitas tanpa pernah meminta izin atau menyebut sumbernya. Anda menyadari hal itu sebelum materi diterbitkan. Langkah Anda adalah...',
    options: [
      'Mengusulkan penundaan terbit, meminta izin dan masukan komunitas, lalu mencantumkan atribusi yang layak.',
      'Menerbitkan materi itu sesuai jadwal karena motif budaya tradisional pada dasarnya adalah milik publik yang bebas dipakai siapa saja.',
      'Mengganti motif tersebut dengan gambar stok generik yang aman agar materi promosi tetap bisa diterbitkan tepat waktu tanpa perdebatan.',
      'Menghapus seluruh materi promosi yang sudah disiapkan tim tanpa memberi tahu siapa pun agar masalahnya tidak menjadi besar.',
      'Menunggu ada protes dari komunitas, baru meminta maaf dan menarik materi promosi itu.',
    ],
    scores: [5, 2, 4, 3, 1],
    explanation:
      'Opsi A terbaik karena menghormati hak dan martabat komunitas pemilik budaya serta mencegah konflik sebelum publikasi.',
  },
  {
    id: 'p2-tkp-21',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Sebagian warga lanjut usia menolak digitalisasi arsip desa karena khawatir dokumen adat mereka disalahgunakan pihak luar. Langkah Anda adalah...',
    options: [
      'Memaksakan digitalisasi sesuai jadwal karena program itu merupakan kebijakan instansi yang harus dilaksanakan oleh semua desa.',
      'Menghentikan program digitalisasi di desa itu dan menyalahkan warga lanjut usia yang menolak karena dianggap menghambat kemajuan.',
      'Sosialisasi bertahap bersama tokoh adat, jelaskan batas akses data, beri pilihan persetujuan dokumen sensitif.',
      'Mendigitalisasi arsip itu diam-diam agar program tetap berjalan tanpa penolakan terbuka.',
      'Hanya mendigitalisasi arsip milik warga yang masih muda dan membiarkan dokumen adat warga lanjut usia tetap tersimpan manual.',
    ],
    scores: [3, 2, 5, 1, 4],
    explanation:
      'Opsi C terbaik karena menghormati kearifan lokal dan membangun persetujuan berbasis pemahaman, bukan paksaan.',
  },
  {
    id: 'p2-tkp-22',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Rekan penyandang disabilitas mobilitas tidak pernah diajak dalam kegiatan lapangan tim dengan alasan medan sulit, padahal ia ingin berkontribusi. Sikap Anda adalah...',
    options: [
      'Membiarkan ia tidak diajak kegiatan lapangan karena alasan keselamatan di medan yang sulit memang terdengar masuk akal bagi tim.',
      'Menyuruhnya fokus pada pekerjaan administrasi di kantor saja dan tidak ikut kegiatan lapangan.',
      'Mengajaknya ikut kegiatan lapangan berikutnya tanpa persiapan akses apa pun supaya ia merasa diperlakukan sama seperti rekan lain.',
      'Diskusi dengannya soal peran yang bisa dijalankan, sesuaikan tugas dan aksesibilitas, usulkan ke ketua tim.',
      'Mengusulkan kepada ketua tim agar rekan tersebut diberi peran lapangan yang aksesibel pada kegiatan berikutnya.',
    ],
    scores: [3, 1, 2, 5, 4],
    explanation:
      'Opsi D terbaik karena melibatkan rekan tersebut dalam merancang peran dan aksesibilitas, bukan mengecualikannya atas nama keselamatan.',
  },
  {
    id: 'p2-tkp-23',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Dalam persiapan acara resmi daerah, muncul perdebatan apakah sambutan pembuka memakai bahasa daerah setempat atau bahasa Indonesia sepenuhnya. Sikap Anda adalah...',
    options: [
      'Mengusulkan sambutan dwibahasa: pembuka-penutup bahasa daerah berterjemahan ringkas, isi bahasa Indonesia.',
      'Memaksakan bahasa Indonesia sepenuhnya karena acara tersebut bersifat resmi dan dihadiri undangan dari berbagai daerah lain.',
      'Memaksakan bahasa daerah sepenuhnya dalam sambutan pembuka sebagai bentuk pelestarian budaya, meski banyak undangan tidak memahaminya.',
      'Menghilangkan sambutan pembuka dari susunan acara agar perdebatan bahasa berhenti.',
      'Menyerahkan keputusan pilihan bahasa itu kepada pembawa acara untuk ditentukan sendiri pada hari pelaksanaan acara nanti.',
    ],
    scores: [5, 4, 2, 1, 3],
    explanation:
      'Opsi A terbaik karena menghargai budaya lokal sekaligus menjaga keterpahaman seluruh undangan.',
  },
  {
    id: 'p2-tkp-24',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Di loket unit Anda, satu akun aplikasi layanan dipakai bergantian oleh empat petugas dengan kata sandi yang sama agar praktis. Sikap Anda adalah...',
    options: [
      'Melanjutkan kebiasaan akun bersama itu karena sudah lama berjalan dan selama ini belum pernah menimbulkan masalah di loket.',
      'Meminta kata sandi akun bersama itu diganti secara berkala dan hanya dibagikan kepada empat petugas loket yang berwenang.',
      'Mengusulkan akun pribadi tiap petugas sesuai kewenangan, membantu pengajuannya, dan menghentikan akun bersama.',
      'Menulis kata sandi di catatan tempel dekat komputer loket agar tidak mudah lupa.',
      'Menggunakan akun bersama itu hanya saat antrean warga sedang panjang, sedangkan pada jam sepi memakai akun masing-masing.',
    ],
    scores: [2, 4, 5, 1, 3],
    explanation:
      'Opsi C terbaik karena akun pribadi menjaga akuntabilitas dan keamanan data layanan.',
  },
  {
    id: 'p2-tkp-25',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Pembaruan aplikasi dinas wajib dipasang minggu ini, tetapi Anda khawatir tampilan barunya membingungkan dan mengganggu layanan. Langkah Anda adalah...',
    options: [
      'Menunda pemasangan pembaruan wajib itu sampai ada teguran resmi dari atasan atau tim teknologi informasi instansi Anda.',
      'Memasang pembaruan, mempelajari panduannya di luar jam layanan, menyiapkan catatan penting untuk rekan loket.',
      'Memasang pembaruan saat antrean terpanjang agar sekalian terbiasa dengan tampilan baru.',
      'Meminta rekan satu loket memasangkan pembaruan itu di komputer Anda tanpa perlu mempelajari perubahan fiturnya sama sekali.',
      'Kembali memakai versi lama aplikasi dinas itu setelah pembaruan wajib selesai dipasang agar pekerjaan terasa lebih familiar.',
    ],
    scores: [3, 5, 1, 4, 2],
    explanation:
      'Opsi B terbaik karena patuh pada pembaruan keamanan sekaligus menyiapkan diri dan tim menghadapi perubahan.',
  },
  {
    id: 'p2-tkp-26',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Seorang rekan membagikan tangkapan layar berisi data nama dan nomor telepon pemohon ke grup percakapan umum untuk meminta saran penanganan. Sikap Anda adalah...',
    options: [
      'Ikut memberikan saran penanganan kasus pemohon itu langsung di grup percakapan umum tempat tangkapan layar dibagikan.',
      'Ingatkan agar data dihapus, sarankan kanal resmi terbatas, laporkan insiden sesuai prosedur keamanan data.',
      'Menyimpan tangkapan layar itu di ponsel sebagai bahan belajar penanganan kasus.',
      'Menegur rekan tersebut dengan kata-kata keras di depan seluruh anggota grup agar ia jera membagikan data seperti itu lagi.',
      'Diam saja dan tidak ikut campur karena niat rekan tersebut sebenarnya baik, yaitu meminta saran penanganan yang tepat.',
    ],
    scores: [3, 5, 1, 4, 2],
    explanation:
      'Opsi B terbaik karena menghentikan penyebaran data pribadi dan mengarahkan penanganan ke kanal yang aman.',
  },
  {
    id: 'p2-tkp-27',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Instansi Anda meluncurkan dasbor pemantauan kinerja baru dan atasan meminta Anda menjadi pengguna awal yang memberi masukan. Sikap Anda adalah...',
    options: [
      'Menolak peran pengguna awal itu karena mempelajari dasbor pemantauan baru hanya akan menambah beban kerja harian Anda.',
      'Menggunakan dasbor baru itu sekadarnya untuk kebutuhan laporan rutin tanpa pernah menyampaikan masukan perbaikan apa pun.',
      'Mempelajari fiturnya, mencatat kendala dan usulan berbasis pengalaman pakai, menyampaikannya di forum evaluasi.',
      'Meminta rekan lain yang lebih akrab teknologi menggantikan peran pengguna awal itu.',
      'Menggunakan dasbor pemantauan itu hanya ketika atasan sedang memeriksa, lalu kembali ke cara pencatatan lama sesudahnya.',
    ],
    scores: [2, 4, 5, 1, 3],
    explanation:
      'Opsi C terbaik karena aktif mencoba sistem baru dan memberi masukan berbasis pengalaman pakai.',
  },
  {
    id: 'p2-tkp-28',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Saat bekerja dari kafe dalam perjalanan dinas, Anda perlu mengakses sistem internal instansi dan hanya tersedia wifi publik gratis. Langkah Anda adalah...',
    options: [
      'Langsung masuk lewat wifi publik karena pekerjaan mendesak dan tenggat laporan harus dipenuhi sore ini juga.',
      'Memakai wifi publik sebentar saja untuk membuka sistem internal karena antrean pekerjaan sudah menumpuk sejak pagi.',
      'Menunda akses sistem internal sampai ada jaringan aman atau VPN resmi, sambil mengerjakan tugas luring.',
      'Meminjam ponsel pengunjung lain di kafe untuk tethering agar bisa segera membuka sistem internal.',
      'Masuk lewat akun rekan kerja agar akun Anda sendiri tetap aman dari risiko jaringan publik.',
    ],
    scores: [3, 4, 5, 2, 1],
    explanation:
      'Opsi C terbaik karena melindungi sistem internal dari risiko jaringan publik yang tidak aman.',
  },
  {
    id: 'p2-tkp-29',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Dokumen kerja penting unit Anda hanya tersimpan di satu komputer loket yang sudah tua dan sering bermasalah. Langkah Anda adalah...',
    options: [
      'Membiarkan saja karena selama ini dokumen belum pernah hilang meski komputer loket sering bermasalah dan masih bisa dinyalakan.',
      'Mencadangkan dokumen ke penyimpanan resmi instansi secara berkala dan mengusulkan prosedur cadangan unit.',
      'Menyalin seluruh dokumen ke flashdisk pribadi lalu membawanya pulang setiap selesai jam layanan agar selalu ada salinan di tangan Anda.',
      'Mencetak semua dokumen penting dan menjadikannya satu-satunya cadangan di lemari arsip loket.',
      'Menunggu sampai komputer loket diganti unit baru, baru memikirkan cara mencadangkan dokumennya.',
    ],
    scores: [2, 5, 3, 4, 1],
    explanation:
      'Opsi B terbaik karena pencadangan berkala ke penyimpanan resmi melindungi dokumen unit dari kerusakan perangkat.',
  },
  {
    id: 'p2-tkp-30',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Sebagian rekan masih meminta tanda tangan basah dan stempel pada surat yang sebenarnya sudah dapat ditandatangani secara elektronik sesuai ketentuan. Sikap Anda adalah...',
    options: [
      'Mengikuti cara lama dengan tanda tangan basah dan stempel agar tidak perlu berdebat dengan rekan senior yang sudah terbiasa bertahun-tahun.',
      'Menjelaskan ketentuan tanda tangan elektronik dan cara verifikasinya, lalu membantu rekan yang belum terbiasa.',
      'Menandatangani secara elektronik lalu membubuhkan stempel hasil pindaian agar surat terlihat resmi.',
      'Mengirim surat tanpa tanda tangan apa pun dan berharap penerima tetap memprosesnya seperti biasa.',
      'Meminta atasan memaksa semua rekan beralih ke tanda tangan elektronik mulai hari itu juga melalui instruksi tertulis yang tegas.',
    ],
    scores: [4, 5, 2, 1, 3],
    explanation:
      'Opsi B terbaik karena mendorong adaptasi digital dengan edukasi, bukan paksaan atau jalan pintas yang tidak sah.',
  },
  {
    id: 'p2-tkp-31',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Chatbot layanan instansi Anda beberapa kali memberi jawaban keliru tentang syarat dokumen sehingga warga datang dengan berkas salah. Langkah Anda adalah...',
    options: [
      'Membiarkan saja karena chatbot bukan tanggung jawab unit Anda dan pengelolaannya ada di bagian lain instansi.',
      'Menyarankan warga tidak memakai chatbot lagi dan langsung datang bertanya ke loket layanan setiap membutuhkan informasi.',
      'Mencatat jawaban keliru, melaporkannya ke pengelola sistem dengan usulan perbaikan, dan memasang koreksi di loket.',
      'Menjawab keluhan warga dengan menyalahkan teknologi chatbot yang memang belum sempurna dan sulit diprediksi jawabannya.',
      'Menghapus chatbot dari laman layanan tanpa persetujuan pengelola agar warga tidak lagi menerima jawaban keliru.',
    ],
    scores: [2, 4, 5, 1, 3],
    explanation:
      'Opsi C terbaik karena memperbaiki sumber masalah sekaligus melindungi warga dari informasi keliru.',
  },
  {
    id: 'p2-tkp-32',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda ditunjuk memverifikasi daftar penerima bantuan, dan ternyata nama kerabat dekat Anda termasuk calon penerima yang datanya meragukan. Sikap Anda adalah...',
    options: [
      'Meloloskan kerabat Anda karena keluarga harus dibantu, apalagi kondisi ekonominya memang sedang sangat sulit tahun ini.',
      'Menyatakan konflik kepentingan ke atasan, meminta verifikasi dialihkan ke petugas lain, dan tidak ikut menilainya.',
      'Memverifikasi lebih ketat hanya pada kerabat Anda, memeriksa ulang semua dokumennya, agar terlihat adil di mata rekan.',
      'Menghapus nama kerabat Anda dari daftar calon penerima tanpa pemeriksaan agar tidak menimbulkan kecurigaan.',
      'Meminta rekan meloloskan nama tersebut atas nama Anda supaya tidak terlihat Anda yang mengambil keputusan.',
    ],
    scores: [1, 5, 4, 3, 2],
    explanation:
      'Opsi B terbaik karena menghindari konflik kepentingan secara transparan dan menjaga objektivitas verifikasi.',
  },
  {
    id: 'p2-tkp-33',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda menyadari belakangan ini sering bermain gim di ponsel saat jam layanan sepi sehingga respons terhadap warga yang datang menjadi lambat. Sikap Anda adalah...',
    options: [
      'Melanjutkan kebiasaan itu karena layanan tetap berjalan dan warga yang datang tetap Anda layani pada akhirnya juga.',
      'Mengatur kebiasaan: ponsel disimpan saat bertugas, waktu sepi dipakai merapikan berkas dan mempelajari ketentuan.',
      'Bermain gim hanya bila atasan tidak ada di ruangan dan tidak ada rekan yang memperhatikan meja layanan Anda.',
      'Meminta rekan di sebelah meja menegur Anda setiap kali terlihat bermain gim saat jam layanan masih berlangsung di loket.',
      'Menghapus gim dari ponsel tetapi menggantinya dengan membuka media sosial setiap kali layanan sedang sepi.',
    ],
    scores: [2, 5, 1, 4, 3],
    explanation:
      'Opsi B terbaik karena disiplin diri dan pemanfaatan waktu kerja untuk peningkatan layanan.',
  },
  {
    id: 'p2-tkp-34',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Unit lain menjanjikan penyelesaian berkas warga dalam tiga hari, tetapi sudah dua minggu belum selesai dan warga menagih janji itu kepada Anda. Langkah Anda adalah...',
    options: [
      'Menyalahkan unit lain di depan warga karena keterlambatan itu memang bukan kesalahan unit Anda sama sekali.',
      'Meminta warga menunggu tanpa kepastian sambil berharap unit terkait segera menyelesaikan berkasnya dalam waktu dekat.',
      'Mengecek status ke unit terkait, memberi tahu warga perkembangan dan perkiraan waktu yang jujur, lalu mengawalnya.',
      'Membuat janji baru yang lebih cepat, misalnya selesai besok, agar warga tenang dan tidak lagi menagih hari ini di loket.',
      'Mengarahkan warga mengadu ke media sosial instansi agar unit terkait merasa tertekan dan segera bergerak.',
    ],
    scores: [2, 4, 5, 1, 3],
    explanation:
      'Opsi C terbaik karena bertanggung jawab atas janji layanan instansi secara keseluruhan, bukan lepas tangan.',
  },
  {
    id: 'p2-tkp-35',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda kesal dengan kebijakan atasan dan tergoda menulis kritik bernada sinis di media sosial pribadi dengan menyebut nama instansi. Sikap Anda adalah...',
    options: [
      'Menulis kritik itu di akun pribadi karena menyampaikan pendapat adalah hak Anda sebagai warga negara yang bebas.',
      'Menulis kritik dengan akun samaran yang tidak memakai nama asli agar tidak ketahuan oleh atasan dan rekan kerja.',
      'Mengeluhkan kebijakan atasan itu kepada warga yang Anda layani agar mereka tahu kondisi di dalam instansi.',
      'Menahan diri di ruang publik dan menyampaikan masukan lewat forum internal dengan data serta usulan perbaikan.',
      'Mengajak rekan-rekan ramai-ramai menulis kritik sinis di media sosial masing-masing dengan menyebut nama instansi.',
    ],
    scores: [4, 2, 3, 5, 1],
    explanation:
      'Opsi D terbaik karena menjaga marwah instansi dan menyampaikan kritik secara konstruktif melalui jalur yang tepat.',
  },
  {
    id: 'p2-tkp-36',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Sudah sebulan Anda lembur hampir setiap malam, mulai sulit berkonsentrasi, dan kualitas pekerjaan menurun. Langkah Anda adalah...',
    options: [
      'Memaksakan diri terus lembur setiap malam karena lembur menunjukkan dedikasi dan loyalitas Anda kepada instansi dan atasan.',
      'Mengurangi kualitas pekerjaan, misalnya memeriksa berkas sekilas saja, agar bisa pulang tepat waktu setiap hari kerja.',
      'Menolak semua tugas tambahan tanpa penjelasan apa pun kepada atasan, berapa pun urgensi pekerjaan tersebut.',
      'Menyembunyikan kondisi Anda dari atasan dan rekan agar tidak dianggap lemah atau tidak mampu mengemban tugas.',
      'Menyampaikan beban kerja ke atasan dengan data, mengusulkan prioritas dan pembagian ulang, serta menjaga istirahat.',
    ],
    scores: [2, 1, 4, 3, 5],
    explanation:
      'Opsi E terbaik karena profesionalisme mencakup pengelolaan beban kerja yang jujur dan berkelanjutan, bukan memaksakan diri hingga kualitas runtuh.',
  },
  {
    id: 'p2-tkp-37',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda menemukan dokumen berisi data pribadi warga tertinggal di mesin fotokopi bersama setelah jam layanan. Langkah Anda adalah...',
    options: [
      'Mengamankan dokumen, menyerahkannya ke penanggung jawab unit, dan mengingatkan rekan soal prosedur dokumen sensitif.',
      'Membiarkannya di mesin fotokopi karena bukan dokumen saya dan pemiliknya tentu akan kembali mencarinya sendiri nanti.',
      'Membaca sekilas isi dokumen untuk mengenali pemiliknya, lalu menyerahkannya setelah tahu data warga siapa yang tertinggal.',
      'Membuangnya ke tempat sampah biasa di dekat mesin fotokopi agar meja layanan terlihat rapi untuk keesokan harinya.',
      'Memotret halaman pertamanya lalu membagikannya ke grup umum kantor sebagai pengingat agar rekan lebih berhati-hati.',
    ],
    scores: [5, 4, 3, 2, 1],
    explanation:
      'Opsi A terbaik karena melindungi data pribadi warga dan memperkuat prosedur keamanan dokumen.',
  },
  {
    id: 'p2-tkp-38',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda ditawari pekerjaan sampingan berbayar yang jadwalnya sering bentrok dengan tugas dinas dan memakai keahlian dari jabatan Anda. Sikap Anda adalah...',
    options: [
      'Menerima diam-diam tanpa melapor, selama pekerjaan sampingan dikerjakan di luar jam dinas dan tidak ada yang mengetahuinya.',
      'Menerima tawaran itu lalu mengatur jadwal dinas mengikuti jadwal sampingan, termasuk meminta tukar piket bila bentrok.',
      'Meminta rekan menggantikan tugas dinas saya setiap kali bentrok, dengan imbalan gantian piket pada kesempatan lain.',
      'Menolak atau meminta izin resmi sesuai ketentuan benturan kepentingan, dan memastikan tugas dinas tetap prioritas utama.',
      'Menerima dengan syarat bayarannya lebih besar dari gaji dinas, karena risiko benturan jadwal jadi sepadan untuk ditanggung.',
    ],
    scores: [2, 1, 4, 5, 3],
    explanation:
      'Opsi D terbaik karena mematuhi ketentuan benturan kepentingan dan menjaga prioritas tugas negara.',
  },
  {
    id: 'p2-tkp-39',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Sebuah yayasan yang tidak jelas legalitasnya meminta izin menggalang donasi kemanusiaan di lingkungan kantor, dan belakangan Anda mendengar dana serupa diduga dialihkan ke kelompok ekstrem. Langkah Anda adalah...',
    options: [
      'Mengizinkan penggalangan dana di area kantor karena tujuannya kemanusiaan dan yayasan berjanji menyalurkan bantuan dengan aman.',
      'Ikut berdonasi di depan pegawai lain agar terlihat peduli, tanpa menanyakan legalitas yayasan dan tujuan akhir dananya.',
      'Melarang semua penggalangan dana di lingkungan kantor tanpa kecuali, termasuk kegiatan sosial resmi yang sudah terjadwal.',
      'Menyebarkan dugaan pengalihan dana itu ke media sosial dengan menyebut nama yayasan agar masyarakat ikut mewaspadainya.',
      'Memverifikasi legalitas yayasan, menahan izin sampai jelas dan melaporkan dugaan itu secara resmi melalui jalur instansi.',
    ],
    scores: [3, 2, 4, 1, 5],
    explanation:
      'Opsi E terbaik karena waspada terhadap pendanaan ekstremisme sambil tetap bertindak berdasarkan verifikasi dan jalur resmi.',
  },
  {
    id: 'p2-tkp-40',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Seorang rekan menolak mengikuti upacara bendera dan mengajak pegawai lain ikut menolak dengan alasan ideologi yang menolak negara. Sikap Anda adalah...',
    options: [
      'Tetap mengikuti upacara, menolak ajakan itu, dan melaporkannya kepada atasan atau pembina kepegawaian secara bijak.',
      'Ikut menolak mengikuti upacara bersama rekan tersebut agar tidak dikucilkan dari pergaulan sehari-hari di unit kerja.',
      'Memaki rekan tersebut di depan pegawai lain saat persiapan upacara agar ia berhenti mengajak pegawai lain menolak.',
      'Pura-pura sakit setiap kali ada upacara bendera, lalu beristirahat di ruangan sampai kegiatan selesai.',
      'Mengajak pegawai lain memboikot rekan tersebut dalam pekerjaan, misalnya tidak melibatkan dia dalam rapat dan tugas tim.',
    ],
    scores: [5, 1, 2, 4, 3],
    explanation:
      'Opsi A terbaik karena menunjukkan kesetiaan pada negara dan menangani ajakan anti-negara melalui jalur pembinaan resmi.',
  },
  {
    id: 'p2-tkp-41',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Akun anonim menandai akun media sosial resmi instansi Anda dengan konten rekrutmen kelompok ekstrem dan ajakan kekerasan. Langkah Anda adalah...',
    options: [
      'Memblokir akun tersebut dan melaporkan unggahannya lewat fitur platform, tanpa mendokumentasikannya untuk laporan resmi instansi.',
      'Mengabaikan tanda itu karena hanya akun anonim dan kontennya mungkin akan hilang sendiri dari linimasa instansi.',
      'Meneruskan konten itu ke grup pribadi pegawai untuk dibahas ramai-ramai, termasuk membagikan tautan unggahan aslinya.',
      'Mendokumentasikan unggahan, melaporkannya lewat platform dan ke pengelola akun serta atasan, tanpa menyebarluaskannya.',
      'Menghapus tanda dan memblokir akun itu secepatnya tanpa dokumentasi atau laporan, agar akun instansi terlihat bersih kembali.',
    ],
    scores: [4, 3, 1, 5, 2],
    explanation:
      'Opsi D terbaik karena mendokumentasikan dan melaporkan konten ekstrem melalui jalur resmi tanpa ikut menyebarluaskannya.',
  },
  {
    id: 'p2-tkp-42',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Dalam sebuah pelatihan, narasumber tamu menyisipkan narasi bahwa demokrasi dan Pancasila harus diganti dengan sistem lain melalui perjuangan apa pun. Sikap Anda adalah...',
    options: [
      'Menyetujui narasi narasumber di depan peserta lain agar suasana pelatihan tetap kondusif dan tidak terjadi perdebatan panjang.',
      'Keluar ruangan sambil berteriak memprotes narasumber, lalu mengajak peserta di luar untuk ikut menyampaikan penolakan.',
      'Tidak terpengaruh, mencatat materi yang menyimpang, dan melaporkannya kepada penyelenggara serta atasan usai pelatihan.',
      'Merekam potongan ceramah itu dan mengunggahnya ke media sosial dengan komentar yang menghasut publik untuk menyerang narasumber.',
      'Mengajak peserta lain meninggalkan pelatihan secara massal saat itu juga sebagai bentuk protes terbuka terhadap narasumber.',
    ],
    scores: [2, 3, 5, 1, 4],
    explanation:
      'Opsi C terbaik karena menolak paham anti-Pancasila secara tenang dan melaporkannya melalui jalur resmi.',
  },
  {
    id: 'p2-tkp-43',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Tokoh lingkungan mengusulkan bantuan sosial dari instansi Anda hanya diberikan kepada warga seagama dengannya agar lebih tepat sasaran menurutnya. Sikap Anda adalah...',
    options: [
      'Menyetujui usulan tokoh itu demi menjaga hubungan baik, lalu menyalurkan bantuan hanya kepada warga seagama dengannya.',
      'Memberikan bantuan diam-diam kepada kelompok lain sebagai penyeimbang, tanpa mengubah daftar penerima yang sudah disepakati tokoh.',
      'Menolak usulan itu dengan kasar di depan warga yang berkumpul, agar tokoh tersebut tidak lagi mencampuri penyaluran bantuan.',
      'Menunda penyaluran bantuan tanpa batas waktu sampai tokoh lingkungan dan warga mencapai kesepakatan sendiri soal penerima.',
      'Menjelaskan santun bahwa bantuan negara berdasar kebutuhan tanpa diskriminasi agama, dan menyalurkan sesuai data valid.',
    ],
    scores: [2, 4, 1, 3, 5],
    explanation:
      'Opsi E terbaik karena menegakkan keadilan dan nondiskriminasi dalam penyaluran bantuan negara.',
  },
  {
    id: 'p2-tkp-44',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Saat pembagian bantuan bencana oleh tim Anda, seorang rekan menolak melayani warga yang ia anggap berbeda ideologi dan meminta warga itu dilayani petugas lain saja. Sikap Anda adalah...',
    options: [
      'Mengambil alih melayani warga itu, mengingatkan rekan secara pribadi, dan melapor ke koordinator bila kejadian berulang.',
      'Membiarkan rekan menolak melayani karena ia berhak atas keyakinan pribadinya, selama warga akhirnya tetap dilayani petugas lain.',
      'Ikut menolak melayani warga tersebut agar tim tetap kompak di lapangan dan tidak terjadi perdebatan di depan warga lain.',
      'Memindahkan rekan itu ke tugas logistik di belakang posko dan mengambil alih pelayanan warga tersebut sampai selesai.',
      'Meminta warga tersebut menunggu di antrean paling akhir sampai semua warga lain selesai dilayani oleh tim bantuan bencana.',
    ],
    scores: [5, 3, 1, 4, 2],
    explanation:
      'Opsi A terbaik karena memastikan warga tetap terlayani, menegur diskriminasi secara pribadi, dan menindaklanjuti melalui koordinator bila terulang.',
  },
  {
    id: 'p2-tkp-45',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Seorang warga meminta instansi Anda memberi dukungan resmi berupa logo dan sambutan tertulis untuk acara amal yang diselenggarakan kelompok keagamaannya, dengan materi acara yang menekankan keunggulan kelompoknya atas kelompok lain. Sikap Anda adalah...',
    options: [
      'Memberikan logo dan sambutan tertulis karena acara amal adalah kegiatan positif yang bermanfaat bagi warga sekitar lokasi acara.',
      'Menolak dukungan resmi dan menyarankan acara dibuka inklusif bagi semua warga, tanpa menjelaskan netralitas instansi.',
      'Memberikan sambutan tertulis yang ikut memuji keunggulan kelompok tersebut agar hubungan instansi dengan warga tetap harmonis.',
      'Menjelaskan santun bahwa instansi harus netral, menolak dukungan sektarian dan menawarkan dukungan untuk acara inklusif.',
      'Meneruskan permintaan itu ke atasan tanpa memberi penjelasan apa pun kepada warga, lalu membiarkan warga menunggu kepastian berhari-hari.',
    ],
    scores: [2, 4, 1, 5, 3],
    explanation:
      'Opsi D terbaik karena menjaga netralitas negara dan menolak dukungan sektarian secara santun, sambil membuka ruang bagi kegiatan sosial yang inklusif.',
  },
];
