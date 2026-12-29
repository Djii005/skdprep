// Soal TWK tambahan orisinal (22 soal) agar bank mencapai 30 TWK.
// Dihasilkan dengan Gemini Helium lalu diperiksa manual; subtopik
// Nasionalisme ditulis manual karena kuota harian Gemini habis.
import type { Question } from '../types';

export const TWK_EXTRA: Question[] = [
  // --- Nasionalisme (5 Soal) ---
  {
    id: 'twk-9',
    category: 'TWK',
    subtopic: 'Nasionalisme',
    question:
      'Sebuah instansi akan membeli peralatan kantor. Terdapat produk dalam negeri dengan spesifikasi setara, kualitas terjamin, dan harga wajar, serta produk impor bermerek terkenal dengan harga lebih tinggi. Sikap yang paling mencerminkan nasionalisme sekaligus tata kelola pengadaan yang baik adalah...',
    options: [
      'Memprioritaskan produk dalam negeri sesuai ketentuan pengadaan barang/jasa pemerintah setelah memastikan spesifikasi dan kewajaran harganya.',
      'Memilih produk impor karena merek luar negeri selalu lebih bergengsi di mata tamu instansi.',
      'Membeli produk dalam negeri tanpa memeriksa spesifikasi, kewajaran harga, maupun kebutuhan riil instansi karena yang penting buatan Indonesia.',
      'Membagi pembelian sama rata antara produk lokal dan impor agar tidak ada pihak yang kecewa.',
      'Menunda pengadaan sampai produk impor memberikan diskon besar.',
    ],
    correct: 0,
    explanation:
      'Nasionalisme dalam pengadaan berarti mengutamakan produk dalam negeri secara bertanggung jawab: tetap memenuhi spesifikasi, kualitas, dan kewajaran harga sesuai aturan, bukan asal membeli atau asal memilih merek asing.',
  },
  {
    id: 'twk-10',
    category: 'TWK',
    subtopic: 'Nasionalisme',
    question:
      'Seorang ASN asal Jawa dimutasi ke kabupaten di Papua yang bahasa dan adat istiadatnya sangat berbeda. Pada bulan pertama, ia kesulitan memahami sebagian warga yang datang ke loket pelayanan. Tindakan paling tepat adalah...',
    options: [
      'Meminta warga menyesuaikan diri sepenuhnya dengan cara komunikasi daerah asal ASN tersebut tanpa pendampingan atau penyesuaian apa pun.',
      'Mengajukan permohonan mutasi kembali karena perbedaan budaya dianggap menghambat karier.',
      'Hanya melayani warga yang mampu berbahasa Indonesia dengan lancar agar antrean cepat selesai.',
      'Mempelajari bahasa dan adat setempat, meminta pendampingan rekan lokal, serta melayani semua warga tanpa stereotip.',
      'Menghindari tugas loket dan memilih pekerjaan administrasi di belakang meja.',
    ],
    correct: 3,
    explanation:
      'Nasionalisme ASN tampak dalam kesediaan mengabdi di seluruh wilayah NKRI dan menghormati keberagaman budaya daerah penempatan, sambil tetap memberikan pelayanan yang setara.',
  },
  {
    id: 'twk-11',
    category: 'TWK',
    subtopic: 'Nasionalisme',
    question:
      'Sumpah Pemuda 28 Oktober 1928 menegaskan satu tanah air, satu bangsa, dan satu bahasa persatuan. Penerapan semangat tersebut yang paling relevan dalam pelayanan publik masa kini adalah...',
    options: [
      'Menghapus seluruh bahasa daerah dari ruang publik dan dokumen resmi agar persatuan bangsa semakin kuat dan seragam di seluruh Indonesia.',
      'Menggunakan bahasa Indonesia sebagai bahasa resmi pelayanan sambil tetap menghargai bahasa dan budaya daerah warga.',
      'Mengutamakan putra daerah asal pejabat dalam setiap rekrutmen pegawai.',
      'Menyeragamkan pakaian adat seluruh Indonesia menjadi satu model nasional.',
      'Melarang organisasi kepemudaan daerah menggunakan nama kedaerahan.',
    ],
    correct: 1,
    explanation:
      'Sumpah Pemuda meneguhkan persatuan tanpa menghapus keberagaman: bahasa Indonesia menjadi bahasa persatuan dan resmi, sementara bahasa serta budaya daerah tetap dihargai sebagai kekayaan bangsa.',
  },
  {
    id: 'twk-12',
    category: 'TWK',
    subtopic: 'Nasionalisme',
    question:
      'Seorang peneliti Indonesia yang berkarier di luar negeri memiliki keahlian langka di bidang ketahanan pangan. Pemerintah ingin agar keahliannya bermanfaat bagi bangsa. Pendekatan yang paling tepat adalah...',
    options: [
      'Melarang peneliti Indonesia bekerja di luar negeri dalam jangka panjang agar ilmunya tidak dimanfaatkan negara lain untuk kepentingan apa pun.',
      'Menarik pulang secara paksa tanpa memperhatikan kontrak dan kesejahteraan peneliti.',
      'Menganggap peneliti yang tinggal di luar negeri tidak lagi memiliki nasionalisme.',
      'Membiarkan peneliti berkarya di luar negeri tanpa membangun jejaring apa pun dengan Indonesia.',
      'Membangun kolaborasi riset, program kunjungan, dan skema kepulangan yang menarik agar terjadi transfer pengetahuan bagi Indonesia.',
    ],
    correct: 4,
    explanation:
      'Nasionalisme tidak harus berarti memutus karier global; diaspora dapat berkontribusi melalui kolaborasi, transfer pengetahuan, dan kepulangan sukarela yang difasilitasi negara.',
  },
  {
    id: 'twk-13',
    category: 'TWK',
    subtopic: 'Nasionalisme',
    question:
      'Di sebuah kantor dengan pegawai dari berbagai suku, rapat resmi sering diselingi percakapan bahasa daerah tertentu yang tidak dipahami pegawai lain sehingga sebagian merasa tersisih dari informasi penting. Sikap yang paling tepat adalah...',
    options: [
      'Melarang pegawai menggunakan bahasa daerah dalam situasi apa pun di lingkungan kantor.',
      'Membiarkan kebiasaan itu karena bahasa daerah adalah hak pribadi setiap pegawai yang tidak boleh dibatasi dalam situasi apa pun, termasuk rapat resmi.',
      'Memisahkan ruangan kerja berdasarkan asal suku agar komunikasi lebih lancar.',
      'Menggunakan bahasa Indonesia dalam forum resmi dan penyampaian informasi penting, sambil tetap menghormati bahasa daerah dalam percakapan informal.',
      'Mewajibkan semua pegawai mempelajari bahasa daerah kelompok mayoritas di kantor.',
    ],
    correct: 3,
    explanation:
      'Bahasa Indonesia berfungsi sebagai bahasa persatuan dan bahasa resmi kenegaraan; penggunaannya dalam forum resmi menjamin kesetaraan akses informasi tanpa melarang bahasa daerah.',
  },

  // --- Integritas (4 Soal) ---
  {
    id: 'twk-14',
    category: 'TWK',
    subtopic: 'Integritas',
    question:
      'Bima bertugas sebagai analis data di sebuah dinas daerah. Menjelang evaluasi triwulan, atasannya meminta Bima menaikkan angka capaian kinerja pada laporan resmi agar unit kerja mereka terhindar dari teguran pimpinan pusat dan tunjangan kinerja pegawai tidak dipotong. Sikap paling tepat yang seharusnya diambil Bima adalah...',
    options: [
      'Mengikuti arahan atasan sambil menyimpan bukti percakapan dan data asli sebagai perlindungan hukum apabila kelak terjadi audit.',
      'Menolak dengan tegas di hadapan seluruh rekan kerja agar praktik manipulasi data tidak lagi dianggap wajar di lingkungan kantor.',
      'Menyampaikan penolakan secara sopan dengan menyajikan data riil serta menawarkan analisis kendala dan rencana perbaikan kinerja untuk dicantumkan dalam laporan.',
      'Meminta rekan lain yang lebih senior untuk menyusun dan menandatangani laporan revisi tersebut agar Bima tidak menanggung risiko dan konsekuensinya sendiri.',
      'Menyesuaikan angka capaian secara moderat agar tidak terlalu jauh dari realitas sekaligus tetap menjaga nama baik pimpinan.',
    ],
    correct: 2,
    explanation:
      'Tindakan paling berintegritas adalah menolak manipulasi data secara profesional dengan tetap menjaga etika komunikasi terhadap atasan. Menawarkan analisis kendala dan rencana perbaikan menunjukkan kejujuran sekaligus tanggung jawab terhadap kemajuan instansi.',
  },
  {
    id: 'twk-15',
    category: 'TWK',
    subtopic: 'Integritas',
    question:
      'Sari ditunjuk sebagai ketua panitia seleksi penerimaan tenaga honorer administrasi di instansinya. Sehari sebelum pengumuman kelulusan, pamannya mengirim pesan dan meminta agar anak beliau, yaitu sepupu Sari, diloloskan meskipun nilainya berada di bawah ambang batas, dengan alasan keluarga paman dahulu turut membantu biaya kuliah Sari. Langkah yang paling mencerminkan integritas ASN adalah...',
    options: [
      'Menyatakan konflik kepentingan secara tertulis, tidak ikut menilai berkas sepupunya, menyerahkan keputusan kepada panitia lain berdasarkan peringkat objektif, dan menjelaskan hal itu secara santun kepada paman.',
      'Mengundurkan diri secara mendadak dari kepanitiaan sehari sebelum pengumuman tanpa menyerahkan berita acara maupun penjelasan resmi kepada panitia lain yang mengambil alih keputusan pada saat terakhir, agar terhindar dari beban moral keluarga.',
      'Menambahkan sedikit nilai wawancara pada berkas sepupunya mengingat kontribusi keluarga di masa lalu sangat besar bagi pendidikan Sari.',
      'Meloloskan sepupunya dengan syarat yang bersangkutan bersedia ditempatkan pada unit kerja terpencil yang minim peminat.',
      'Meminta anggota panitia lain mengambil keputusan akhir atas berkas sepupunya tanpa mengungkapkan adanya hubungan kekerabatan.',
    ],
    correct: 0,
    explanation:
      'Integritas menuntut ASN bebas dari nepotisme dan konflik kepentingan: Sari wajib menyatakan konflik kepentingan, tidak ikut menilai berkas sepupunya, dan menyerahkan keputusan kepada panitia lain berdasarkan meritokrasi.',
  },
  {
    id: 'twk-16',
    category: 'TWK',
    subtopic: 'Integritas',
    question:
      'Dimas dipercaya memegang kendaraan dinas operasional untuk keperluan inspeksi lapangan. Saat libur panjang akhir pekan, orang tuanya hendak menghadiri acara pernikahan kerabat di luar kota, sementara tarif sewa mobil pribadi sedang sangat mahal. Seorang rekan menyarankan Dimas memakai mobil dinas saja karena sedang menganggur di kantor asalkan biaya bensin dan tol ditanggung sendiri. Sikap yang paling sesuai dengan nilai integritas adalah...',
    options: [
      'Menggunakan mobil dinas tersebut karena seluruh biaya bahan bakar dan tol ditanggung pribadi sehingga tidak membebani anggaran negara.',
      'Meminjam mobil dinas hanya untuk perjalanan pada malam hari agar tidak menarik perhatian masyarakat maupun petugas pengawas aset daerah.',
      'Menukar sementara pelat nomor dinas dengan pelat sipil selama perjalanan berlangsung demi menghindari sorotan publik.',
      'Meminta izin lisan kepada petugas keamanan kantor sebagai pencatatan sementara sebelum membawa kendaraan ke luar kota.',
      'Tetap memarkir kendaraan dinas sesuai peruntukannya dan mencari alternatif transportasi pribadi lain meskipun membutuhkan biaya lebih.',
    ],
    correct: 4,
    explanation:
      'Aset dan fasilitas negara hanya diperuntukkan bagi pelaksanaan tugas kedinasan, bukan kepentingan pribadi meski tidak membebani biaya bahan bakar. Memilih transportasi pribadi menunjukkan kedisiplinan, kejujuran, dan tanggung jawab ASN dalam menjaga barang milik negara.',
  },
  {
    id: 'twk-17',
    category: 'TWK',
    subtopic: 'Integritas',
    question:
      'Ratna bekerja di loket pelayanan perizinan masyarakat. Tanpa sengaja ia mengetahui rekan seniornya, Hendra, kerap meminta biaya tambahan di luar tarif resmi kepada pemohon dengan janji pengurusan berkas dipercepat. Hendra cukup disegani di kantor dan pernah mengingatkan Ratna agar tidak mencampuri urusan meja kerja orang lain. Tindakan paling berintegritas yang harus dilakukan Ratna adalah...',
    options: [
      'Mendiamkan kejadian tersebut selama Hendra tidak mengajaknya terlibat agar suasana kerja tetap harmonis, terhindar dari konflik, dan hubungan dengan senior tetap baik.',
      'Mengumpulkan fakta atau bukti yang objektif lalu melaporkannya melalui saluran pengaduan internal yang resmi dan rahasia sesuai prosedur instansi.',
      'Merekam aksi tersebut lalu langsung mengunggahnya ke media sosial agar masyarakat segera mengetahui adanya praktik curang di kantornya.',
      'Menegur Hendra secara keras di ruang layanan publik di hadapan para pemohon agar ia merasa jera dan segera mengembalikan uang tersebut.',
      'Memberitahu seluruh rekan kerja di grup pesan kantor untuk bersama-sama menjauhi Hendra sebagai bentuk sanksi sosial.',
    ],
    correct: 1,
    explanation:
      'Sikap berintegritas terhadap praktik pungutan liar adalah tidak bersikap permisif dan berani melaporkan pelanggaran secara bertanggung jawab. Menyampaikan laporan berbasis bukti melalui mekanisme resmi menjaga objektivitas investigasi sekaligus etika profesi ASN.',
  },

  // --- Bela Negara (5 Soal) ---
  {
    id: 'twk-18',
    category: 'TWK',
    subtopic: 'Bela Negara',
    question:
      'Ketika banjir bandang memutus akses jembatan di wilayah tugasnya pada hari libur, Hendra, seorang ASN Dinas Pekerjaan Umum, tetap mengoordinasikan survei teknis dan pengerahan alat berat bersama BPBD demi mempercepat distribusi bantuan. Berdasarkan UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, evaluasi paling tepat terhadap tindakan Hendra adalah...',
    options: [
      'Tindakan tersebut merupakan kewajiban mobilisasi Komponen Cadangan karena melibatkan pemanfaatan sarana dan prasarana nasional untuk keadaan darurat.',
      'Tindakan tersebut termasuk pelatihan dasar kemiliteran secara wajib bagi ASN guna menghadapi situasi darurat bencana alam di tingkat daerah.',
      'Tindakan tersebut semata-mata pelaksanaan tugas administratif biasa sehingga tidak dapat dikategorikan sebagai upaya Bela Negara secara yuridis.',
      'Tindakan tersebut melampaui kewenangan kedinasan karena penanggulangan bencana nonmiliter sepenuhnya merupakan tanggung jawab Komponen Utama.',
      'Tindakan tersebut merupakan wujud Bela Negara melalui pengabdian sesuai profesi sekaligus cerminan nilai rela berkorban menghadapi ancaman nonmiliter.',
    ],
    correct: 4,
    explanation:
      'UU No. 23 Tahun 2019 mengakui pengabdian sesuai profesi sebagai bentuk keikutsertaan bela negara. ASN yang mengerahkan keahliannya membantu penanggulangan bencana menjalankan bela negara menghadapi ancaman nonmiliter, tanpa harus melalui mobilisasi Komponen Cadangan.',
  },
  {
    id: 'twk-19',
    category: 'TWK',
    subtopic: 'Bela Negara',
    question:
      'Saat menyusun anggaran konsumsi rapat kedinasan, Nita menolak usulan membeli produk pangan impor yang lebih murah dan mengusulkan bermitra dengan gabungan kelompok tani lokal yang kualitasnya setara dan harganya wajar demi menjaga keberlanjutan produksi daerah. Ditinjau dari UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, langkah Nita merupakan penguatan ketahanan nasional karena...',
    options: [
      'Mengutamakan produk lokal mewajibkan pemerintah daerah membentuk Komponen Cadangan di sektor pertanian guna menyaingi negara eksportir.',
      'Mencerminkan nilai cinta tanah air serta mendukung pengelolaan sumber daya alam dan buatan untuk mengantisipasi ancaman nonmiliter di bidang pangan.',
      'Menghilangkan sepenuhnya ketergantungan pada perdagangan internasional sehingga memenuhi unsur kemampuan awal Bela Negara secara fisik.',
      'Mengalihkan status petani lokal menjadi Komponen Utama pertahanan negara yang bertugas menjaga stabilitas logistik selama masa damai.',
      'Memenuhi ketentuan pelatihan dasar kemiliteran tidak langsung melalui pemberdayaan sarana dan prasarana pertanian di wilayah perbatasan.',
    ],
    correct: 1,
    explanation:
      'Langkah tersebut selaras dengan nilai dasar cinta tanah air dalam UU No. 23 Tahun 2019 karena membela kepentingan ekonomi dan kemandirian bangsa. Pemberdayaan hasil pertanian lokal memperkuat pengelolaan sumber daya alam dan buatan sebagai penopang pertahanan menghadapi ancaman nonmiliter.',
  },
  {
    id: 'twk-20',
    category: 'TWK',
    subtopic: 'Bela Negara',
    question:
      'Lima nilai dasar Bela Negara menurut Pasal 7 ayat (3) UU No. 23 Tahun 2019 adalah...',
    options: [
      'Cinta tanah air, sadar berbangsa dan bernegara, setia pada Pancasila, rela berkorban, dan kemampuan awal Bela Negara.',
      'Cinta tanah air, sadar berbangsa dan bernegara, setia pada Pancasila, rela berkorban, dan wajib militer bagi seluruh warga.',
      'Cinta tanah air, sadar berbangsa dan bernegara, setia pada pemerintah, rela berkorban, dan kemampuan awal Bela Negara.',
      'Cinta daerah asal, sadar berbangsa dan bernegara, setia pada Pancasila, rela berkorban, dan kemampuan awal Bela Negara.',
      'Cinta tanah air, sadar berbangsa dan bernegara, setia pada Pancasila, rela berkorban, dan keanggotaan Komponen Cadangan.',
    ],
    correct: 0,
    explanation:
      'Pasal 7 ayat (3) UU No. 23 Tahun 2019 menyebut lima nilai dasar Bela Negara: cinta tanah air, sadar berbangsa dan bernegara, setia pada Pancasila, rela berkorban untuk bangsa dan negara, serta kemampuan awal Bela Negara.',
  },
  {
    id: 'twk-21',
    category: 'TWK',
    subtopic: 'Bela Negara',
    question:
      'Di grup media sosial lintas instansi, seorang rekan membagikan unggahan bernada provokatif yang menyudutkan kelompok masyarakat tertentu dengan mengatasnamakan kebijakan pemerintah yang ternyata tidak berdasar. Sebagai ASN, Ardi tidak ikut menyebarkan unggahan tersebut, melacak klarifikasi resmi kementerian terkait, lalu mengirim tautan rujukan faktual dengan bahasa persuasif agar diskusi tetap kondusif. Dalam kerangka UU No. 23 Tahun 2019, sikap Ardi paling tepat dipahami sebagai...',
    options: [
      'Upaya Bela Negara untuk menjaga keutuhan bangsa dan kesatuan nasional dari ancaman nonmiliter melalui nilai sadar berbangsa dan bernegara serta setia pada Pancasila.',
      'Pelaksanaan tugas intelijen resmi Komponen Utama untuk mendeteksi dan menindak pelaku penyebaran informasi palsu di ruang digital.',
      'Penerapan kewajiban warga negara mengikuti pendidikan kewarganegaraan formal sebelum diizinkan menggunakan media sosial secara terbuka.',
      'Bentuk mobilisasi parsial Komponen Pendukung yang dilakukan secara spontan tanpa memerlukan koordinasi dengan instansi pemerintah terkait.',
      'Tindakan pribadi semata untuk menghindari sanksi disiplin pegawai sehingga tidak berhubungan dengan pengelolaan sumber daya nasional untuk pertahanan negara maupun ketahanan nasional.',
    ],
    correct: 0,
    explanation:
      'UU No. 23 Tahun 2019 menegaskan bela negara menghadapi berbagai ancaman, termasuk ancaman nonmiliter yang merusak persatuan bangsa. Menyaring informasi dan meredam polarisasi tanpa melampaui kewenangan mencerminkan nilai sadar berbangsa dan bernegara serta kesetiaan pada Pancasila.',
  },
  {
    id: 'twk-22',
    category: 'TWK',
    subtopic: 'Bela Negara',
    question:
      'Dalam sosialisasi pertahanan negara di lingkungan pemerintah daerah, seorang ASN berargumen bahwa setiap pegawai wajib mendaftar menjadi Komponen Cadangan karena hal itu satu-satunya bukti resmi pengabdian Bela Negara. Berdasarkan ketentuan UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, bantahan hukum yang paling tepat terhadap argumen tersebut adalah...',
    options: [
      'Komponen Cadangan memang diwajibkan bagi seluruh ASN berusia produktif, tetapi dapat digantikan dengan pembayaran kontribusi sumber daya buatan daerah.',
      'ASN dilarang mengikuti seleksi Komponen Cadangan karena status kepegawaiannya secara otomatis menetapkan mereka sebagai bagian dari Komponen Utama.',
      'Pengabdian sesuai profesi hanya diakui sebagai Bela Negara apabila warga negara telah menyelesaikan masa pengabdian sebagai anggota Komponen Cadangan.',
      'Keikutsertaan dalam Komponen Cadangan bersifat sukarela, sedangkan ASN yang tidak bergabung tetap dapat menjalankan Bela Negara melalui pengabdian sesuai profesi.',
      'Status sebagai anggota Komponen Cadangan hanya diperuntukkan bagi warga negara non-ASN karena pegawai negeri telah terikat pelatihan dasar kemiliteran wajib sesuai ketentuan negara.',
    ],
    correct: 3,
    explanation:
      'UU No. 23 Tahun 2019 menyatakan keikutsertaan warga negara dalam Komponen Cadangan bersifat sukarela. ASN yang tidak bergabung tetap menjalankan bela negara, antara lain melalui pengabdian sesuai profesi.',
  },

  // --- Empat Konsensus Kebangsaan (4 Soal) ---
  {
    id: 'twk-23',
    category: 'TWK',
    subtopic: 'Empat Konsensus Kebangsaan',
    question:
      'Dalam rapat warga RW untuk menentukan lokasi pembangunan tempat pengolahan sampah sementara (TPS), terjadi perdebatan sengit antara dua kelompok. Kelompok mayoritas mengusulkan lokasi di ujung gang A karena dekat akses truk pengangkut, sedangkan warga gang A menolak karena khawatir menimbulkan bau dan mengganggu kesehatan. Ketua RW memilih menunda pemungutan suara dan membuka sesi dengar pendapat guna mencari alternatif lokasi netral beserta solusi pengelolaan bau bersama. Tindakan Ketua RW tersebut mencerminkan pengamalan sila keempat Pancasila secara tepat karena...',
    options: [
      'Mengutamakan kecepatan penyelesaian proyek dengan meminta kelompok minoritas mengalah demi ketenteraman lingkungan.',
      'Mengedepankan musyawarah mufakat dengan menghargai suara minoritas serta mencari solusi yang mempertimbangkan kepentingan bersama.',
      'Menyerahkan sepenuhnya keputusan akhir kepada lurah tanpa melibatkan warga agar terhindar dari konflik kepentingan.',
      'Melaksanakan pemungutan suara terbuka sejak awal rapat agar aspirasi kelompok terbanyak langsung menjadi keputusan sah.',
      'Memberikan hak veto kepada warga gang A karena mereka merupakan pihak yang paling terdampak oleh rencana tersebut.',
    ],
    correct: 1,
    explanation:
      'Sila keempat Pancasila menekankan pengambilan keputusan melalui musyawarah untuk mencapai mufakat dengan tetap menghormati pendapat minoritas dan mempertimbangkan kemaslahatan bersama. Pemungutan suara baru ditempuh sebagai alternatif terakhir apabila mufakat tidak tercapai.',
  },
  {
    id: 'twk-24',
    category: 'TWK',
    subtopic: 'Empat Konsensus Kebangsaan',
    question:
      'Sebuah dinas kependudukan di daerah multikultural menerapkan sistem antrean digital berbasis suara dalam bahasa Indonesia. Namun, sejumlah warga lanjut usia dari komunitas adat setempat kesulitan memahami instruksi tersebut, dan beberapa kelompok masyarakat meminta penyesuaian jam layanan saat hari besar keagamaan daerah berlangsung. Sebagai aparatur sipil negara yang mengamalkan prinsip Bhinneka Tunggal Ika, kebijakan paling tepat yang harus diambil kepala dinas adalah...',
    options: [
      'Mewajibkan seluruh pemohon menggunakan layanan daring secara seragam tanpa pengecualian maupun pendampingan agar standar efisiensi nasional dan keseragaman prosedur tetap terjaga.',
      'Mengarahkan warga komunitas adat untuk mengurus dokumen hanya pada loket terpisah yang tidak terintegrasi dengan sistem utama dinas.',
      'Meminta warga setempat menyesuaikan diri sepenuhnya dengan jadwal dan bahasa layanan tanpa menyediakan alternatif pendampingan.',
      'Mengalihkan seluruh jam pelayanan utama hanya untuk melayani komunitas tertentu selama pekan perayaan keagamaan berlangsung.',
      'Menyediakan petugas pendamping serta informasi visual multibahasa lokal dan mengatur penjadwalan layanan secara adil tanpa mengorbankan hak warga lain.',
    ],
    correct: 4,
    explanation:
      'Prinsip Bhinneka Tunggal Ika dalam pelayanan publik menuntut sikap inklusif yang menghargai keberagaman bahasa, budaya, dan keyakinan tanpa diskriminasi maupun segregasi. Penyesuaian layanan yang proporsional memastikan seluruh warga memperoleh akses yang setara dan adil.',
  },
  {
    id: 'twk-25',
    category: 'TWK',
    subtopic: 'Empat Konsensus Kebangsaan',
    question:
      'Sekelompok mahasiswa menggelar aksi unjuk rasa secara damai di depan gedung pemerintahan untuk mengkritisi kebijakan daerah, tetapi sebagian peserta menutup seluruh akses jalan utama sehingga mobil ambulans tidak dapat melintas. Berdasarkan keseimbangan hak dan kewajiban warga negara dalam Pasal 27 dan Pasal 28 serta pembatasannya dalam Pasal 28J UUD NRI Tahun 1945, penilaian yang paling tepat terhadap situasi tersebut adalah...',
    options: [
      'Kebebasan menyampaikan pendapat dijamin konstitusi, tetapi pelaksanaannya wajib menghormati hak asasi orang lain serta mematuhi hukum dan ketertiban umum.',
      'Hak menyampaikan pendapat di muka umum bersifat mutlak sehingga segala bentuk gangguan lalu lintas harus dimaklumi demi menjaga demokrasi.',
      'Aparat berhak membubarkan setiap aksi unjuk rasa sejak awal karena kritik terhadap pemerintah bertentangan dengan kewajiban bela negara.',
      'Mahasiswa seharusnya tidak memiliki hak untuk berpendapat sebelum memperoleh pekerjaan dan penghidupan yang layak serta berpartisipasi penuh dalam pembangunan sebagaimana Pasal 27 ayat (2).',
      'Kewajiban mematuhi aturan lalu lintas hanya berlaku bagi aparat penegak hukum, sedangkan warga negara yang sedang berserikat dikecualikan.',
    ],
    correct: 0,
    explanation:
      'Pasal 28 UUD NRI Tahun 1945 menjamin kemerdekaan menyampaikan pendapat, namun Pasal 28J menegaskan pelaksanaannya wajib menghormati hak asasi orang lain dan tunduk pada pembatasan undang-undang demi ketertiban umum. Pasal 27 ayat (1) juga mewajibkan setiap warga negara menjunjung hukum.',
  },
  {
    id: 'twk-26',
    category: 'TWK',
    subtopic: 'Empat Konsensus Kebangsaan',
    question:
      'Pemerintah sebuah provinsi merancang peraturan daerah (raperda) yang memberlakukan pungutan khusus terhadap barang kebutuhan pokok dari provinsi lain demi melindungi produk lokal. Rencana kebijakan ini berpotensi memicu kenaikan harga lintas wilayah dan menghambat kelancaran distribusi nasional. Jika ditinjau dari konsep Negara Kesatuan Republik Indonesia dan prinsip otonomi daerah menurut UUD NRI Tahun 1945, langkah yang paling tepat adalah...',
    options: [
      'Mempertahankan rancangan tersebut karena otonomi daerah memberikan kebebasan penuh kepada kepala daerah untuk mengatur arus perdagangan lintas provinsi.',
      'Menyerahkan seluruh urusan pemerintahan daerah kepada pemerintah pusat agar tidak ada lagi kewenangan daerah yang berpotensi berbeda.',
      'Membiarkan provinsi lain menerapkan pungutan balasan serupa sebagai bentuk persaingan sehat antarwilayah otonom.',
      'Melakukan evaluasi dan penyesuaian atas rancangan perda tersebut agar selaras dengan peraturan perundang-undangan yang lebih tinggi dalam bingkai kesatuan NKRI.',
      'Mengubah status daerah menjadi negara bagian agar setiap wilayah memiliki yurisdiksi ekonomi yang terpisah dari pemerintah pusat.',
    ],
    correct: 3,
    explanation:
      'Otonomi daerah memberi kewenangan mengatur urusan rumah tangga sendiri sesuai Pasal 18 UUD NRI Tahun 1945, tetapi tidak boleh bertentangan dengan kepentingan nasional maupun peraturan yang lebih tinggi. Evaluasi raperda menjaga kesatuan wilayah dan kelancaran perekonomian dalam kerangka NKRI.',
  },

  // --- Bahasa Indonesia (4 Soal) ---
  {
    id: 'twk-27',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia',
    question:
      'Kalimat manakah yang seluruh kata serapannya ditulis secara baku sesuai KBBI dan EYD V?',
    options: [
      'Tim pengawas melakukan analisa secara objektif terhadap praktik standardisasi mutu untuk menekan risiko keterlambatan proyek.',
      'Tim pengawas melakukan analisis secara objektif terhadap praktek standardisasi mutu untuk menekan risiko keterlambatan proyek.',
      'Tim pengawas melakukan analisis secara objektif terhadap praktik standarisasi mutu untuk menekan risiko keterlambatan proyek.',
      'Tim pengawas melakukan analisis secara objektif terhadap praktik standardisasi mutu untuk menekan risiko keterlambatan proyek.',
      'Tim pengawas melakukan analisis secara objektif terhadap praktik standardisasi mutu untuk menekan resiko keterlambatan proyek.',
    ],
    correct: 3,
    explanation:
      'Bentuk baku menurut KBBI adalah analisis (bukan analisa), objektif, praktik (bukan praktek), standardisasi (bukan standarisasi), dan risiko (bukan resiko).',
  },
  {
    id: 'twk-28',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia',
    question: 'Manakah kalimat yang menerapkan penggunaan tanda koma secara tepat sesuai EYD V?',
    options: [
      'Meskipun anggaran terbatas pemerintah tetap memprioritaskan pembangunan sekolah, puskesmas, dan jalan desa agar pemerataan layanan tercapai.',
      'Meskipun anggaran terbatas, pemerintah tetap memprioritaskan pembangunan sekolah, puskesmas dan jalan desa agar pemerataan layanan tercapai.',
      'Meskipun anggaran terbatas, pemerintah tetap memprioritaskan pembangunan sekolah, puskesmas, dan jalan desa agar pemerataan layanan tercapai.',
      'Meskipun anggaran terbatas, pemerintah tetap memprioritaskan pembangunan sekolah, puskesmas, dan jalan desa, agar pemerataan layanan tercapai.',
      'Meskipun, anggaran terbatas, pemerintah tetap memprioritaskan pembangunan sekolah, puskesmas, dan jalan desa agar pemerataan layanan tercapai.',
    ],
    correct: 2,
    explanation:
      'Tanda koma memisahkan anak kalimat yang mendahului induk kalimat (setelah "terbatas") dan unsur pemerincian lebih dari dua, termasuk sebelum "dan". Koma tidak dipakai sebelum anak kalimat yang mengikuti induk kalimat ("agar") ataupun tepat setelah konjungsi "Meskipun".',
  },
  {
    id: 'twk-29',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia',
    question:
      'Perhatikan kalimat ambigu berikut: "Gaji pegawai baru dibayarkan setelah rapat evaluasi selesai." Perbaikan kalimat yang paling tepat agar bermakna bahwa pencairan gaji tidak dilakukan sebelum rapat evaluasi selesai adalah ...',
    options: [
      'Baru setelah rapat evaluasi selesai, gaji pegawai dibayarkan.',
      'Setelah rapat evaluasi selesai, gaji pegawai baru dibayarkan.',
      'Gaji milik pegawai baru dibayarkan setelah rapat evaluasi selesai.',
      'Gaji pegawai, baru dibayarkan setelah rapat evaluasi selesai.',
      'Gaji pegawai yang baru dibayarkan setelah rapat evaluasi selesai.',
    ],
    correct: 0,
    explanation:
      'Kalimat asal ambigu karena kata "baru" dapat merujuk pada "pegawai baru" atau "baru dibayarkan". Menempatkan "baru" di awal klausa keterangan memperjelas bahwa pembayaran terjadi setelah rapat selesai.',
  },
  {
    id: 'twk-30',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia',
    question:
      'Manakah kalimat yang menggunakan huruf kapital untuk nama jabatan, instansi, dan geografi secara tepat sesuai EYD V?',
    options: [
      'Dalam rapat bersama para Bupati, Gubernur Jawa Timur dan pejabat Kementerian Pertanian membahas normalisasi Sungai Brantas di beberapa kabupaten.',
      'Dalam rapat bersama para bupati, gubernur Jawa Timur dan pejabat Kementerian Pertanian membahas normalisasi Sungai Brantas di beberapa kabupaten.',
      'Dalam rapat bersama para bupati, Gubernur Jawa Timur dan pejabat kementerian pertanian membahas normalisasi Sungai Brantas di beberapa kabupaten.',
      'Dalam rapat bersama para bupati, Gubernur Jawa Timur dan pejabat Kementerian Pertanian membahas normalisasi sungai Brantas di beberapa Kabupaten.',
      'Dalam rapat bersama para bupati, Gubernur Jawa Timur dan pejabat Kementerian Pertanian membahas normalisasi Sungai Brantas di beberapa kabupaten.',
    ],
    correct: 4,
    explanation:
      'Huruf kapital dipakai pada nama jabatan yang diikuti nama tempat (Gubernur Jawa Timur), nama resmi instansi (Kementerian Pertanian), dan unsur nama geografi yang diikuti nama diri (Sungai Brantas). Kata "bupati" dan "kabupaten" ditulis huruf kecil karena tidak diikuti nama diri.',
  },
];
