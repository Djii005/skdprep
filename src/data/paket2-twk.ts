// Paket 2 TWK: 30 soal orisinal (6 per subtopik). Ditulis agen setelah
// Gemini Helium mengembalikan HTTP 503 dua kali berturut-turut.
import type { Question } from '../types';

export const PAKET2_TWK: Question[] = [
  // --- Nasionalisme (6) ---
  {
    id: 'p2-twk-1',
    category: 'TWK',
    subtopic: 'Nasionalisme',
    question:
      'Saat upacara bendera di kantor, seorang pegawai baru tetap duduk dan bermain ponsel ketika lagu Indonesia Raya dikumandangkan. Sikap Anda sebagai rekan kerja yang paling tepat adalah...',
    options: [
      'Menegurnya secara sopan setelah upacara dan menjelaskan makna penghormatan terhadap lagu kebangsaan',
      'Memotretnya diam-diam lalu mengunggah ke media sosial dengan keterangan menyindir agar ia merasa jera',
      'Membiarkannya karena upacara hanya formalitas',
      'Melaporkan langsung ke pimpinan agar pegawai baru itu diberi sanksi berat tanpa teguran atau pembinaan terlebih dahulu',
      'Ikut duduk karena tidak ada aturan tertulis di kantor',
    ],
    correct: 0,
    explanation:
      'Menghormati lagu kebangsaan adalah wujud nasionalisme. Teguran sopan yang edukatif lebih tepat daripada mempermalukan atau mengabaikan.',
  },
  {
    id: 'p2-twk-2',
    category: 'TWK',
    subtopic: 'Nasionalisme',
    question:
      'Di grup WhatsApp warga, beredar meme yang mengejek suku tertentu dan mulai memicu komentar saling menghina. Sebagai ASN yang juga anggota grup, tindakan paling mencerminkan nasionalisme adalah...',
    options: [
      'Keluar dari grup warga tanpa berkata apa-apa dan membiarkan meme itu terus beredar di antara anggota lain',
      'Menengahi dengan mengingatkan nilai persatuan dan meminta admin menghapus konten yang memecah belah',
      'Membalas meme dengan ejekan terhadap suku pengirim',
      'Meneruskan meme ke grup lain sebagai bahan candaan',
      'Diam saja karena menganggap percakapan di grup warga adalah urusan pribadi yang tidak perlu dicampuri ASN',
    ],
    correct: 1,
    explanation:
      'Nasionalisme menuntut menjaga persatuan di atas perbedaan suku. Menengahi dan menghentikan penyebaran konten pemecah belah adalah sikap yang tepat.',
  },
  {
    id: 'p2-twk-3',
    category: 'TWK',
    subtopic: 'Nasionalisme',
    question:
      'Sebuah tim olahraga daerah menolak bertanding melawan tim dari provinsi lain karena alasan perbedaan budaya penonton. Sikap yang paling sesuai dengan semangat nasionalisme adalah...',
    options: [
      'Mendukung penolakan demi menjaga harga diri daerah dan membatalkan seluruh pertandingan antardaerah musim ini',
      'Meminta pertandingan dibatalkan permanen',
      'Mendorong pertandingan tetap berjalan dengan pengamanan dan semangat sportivitas antardaerah',
      'Mengusulkan kedua tim digabung paksa tanpa persiapan',
      'Membiarkan konflik berkembang agar ada perhatian pemerintah',
    ],
    correct: 2,
    explanation:
      'Kompetisi antardaerah yang sehat memperkuat persatuan bangsa. Perbedaan budaya bukan alasan memutus interaksi antardaerah.',
  },
  {
    id: 'p2-twk-4',
    category: 'TWK',
    subtopic: 'Nasionalisme',
    question:
      'Seorang siswa berbakat ditawari beasiswa luar negeri dengan syarat melepas kewarganegaraan Indonesia. Guru yang menanamkan nasionalisme sebaiknya menasihati bahwa...',
    options: [
      'Kewarganegaraan tidak penting dibanding karier dan masa depan pribadi, sehingga syarat apa pun dari pemberi beasiswa sebaiknya diterima saja',
      'Ia harus menolak semua kesempatan belajar di luar negeri karena menuntut ilmu di negeri orang dianggap melemahkan rasa cinta tanah air',
      'Ia wajib menyembunyikan status kewarganegaraannya',
      'Keputusan perlu dipertimbangkan matang karena kewarganegaraan adalah ikatan hukum dan identitas dengan tanah air, sambil mencari alternatif beasiswa yang tidak mensyaratkan pelepasan',
      'Ia sebaiknya menerima tanpa memberi tahu keluarga',
    ],
    correct: 3,
    explanation:
      'Nasionalisme tidak anti-belajar ke luar negeri, tetapi kewarganegaraan adalah ikatan penting yang tidak dilepas gegabah; cari alternatif yang menjaga ikatan itu.',
  },
  {
    id: 'p2-twk-5',
    category: 'TWK',
    subtopic: 'Nasionalisme',
    question:
      'Dalam pameran budaya antarsekolah, panitia hanya menampilkan budaya daerah setempat dan menolak stan budaya daerah lain dengan alasan "bukan budaya kita". Sikap tersebut bertentangan dengan nasionalisme karena...',
    options: [
      'Pameran seharusnya hanya untuk budaya asing',
      'Budaya daerah lain tidak layak ditampilkan',
      'Semua budaya daerah harus dilebur menjadi satu budaya baru yang seragam agar tidak ada lagi perbedaan antardaerah di Indonesia',
      'Panitia pameran berhak menentukan budaya apa saja yang boleh tampil tanpa batas dan tanpa mempertimbangkan keberagaman bangsa',
      'Kebudayaan nasional terbentuk dari puncak-puncak kebudayaan daerah, sehingga keberagaman daerah justru kekayaan bangsa',
    ],
    correct: 4,
    explanation:
      "Kebudayaan daerah merupakan kekayaan bangsa. Pasal 32 ayat (1) UUD 1945 menyatakan negara memajukan kebudayaan nasional Indonesia dengan menjamin kebebasan masyarakat memelihara dan mengembangkan nilai-nilai budayanya; gagasan 'puncak-puncak kebudayaan daerah' berasal dari Penjelasan Pasal 32 naskah sebelum amandemen.",
  },
  {
    id: 'p2-twk-6',
    category: 'TWK',
    subtopic: 'Nasionalisme',
    question:
      'Seorang konten kreator membuat video yang merendahkan perjuangan pahlawan nasional demi konten viral. Respons warganet yang paling mencerminkan nasionalisme adalah...',
    options: [
      'Menghargai jasa pahlawan dengan tidak menyebarkan konten tersebut dan menyampaikan kritik yang beradab serta berbasis fakta sejarah',
      'Ikut membuat video serupa dengan gaya yang lebih menarik agar ikut viral dan memperoleh banyak pengikut di media sosial',
      'Mengancam kreator dengan kekerasan',
      'Mengabaikan video tersebut karena sejarah perjuangan pahlawan dianggap tidak relevan lagi bagi kehidupan generasi muda masa kini dan tidak perlu dihormati',
      'Menyebarkan video itu ke semua grup keluarga',
    ],
    correct: 0,
    explanation:
      'Menghargai pahlawan adalah bagian nasionalisme. Kritik boleh disampaikan secara beradab dan faktual, bukan dengan ancaman atau ikut menyebarkan.',
  },
  // --- Integritas (6) ---
  {
    id: 'p2-twk-7',
    category: 'TWK',
    subtopic: 'Integritas',
    question:
      'Anda menjadi panitia pengadaan dan perusahaan milik saudara kandung Anda ikut tender. Sikap berintegritas yang harus dilakukan adalah...',
    options: [
      'Tetap menilai seluruh peserta tender karena Anda merasa mampu bersikap objektif meskipun perusahaan saudara kandung ikut serta',
      'Mengundurkan diri dari kepanitiaan atau menyatakan konflik kepentingan secara tertulis kepada pimpinan',
      'Membantu saudara memahami dokumen tender secara diam-diam',
      'Meminta saudara mengganti nama perusahaan agar tidak ketahuan',
      'Menilai perusahaan saudara lebih ketat daripada peserta lain agar terlihat adil di mata rekan panitia dan pimpinan',
    ],
    correct: 1,
    explanation:
      'Konflik kepentingan wajib dinyatakan dan dihindari. Mundur dari proses atau deklarasi tertulis menjaga objektivitas pengadaan.',
  },
  {
    id: 'p2-twk-8',
    category: 'TWK',
    subtopic: 'Integritas',
    question:
      'Sebuah perusahaan pemasaran menawarkan komisi pribadi kepada Anda, ASN pengelola data layanan, agar membagikan nomor telepon warga dari basis data instansi. Tindakan paling berintegritas adalah...',
    options: [
      'Menerima karena yang dibagikan hanya nomor telepon.',
      'Membagikan data setelah menghapus nama warga saja.',
      'Menolak, menjaga kerahasiaan data warga, dan melaporkan tawaran tersebut melalui saluran resmi instansi.',
      'Meminta komisi yang lebih besar sebelum membagikan data.',
      'Membagikan hanya data warga yang sudah lama tidak menggunakan layanan dan dianggap tidak akan mengeluh kepada perusahaan.',
    ],
    correct: 2,
    explanation:
      'Data pribadi warga wajib dilindungi dan tidak boleh diperjualbelikan untuk kepentingan pribadi; tawaran komisi terkait jabatan juga merupakan gratifikasi yang harus ditolak dan dilaporkan.',
  },
  {
    id: 'p2-twk-9',
    category: 'TWK',
    subtopic: 'Integritas',
    question:
      'Anda menemukan bukti atasan memanipulasi data kehadiran untuk mencairkan tunjangan. Saluran yang paling tepat dan berintegritas adalah...',
    options: [
      'Menyebarkan bukti ke media sosial dengan akun anonim agar atasan malu dan publik ikut menghakimi',
      'Memeras atasan agar memberi Anda bagian',
      'Diam saja demi keamanan karier',
      'Melaporkan melalui saluran pengaduan resmi/whistleblowing system dengan bukti yang dimiliki',
      'Mengubah data Anda sendiri agar ikut diuntungkan',
    ],
    correct: 3,
    explanation:
      'Whistleblowing melalui saluran resmi melindungi pelapor dan memastikan tindak lanjut. Memeras atau ikut menikmati adalah pelanggaran.',
  },
  {
    id: 'p2-twk-10',
    category: 'TWK',
    subtopic: 'Integritas',
    question:
      'Dalam rapat, pimpinan meminta Anda menandatangani berita acara yang isinya tidak sesuai kejadian sebenarnya. Sikap berintegritas adalah...',
    options: [
      'Menandatangani demi loyalitas kepada pimpinan meskipun isi berita acara tidak sesuai fakta',
      'Menandatangani lalu menulis catatan pribadi di rumah',
      'Meminta rekan lain yang menandatangani',
      'Menandatangani dengan nama samaran',
      'Menolak menandatangani dan mengusulkan perbaikan isi berita acara sesuai fakta',
    ],
    correct: 4,
    explanation:
      'Integritas berarti jujur dan konsisten pada kebenaran. Dokumen resmi tidak boleh ditandatangani bila isinya tidak benar.',
  },
  {
    id: 'p2-twk-11',
    category: 'TWK',
    subtopic: 'Integritas',
    question:
      'Seorang warga menawarkan uang agar berkas perizinannya didahulukan dari antrean. Respons ASN berintegritas adalah...',
    options: [
      'Menolak dan menjelaskan bahwa layanan diproses sesuai antrean dan ketentuan tanpa biaya tambahan',
      'Menerima karena warga yang menawarkan sendiri',
      'Menerima separuh agar tidak terlalu mencolok',
      'Menolak uang pemberian warga tetapi tetap mendahulukan berkas perizinannya karena merasa kasihan melihat warga sudah menunggu lama',
      'Meminta warga menitipkan uang tersebut kepada petugas lain yang bertugas di loket berbeda agar tidak terlihat menerima',
    ],
    correct: 0,
    explanation:
      'Menerima imbalan untuk mendahulukan layanan adalah pungli dan melanggar keadilan pelayanan. Tolak dan proses sesuai prosedur.',
  },
  {
    id: 'p2-twk-12',
    category: 'TWK',
    subtopic: 'Integritas',
    question:
      'Anda mengetahui jawaban bocoran soal seleksi internal dan teman Anda memintanya. Sikap paling berintegritas adalah...',
    options: [
      'Memberikan sebagian bocoran soal kepada teman agar terasa adil karena tidak seluruh jawaban dibagikan kepadanya',
      'Menolak membagikan dan menyarankan belajar dari materi resmi, serta melaporkan kebocoran bila ada saluran resmi',
      'Menjual bocoran dengan harga murah',
      'Menggunakan bocoran soal itu untuk diri sendiri saja tanpa membagikannya kepada teman agar peluang lulus seleksi internal lebih besar',
      'Memberikan setelah seleksi selesai dimulai',
    ],
    correct: 1,
    explanation:
      'Menggunakan atau menyebarkan bocoran merusak keadilan seleksi. Tolak, belajar jujur, dan laporkan kebocoran melalui saluran resmi.',
  },
  // --- Bela Negara (6) ---
  {
    id: 'p2-twk-13',
    category: 'TWK',
    subtopic: 'Bela Negara',
    question:
      'Di wilayah perbatasan, warga menemukan patok batas negara yang bergeser dari posisi semula. Tindakan bela negara yang paling tepat adalah...',
    options: [
      'Memindahkan kembali patok sendiri tanpa melapor kepada aparat agar posisi batas cepat kembali seperti semula',
      'Mengabaikan karena itu urusan tentara',
      'Melaporkan temuan kepada aparat desa/TNI-Polri setempat dan tidak mengubah posisi patok',
      'Mengunggah foto patok dengan narasi provokatif',
      'Menjual informasi itu kepada media asing',
    ],
    correct: 2,
    explanation:
      'Menjaga kedaulatan wilayah dimulai dari melaporkan dugaan pergeseran patok kepada aparat berwenang, bukan bertindak sendiri yang dapat memicu sengketa.',
  },
  {
    id: 'p2-twk-14',
    category: 'TWK',
    subtopic: 'Bela Negara',
    question:
      'Serangan siber melumpuhkan sistem layanan publik di daerah Anda. Peran ASN dalam bela negara di ranah siber yang paling tepat adalah...',
    options: [
      'Membalas menyerang sistem negara lain',
      'Menyebarkan kata sandi sistem layanan publik kepada warga yang paham teknologi agar sistem dapat diperbaiki lebih cepat',
      'Mematikan seluruh layanan permanen',
      'Mengikuti prosedur keamanan informasi, melaporkan insiden ke tim respons insiden, dan menjaga kerahasiaan data',
      'Mengabaikan insiden tersebut karena keamanan siber dianggap hanya tugas programmer dan bukan tanggung jawab ASN lain',
    ],
    correct: 3,
    explanation:
      'Bela negara masa kini mencakup ketahanan siber: disiplin keamanan informasi dan pelaporan insiden, bukan serangan balasan ilegal.',
  },
  {
    id: 'p2-twk-15',
    category: 'TWK',
    subtopic: 'Bela Negara',
    question:
      'Seorang pemuda enggan mengikuti pembinaan kesadaran bela negara karena merasa bukan tentara. Penjelasan yang paling tepat adalah...',
    options: [
      'Bela negara memang hanya kewajiban TNI',
      'Pembinaan kesadaran bela negara hanya diperuntukkan bagi pemuda yang bercita-cita menjadi tentara atau anggota kepolisian maupun prajurit TNI di masa depan',
      'Pemuda tersebut harus dipaksa mengikuti pembinaan tanpa perlu diberi penjelasan tentang makna bela negara bagi warga sipil',
      'Bela negara tidak relevan di masa damai',
      'Bela negara adalah hak dan kewajiban setiap warga negara sesuai Pasal 27 ayat (3) UUD 1945, diwujudkan sesuai profesi dan kemampuan masing-masing',
    ],
    correct: 4,
    explanation:
      'Pasal 27 ayat (3) UUD 1945: setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara, sesuai peran dan profesinya. Pelatihan dasar kemiliteran secara wajib hanya berlaku bagi calon Komponen Cadangan yang memenuhi syarat.',
  },
  {
    id: 'p2-twk-16',
    category: 'TWK',
    subtopic: 'Bela Negara',
    question:
      'Saat wabah penyakit menular merebak, sebagian warga menolak protokol kesehatan dan menyebarkan ajakan melawan petugas. Sikap bela negara yang tepat bagi ASN adalah...',
    options: [
      'Mendukung upaya pemerintah melindungi keselamatan rakyat dengan edukasi yang benar dan membantu pelaksanaan protokol',
      'Ikut menolak protokol kesehatan bersama warga agar tetap disukai dan tidak dianggap berpihak kepada pemerintah',
      'Membiarkan penyebaran penyakit sebagai seleksi alam',
      'Menggunakan kekerasan terhadap warga yang menolak',
      'Menutup semua informasi tentang wabah dan protokol kesehatan agar warga tidak panik dan tetap beraktivitas seperti biasa',
    ],
    correct: 0,
    explanation:
      'Melindungi segenap bangsa termasuk dari ancaman kesehatan. Edukasi dan dukungan pada kebijakan keselamatan publik adalah wujud bela negara.',
  },
  {
    id: 'p2-twk-17',
    category: 'TWK',
    subtopic: 'Bela Negara',
    question:
      'Nelayan tradisional sering menangkap ikan dengan bahan peledak yang merusak terumbu karang di perairan Indonesia. Kaitannya dengan bela negara adalah...',
    options: [
      'Tidak ada kaitan dengan bela negara karena menangkap ikan dengan cara apa pun adalah mata pencaharian nelayan tradisional',
      'Merusak sumber daya alam dan wilayah perairan melemahkan ketahanan negara, sehingga perlu dicegah dan dilaporkan',
      'Boleh dilakukan selama hasil tangkapan ikan dijual untuk memenuhi kebutuhan warga lokal di sekitar perairan tersebut',
      'Hanya dilarang jika ketahuan kapal asing',
      'Terumbu karang bukan bagian dari kepentingan negara',
    ],
    correct: 1,
    explanation:
      'Kekayaan alam dan perairan adalah modal ketahanan nasional. Merusaknya melemahkan negara; mencegah dan melaporkannya adalah bela negara.',
  },
  {
    id: 'p2-twk-18',
    category: 'TWK',
    subtopic: 'Bela Negara',
    question:
      'Dalam keadaan darurat pertahanan, negara dapat mengerahkan sumber daya nasional termasuk warga terlatih. Dasar konstitusional pengerahan warga dalam pertahanan negara diatur dalam...',
    options: [
      'Pasal 28E UUD 1945 tentang kebebasan berserikat, berkumpul, dan mengeluarkan pendapat',
      'Pasal 31 UUD 1945 tentang pendidikan',
      'Pasal 30 UUD 1945 tentang usaha pertahanan dan keamanan negara',
      'Pasal 33 UUD 1945 tentang perekonomian',
      'Pasal 29 UUD 1945 tentang agama',
    ],
    correct: 2,
    explanation:
      'Pasal 30 UUD 1945 mengatur hak dan kewajiban warga dalam usaha pertahanan dan keamanan negara, dengan TNI/Polri sebagai kekuatan utama dan rakyat sebagai pendukung.',
  },
  // --- Empat Konsensus Kebangsaan (6) ---
  {
    id: 'p2-twk-19',
    category: 'TWK',
    subtopic: 'Empat Konsensus Kebangsaan',
    question:
      'Sebuah kelompok mengusulkan Indonesia mengganti dasar negara dengan ideologi lain melalui kampanye terbuka. Sikap ASN yang sesuai empat konsensus kebangsaan adalah...',
    options: [
      'Mendukung usulan tersebut karena demokrasi dianggap memberi kebebasan berpendapat tanpa batas, termasuk mengganti dasar negara',
      'Menolak usulan itu dengan melakukan kekerasan dan intimidasi terhadap kelompok yang mengampanyekannya secara terbuka',
      'Diam saja karena bukan urusan ASN',
      'Menjaga Pancasila sebagai dasar negara dan menyikapi perbedaan pendapat melalui jalur hukum dan dialog kebangsaan',
      'Ikut menyebarkan usulan itu agar ramai dibahas',
    ],
    correct: 3,
    explanation:
      'Pancasila adalah konsensus dasar negara. Perbedaan pendapat disalurkan secara hukum dan dialog, bukan kekerasan, dan ASN wajib menjaga konsensus tersebut.',
  },
  {
    id: 'p2-twk-20',
    category: 'TWK',
    subtopic: 'Empat Konsensus Kebangsaan',
    question:
      'Pemerintah daerah menerbitkan peraturan daerah yang diduga bertentangan dengan undang-undang dan merugikan hak warga. Mekanisme konstitusional untuk mengujinya adalah...',
    options: [
      'Melakukan demonstrasi anarkis dan merusak fasilitas publik sampai peraturan daerah tersebut dicabut oleh pemerintah daerah',
      'Mengabaikan seluruh peraturan daerah untuk selamanya karena dianggap bertentangan dengan kepentingan dan hak warga setempat',
      'Meminta negara lain menengahi',
      'Membakar kantor pemerintah daerah',
      'Pengujian peraturan di bawah undang-undang oleh Mahkamah Agung, dan undang-undang terhadap UUD oleh Mahkamah Konstitusi',
    ],
    correct: 4,
    explanation:
      'Pasal 24A UUD 1945 memberi Mahkamah Agung kewenangan menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang, sedangkan Pasal 24C memberi Mahkamah Konstitusi kewenangan menguji undang-undang terhadap UUD 1945.',
  },
  {
    id: 'p2-twk-21',
    category: 'TWK',
    subtopic: 'Empat Konsensus Kebangsaan',
    question:
      'Sebuah daerah kaya sumber daya ingin memisahkan diri karena merasa hasil alamnya lebih banyak dinikmati pusat. Penyelesaian yang sesuai konsensus NKRI adalah...',
    options: [
      'Dialog dan perbaikan kebijakan pemerataan serta otonomi daerah dalam bingkai NKRI',
      'Membiarkan daerah itu merdeka sendiri dan memisahkan diri dari NKRI tanpa dialog apa pun',
      'Mengirim pasukan untuk menaklukkan warga',
      'Menghentikan semua pembangunan di daerah itu',
      'Memindahkan seluruh penduduk daerah itu',
    ],
    correct: 0,
    explanation:
      'NKRI adalah konsensus final. Ketimpangan diselesaikan lewat pemerataan, otonomi, dan dialog, bukan pemisahan diri atau kekerasan.',
  },
  {
    id: 'p2-twk-22',
    category: 'TWK',
    subtopic: 'Empat Konsensus Kebangsaan',
    question:
      'Di sekolah, siswa dari agama minoritas dilarang mengikuti pelajaran agama sesuai keyakinannya karena tidak ada guru. Sikap yang sesuai Bhinneka Tunggal Ika dan UUD 1945 adalah...',
    options: [
      'Memaksa siswa minoritas mengikuti pelajaran agama mayoritas karena sekolah tidak memiliki guru agama sesuai keyakinan siswa tersebut',
      'Memfasilitasi pembelajaran agama sesuai keyakinan siswa, misalnya bekerja sama dengan tokoh agama setempat sesuai ketentuan',
      'Melarang seluruh pelajaran agama di sekolah agar tidak ada siswa yang merasa diperlakukan berbeda dari teman-temannya',
      'Mengeluarkan siswa tersebut dari sekolah',
      'Membiarkan siswa tidak belajar apa pun',
    ],
    correct: 1,
    explanation:
      'Pasal 29 UUD 1945 menjamin kemerdekaan beragama, dan Pasal 12 ayat (1) huruf a UU No. 20 Tahun 2003 memberi peserta didik hak atas pendidikan agama sesuai agamanya yang diajarkan pendidik seagama.',
  },
  {
    id: 'p2-twk-23',
    category: 'TWK',
    subtopic: 'Empat Konsensus Kebangsaan',
    question:
      'Musyawarah warga memilih ketua RT. Karena mufakat tidak tercapai, dilakukan pemungutan suara dan calon A memperoleh suara terbanyak, tetapi pendukung calon B menolak hasil dan mengancam kerusuhan. Sikap warga yang mencerminkan sila keempat adalah...',
    options: [
      'Mengulang pemungutan suara berkali-kali sampai calon B akhirnya memperoleh suara terbanyak dan pendukungnya berhenti mengancam',
      'Menyerahkan keputusan kepada pihak asing',
      'Menghormati hasil musyawarah/mufakat dan menyalurkan keberatan melalui mekanisme yang sah',
      'Membiarkan kerusuhan terjadi karena perbedaan pendapat yang berujung kerusuhan dianggap bagian dari demokrasi warga',
      'Membatalkan semua hasil musyawarah desa',
    ],
    correct: 2,
    explanation:
      'Sila keempat menekankan musyawarah untuk mufakat; pemungutan suara ditempuh bila mufakat tidak tercapai, hasilnya dihormati, dan keberatan disalurkan melalui mekanisme yang sah.',
  },
  {
    id: 'p2-twk-24',
    category: 'TWK',
    subtopic: 'Empat Konsensus Kebangsaan',
    question:
      'Seorang pejabat mengutamakan kelompoknya dalam pembagian bantuan sosial sehingga warga miskin kelompok lain terabaikan. Perilaku ini paling langsung melanggar sila...',
    options: [
      'Pertama, Ketuhanan Yang Maha Esa',
      'Kedua, Kemanusiaan yang Adil dan Beradab',
      'Ketiga, Persatuan Indonesia',
      'Kelima, Keadilan Sosial bagi Seluruh Rakyat Indonesia',
      'Tidak melanggar sila mana pun',
    ],
    correct: 3,
    explanation:
      'Pembagian bantuan yang diskriminatif melanggar keadilan sosial bagi seluruh rakyat Indonesia (sila kelima). Perilaku ini juga menyentuh sila lain, tetapi pelanggaran paling langsung adalah keadilan sosial.',
  },
  // --- Bahasa Indonesia (6) ---
  {
    id: 'p2-twk-25',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia',
    question:
      'Kata baku yang tepat untuk melengkapi kalimat "Pemerintah ... jadwal seleksi resmi" adalah...',
    options: ['mengumumkan', 'mengumunkan', 'mengumkan', 'mengumumkanlah', 'pengumuman'],
    correct: 0,
    explanation:
      'Bentuk baku dari kata dasar "umum" dengan awalan meng- dan akhiran -kan adalah "mengumumkan".',
  },
  {
    id: 'p2-twk-26',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia',
    question: 'Penulisan gelar yang benar sesuai EYD adalah...',
    options: [
      'Dr. Andi Pratama M.Kom',
      'Dr. Andi Pratama, M.Kom.',
      'dr. Andi Pratama, MKom',
      'DR. Andi Pratama M.Kom.',
      'Dr Andi Pratama, M.Kom',
    ],
    correct: 1,
    explanation:
      'Gelar akademik ditulis setelah nama, dipisahkan koma, dan setiap singkatan gelar diakhiri tanda titik: "Dr. Andi Pratama, M.Kom."',
  },
  {
    id: 'p2-twk-27',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia',
    question:
      'Kalimat dengan urutan topik–predikat pasif persona–keterangan waktu–keterangan tempat yang paling baku adalah...',
    options: [
      'Kemarin buku itu saya sudah baca di perpustakaan.',
      'Di perpustakaan kemarin buku itu saya sudah baca.',
      'Saya kemarin sudah baca buku itu di perpustakaan.',
      'Buku itu sudah saya baca kemarin di perpustakaan.',
      'Buku itu kemarin di perpustakaan sudah saya baca.',
    ],
    correct: 3,
    explanation:
      'Urutan unsur yang paling baku dan jelas: subjek/objek topik diikuti predikat pasif "sudah saya baca" lalu keterangan waktu dan tempat.',
  },
  {
    id: 'p2-twk-28',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia',
    question: 'Penggunaan huruf kapital yang tepat terdapat pada kalimat...',
    options: [
      'Ia berasal dari Suku Jawa dan tinggal di Kota Manado.',
      'Ia berasal dari suku jawa dan tinggal di kota manado.',
      'Ia berasal dari suku Jawa dan tinggal di Kota manado.',
      'Ia berasal dari Suku jawa dan tinggal di kota Manado.',
      'Ia berasal dari suku Jawa dan tinggal di Kota Manado.',
    ],
    correct: 4,
    explanation:
      "Nama suku ditulis 'suku Jawa' (kata 'suku' huruf kecil, nama suku kapital), sedangkan unsur nama geografi yang diikuti nama diri ditulis kapital: 'Kota Manado'.",
  },
  {
    id: 'p2-twk-29',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia',
    question: 'Paragraf yang kalimat utamanya terletak di akhir paragraf disebut paragraf...',
    options: ['deduktif', 'induktif', 'campuran', 'naratif', 'deskriptif'],
    correct: 1,
    explanation:
      'Paragraf induktif menempatkan kalimat utama di akhir, didahului kalimat-kalimat penjelas khusus menuju simpulan umum.',
  },
  {
    id: 'p2-twk-30',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia',
    question: 'Penulisan kata serapan yang baku adalah...',
    options: ['kwalitas', 'kualitas', 'qualitas', 'kualita', 'kwualitas'],
    correct: 1,
    explanation: 'Kata serapan dari "quality" yang baku dalam bahasa Indonesia adalah "kualitas".',
  },
];
