// Paket 5 TWK — 30 soal orisinal (6 per subtopik).
// Sudut materi dipilih yang lebih jarang dipakai paket sebelumnya
// (mis. Deklarasi Djuanda, dwikewarganegaraan, komponen cadangan/pendukung,
// Pasal 18B/28J/31, tanda pisah, partikel pun/per) untuk meminimalkan tumpang tindih.
// Opsi benar sengaja tidak dibuat paling panjang.
import type { Question } from '../types';

export const PAKET5_TWK: Question[] = [
  // --- Nasionalisme (6) ---
  {
    id: 'p5-twk-1',
    category: 'TWK',
    subtopic: 'Nasionalisme',
    question:
      'Sebuah museum daerah akan memberi label pada foto para pelajar STOVIA tahun 1908. Keterangan yang paling tepat tentang organisasi yang mereka dirikan adalah...',
    options: [
      'Sarekat Islam, yang sejak awal menuntut kemerdekaan penuh dan menggerakkan pedagang batik melawan monopoli dagang kolonial',
      'Budi Utomo, organisasi modern pertama yang awalnya berfokus pada pendidikan dan kebudayaan, belum menuntut kemerdekaan',
      'Indische Partij, yang didirikan para pelajar kedokteran untuk memperjuangkan kesetaraan Indo dan pribumi secara politik',
      'Perhimpunan Indonesia, yang lahir di Batavia dan menjadi pelopor penggunaan nama Indonesia dalam perjuangan politik',
      'Taman Siswa, yang didirikan untuk melawan ordonansi sekolah liar dan memperluas pendidikan bagi anak-anak pribumi',
    ],
    correct: 1,
    explanation:
      'Opsi B benar. Budi Utomo didirikan 20 Mei 1908 oleh para pelajar STOVIA dan menjadi tonggak Kebangkitan Nasional; fokus awalnya pendidikan dan kebudayaan Jawa, bukan tuntutan kemerdekaan.',
  },
  {
    id: 'p5-twk-2',
    category: 'TWK',
    subtopic: 'Nasionalisme',
    question:
      'Seorang kartografer muda menggambar peta wilayah Indonesia dan bertanya mengapa laut di antara pulau-pulau digambar sebagai bagian wilayah negara, bukan laut bebas. Dasar historis yang paling tepat adalah...',
    options: [
      'Proklamasi Kemerdekaan 17 Agustus 1945 yang secara rinci menetapkan batas laut teritorial selebar dua belas mil laut',
      'Konferensi Meja Bundar 1949 yang mengakui seluruh perairan Nusantara sebagai laut teritorial Republik Indonesia Serikat',
      'Undang-Undang Dasar 1945 Pasal 25A yang pertama kali memperkenalkan gagasan negara kepulauan berciri Nusantara',
      'Deklarasi Djuanda 13 Desember 1957 yang menyatakan laut antar pulau adalah bagian wilayah negara kepulauan Indonesia',
      'Konvensi Hukum Laut PBB 1982 yang menciptakan konsep negara kepulauan khusus untuk Indonesia dan Filipina saja',
    ],
    correct: 3,
    explanation:
      'Opsi D benar. Deklarasi Djuanda 1957 menegaskan konsep negara kepulauan: laut di antara pulau-pulau Indonesia adalah bagian wilayah negara. Konsep ini kemudian diakui UNCLOS 1982.',
  },
  {
    id: 'p5-twk-3',
    category: 'TWK',
    subtopic: 'Nasionalisme',
    question:
      'Buku teks menyebut penyerahan kedaulatan pada 27 Desember 1949 menyelesaikan seluruh sengketa Indonesia–Belanda. Koreksi historis yang paling tepat adalah...',
    options: [
      'Irian Barat belum diserahkan dan baru kembali melalui Trikora, Perjanjian New York, dan Penentuan Pendapat Rakyat',
      'Belanda masih menguasai seluruh Jawa hingga Agresi Militer III yang berakhir dengan gencatan senjata pada tahun 1952',
      'Kedaulatan yang diserahkan hanya untuk wilayah Republik Indonesia Serikat di luar Jawa, Madura, dan Sumatra',
      'Persoalan utang Hindia Belanda membuat penyerahan kedaulatan batal demi hukum sampai Konferensi Asia Afrika 1955',
      'Wilayah Kalimantan dan Sulawesi tetap menjadi negara bagian Belanda sampai dibubarkan melalui Dekrit Presiden 1959',
    ],
    correct: 0,
    explanation:
      'Opsi A benar. KMB 1949 menyerahkan kedaulatan kecuali Irian Barat, yang statusnya ditunda dan baru selesai lewat Perjanjian New York 1962 dan Pepera 1969.',
  },
  {
    id: 'p5-twk-4',
    category: 'TWK',
    subtopic: 'Nasionalisme',
    question:
      'Tim survei menemukan pulau kecil tak berpenghuni di perairan Indonesia yang belum bernama resmi. Sponsor asing menawarkan dana riset bila pulau itu dinamai menurut perusahaan mereka. Sikap yang paling tepat adalah...',
    options: [
      'Menerima tawaran sponsor karena penamaan pulau kecil tidak berkaitan dengan kedaulatan maupun identitas nasional bangsa',
      'Memberi nama perusahaan sponsor untuk sementara, lalu menggantinya setelah dana riset selesai digunakan sepenuhnya',
      'Menamai pulau menurut tokoh asing yang berjasa agar hubungan diplomatik dengan negara sponsor semakin erat dan harmonis',
      'Membiarkan pulau tanpa nama resmi agar tidak menimbulkan sengketa administratif dengan pemerintah daerah setempat',
      'Mengusulkan nama Indonesia melalui mekanisme pembakuan nama rupabumi pemerintah dan menolak syarat sponsor tersebut',
    ],
    correct: 4,
    explanation:
      'Opsi E benar. Penamaan pulau adalah bagian dari kedaulatan dan identitas nasional; nama rupabumi dibakukan melalui mekanisme pemerintah, bukan dijual kepada sponsor asing.',
  },
  {
    id: 'p5-twk-5',
    category: 'TWK',
    subtopic: 'Nasionalisme',
    question:
      'Panitia peringatan 10 November di sebuah kota ingin menjelaskan mengapa tanggal itu dipilih sebagai Hari Pahlawan. Penjelasan yang paling tepat adalah...',
    options: [
      'Tanggal tersebut menandai pembacaan teks Proklamasi Kemerdekaan oleh Soekarno di Jalan Pegangsaan Timur, Jakarta',
      'Pada tanggal itu Belanda mengakui kedaulatan Indonesia secara de facto melalui Perjanjian Linggarjati di Jawa Barat',
      'Pertempuran besar di Surabaya pada 1945 menunjukkan tekad rakyat mempertahankan kemerdekaan yang baru diproklamasikan',
      'Sumpah Pemuda diikrarkan pada tanggal itu oleh para pemuda dari berbagai daerah yang berkongres di Batavia',
      'Pemerintah kolonial menyerah kepada Jepang pada tanggal itu sehingga membuka jalan bagi persiapan kemerdekaan Indonesia',
    ],
    correct: 2,
    explanation:
      'Opsi C benar. Hari Pahlawan memperingati pertempuran Surabaya November 1945, ketika rakyat dan pejuang mempertahankan kemerdekaan melawan pasukan Sekutu dan Belanda.',
  },
  {
    id: 'p5-twk-6',
    category: 'TWK',
    subtopic: 'Nasionalisme',
    question:
      'Seorang anak dari ibu WNI dan ayah WNA lahir di luar negeri dan kini berusia 19 tahun. Ia memegang kewarganegaraan kedua orang tuanya. Menurut UU Kewarganegaraan, langkah yang harus ia tempuh adalah...',
    options: [
      'Mempertahankan kedua kewarganegaraan seumur hidup karena Indonesia menganut asas dwikewarganegaraan penuh bagi diaspora',
      'Memilih salah satu kewarganegaraan paling lambat tiga tahun setelah berusia 18 tahun atau setelah menikah',
      'Melepas kewarganegaraan Indonesia secara otomatis sejak lahir karena ia lahir di wilayah negara asing tersebut',
      'Mengajukan permohonan menjadi WNI melalui naturalisasi biasa seperti orang asing yang tidak memiliki orang tua WNI',
      'Menunggu sampai berusia 25 tahun, lalu menyerahkan keputusan kewarganegaraannya kepada pemerintah kedua negara',
    ],
    correct: 1,
    explanation:
      'Opsi B benar. UU No. 12 Tahun 2006 memberi kewarganegaraan ganda terbatas bagi anak perkawinan campuran; setelah 18 tahun atau menikah, ia harus memilih paling lambat dalam tiga tahun.',
  },

  // --- Integritas (6) ---
  {
    id: 'p5-twk-7',
    category: 'TWK',
    subtopic: 'Integritas',
    question:
      'Anda diundang menjadi narasumber berbayar oleh perusahaan yang sedang Anda awasi, di luar jam dinas dan tanpa surat tugas. Sikap berintegritas yang paling tepat adalah...',
    options: [
      'Menerima undangan itu karena kegiatan berlangsung di luar jam dinas sehingga tidak terkait dengan jabatan Anda',
      'Menerima honorariumnya, lalu menyumbangkannya ke kas kantor agar tidak dianggap memperkaya diri sendiri',
      'Meminta perusahaan membayar melalui rekening keluarga agar tidak tercatat sebagai penerimaan pribadi Anda',
      'Menghadiri acara tanpa honorarium, tetapi menerima fasilitas perjalanan dan penginapan mewah dari perusahaan',
      'Menolak atau meminta izin dan melaporkan penerimaan terkait jabatan sesuai ketentuan gratifikasi yang berlaku',
    ],
    correct: 4,
    explanation:
      'Opsi E benar. Penerimaan yang berhubungan dengan jabatan berpotensi gratifikasi; ASN wajib menolak atau melaporkannya melalui UPG/KPK sesuai ketentuan, bukan menyamarkannya.',
  },
  {
    id: 'p5-twk-8',
    category: 'TWK',
    subtopic: 'Integritas',
    question:
      'Baru dilantik sebagai pejabat administrator, Anda menerima pengingat pengisian LHKPN. Pemahaman yang paling tepat tentang kewajiban tersebut adalah...',
    options: [
      'Melaporkan harta kekayaan secara berkala sebagai bentuk transparansi dan pencegahan korupsi penyelenggara negara',
      'Mengisi laporan hanya bila harta bertambah besar, karena laporan rutin dianggap membebani pejabat yang baru dilantik',
      'Menyerahkan laporan kepada atasan langsung saja, tanpa perlu menyampaikannya kepada Komisi Pemberantasan Korupsi',
      'Melaporkan harta atas nama pribadi saja, sedangkan harta pasangan dan anak tidak perlu dicantumkan sama sekali',
      'Mengisi laporan sekali seumur jabatan, karena perubahan harta setelah pelantikan bukan urusan pengawasan negara',
    ],
    correct: 0,
    explanation:
      'Opsi A benar. LHKPN adalah kewajiban transparansi penyelenggara negara tertentu yang dilaporkan berkala kepada KPK, termasuk harta pasangan dan anak yang menjadi tanggungan.',
  },
  {
    id: 'p5-twk-9',
    category: 'TWK',
    subtopic: 'Integritas',
    question:
      'Kebutuhan laptop kantor senilai besar dipecah menjadi beberapa paket kecil pada bulan yang sama agar dapat dibeli langsung tanpa tender. Penilaian yang paling tepat adalah...',
    options: [
      'Strategi yang sah karena setiap paket berdiri sendiri dan mempercepat penyerapan anggaran instansi pada akhir tahun',
      'Praktik yang dibenarkan bila harga satuan laptop sama dengan harga pasar dan tidak ada vendor yang dirugikan',
      'Pemecahan paket untuk menghindari tender, yang dilarang dalam pengadaan barang dan jasa pemerintah',
      'Inovasi pengadaan yang dianjurkan agar lebih banyak usaha kecil dapat ikut serta dalam belanja pemerintah',
      'Kesalahan administratif ringan yang cukup diperbaiki dengan menggabungkan berita acara serah terima barangnya',
    ],
    correct: 2,
    explanation:
      'Opsi C benar. Memecah paket pengadaan untuk menghindari metode pemilihan yang seharusnya merupakan pelanggaran prinsip pengadaan pemerintah dan membuka ruang korupsi.',
  },
  {
    id: 'p5-twk-10',
    category: 'TWK',
    subtopic: 'Integritas',
    question:
      'Selama tiga bulan Anda menerima tunjangan kinerja lebih besar dari hak Anda karena kesalahan input data kepegawaian. Setelah menyadarinya, tindakan berintegritas adalah...',
    options: [
      'Diam saja karena kesalahan berasal dari petugas input, bukan dari perbuatan atau kelalaian Anda sendiri',
      'Menggunakan kelebihan itu untuk kegiatan sosial kantor agar manfaatnya kembali kepada lingkungan kerja Anda',
      'Menunggu sampai ada pemeriksaan, lalu mengaku tidak pernah memeriksa rincian slip gaji yang Anda terima',
      'Melaporkan kelebihan pembayaran dan mengembalikannya ke kas negara melalui mekanisme yang berlaku',
      'Meminta bendahara memotong gaji rekan yang menginput data sebagai pengganti kelebihan yang Anda terima',
    ],
    correct: 3,
    explanation:
      'Opsi D benar. Kelebihan pembayaran dari keuangan negara bukan hak penerima; melapor dan mengembalikannya melalui mekanisme resmi adalah wujud integritas.',
  },
  {
    id: 'p5-twk-11',
    category: 'TWK',
    subtopic: 'Integritas',
    question:
      'Dalam rapat tertutup Anda mengetahui rencana sanksi besar terhadap perusahaan terbuka yang Anda awasi. Anda memiliki saham perusahaan itu dan tergoda menjualnya sebelum pengumuman. Sikap yang benar adalah...',
    options: [
      'Menjual dalam jumlah kecil saja agar keuntungan yang diperoleh tidak terlalu mencolok bagi pengawas pasar modal',
      'Tidak menggunakan informasi jabatan yang belum publik untuk keuntungan pribadi maupun pihak lain',
      'Memberi tahu keluarga agar mereka menjual sahamnya, sehingga nama Anda tidak tercatat dalam transaksi tersebut',
      'Menunggu satu hari setelah rapat, karena informasi jabatan dianggap kedaluwarsa dalam waktu dua puluh empat jam',
      'Menjual melalui perantara sekuritas luar negeri agar transaksi sulit ditelusuri oleh otoritas pengawas pasar',
    ],
    correct: 1,
    explanation:
      'Opsi B benar. Menggunakan informasi material yang belum publik dari jabatan untuk transaksi efek adalah penyalahgunaan wewenang dan melanggar etika serta hukum pasar modal.',
  },
  {
    id: 'p5-twk-12',
    category: 'TWK',
    subtopic: 'Integritas',
    question:
      'Menjelang pemeriksaan eksternal, atasan meminta Anda menghapus temuan audit internal tentang perjalanan dinas fiktif dari laporan resmi. Langkah berintegritas yang paling tepat adalah...',
    options: [
      'Menghapus temuan itu, tetapi menyimpan salinannya secara pribadi untuk berjaga-jaga bila kelak dibutuhkan',
      'Mengubah redaksi temuan menjadi lebih lunak agar atasan dan pemeriksa eksternal sama-sama merasa puas',
      'Menolak perintah tersebut karena bertentangan dengan hukum, serta mendokumentasikan dan melaporkannya melalui APIP',
      'Menyerahkan keputusan kepada rekan satu tim melalui pemungutan suara agar tanggung jawabnya terbagi rata',
      'Mengundurkan diri dari tim audit tanpa penjelasan, lalu membiarkan atasan menunjuk pengganti yang lebih kooperatif',
    ],
    correct: 2,
    explanation:
      'Opsi C benar. ASN wajib menolak perintah yang bertentangan dengan hukum dan melaporkan dugaan penyimpangan melalui saluran pengawasan internal (APIP) atau aparat berwenang.',
  },

  // --- Bela Negara (6) ---
  {
    id: 'p5-twk-13',
    category: 'TWK',
    subtopic: 'Bela Negara',
    question:
      'Dalam keadaan darurat militer, pemerintah berencana mengerahkan Komponen Cadangan dan sumber daya nasional melalui mobilisasi. Ketentuan yang paling tepat menurut UU No. 23 Tahun 2019 adalah...',
    options: [
      'Mobilisasi cukup dinyatakan oleh panglima TNI tanpa persetujuan lembaga negara lain dalam keadaan darurat apa pun',
      'Mobilisasi dapat dilakukan setiap saat untuk latihan rutin tanpa adanya ancaman terhadap kedaulatan negara',
      'Mobilisasi hanya mencakup prajurit TNI aktif dan tidak pernah melibatkan warga negara maupun sumber daya nasional',
      'Mobilisasi dinyatakan oleh pemerintah daerah masing-masing sesuai kebutuhan pertahanan wilayahnya sendiri-sendiri',
      'Mobilisasi dinyatakan presiden dengan persetujuan DPR dalam keadaan darurat militer atau perang',
    ],
    correct: 4,
    explanation:
      'Opsi E benar. Menurut UU No. 23 Tahun 2019, mobilisasi dinyatakan presiden dengan persetujuan DPR dalam keadaan darurat militer atau keadaan perang untuk mengerahkan Komponen Cadangan dan sumber daya nasional.',
  },
  {
    id: 'p5-twk-14',
    category: 'TWK',
    subtopic: 'Bela Negara',
    question:
      'Dalam sistem pertahanan semesta, sebuah gudang logistik swasta, jaringan rumah sakit daerah, dan cadangan bahan bakar dicatat negara untuk mendukung pertahanan saat darurat. Unsur-unsur tersebut termasuk...',
    options: [
      'Komponen pendukung, yaitu sumber daya nasional yang dapat ditingkatkan menjadi kekuatan pertahanan negara',
      'Komponen utama, karena fasilitas sipil otomatis berubah status menjadi satuan tempur pada masa darurat perang',
      'Komponen cadangan, karena seluruh aset swasta yang dicatat negara wajib mengikuti pelatihan dasar kemiliteran',
      'Komponen khusus yang hanya dapat dikerahkan oleh pemerintah daerah tanpa koordinasi dengan pemerintah pusat',
      'Bukan bagian pertahanan negara, karena pertahanan semesta hanya melibatkan TNI, Polri, dan warga terlatih',
    ],
    correct: 0,
    explanation:
      'Opsi A benar. Komponen pendukung meliputi warga negara, sumber daya alam dan buatan, serta sarana prasarana nasional yang disiapkan untuk memperkuat pertahanan negara.',
  },
  {
    id: 'p5-twk-15',
    category: 'TWK',
    subtopic: 'Bela Negara',
    question:
      'Krisis pasokan energi dan pangan global mengancam kehidupan masyarakat, meskipun tidak ada serangan militer. Peran bela negara yang paling relevan bagi ASN adalah...',
    options: [
      'Menuntut mobilisasi umum karena setiap krisis nasional harus diselesaikan melalui pengerahan kekuatan militer',
      'Mengabaikan krisis tersebut karena bela negara hanya berkaitan dengan ancaman bersenjata dari negara lain',
      'Menjaga ketahanan layanan publik, data, dan distribusi kebutuhan pokok secara tertib dan tidak panik',
      'Menimbun bahan bakar dan pangan untuk instansi sendiri sebelum masyarakat umum kehabisan persediaan',
      'Menyebarkan isu kelangkaan di media sosial agar pemerintah segera mengambil tindakan yang lebih keras',
    ],
    correct: 2,
    explanation:
      'Opsi C benar. Ancaman nonmiliter seperti krisis energi dan pangan dihadapi dengan ketahanan nasional; ASN berperan menjaga layanan dan distribusi tetap berjalan.',
  },
  {
    id: 'p5-twk-16',
    category: 'TWK',
    subtopic: 'Bela Negara',
    question:
      'Kepala sekolah ingin menanamkan bela negara tanpa menjadikan siswa tentara. Program yang paling sesuai dengan nilai bela negara adalah...',
    options: [
      'Latihan menembak rutin bagi siswa senior agar mereka siap menggantikan prajurit pada masa perang darurat',
      'Pembinaan karakter, Pramuka, upacara, dan pengabdian masyarakat yang menumbuhkan cinta tanah air',
      'Hukuman fisik bergaya militer bagi siswa yang terlambat agar disiplin nasional terbentuk sejak dini',
      'Penghapusan mata pelajaran kewarganegaraan karena bela negara cukup dilatih melalui baris-berbaris saja',
      'Seleksi siswa berbadan tegap untuk dicatat sebagai cadangan tempur sekolah pada keadaan darurat nasional',
    ],
    correct: 1,
    explanation:
      'Opsi B benar. Bela negara bagi pelajar diwujudkan melalui pendidikan kewarganegaraan, kepramukaan, dan pengabdian masyarakat, bukan pelatihan tempur.',
  },
  {
    id: 'p5-twk-17',
    category: 'TWK',
    subtopic: 'Bela Negara',
    question:
      'Anak-anak di desa perbatasan lebih mengenal lagu kebangsaan dan mata uang negara tetangga karena sekolah dan layanan publik Indonesia sangat minim di sana. Kaitannya dengan bela negara adalah...',
    options: [
      'Tidak ada kaitan, karena pengenalan lagu dan mata uang asing sepenuhnya urusan pribadi warga perbatasan',
      'Warga perbatasan wajib dilarang berhubungan dengan negara tetangga dalam segala keadaan tanpa pengecualian',
      'Negara cukup memasang patok batas dan pos penjagaan, tanpa perlu menghadirkan layanan publik di perbatasan',
      'Memperkuat pendidikan dan layanan publik di perbatasan menumbuhkan rasa memiliki terhadap Indonesia',
      'Ketergantungan pada negara tetangga justru memperkuat bela negara karena warga terhubung dengan pasar global',
    ],
    correct: 3,
    explanation:
      'Opsi D benar. Kehadiran negara melalui pendidikan dan layanan publik di perbatasan memperkuat identitas dan rasa memiliki warga terhadap Indonesia, unsur penting pertahanan negara.',
  },
  {
    id: 'p5-twk-18',
    category: 'TWK',
    subtopic: 'Bela Negara',
    question:
      'Warga melihat drone tak dikenal terbang rendah berputar-putar di atas instalasi bahan bakar vital dan merekam area tersebut. Tindakan bela negara yang paling tepat adalah...',
    options: [
      'Menembak jatuh drone itu sendiri dengan senapan angin agar tidak sempat mengirimkan hasil rekamannya',
      'Mengunggah video drone beserta koordinat instalasi ke media sosial agar masyarakat ikut mengawasi bersama',
      'Melaporkan kejadian itu kepada aparat keamanan dan pengelola instalasi, tanpa menyebarkan detail sensitifnya',
      'Mengabaikannya karena drone sipil tidak mungkin digunakan untuk pengintaian terhadap objek vital negara',
      'Mengejar operator drone dan menyita peralatannya sendiri sebagai bentuk partisipasi langsung bela negara',
    ],
    correct: 2,
    explanation:
      'Opsi C benar. Warga berperan melaporkan dugaan pengintaian objek vital kepada aparat dan pengelola instalasi; tindakan main hakim sendiri atau menyebar koordinat justru membahayakan keamanan.',
  },

  // --- Empat Konsensus Kebangsaan (6) ---
  {
    id: 'p5-twk-19',
    category: 'TWK',
    subtopic: 'Empat Konsensus Kebangsaan',
    question:
      'Sebuah kelompok mengklaim kebebasan berpendapat memberi hak menyebarkan ujaran yang menghasut kekerasan terhadap kelompok lain. Batasan konstitusional yang paling tepat adalah...',
    options: [
      'Pasal 28J UUD 1945: pelaksanaan hak asasi dibatasi undang-undang demi menghormati hak orang lain dan ketertiban umum',
      'Pasal 28E UUD 1945: kebebasan berpendapat bersifat mutlak sehingga negara tidak boleh membatasinya dalam keadaan apa pun',
      'Pasal 29 UUD 1945: negara hanya boleh membatasi pendapat yang berkaitan dengan kehidupan beragama dan kepercayaan',
      'Pasal 27 UUD 1945: pembatasan pendapat hanya berlaku bagi warga negara yang bekerja sebagai aparatur sipil negara',
      'Tidak ada pasal pembatas, sehingga hasutan kekerasan baru dapat ditindak setelah benar-benar menimbulkan korban jiwa',
    ],
    correct: 0,
    explanation:
      'Opsi A benar. Pasal 28J ayat (2) UUD 1945 menegaskan pelaksanaan hak dan kebebasan dibatasi undang-undang untuk menjamin pengakuan hak orang lain serta ketertiban umum.',
  },
  {
    id: 'p5-twk-20',
    category: 'TWK',
    subtopic: 'Empat Konsensus Kebangsaan',
    question:
      'Dalam pembahasan APBN, usulan memangkas anggaran pendidikan menjadi jauh di bawah seperlima belanja negara demi proyek lain ditolak. Dasar konstitusional penolakan itu adalah...',
    options: [
      'Pasal 34 UUD 1945 mewajibkan negara membiayai seluruh pendidikan tinggi swasta tanpa kecuali bagi semua warga',
      'Pasal 33 UUD 1945 mewajibkan seluruh keuntungan BUMN dialokasikan untuk beasiswa pendidikan dasar dan menengah',
      'Pasal 28C UUD 1945 menetapkan besaran anggaran pendidikan harus selalu lebih besar daripada anggaran pertahanan',
      'Pasal 31 ayat (4) UUD 1945 mewajibkan anggaran pendidikan sekurang-kurangnya 20 persen APBN dan APBD',
      'Pembukaan UUD 1945 menyebut angka 20 persen secara eksplisit sebagai porsi anggaran pendidikan nasional',
    ],
    correct: 3,
    explanation:
      'Opsi D benar. Pasal 31 ayat (4) UUD 1945 memprioritaskan anggaran pendidikan sekurang-kurangnya 20 persen dari APBN dan APBD untuk memenuhi penyelenggaraan pendidikan nasional.',
  },
  {
    id: 'p5-twk-21',
    category: 'TWK',
    subtopic: 'Empat Konsensus Kebangsaan',
    question:
      'Masyarakat hukum adat yang masih hidup dan diakui keberadaannya mengelola hutan adat secara turun-temurun. Sikap negara yang sesuai UUD 1945 adalah...',
    options: [
      'Mengambil alih hutan adat karena seluruh sumber daya alam harus dikelola langsung oleh pemerintah pusat',
      'Mengakui dan menghormati kesatuan masyarakat hukum adat beserta hak tradisionalnya sepanjang masih hidup',
      'Membubarkan masyarakat hukum adat karena keberadaannya dianggap bertentangan dengan negara kesatuan modern',
      'Mengakui masyarakat hukum adat hanya bila mereka meninggalkan hukum adat dan memakai hukum positif sepenuhnya',
      'Menyerahkan pengakuan masyarakat hukum adat kepada perusahaan pemegang konsesi di wilayah hutan tersebut',
    ],
    correct: 1,
    explanation:
      'Opsi B benar. Pasal 18B ayat (2) UUD 1945 mewajibkan negara mengakui dan menghormati kesatuan masyarakat hukum adat beserta hak-hak tradisionalnya sepanjang masih hidup dan sesuai perkembangan masyarakat.',
  },
  {
    id: 'p5-twk-22',
    category: 'TWK',
    subtopic: 'Empat Konsensus Kebangsaan',
    question:
      'Muncul usulan menunda pemilihan umum selama tiga tahun dengan alasan efisiensi anggaran, tanpa keadaan darurat. Usulan itu bertentangan dengan UUD 1945 karena pemilu harus dilaksanakan secara...',
    options: [
      'Langsung dan rahasia, tetapi jadwalnya sepenuhnya diserahkan kepada kesepakatan partai politik peserta pemilu',
      'Bebas dan jujur, namun hanya wajib diselenggarakan apabila masa jabatan presiden berakhir karena pemakzulan',
      'Terbuka dan adil, dengan periode yang dapat diperpanjang oleh undang-undang biasa sesuai kebutuhan anggaran negara',
      'Langsung, umum, bebas, rahasia, jujur, dan adil setiap lima tahun sekali sebagaimana Pasal 22E UUD 1945',
      'Umum dan rahasia, tetapi pelaksanaannya dapat digabung dengan pemilihan kepala daerah untuk menghemat biaya',
    ],
    correct: 3,
    explanation:
      'Opsi D benar. Pasal 22E ayat (1) UUD 1945 menetapkan pemilu dilaksanakan secara langsung, umum, bebas, rahasia, jujur, dan adil setiap lima tahun sekali.',
  },
  {
    id: 'p5-twk-23',
    category: 'TWK',
    subtopic: 'Empat Konsensus Kebangsaan',
    question:
      'Warga menilai sebuah peraturan daerah bertentangan dengan undang-undang, sedangkan kelompok lain menilai undang-undangnya sendiri bertentangan dengan UUD 1945. Jalur pengujian yang tepat adalah...',
    options: [
      'Keduanya diuji Mahkamah Konstitusi, karena lembaga itu berwenang menguji semua peraturan perundang-undangan',
      'Keduanya diuji Mahkamah Agung, karena lembaga itu merupakan puncak kekuasaan kehakiman di Indonesia',
      'Perda diuji di pengadilan negeri setempat, sedangkan undang-undang diuji melalui referendum nasional rakyat',
      'Perda cukup dibatalkan gubernur, sedangkan undang-undang cukup dicabut presiden tanpa proses pengujian yudisial',
      'Peraturan daerah diuji Mahkamah Agung; undang-undang terhadap UUD 1945 diuji Mahkamah Konstitusi',
    ],
    correct: 4,
    explanation:
      'Opsi E benar. Mahkamah Agung menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang, sedangkan Mahkamah Konstitusi menguji undang-undang terhadap UUD 1945.',
  },
  {
    id: 'p5-twk-24',
    category: 'TWK',
    subtopic: 'Empat Konsensus Kebangsaan',
    question:
      'Sebuah peraturan presiden memuat ketentuan yang bertentangan dengan undang-undang yang mengatur hal yang sama. Penyelesaian yang sesuai tata hukum Indonesia adalah...',
    options: [
      'Peraturan presiden tetap berlaku karena presiden adalah kepala pemerintahan yang menjalankan undang-undang',
      'Ketentuan undang-undang yang lebih tinggi kedudukannya mengesampingkan peraturan presiden yang bertentangan',
      'Kedua peraturan berlaku bersamaan dan masyarakat bebas memilih ketentuan yang paling menguntungkan dirinya',
      'Peraturan yang lebih baru selalu menang, tanpa memandang kedudukannya dalam hierarki peraturan perundang-undangan',
      'Perselisihan itu diselesaikan melalui pemungutan suara di DPR untuk menentukan peraturan mana yang dipakai',
    ],
    correct: 1,
    explanation:
      'Opsi B benar. Dalam hierarki peraturan perundang-undangan, undang-undang berkedudukan di atas peraturan presiden, sehingga ketentuan yang lebih rendah tidak boleh bertentangan dengan yang lebih tinggi.',
  },

  // --- Bahasa Indonesia (6) ---
  {
    id: 'p5-twk-25',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia',
    question:
      'Penggunaan tanda pisah yang tepat sesuai EYD V terdapat pada kalimat...',
    options: [
      'Rapat koordinasi itu dihadiri oleh 50 - 60 peserta dari berbagai instansi pemerintah daerah di ibu kota provinsi.',
      'Hasil seleksi akan diumumkan pada tanggal 5-7 Januari melalui laman resmi instansi penyelenggara seleksi nasional.',
      'Program beasiswa itu berlangsung selama tahun 2024—2026 dan diikuti peserta dari seluruh provinsi di Indonesia.',
      'Panitia menyiapkan alat tulis—pensil—penghapus—dan kertas buram untuk seluruh peserta ujian seleksi kompetensi dasar.',
      'Kereta api jurusan Jakarta - Surabaya berangkat lebih awal karena adanya perbaikan jalur di beberapa titik lintasan.',
    ],
    correct: 2,
    explanation:
      'Opsi C benar. Tanda pisah (—) dipakai di antara dua bilangan atau tanggal yang berarti sampai dengan atau hingga, tanpa spasi di kedua sisinya.',
  },
  {
    id: 'p5-twk-26',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia',
    question:
      'Penggunaan huruf miring yang tepat sesuai EYD V terdapat pada kalimat...',
    options: [
      'Ia membaca novel *Laskar Pelangi* dalam perjalanan dinasnya menuju kota tempat ia bertugas selama ini.',
      'Seluruh peserta *wajib* hadir tepat waktu dan membawa kartu ujian yang telah dicetak dari laman resmi.',
      'Ia merasa sangat *senang* ketika namanya diumumkan sebagai peserta terbaik dalam pelatihan kepemimpinan tersebut.',
      'Pemerintah meluncurkan program *digitalisasi* layanan agar masyarakat lebih mudah mengurus perizinan usaha.',
      'Rapat itu membahas *anggaran* tahun depan yang akan diajukan kepada pimpinan untuk mendapatkan persetujuan.',
    ],
    correct: 0,
    explanation:
      'Opsi A benar. Huruf miring dipakai untuk menuliskan judul buku yang dikutip dalam tulisan, termasuk novel Laskar Pelangi.',
  },
  {
    id: 'p5-twk-27',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia',
    question:
      'Penulisan partikel pun dan per yang tepat sesuai EYD V terdapat pada kalimat...',
    options: [
      'Siapapun yang terlambat tetap diperkenankan mengikuti ujian susulan pada gelombang berikutnya yang disediakan panitia.',
      'Harga tiket kereta naik menjadi Rp150.000,00 perorang sejak awal tahun anggaran yang baru dimulai ini.',
      'Adapun peserta yang belum melengkapi berkas diminta segera menghubungi panitia seleksi melalui surat elektronik resmi.',
      'Kemanapun peserta pergi selama ujian berlangsung, mereka wajib membawa kartu ujian dan identitas resmi mereka.',
      'Meskipunpun hujan deras, upacara bendera tetap dilaksanakan di lapangan utama kantor pada pagi hari itu juga.',
    ],
    correct: 2,
    explanation:
      'Opsi C benar. Partikel pun pada kata penghubung seperti adapun ditulis serangkai, sedangkan pada siapa pun dan ke mana pun ditulis terpisah; partikel per juga terpisah, misalnya per orang.',
  },
  {
    id: 'p5-twk-28',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia',
    question:
      'Kalimat yang menggunakan konjungsi korelatif secara tepat adalah...',
    options: [
      'Jangankan mengikuti ujian susulan, tetapi mengisi formulir pendaftaran saja ia tidak bersedia melakukannya.',
      'Baik rajin belajar ataupun membantu teman, ia selalu menjadi teladan bagi peserta pelatihan lainnya di kelas.',
      'Entah peserta maupun panitia, semuanya wajib menunjukkan kartu identitas sebelum memasuki ruang ujian seleksi.',
      'Baik peserta dari dalam kota maupun peserta dari luar kota wajib menunjukkan kartu identitas asli mereka.',
      'Tidak hanya peserta, maupun panitia juga dituntut hadir lebih awal sebelum pelatihan dimulai pada pagi hari.',
    ],
    correct: 3,
    explanation:
      'Opsi D benar. Pasangan konjungsi korelatif baik … maupun digunakan secara sejajar; opsi lain salah susunan atau tidak sejajar unsur yang dihubungkannya.',
  },
  {
    id: 'p5-twk-29',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia',
    question:
      'Perhatikan paragraf berikut: "Perpustakaan keliling menjangkau desa-desa terpencil. Koleksinya disesuaikan dengan kebutuhan warga setempat. Jadwal kunjungannya diumumkan melalui balai desa. Dengan cara itu, minat baca masyarakat perlahan meningkat." Kalimat yang merupakan gagasan penjelas adalah...',
    options: [
      'Perpustakaan keliling menjangkau desa-desa terpencil yang jauh dari pusat kota dan fasilitas pendidikan formal.',
      'Koleksinya disesuaikan dengan kebutuhan warga setempat dan jadwal kunjungannya diumumkan melalui balai desa.',
      'Dengan cara itu, minat baca masyarakat perlahan meningkat dari tahun ke tahun secara cukup signifikan sekali.',
      'Perpustakaan keliling dan minat baca masyarakat desa merupakan dua hal yang saling berkaitan erat sekali.',
      'Tidak ada kalimat penjelas karena seluruh kalimat dalam paragraf tersebut merupakan gagasan utama semua.',
    ],
    correct: 1,
    explanation:
      'Opsi B benar. Kalimat tentang penyesuaian koleksi dan pengumuman jadwal menjelaskan cara perpustakaan keliling menjangkau dan melayani warga desa.',
  },
  {
    id: 'p5-twk-30',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia',
    question:
      'Pengubahan kalimat langsung menjadi kalimat tidak langsung yang tepat terdapat pada kalimat...',
    options: [
      'Kepala dinas berkata bahwa besok saya akan meninjau lokasi banjir bersama tim gabungan dari berbagai instansi.',
      'Ibu guru berpesan kepada siswa agar kalian belajar dengan tekun supaya lulus ujian seleksi masuk perguruan tinggi.',
      'Petugas mengumumkan kepada kami bahwa kalian harus mengumpulkan seluruh berkas pendaftaran pada hari ini juga.',
      'Dokter menyarankan pasien supaya Anda beristirahat yang cukup dan minum obat sesuai resep yang telah diberikan.',
      'Ketua panitia menyatakan bahwa ia akan mengumumkan hasil seleksi pada minggu berikutnya melalui laman resmi instansi.',
    ],
    correct: 4,
    explanation:
      'Opsi E benar. Dalam kalimat tidak langsung, kata ganti orang pertama saya berubah menjadi ia dan keterangan waktu disesuaikan dengan sudut pandang pelapor.',
  },
];
