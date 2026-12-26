// Paket 2 — TKP (45 soal). Skenario orisinal; scores adalah permutasi 1-5,
// 5 = respons paling ideal. Sebagian dihasilkan Gemini Helium lalu dicek manual,
// sebagian ditulis langsung (lihat laporan build).
import type { Question } from '../types';

export const PAKET2_TKP: Question[] = [
  {
    id: 'p2-tkp-1',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang pemohon layanan penyandang disabilitas rungu datang sendirian ke loket pelayanan tanpa pendamping untuk mengurus surat keterangan domisili usaha, sedangkan Anda belum menguasai bahasa isyarat. Tindakan Anda yang paling tepat adalah...',
    options: [
      'Memintanya menulis seluruh keperluannya di kertas lalu memprosesnya tanpa banyak berinteraksi agar antrean cepat selesai.',
      'Memintanya pulang terlebih dahulu dan kembali lagi nanti bersama anggota keluarga yang dapat menerjemahkan.',
      'Menyambutnya dengan ramah, menggunakan komunikasi tertulis yang jelas atau perangkat bantu teks, memastikan ia memahami setiap tahap proses, serta mengusulkan kepada atasan penyediaan media bantu visual atau pelatihan dasar isyarat bagi petugas loket.',
      'Berkomunikasi secara tertulis di kertas dengan sabar hingga seluruh kebutuhan pemohon terselesaikan dengan baik.',
      'Mengalihkan pemohon ke meja belakang agar tidak memperlambat antrean pemohon lain yang lebih mudah diajak berkomunikasi.',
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
      'Menjelaskan dengan santun bahwa layanan mengikuti nomor antrean dan kategori prioritas sesuai SOP, lalu membantunya memeriksa kelengkapan berkas sambil menunggu giliran agar prosesnya cepat saat dipanggil.',
      'Mendahulukannya diam-diam agar tidak menimbulkan masalah dengan pejabat yang ia kenal.',
      'Menolak dengan ketus dan memintanya tidak membawa-bawa nama pejabat di loket pelayanan.',
      'Memintanya menunggu di ruang terpisah dan memanggilnya setelah antrean mulai sepi.',
      'Menjelaskan aturan antrean secara singkat dan memintanya mengambil nomor seperti warga lain.',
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
      'Membiarkannya karena petugas pemanggil akan menyebut nomor dengan pengeras suara.',
      'Mencatat nomor antreannya, memintanya duduk dekat loket, dan berjanji memanggilnya secara langsung saat gilirannya tiba sambil sesekali mengecek keadaannya.',
      'Memintanya meminta bantuan warga lain di sebelahnya untuk membacakan layar.',
      'Memberinya nomor antrean baru agar ia bisa pulang dan kembali besok.',
      'Mendampinginya ke kursi tunggu, membacakan nomor antreannya dengan jelas, dan memastikan petugas loket tahu untuk memanggil namanya secara langsung.',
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
      'Menjelaskan aturan baru hanya kepada warga yang bertanya langsung di loket saat proses pembayaran.',
      'Menunjukkan salinan peraturan resmi terbaru kepada warga secara santun, segera memasang pemberitahuan sementara yang jelas di ruang tunggu, dan berkoordinasi dengan bagian humas untuk memperbarui spanduk serta layar digital hari itu juga.',
      'Tetap menerapkan tarif baru tanpa banyak penjelasan karena peraturan pemerintah sudah berlaku otomatis bagi seluruh masyarakat.',
      'Menjelaskan dasar hukum tarif baru kepada warga di ruang tunggu dan melepas spanduk lama agar tidak menyesatkan.',
      'Menunda penerapan tarif baru sampai spanduk diperbarui agar terhindar dari perdebatan dengan pemohon.',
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
      'Memintanya membayar selisihnya dulu, lalu mengajukan pengembalian lewat prosedur yang panjang.',
      'Menyalahkan sistem dan memintanya datang lagi minggu depan untuk perbaikan.',
      'Meminta maaf sekilas dan menyuruhnya mengurus koreksi ke bagian lain sendiri.',
      'Meminta maaf, mengakui kesalahan kategori, segera memproses koreksi dokumen dan pembatalan selisih biaya sesuai prosedur, serta mencatat kejadian itu untuk perbaikan verifikasi berikutnya.',
      'Memperbaiki dokumennya saat itu juga, tetapi memintanya tetap membayar selisih biaya agar administrasi tidak rumit.',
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
      'Meminta maaf atas kekeliruan internal, segera memverifikasi data sumber dan menyiapkan draf perbaikan dokumen, mengecek kewenangan pejabat pelaksana harian (Plh) sesuai SOP agar bisa selesai lebih cepat, serta memberikan kepastian waktu pengambilan kepada pemohon.',
      'Meminta maaf dan menyarankan pemohon datang kembali dua hari lagi setelah pejabat penandatangan pulang dari dinas luar.',
      'Menyalahkan petugas entri sebelumnya di hadapan pemohon dan menyatakan perbaikan harus menunggu hingga pejabat kembali tanpa kepastian tanggal.',
      'Meminta maaf dengan tulus, menyiapkan draf dokumen perbaikan langsung hari itu juga, dan mencatat nomor kontak pemohon untuk dikabari setelah ditandatangani.',
      'Menyarankan pemohon membiarkan saja kesalahan satu huruf tersebut karena masih bisa dipahami saat dibaca.',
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
      'Menjelaskan bahwa AC sedang rusak dan meminta warga bersabar menunggu teknisi datang tanpa upaya penyejukan sementara.',
      'Membuka pintu dan jendela untuk sirkulasi udara, memindahkan kipas angin cadangan ke ruang tunggu, lalu tetap melanjutkan pelayanan.',
      'Menutup sementara loket pelayanan hingga AC selesai diperbaiki demi menjaga kenyamanan petugas dan pengunjung.',
      'Mengoptimalkan sirkulasi udara dengan membuka ventilasi dan memasang kipas angin cadangan, menyediakan air minum serta memprioritaskan tempat duduk teduh bagi kelompok rentan seperti ibu hamil dan anak-anak, sambil memaksimalkan kecepatan layanan sesuai SOP.',
      'Menyampaikan permintaan maaf melalui pengeras suara dan berjanji segera menghubungi teknisi kembali agar datang lebih cepat.',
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
      'Memberinya salinan peraturan tata ruang agar ia mempelajarinya sendiri di rumah.',
      'Mengatakan bahwa keputusan penolakan bersifat mutlak sehingga ia tidak perlu repot mengajukan keberatan atau bertanya lebih jauh.',
      'Menjelaskan alasan penolakan berdasarkan peta tata ruang secara ramah dan memberikan informasi umum mengenai mekanisme keberatan.',
      'Memintanya langsung menemui atasan tanpa memberikan penjelasan awal tentang prosedur resmi yang berlaku.',
      'Menjelaskan dasar hukum penolakan secara transparan dan empatik, memaparkan prosedur serta tenggat resmi pengajuan keberatan tertulis, dan menyediakan akses peta zona resmi agar ia dapat mempertimbangkan alternatif lokasi sesuai aturan.',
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
      'Menarik diri sementara dari proyek integrasi dan tetap memakai basis data internal sendiri agar laporan rutin tidak terganggu.',
      'Menginisiasi rapat teknis bersama tim IT ketiga dinas untuk memetakan perbedaan format, menyepakati standar interoperabilitas data secara terdokumentasi, serta menyusun jadwal uji coba ulang dengan penanggung jawab yang jelas.',
      'Mengirimkan panduan format data versi instansi Anda melalui email agar kedua dinas lain menyesuaikan sistem mereka sendiri.',
      'Mengajak tim IT dari dinas lain berdiskusi secara informal untuk menyamakan format kolom yang paling sering memicu galat.',
      'Menunggu salah satu dinas lain mengambil inisiatif perbaikan karena merasa format di instansi Anda sudah benar.',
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
      'Tetap memaksakan pengambilan keputusan dan meminta perwakilan itu menandatangani kesepakatan.',
      'Membatalkan rapat dan menyalahkan mitra di depan peserta lain.',
      'Menyambut perwakilan tersebut, mengklarifikasi batas kewenangannya, menyepakati hal-hal teknis yang bisa diputuskan, dan menjadwalkan konfirmasi keputusan strategis dengan pejabat berwenang mitra melalui jalur resmi.',
      'Menunda seluruh pembahasan tanpa jadwal tindak lanjut yang jelas.',
      'Melanjutkan rapat untuk membahas hal teknis saja dan mencatat keputusan penting sebagai pending.',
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
      'Segera berkoordinasi dengan atasan dan anggota tim lain untuk membagi peran paparan serta demo aplikasi, menyiapkan materi pendukung yang akurat, menyambut tamu secara profesional, dan mencatat poin tindak lanjut untuk dilaporkan kepada koordinator setelah pulih.',
      'Meminta rombongan tamu membaca brosur profil inovasi di ruang rapat karena koordinator utama sedang tidak hadir.',
      'Mengambil alih seluruh paparan dan simulasi sistem secara mandiri sebaik mungkin meski beberapa rincian teknis lintas bidang belum sempat disinkronkan dengan anggota lain.',
      'Membatalkan seluruh agenda kunjungan di tempat dan meminta tamu menjadwalkan ulang bulan depan saat koordinator sudah masuk kerja.',
      'Menyambut tamu seadanya dan menyampaikan gambaran umum inovasi sambil menyatakan seluruh tanya jawab teknis akan dijawab melalui email di lain hari.',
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
      'Menyimpan arsip laporan proyek dengan rapi dan menunggu pihak kampus menghubungi instansi Anda apabila sudah memiliki pimpinan baru.',
      'Bersama pimpinan instansi, segera menyusun dokumentasi capaian dan evaluasi bersama, mengadakan pertemuan perpisahan sekaligus silaturahmi awal untuk diperkenalkan kepada calon pengganti, serta menyepakati poin serah terima program agar kolaborasi berlanjut mulus.',
      'Menganggap kerja sama selesai seiring pergantian pimpinan dan langsung menghentikan seluruh komunikasi informal dengan tim kampus.',
      'Mengirimkan laporan akhir resmi kepada pimpinan lama sekaligus meminta kontak pejabat baru untuk dihubungi saat program tahun depan dimulai.',
      'Hanya mengirim pesan ucapan terima kasih pribadi kepada pimpinan lama tanpa menyiapkan dokumentasi keberlanjutan program.',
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
      'Memihak unit yang lebih dulu menghubungi Anda agar kegiatan cepat jalan.',
      'Meminta kedua unit menyelesaikan sendiri tanpa melibatkan instansi Anda.',
      'Membagi anggaran sama rata tanpa memeriksa dokumen perencanaan.',
      'Menunda kegiatan tanpa batas waktu sampai salah satu unit mengalah.',
      'Mengajak kedua unit memeriksa dokumen perencanaan dan pembagian tugas bersama, lalu menyepakati penggunaan anggaran sesuai dokumen dan mencatat kesepakatan itu secara tertulis.',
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
      'Menghubungi rekan tersebut secara pribadi dan santun, menyampaikan fakta kontribusi tim, lalu mengusulkan penyebutan bersama pada laporan dan presentasi berikutnya',
      'Membalas dengan mempresentasikan capaian unitnya sebagai capaian Anda',
      'Diam saja agar hubungan antarunit tetap baik',
      'Mengeluhkan hal itu kepada rekan-rekan satu unit agar mereka waspada',
      'Melaporkan langsung ke pimpinan tertinggi tanpa konfirmasi ke yang bersangkutan',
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
      'Meminta waktu untuk memeriksa aturan dan berkonsultasi kepada atasan sebelum memberi jawaban.',
      'Memutus kerja sama saat itu juga tanpa penjelasan.',
      'Memberikan seluruh data karena mitra sudah banyak membantu program.',
      'Menjelaskan batasan perlindungan data, menolak membagikan data pribadi penerima manfaat, dan menawarkan data agregat anonim serta surat dukungan resmi bila diperlukan untuk proposal mereka.',
      'Memberikan data sebagian, hanya nama dan nomor telepon penerima manfaat.',
    ],
    scores: [3, 1, 2, 4, 5],
    explanation:
      'Opsi E terbaik karena melindungi data pribadi penerima manfaat sambil tetap mendukung mitra melalui data agregat anonim dan dukungan resmi yang sah.',
  },
  {
    id: 'p2-tkp-16',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Jejaring alumni pelatihan yang Anda ikuti menawarkan sesi berbagi gratis tentang pengelolaan data untuk pegawai instansi Anda. Sikap Anda adalah...',
    options: [
      'Menolak karena di luar program resmi instansi',
      'Meminta alumni tersebut mengganti materi sesuai keinginan pribadi Anda',
      'Menghadiri sendiri tanpa memberi tahu rekan lain',
      'Menyampaikan tawaran itu kepada atasan dan unit terkait, mengusulkan jadwal serta peserta yang relevan, lalu membantu koordinasi pelaksanaannya',
      'Menunggu instruksi atasan tanpa meneruskan informasi tawaran',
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
      'Ikut menertawakan agar suasana tetap akrab',
      'Diam saja karena bukan urusan Anda',
      'Menghubungi pegawai baru secara pribadi untuk memberi dukungan dan menyarankannya melapor bila ejekan berlanjut',
      'Meminta pegawai baru mengubah logatnya agar tidak diejek',
      'Mengingatkan dengan santun bahwa logat adalah bagian identitas yang patut dihormati, menghentikan candaan tersebut, dan menyapa pegawai baru dengan ramah',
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
      'Segera mengganti petugas agar warga tidak marah',
      'Mengabaikan warga tersebut dan memanggil antrean berikutnya',
      'Meminta pegawai perempuan itu mengalah demi kenyamanan warga',
      'Menjelaskan dengan santun bahwa semua petugas berkompeten dan setara, tetap melayani sesuai antrean, serta memastikan pegawai tersebut tidak direndahkan',
      'Mencatat nama warga untuk dipersulit pada layanan berikutnya',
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
      'Menolak karena jadwal resmi tidak boleh berubah',
      'Menyuruhnya mengajukan cuti saja',
      'Mengabaikan permintaannya sampai jadwal piket tiba',
      'Bersedia bertukar dengan syarat ia mengganti dua kali lipat',
      'Bersedia bertukar bila memungkinkan, membantu mengurus persetujuan atasan dan pencatatan perubahan jadwal agar tetap tertib',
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
      'Mengusulkan penundaan terbit, menghubungi perwakilan komunitas untuk meminta izin dan masukan, serta mencantumkan atribusi yang layak',
      'Menerbitkan saja karena motif budaya adalah milik publik',
      'Mengganti motif dengan gambar stok agar cepat selesai',
      'Menghapus materi promosi seluruhnya tanpa memberi tahu tim',
      'Menunggu ada protes baru kemudian meminta maaf',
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
      'Memaksakan digitalisasi karena merupakan kebijakan instansi',
      'Menghentikan program dan menyalahkan warga yang menolak',
      'Melakukan sosialisasi bertahap bersama tokoh adat, menjelaskan perlindungan dan batas akses data, serta memberi pilihan persetujuan untuk dokumen yang sensitif',
      'Mendigitalisasi diam-diam agar program tetap berjalan',
      'Hanya mendigitalisasi arsip warga yang muda',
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
      'Membiarkan karena alasan keselamatan memang masuk akal',
      'Menyuruhnya fokus pada pekerjaan administrasi selamanya',
      'Mengajaknya ikut tanpa persiapan akses apa pun',
      'Mengajaknya berdiskusi tentang peran yang dapat ia jalankan, menyesuaikan pembagian tugas dan aksesibilitas kegiatan, serta menyampaikan usulan itu ke ketua tim',
      'Mengusulkan kepada ketua tim peran lapangan yang aksesibel bagi rekan tersebut',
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
      'Mengusulkan sambutan dwibahasa: pembuka dan penutup berbahasa daerah dengan terjemahan ringkas, isi utama berbahasa Indonesia agar dipahami semua undangan',
      'Memaksakan bahasa Indonesia saja karena acara bersifat resmi',
      'Memaksakan bahasa daerah saja sebagai bentuk pelestarian',
      'Menghilangkan sambutan pembuka agar tidak ada perdebatan',
      'Menyerahkan keputusan kepada pembawa acara pada hari pelaksanaan',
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
      'Melanjutkan kebiasaan itu karena sudah lama berjalan',
      'Meminta kata sandi diganti berkala saja',
      'Mengusulkan akun pribadi untuk tiap petugas sesuai kewenangan, membantu proses pengajuannya, dan menghentikan pemakaian akun bersama',
      'Menulis kata sandi di catatan tempel agar tidak lupa',
      'Menggunakan akun bersama hanya saat antrean panjang',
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
      'Menunda pembaruan sampai ada teguran',
      'Memasang pembaruan lalu mempelajari panduannya di luar jam layanan dan menyiapkan catatan langkah penting untuk rekan satu loket',
      'Memasang pembaruan tepat saat antrean terpanjang agar sekalian terbiasa',
      'Meminta rekan memasangkan dan tidak mempelajari perubahan apa pun',
      'Kembali memakai versi lama setelah pembaruan terpasang',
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
      'Ikut memberi saran di grup tersebut',
      'Mengingatkan di grup agar data segera dihapus, menyarankan diskusi lewat kanal resmi terbatas, dan melaporkan insiden sesuai prosedur keamanan data',
      'Menyimpan tangkapan layar itu sebagai bahan belajar',
      'Menegur rekan tersebut dengan kata-kata keras di depan grup',
      'Diam saja karena niat rekan itu baik',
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
      'Menolak karena menambah beban kerja',
      'Menggunakan dasbor sekadarnya tanpa masukan',
      'Mempelajari fitur-fiturnya, mencatat kendala dan usulan perbaikan berbasis pengalaman pakai, lalu menyampaikannya pada forum evaluasi',
      'Meminta rekan lain menggantikan peran tersebut',
      'Menggunakan dasbor hanya saat atasan memeriksa',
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
      'Langsung masuk karena pekerjaan mendesak',
      'Memakai wifi publik tetapi hanya sebentar',
      'Menunda akses sistem internal sampai tersedia jaringan aman atau VPN resmi instansi, dan mengerjakan tugas luring sementara',
      'Meminjam ponsel pengunjung lain untuk tethering',
      'Masuk lewat akun rekan agar akun Anda aman',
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
      'Membiarkan karena selama ini belum pernah hilang',
      'Mencadangkan dokumen ke penyimpanan resmi instansi secara berkala dan mengusulkan prosedur cadangan untuk seluruh unit',
      'Menyalin dokumen ke flashdisk pribadi dan membawanya pulang',
      'Mencetak semua dokumen sebagai satu-satunya cadangan',
      'Menunggu komputer diganti baru memikirkan cadangan',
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
      'Mengikuti cara lama agar tidak berdebat',
      'Menjelaskan dasar ketentuan tanda tangan elektronik, menunjukkan cara verifikasinya, dan membantu rekan yang belum terbiasa',
      'Menandatangani elektronik sekaligus membubuhkan stempel hasil pindaian',
      'Mengirim surat tanpa tanda tangan apa pun',
      'Meminta atasan memaksa semua rekan berubah hari itu juga',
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
      'Membiarkan karena chatbot bukan tanggung jawab Anda',
      'Menyarankan warga tidak memakai chatbot lagi',
      'Mencatat pola jawaban keliru, melaporkannya ke pengelola sistem beserta usulan perbaikan basis pengetahuan, dan menyiapkan pengumuman koreksi sementara di loket',
      'Menjawab keluhan warga dengan menyalahkan teknologi',
      'Menghapus chatbot tanpa persetujuan pengelola',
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
      'Meloloskan kerabat Anda karena keluarga harus dibantu',
      'Menyatakan konflik kepentingan kepada atasan, meminta verifikasi dialihkan ke petugas lain, dan tidak ikut campur dalam penilaian datanya',
      'Memverifikasi lebih ketat hanya pada kerabat Anda agar terlihat adil',
      'Menghapus nama kerabat Anda tanpa pemeriksaan',
      'Meminta rekan meloloskan nama tersebut atas nama Anda',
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
      'Melanjutkan karena layanan tetap berjalan',
      'Mengatur ulang kebiasaan: ponsel disimpan saat bertugas, memanfaatkan waktu sepi untuk merapikan berkas dan mempelajari ketentuan layanan',
      'Bermain gim hanya bila atasan tidak ada',
      'Meminta rekan menegur Anda setiap kali bermain',
      'Menghapus gim tetapi menggantinya dengan media sosial',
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
      'Menyalahkan unit lain di depan warga',
      'Meminta warga menunggu tanpa kepastian',
      'Mengecek status berkas ke unit terkait, memberi tahu warga perkembangan dan perkiraan waktu yang jujur, serta mengawal penyelesaiannya',
      'Membuat janji baru yang lebih cepat agar warga tenang',
      'Mengarahkan warga mengadu ke media sosial',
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
      'Menulis kritik itu karena akun pribadi adalah hak Anda',
      'Menulis dengan akun samaran agar tidak ketahuan',
      'Mengeluhkan kebijakan itu kepada warga yang dilayani',
      'Menahan diri di ruang publik dan menyampaikan masukan lewat forum internal atau jalur resmi dengan data dan usulan perbaikan',
      'Mengajak rekan ramai-ramai mengkritik di media sosial',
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
      'Memaksakan diri terus karena lembur menunjukkan dedikasi',
      'Mengurangi kualitas pekerjaan agar bisa pulang tepat waktu',
      'Menolak semua tugas tambahan tanpa penjelasan',
      'Menyembunyikan kondisi Anda dari atasan dan rekan',
      'Mengomunikasikan beban kerja kepada atasan dengan data, mengusulkan prioritas dan pembagian ulang tugas, serta menjaga waktu istirahat',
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
      'Mengamankan dokumen itu, menyerahkannya kepada penanggung jawab unit, dan mengingatkan rekan tentang prosedur penanganan dokumen sensitif',
      'Membiarkannya karena bukan dokumen Anda',
      'Membacanya untuk mengetahui isinya sebelum diserahkan',
      'Membuangnya ke tempat sampah biasa',
      'Memotretnya untuk dibagikan sebagai pengingat di grup umum',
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
      'Menerima diam-diam selama tidak ketahuan',
      'Menerima dan mengatur jadwal dinas mengikuti pekerjaan sampingan',
      'Meminta rekan menggantikan tugas Anda saat bentrok',
      'Menolak atau meminta izin resmi sesuai ketentuan benturan kepentingan, dan memastikan tugas dinas tetap prioritas',
      'Menerima dengan syarat bayaran lebih besar',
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
      'Mengizinkan karena tujuannya kemanusiaan',
      'Ikut berdonasi agar terlihat peduli',
      'Melarang semua penggalangan dana tanpa kecuali',
      'Menyebarkan dugaan itu ke media sosial',
      'Memverifikasi legalitas yayasan, menahan izin sampai jelas, dan melaporkan dugaan tersebut melalui jalur resmi instansi',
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
      'Tetap mengikuti upacara, tidak ikut ajakan tersebut, dan melaporkan ajakan penolakan itu kepada atasan atau pembina kepegawaian secara bijak',
      'Ikut menolak agar tidak dikucilkan rekan',
      'Memaki rekan tersebut di depan pegawai lain',
      'Pura-pura sakit setiap ada upacara',
      'Mengajak rekan lain memboikot rekan tersebut dalam pekerjaan',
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
      'Memblokir akun tersebut dan melaporkan unggahannya melalui fitur platform, tanpa mendokumentasikannya untuk laporan resmi.',
      'Mengabaikannya karena hanya akun anonim.',
      'Meneruskan konten itu ke grup pribadi untuk dibahas ramai-ramai.',
      'Mendokumentasikan unggahan tersebut, melaporkannya melalui fitur platform dan kepada pengelola akun serta atasan, dan tidak menyebarluaskan kontennya lebih jauh.',
      'Menghapus tanda dan memblokir akun itu tanpa dokumentasi atau laporan.',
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
      'Menyetujui agar suasana pelatihan tetap kondusif',
      'Keluar ruangan sambil berteriak memprotes',
      'Tidak terpengaruh, mencatat materi yang menyimpang, dan melaporkannya kepada penyelenggara serta atasan setelah pelatihan',
      'Merekam dan mengunggahnya dengan komentar yang menghasut',
      'Mengajak peserta lain meninggalkan pelatihan massal saat itu juga',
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
      'Menyetujui demi menjaga hubungan dengan tokoh tersebut',
      'Memberikan bantuan diam-diam kepada kelompok lain sebagai penyeimbang',
      'Menolak usulan itu dengan kasar di depan warga',
      'Menunda penyaluran bantuan tanpa batas waktu',
      'Menjelaskan dengan santun bahwa bantuan negara diberikan berdasarkan kriteria kebutuhan tanpa diskriminasi agama, dan tetap menyalurkan sesuai data yang valid',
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
      'Segera mengambil alih melayani warga tersebut, mengingatkan rekan secara pribadi bahwa bantuan diberikan tanpa memandang ideologi, dan melaporkan kejadian itu kepada koordinator bila berulang.',
      'Membiarkan karena rekan berhak atas keyakinan pribadinya.',
      'Ikut menolak agar tim tetap kompak di lapangan.',
      'Memindahkan rekan itu ke tugas logistik dan mengambil alih pelayanan warga tersebut.',
      'Meminta warga tersebut menunggu sampai semua warga lain selesai dilayani.',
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
      'Memberikan logo dan sambutan karena acara amal adalah kegiatan positif.',
      'Menolak memberikan dukungan resmi dan menyarankan acara dibuka inklusif bagi semua warga, tanpa menjelaskan dasar netralitas instansi.',
      'Memberikan sambutan tertulis yang ikut memuji keunggulan kelompok tersebut.',
      'Menjelaskan secara santun bahwa instansi harus netral dan tidak dapat mendukung acara bermuatan sektarian, sambil menawarkan dukungan untuk kegiatan sosial yang inklusif dan terbuka bagi semua warga.',
      'Meneruskan permintaan itu ke atasan tanpa memberi penjelasan apa pun kepada warga.',
    ],
    scores: [2, 4, 1, 5, 3],
    explanation:
      'Opsi D terbaik karena menjaga netralitas negara dan menolak dukungan sektarian secara santun, sambil membuka ruang bagi kegiatan sosial yang inklusif.',
  },
];
