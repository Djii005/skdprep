// Paket 5 TKP — 45 soal orisinal, latar lapangan/layanan keliling/krisis/lintas instansi.
import type { Question } from '../types';

export const PAKET5_TKP: Question[] = [
  {
    id: 'p5-tkp-1',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Di posko layanan keliling pascabanjir, seorang warga kehilangan seluruh dokumen kependudukan dan membutuhkan surat keterangan untuk mengakses bantuan hari itu juga, sementara antrean warga lain cukup panjang. Tindakan Anda adalah...',
    options: [
      'Prioritaskan kebutuhan mendesak, catat identitas seperlunya, beri tanda terima dan jadwal verifikasi lanjutan.',
      'Minta warga kembali besok setelah membawa surat pengantar lengkap dari ketua lingkungan tempat ia mengungsi sementara ini.',
      'Layani sesuai urutan antrean seperti biasa sambil menjelaskan bahwa semua warga memiliki hak yang sama untuk dilayani tanpa kecuali.',
      'Menolak membuatkan keterangan apa pun karena tanpa dokumen asli petugas tidak boleh membantu warga dalam keadaan darurat sekalipun.',
      'Hanya melayani warga yang dokumen pendukungnya lengkap agar proses pencatatan di posko tidak menimbulkan masalah administrasi.',
    ],
    scores: [5, 3, 4, 1, 2],
    explanation:
      'Opsi A (poin 5) menyeimbangkan urgensi kemanusiaan, ketertiban antrean, dan akuntabilitas melalui pencatatan serta verifikasi lanjutan.',
  },
  {
    id: 'p5-tkp-2',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Mobil layanan keliling instansi Anda mogok di tengah perjalanan menuju dusun yang sudah dijadwalkan menerima layanan administrasi terpadu. Warga telah berkumpul di balai dusun. Langkah Anda adalah...',
    options: [
      'Menghubungi atasan untuk meminta kendaraan pengganti sambil meminta warga menunggu tanpa kepastian waktu di balai dusun tersebut.',
      'Hubungi perangkat dusun, sampaikan kendala dan estimasi, alihkan layanan manual di balai, lalu jadwalkan ulang layanan yang butuh perangkat.',
      'Menunggu di lokasi mogok tanpa memberi kabar apa pun kepada warga karena berharap kendaraan segera dapat diperbaiki oleh mekanik terdekat.',
      'Membatalkan seluruh jadwal layanan keliling bulan itu karena kendaraan dinas dianggap tidak lagi layak digunakan untuk perjalanan jauh.',
      'Meminta warga pulang dan datang sendiri ke kantor kecamatan pada hari kerja berikutnya dengan membawa seluruh berkas yang diperlukan.',
    ],
    scores: [4, 5, 2, 1, 3],
    explanation:
      'Opsi B (poin 5) memberi kepastian informasi, tetap menghadirkan layanan yang bisa dilakukan manual, dan menjadwalkan ulang sisanya secara jelas.',
  },
  {
    id: 'p5-tkp-3',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Saat pendataan bantuan di lapangan, Anda menemukan satu keluarga yang memenuhi kriteria tetapi tidak tercatat dalam daftar penerima karena baru pindah dan belum terdata di wilayah tersebut. Sikap Anda adalah...',
    options: [
      'Menjanjikan keluarga itu pasti menerima bantuan pada penyaluran berikutnya meskipun Anda belum mengetahui keputusan pejabat berwenang.',
      'Memasukkan namanya menggantikan keluarga lain yang menurut penilaian pribadi Anda kebutuhannya tidak sebesar keluarga pendatang tersebut.',
      'Catat sebagai temuan lapangan, verifikasi bersama perangkat setempat, dan usulkan melalui mekanisme pembaruan data resmi.',
      'Meminta keluarga tersebut mengurus perpindahan domisili terlebih dahulu sebelum boleh menyampaikan keluhan atau permohonan apa pun.',
      'Mengabaikannya karena nama keluarga tersebut tidak tercantum dalam daftar resmi yang dibawa tim pendataan dari kantor pusat.',
    ],
    scores: [3, 1, 5, 4, 2],
    explanation:
      'Opsi C (poin 5) tidak menutup mata terhadap temuan lapangan, tetapi tetap menempuh verifikasi dan mekanisme resmi agar bantuan tepat sasaran.',
  },
  {
    id: 'p5-tkp-4',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Di lokasi pengungsian, pembagian logistik mulai ricuh karena sebagian warga merasa kelompok lain mendapat paket lebih banyak. Anda bertugas di titik distribusi. Tindakan Anda adalah...',
    options: [
      'Menghentikan seluruh distribusi hari itu dan membawa kembali logistik ke gudang sampai warga bersedia antre dengan tenang.',
      'Melanjutkan pembagian secepat mungkin tanpa penjelasan agar antrean segera habis dan petugas dapat beristirahat lebih awal.',
      'Meminta aparat keamanan membubarkan warga yang protes karena dianggap mengganggu ketertiban proses distribusi bantuan kemanusiaan.',
      'Hentikan sejenak, umumkan kriteria dan jumlah paket per keluarga secara terbuka, lalu lanjutkan dengan daftar penerima yang dapat diperiksa.',
      'Memberikan paket tambahan kepada warga yang paling keras protes agar suasana cepat tenang meskipun jumlahnya tidak sesuai ketentuan.',
    ],
    scores: [3, 4, 2, 5, 1],
    explanation:
      'Opsi D (poin 5) meredakan ketegangan melalui transparansi kriteria dan daftar penerima, bukan dengan perlakuan istimewa atau penghentian total.',
  },
  {
    id: 'p5-tkp-5',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Tim layanan kesehatan keliling Anda tiba di pulau kecil, tetapi jumlah warga yang datang jauh melebihi perkiraan dan persediaan obat dasar terbatas. Langkah Anda adalah...',
    options: [
      'Membagi obat sama rata kepada semua warga yang hadir tanpa mempertimbangkan tingkat kegawatan kondisi kesehatan masing-masing.',
      'Melayani warga yang datang paling awal sampai obat habis, lalu meminta sisanya menunggu kunjungan berikutnya tanpa pencatatan kebutuhan.',
      'Memprioritaskan kerabat perangkat desa terlebih dahulu karena mereka telah membantu menyiapkan tempat dan menggerakkan warga setempat.',
      'Meminta warga yang kondisinya tidak gawat pulang saja dan kembali berobat ke fasilitas kesehatan di daratan utama yang jauh.',
      'Lakukan triase bersama tenaga kesehatan, dahulukan yang gawat, catat kebutuhan lanjutan, dan minta tambahan pasokan ke dinas.',
    ],
    scores: [2, 3, 1, 4, 5],
    explanation:
      'Opsi E (poin 5) menggunakan triase medis yang adil, mendokumentasikan kebutuhan, dan mengupayakan pasokan tambahan secara resmi.',
  },
  {
    id: 'p5-tkp-6',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Saat inspeksi lapangan, seorang pemilik usaha kecil memohon agar temuan pelanggaran ringan pada usahanya tidak dicatat karena ia baru saja tertimpa musibah keluarga. Sikap Anda adalah...',
    options: [
      'Catat temuan apa adanya, jelaskan tenggat perbaikan dan pendampingan yang tersedia, tanpa menghapus kewajiban pembinaan.',
      'Meminta pemilik usaha memberikan sesuatu sebagai tanda terima kasih agar temuan pelanggaran tidak diteruskan ke pejabat yang berwenang.',
      'Menghapus catatan temuan tersebut sebagai bentuk empati karena kondisi keluarga pemilik usaha sedang sangat memprihatinkan saat ini.',
      'Mencatat temuan tersebut tetapi menyembunyikannya dari atasan agar pemilik usaha tidak menerima sanksi administratif apa pun.',
      'Menunda seluruh inspeksi di kawasan itu sampai pemilik usaha menyatakan siap diperiksa kembali oleh tim pengawas dari instansi.',
    ],
    scores: [5, 1, 3, 2, 4],
    explanation:
      'Opsi A (poin 5) menjaga integritas pencatatan sambil tetap manusiawi melalui penjelasan tenggat dan pendampingan perbaikan.',
  },
  {
    id: 'p5-tkp-7',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Layanan administrasi di terminal terpadu mendadak dipadati penumpang yang dokumen perjalanannya bermasalah akibat perubahan jadwal keberangkatan. Petugas yang bertugas hanya dua orang. Langkah Anda adalah...',
    options: [
      'Mengarahkan semua penumpang bermasalah ke kantor pusat tanpa memberi penjelasan awal mengenai dokumen yang harus mereka siapkan.',
      'Kelompokkan masalah penumpang, umumkan alur dan estimasi waktu, minta tambahan petugas, dan dahulukan keberangkatan terdekat.',
      'Melayani penumpang yang paling mendesak berteriak terlebih dahulu agar situasi di terminal tidak semakin gaduh dan menarik perhatian.',
      'Menutup loket bantuan sementara sampai kerumunan berkurang dengan sendirinya agar petugas tidak kewalahan menghadapi penumpang.',
      'Meminta penumpang menyelesaikan sendiri masalah dokumennya melalui aplikasi meskipun banyak yang tidak memahami cara menggunakannya.',
    ],
    scores: [4, 5, 3, 2, 1],
    explanation:
      'Opsi B (poin 5) mengurai kepadatan dengan pengelompokan masalah, informasi yang jelas, tambahan personel, dan prioritas keberangkatan.',
  },
  {
    id: 'p5-tkp-8',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Dalam kunjungan lapangan ke sekolah terpencil, Anda mendapati layanan administrasi bantuan pendidikan belum tersampaikan karena kepala sekolah tidak memahami prosedur pengajuan. Tindakan Anda adalah...',
    options: [
      'Menyarankan sekolah mencari pihak ketiga berbayar yang biasa mengurus pengajuan bantuan pendidikan untuk sekolah-sekolah di daerah.',
      'Mencatat sekolah tersebut sebagai tidak kooperatif dalam laporan kunjungan karena tidak mengajukan bantuan sesuai jadwal yang ditentukan.',
      'Dampingi pengisian awal di tempat, tinggalkan kontak layanan dan daftar periksa sederhana, lalu pantau tindak lanjutnya.',
      'Mengambil alih seluruh pengajuan atas nama sekolah tanpa melibatkan kepala sekolah agar prosesnya selesai pada hari yang sama.',
      'Mengirimkan kembali tautan panduan resmi melalui pesan singkat dan berharap pihak sekolah dapat mempelajarinya secara mandiri.',
    ],
    scores: [1, 2, 5, 3, 4],
    explanation:
      'Opsi C (poin 5) membangun kemandirian sekolah melalui pendampingan langsung, alat bantu sederhana, dan pemantauan tindak lanjut.',
  },
  {
    id: 'p5-tkp-9',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Dalam operasi tanggap darurat lintas instansi, data jumlah pengungsi dari instansi Anda berbeda dengan data BNPB daerah dan relawan. Rapat koordinasi dimulai sepuluh menit lagi. Langkah Anda adalah...',
    options: [
      'Mempertahankan data instansi Anda di rapat karena data tersebut dikumpulkan langsung oleh tim lapangan yang Anda pimpin sendiri.',
      'Mengubah data instansi Anda mengikuti angka relawan sebelum rapat agar tidak terjadi perdebatan di hadapan para pimpinan instansi.',
      'Menyerahkan perbedaan data kepada pimpinan rapat tanpa menyampaikan sumber dan waktu pengambilan data dari instansi Anda.',
      'Bawa sumber, waktu, dan metode pendataan Anda; usulkan satu data bersama yang diperbarui berkala oleh semua pihak.',
      'Menggunakan data yang paling besar agar kebutuhan logistik terlihat mendesak dan bantuan yang turun menjadi lebih banyak.',
    ],
    scores: [3, 1, 4, 5, 2],
    explanation:
      'Opsi D (poin 5) menyelesaikan perbedaan data dengan transparansi metode dan kesepakatan satu data bersama yang mutakhir.',
  },
  {
    id: 'p5-tkp-10',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Program penanaman mangrove bersama dinas lingkungan, kelompok nelayan, dan perusahaan sponsor terhambat karena bibit dari sponsor terlambat datang. Anda koordinator lapangan. Tindakan Anda adalah...',
    options: [
      'Mengganti bibit dengan tanaman lain yang tersedia di sekitar lokasi meskipun tidak sesuai dengan rencana rehabilitasi pesisir.',
      'Membatalkan kegiatan dan mengumumkan kepada peserta bahwa sponsor tidak dapat dipercaya untuk kerja sama pada masa mendatang.',
      'Menggeser seluruh peserta menunggu di lokasi tanpa kepastian karena bibit dijanjikan tiba entah pada jam berapa hari itu.',
      'Meminta kelompok nelayan membeli bibit sendiri terlebih dahulu dan menjanjikan penggantian biaya tanpa persetujuan anggaran resmi.',
      'Susun ulang agenda hari itu, kerjakan persiapan lahan, konfirmasi jadwal bibit tertulis, dan umumkan perubahan ke semua mitra.',
    ],
    scores: [2, 3, 4, 1, 5],
    explanation:
      'Opsi E (poin 5) menjaga momentum kegiatan, kepastian jadwal, dan kepercayaan mitra melalui penyesuaian agenda yang terkomunikasi.',
  },
  {
    id: 'p5-tkp-11',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Dua instansi mitra sama-sama merasa berwenang memimpin posko terpadu di lokasi bencana, sehingga relawan menerima instruksi yang bertentangan. Sikap Anda sebagai penghubung adalah...',
    options: [
      'Usulkan pembagian peran tertulis berdasarkan kewenangan masing-masing dan satu kanal instruksi untuk relawan di lapangan.',
      'Mengambil alih seluruh komando posko atas nama instansi Anda meskipun kewenangan tersebut bukan milik instansi Anda sebenarnya.',
      'Mengikuti instruksi instansi yang pimpinannya paling senior tanpa membahas tumpang tindih kewenangan yang terjadi di posko.',
      'Membiarkan relawan memilih instruksi yang menurut mereka paling mudah dilaksanakan agar kegiatan tetap berjalan tanpa hambatan.',
      'Menarik tim instansi Anda dari posko sampai kedua instansi mitra menyelesaikan sendiri persoalan kepemimpinan di antara mereka.',
    ],
    scores: [5, 1, 4, 3, 2],
    explanation:
      'Opsi A (poin 5) mengakhiri instruksi ganda melalui kejelasan peran sesuai kewenangan dan satu kanal komando bagi relawan.',
  },
  {
    id: 'p5-tkp-12',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Mitra perguruan tinggi yang membantu survei lapangan tiba-tiba mengganti seluruh enumeratornya di tengah pengumpulan data, sehingga kualitas wawancara menurun. Langkah Anda adalah...',
    options: [
      'Melaporkan mitra ke pimpinan dan meminta kerja sama dihentikan segera meskipun pengumpulan data baru berjalan separuh jalan.',
      'Hentikan sementara, latih ulang enumerator baru bersama mitra, dan verifikasi ulang data yang meragukan sebelum dilanjutkan.',
      'Menerima seluruh hasil survei apa adanya agar hubungan baik dengan mitra perguruan tinggi tetap terjaga untuk program berikutnya.',
      'Meminta enumerator lama tetap bekerja diam-diam tanpa sepengetahuan perguruan tinggi agar target survei tetap tercapai tepat waktu.',
      'Mengganti seluruh enumerator mitra dengan pegawai instansi Anda tanpa membicarakan perubahan tersebut kepada pihak perguruan tinggi.',
    ],
    scores: [4, 5, 3, 1, 2],
    explanation:
      'Opsi B (poin 5) melindungi kualitas data melalui pelatihan ulang dan verifikasi, tanpa merusak kemitraan secara sepihak.',
  },
  {
    id: 'p5-tkp-13',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Dalam forum lintas instansi, usulan instansi Anda ditolak karena dianggap tidak sesuai prioritas daerah, padahal data lapangan mendukung usulan tersebut. Respons Anda adalah...',
    options: [
      'Menggalang dukungan beberapa instansi secara diam-diam untuk memaksakan usulan Anda pada pertemuan berikutnya tanpa pembahasan terbuka.',
      'Melaksanakan usulan tersebut sendiri tanpa persetujuan forum karena Anda yakin data lapangan Anda adalah yang paling benar.',
      'Sampaikan data secara ringkas, dengarkan keberatan mitra, lalu tawarkan uji coba terbatas dengan indikator evaluasi bersama.',
      'Menerima penolakan tanpa menyampaikan data pendukung agar suasana forum tetap harmonis dan hubungan antarinstansi tidak terganggu.',
      'Menyatakan forum tidak memahami persoalan lapangan dan meninggalkan ruangan sebelum keputusan bersama ditetapkan oleh peserta.',
    ],
    scores: [3, 2, 5, 4, 1],
    explanation:
      'Opsi C (poin 5) mempertahankan substansi berbasis data sambil membuka ruang kompromi terukur melalui uji coba terbatas.',
  },
  {
    id: 'p5-tkp-14',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Kontak utama Anda di instansi mitra pensiun mendadak, padahal program bersama sedang berjalan dan dokumen kesepahaman tersimpan di berkas pribadinya. Langkah Anda adalah...',
    options: [
      'Menghentikan program bersama dan mengalihkan seluruh anggarannya ke kegiatan internal instansi Anda tanpa pemberitahuan kepada mitra.',
      'Melanjutkan program berdasarkan ingatan Anda tentang kesepakatan lisan tanpa dokumen pendukung yang dapat diverifikasi bersama mitra.',
      'Meminta kontak tersebut tetap mengurus program dari rumah karena ia yang paling memahami seluruh riwayat kesepakatan kedua instansi.',
      'Hubungi unit mitra secara resmi, minta penunjukan penghubung baru, dan susun berita acara serah terima dokumen program.',
      'Menunggu sampai instansi mitra menunjuk pengganti resmi dan menghubungi Anda terlebih dahulu mengenai kelanjutan program bersama.',
    ],
    scores: [1, 4, 2, 5, 3],
    explanation:
      'Opsi D (poin 5) memastikan keberlanjutan program melalui jalur resmi dan dokumentasi serah terima yang dapat dipertanggungjawabkan.',
  },
  {
    id: 'p5-tkp-15',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Relawan komunitas yang membantu distribusi bantuan mulai kelelahan dan sebagian berhenti datang, sementara kebutuhan di lapangan masih tinggi. Sikap Anda adalah...',
    options: [
      'Menggantikan seluruh relawan dengan pegawai instansi tanpa menilai apakah jumlah personel yang tersedia mencukupi kebutuhan lapangan.',
      'Mengumumkan kekecewaan instansi terhadap relawan yang berhenti agar mereka merasa bersalah dan kembali membantu distribusi bantuan.',
      'Meminta relawan yang tersisa bekerja lebih lama setiap hari karena kebutuhan masyarakat jauh lebih penting daripada kelelahan mereka.',
      'Mengurangi jumlah titik distribusi secara diam-diam tanpa memberi tahu warga yang selama ini mengandalkan titik tersebut.',
      'Atur ulang jadwal dan beban relawan, rekrut tambahan melalui komunitas, dan sampaikan apresiasi serta kebutuhan secara terbuka.',
    ],
    scores: [4, 1, 2, 3, 5],
    explanation:
      'Opsi E (poin 5) menjaga keberlanjutan jejaring relawan melalui pengelolaan beban, penambahan personel, dan komunikasi yang menghargai.',
  },
  {
    id: 'p5-tkp-16',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Perusahaan mitra menawarkan armada truk gratis untuk distribusi bantuan, tetapi meminta hak eksklusif berjualan dan memasang spanduk promosi besar di area posko. Tindakan Anda adalah...',
    options: [
      'Terima armada lewat perjanjian tertulis, tolak eksklusivitas berjualan di posko, dan batasi pengakuan sponsor sesuai aturan.',
      'Menolak seluruh tawaran bantuan perusahaan karena syarat yang diajukan dianggap mencurigakan dan berpotensi menimbulkan masalah.',
      'Meminta perusahaan menyalurkan bantuan sendiri langsung kepada warga sambil berjualan di posko tanpa melibatkan instansi Anda.',
      'Menerima tawaran armada beserta hak eksklusif berjualannya karena kebutuhan distribusi bantuan di lapangan sedang sangat mendesak sekali.',
      'Mengizinkan spanduk promosi besar di posko tanpa hak berjualan agar perusahaan tetap mau meminjamkan armada truknya kepada tim.',
    ],
    scores: [5, 3, 1, 2, 4],
    explanation:
      'Opsi A (poin 5) memanfaatkan sumber daya mitra tanpa mengubah posko bantuan publik menjadi ruang komersial eksklusif.',
  },
  {
    id: 'p5-tkp-17',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Tim Anda akan melakukan pendataan di kampung adat yang memiliki aturan tidak boleh memasuki area tertentu dan tidak boleh memotret tanpa izin tetua adat. Langkah Anda adalah...',
    options: [
      'Melakukan pendataan dari luar kampung berdasarkan keterangan warga yang kebetulan melintas agar tidak perlu berurusan dengan tetua adat.',
      'Temui tetua adat terlebih dahulu, jelaskan tujuan, minta izin dan pendampingan, lalu sesuaikan metode pendataan dengan aturan setempat.',
      'Meminta perangkat desa memaksa tetua adat memberikan izin karena program pemerintah tidak boleh terhambat oleh aturan lokal.',
      'Tetap memasuki area tersebut untuk pendataan karena tugas negara dianggap lebih penting daripada aturan adat setempat yang berlaku.',
      'Memotret kondisi kampung dari kejauhan tanpa sepengetahuan warga agar dokumentasi kegiatan tetap lengkap untuk laporan instansi.',
    ],
    scores: [4, 5, 3, 2, 1],
    explanation:
      'Opsi B (poin 5) menghormati kearifan lokal dan membangun kepercayaan, sehingga pendataan berjalan sah dan diterima masyarakat.',
  },
  {
    id: 'p5-tkp-18',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Dalam penyuluhan di daerah pesisir, sebagian peserta perempuan enggan bertanya di forum campuran karena kebiasaan setempat, padahal mereka pengelola keuangan keluarga nelayan. Sikap Anda adalah...',
    options: [
      'Menyampaikan materi tambahan hanya kepada peserta laki-laki dan meminta mereka meneruskannya kepada istri masing-masing di rumah.',
      'Menganggap peserta perempuan tidak berminat pada materi penyuluhan dan melanjutkan forum seperti biasa tanpa perubahan apa pun.',
      'Sediakan sesi tanya terpisah atau kanal tertulis, libatkan kader setempat, dan pastikan informasi yang sama diterima semua peserta.',
      'Menghentikan penyuluhan karena kebiasaan setempat dianggap tidak mendukung kesetaraan partisipasi dalam program pemerintah tersebut.',
      'Memaksa beberapa peserta perempuan berbicara di depan forum agar mereka terbiasa menyampaikan pendapat di hadapan peserta laki-laki.',
    ],
    scores: [4, 3, 5, 1, 2],
    explanation:
      'Opsi C (poin 5) membuka akses partisipasi yang setara dengan cara yang peka budaya, tanpa memaksa atau mengabaikan peserta.',
  },
  {
    id: 'p5-tkp-19',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Jadwal bakti sosial instansi Anda bertepatan dengan hari besar keagamaan mayoritas warga desa sasaran, tetapi sebagian kecil warga merayakan hari besar lain pada minggu yang sama. Langkah Anda adalah...',
    options: [
      'Membatalkan bakti sosial tahun ini agar tidak ada kelompok warga yang merasa kegiatannya terganggu oleh program instansi Anda.',
      'Memindahkan kegiatan ke desa lain yang warganya dianggap lebih mudah diatur jadwalnya oleh panitia bakti sosial instansi.',
      'Melaksanakan kegiatan hanya untuk kelompok mayoritas dan menjanjikan kegiatan terpisah bagi kelompok lain pada kesempatan berikutnya.',
      'Musyawarahkan jadwal dengan perwakilan warga dari berbagai kelompok dan pilih waktu yang tidak mengganggu perayaan siapa pun.',
      'Tetap melaksanakan kegiatan sesuai jadwal awal karena perubahan jadwal akan merepotkan panitia dan mitra yang sudah terlanjur siap.',
    ],
    scores: [2, 3, 1, 5, 4],
    explanation:
      'Opsi D (poin 5) menghargai keberagaman melalui musyawarah jadwal, sehingga kegiatan sosial inklusif bagi seluruh warga.',
  },
  {
    id: 'p5-tkp-20',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Seorang warga pendatang mengeluh kepada Anda bahwa ia selalu ditempatkan di urutan terakhir dalam kegiatan gotong royong dan pembagian bantuan lingkungan. Sikap Anda adalah...',
    options: [
      'Meminta warga pendatang membuktikan keluhannya dengan rekaman sebelum Anda bersedia menindaklanjuti laporan yang ia sampaikan.',
      'Menyarankan warga tersebut bersabar dan mengikuti saja kebiasaan lingkungan barunya agar tidak menimbulkan konflik dengan warga lama.',
      'Mengabaikan keluhan tersebut karena urusan internal lingkungan bukan menjadi tanggung jawab petugas instansi pemerintah seperti Anda.',
      'Menegur ketua lingkungan di depan warga lain dan mengancam menghentikan bantuan instansi untuk lingkungan tersebut selamanya.',
      'Dengarkan keluhannya, periksa mekanisme pembagian bersama perangkat lingkungan, dan pastikan kriteria berlaku sama untuk semua.',
    ],
    scores: [1, 4, 3, 2, 5],
    explanation:
      'Opsi E (poin 5) menanggapi dugaan diskriminasi secara faktual dan memastikan keadilan kriteria tanpa memperkeruh hubungan warga.',
  },
  {
    id: 'p5-tkp-21',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Materi kampanye kesehatan instansi Anda menggunakan gambar makanan yang ternyata pantangan bagi sebagian kelompok masyarakat sasaran. Anda menyadarinya sebelum materi dicetak massal. Langkah Anda adalah...',
    options: [
      'Tarik dan revisi materi bersama perwakilan sasaran, ganti contoh yang netral, dan periksa ulang sebelum dicetak massal.',
      'Menyalahkan tim desain di hadapan pimpinan dan meminta mereka menanggung seluruh biaya perbaikan materi kampanye kesehatan tersebut.',
      'Menempelkan stiker penutup pada gambar tersebut setelah materi terlanjur dicetak agar tidak perlu mengeluarkan biaya cetak ulang.',
      'Membagikan materi hanya kepada kelompok masyarakat yang tidak memiliki pantangan terhadap makanan yang digambarkan dalam kampanye.',
      'Tetap mencetak materi tersebut karena pesan kesehatan yang disampaikan jauh lebih penting daripada contoh gambar makanan yang dipakai.',
    ],
    scores: [5, 1, 4, 2, 3],
    explanation:
      'Opsi A (poin 5) mencegah ketersinggungan dan memastikan pesan kesehatan diterima semua kelompok sasaran secara setara.',
  },
  {
    id: 'p5-tkp-22',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Dalam musyawarah desa yang Anda fasilitasi, peserta lanjut usia kesulitan mengikuti pembahasan yang berjalan cepat dengan banyak istilah teknis. Tindakan Anda adalah...',
    options: [
      'Mengambil keputusan sendiri atas nama peserta lanjut usia karena mereka dianggap tidak lagi mampu mengikuti pembahasan teknis.',
      'Perlambat tempo, rangkum tiap keputusan dengan bahasa sederhana, dan beri kesempatan bertanya sebelum lanjut ke agenda berikutnya.',
      'Melanjutkan musyawarah dengan kecepatan yang sama karena peserta lain sudah memahami dan waktu pertemuan sangat terbatas sekali.',
      'Memisahkan peserta lanjut usia ke ruangan lain dengan pendamping agar musyawarah utama dapat berjalan lebih cepat dan efisien.',
      'Meminta peserta lanjut usia membaca notulen setelah pertemuan selesai jika mereka ingin memahami keputusan yang telah diambil bersama.',
    ],
    scores: [1, 5, 3, 2, 4],
    explanation:
      'Opsi B (poin 5) memastikan partisipasi bermakna bagi semua peserta tanpa mengorbankan substansi keputusan musyawarah.',
  },
  {
    id: 'p5-tkp-23',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Instansi Anda membuka layanan konsultasi di kawasan wisata yang dikunjungi wisatawan domestik dan mancanegara dengan beragam kebiasaan berpakaian dan berbahasa. Sikap Anda sebagai petugas adalah...',
    options: [
      'Menegur wisatawan yang cara berpakaiannya tidak sesuai dengan kebiasaan Anda pribadi agar mereka menyesuaikan diri dengan lingkungan.',
      'Memprioritaskan wisatawan mancanegara karena mereka dianggap membawa devisa lebih besar bagi daerah tujuan wisata tersebut.',
      'Layani semua pengunjung dengan sopan tanpa membedakan latar belakang, gunakan bahasa sederhana dan alat bantu visual bila perlu.',
      'Hanya melayani wisatawan yang dapat berbahasa Indonesia dengan lancar karena petugas tidak wajib memahami bahasa asing apa pun.',
      'Meminta pengunjung dari kelompok tertentu menunggu di luar area layanan agar pengunjung lain merasa lebih nyaman berada di dalam.',
    ],
    scores: [2, 4, 5, 3, 1],
    explanation:
      'Opsi C (poin 5) mencerminkan pelayanan publik yang inklusif, sopan, dan tidak diskriminatif terhadap keberagaman pengunjung.',
  },
  {
    id: 'p5-tkp-24',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Di tengah operasi lapangan, aplikasi pendataan instansi Anda tiba-tiba tidak bisa diakses, sementara tim harus tetap mendata warga terdampak bencana hari itu. Langkah Anda adalah...',
    options: [
      'Menggunakan aplikasi pesan pribadi untuk mengumpulkan foto dokumen warga agar data tetap terkirim ke grup koordinasi tim lapangan.',
      'Menghentikan pendataan dan menunggu aplikasi pulih karena data manual dianggap tidak akan diterima oleh sistem instansi pusat.',
      'Meminta warga mengisi sendiri formulir daring melalui ponsel masing-masing meskipun jaringan di lokasi bencana sedang terganggu.',
      'Gunakan formulir cadangan luring yang disiapkan, catat waktu dan petugasnya, lalu sinkronkan dan verifikasi saat sistem pulih.',
      'Mengarang perkiraan jumlah warga terdampak berdasarkan pengamatan sekilas agar laporan hari itu tetap terkirim tepat waktu.',
    ],
    scores: [4, 3, 2, 5, 1],
    explanation:
      'Opsi D (poin 5) menjaga keberlanjutan layanan dan integritas data melalui prosedur cadangan yang terdokumentasi dan terverifikasi.',
  },
  {
    id: 'p5-tkp-25',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Drone pemetaan instansi Anda menghasilkan foto udara kawasan permukiman yang memuat wajah dan aktivitas warga secara jelas. Atasan meminta foto itu diunggah ke media sosial instansi. Sikap Anda adalah...',
    options: [
      'Menolak seluruh publikasi dokumentasi kegiatan lapangan karena foto udara selalu berisiko menimbulkan masalah di kemudian hari.',
      'Meminta atasan menandatangani pernyataan bahwa ia bertanggung jawab penuh apabila warga keberatan atas foto yang diunggah tersebut.',
      'Mengunggah foto tersebut ke akun pribadi Anda terlebih dahulu untuk melihat respons publik sebelum dipasang di akun resmi instansi.',
      'Mengunggah foto tersebut apa adanya karena hasil dokumentasi kegiatan instansi memang seharusnya dipublikasikan kepada masyarakat luas.',
      'Usulkan versi yang wajah dan identitas warga disamarkan, periksa izin publikasi, dan unggah hanya bagian yang relevan.',
    ],
    scores: [4, 3, 1, 2, 5],
    explanation:
      'Opsi E (poin 5) menyeimbangkan keterbukaan informasi kegiatan dengan perlindungan privasi warga yang terekam dalam dokumentasi.',
  },
  {
    id: 'p5-tkp-26',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Sensor kualitas air sungai yang dipasang instansi Anda mengirim data anomali tengah malam yang mengindikasikan kemungkinan pencemaran. Anda petugas piket. Tindakan Anda adalah...',
    options: [
      'Verifikasi data dan sensor, hubungi petugas lapangan serta instansi terkait, dan catat langkah awal sesuai prosedur siaga.',
      'Langsung mengumumkan ke media sosial bahwa telah terjadi pencemaran besar agar masyarakat segera waspada terhadap kondisi sungai.',
      'Mengabaikan data tersebut sampai jam kerja pagi karena kemungkinan besar hanya gangguan teknis pada sensor yang terpasang di sungai.',
      'Mematikan sensor dari jarak jauh agar data anomali tidak terus masuk dan menimbulkan kepanikan di kalangan petugas piket.',
      'Menunggu laporan resmi dari warga sekitar sungai terlebih dahulu sebelum melakukan pemeriksaan apa pun terhadap data sensor tersebut.',
    ],
    scores: [5, 2, 3, 1, 4],
    explanation:
      'Opsi A (poin 5) menindaklanjuti indikasi dini secara terverifikasi dan terkoordinasi tanpa menimbulkan kepanikan publik.',
  },
  {
    id: 'p5-tkp-27',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Instansi Anda memperkenalkan antrean berbasis kode QR di layanan keliling, tetapi sebagian besar warga sasaran tidak memiliki ponsel dan jaringan seluler lemah. Langkah Anda adalah...',
    options: [
      'Meminta warga meminjam ponsel tetangganya untuk memindai kode QR agar mereka tetap dapat mengikuti antrean layanan keliling.',
      'Sediakan nomor antrean kertas dan petugas pendamping sebagai jalur setara, sambil tetap menawarkan antrean digital bagi yang bisa.',
      'Membatalkan layanan keliling di wilayah tersebut sampai jaringan seluler membaik dan warga memiliki ponsel pintar sendiri.',
      'Tetap mewajibkan kode QR bagi semua warga agar data antrean layanan keliling tercatat rapi dalam sistem informasi instansi.',
      'Mencatat nama warga di buku pribadi petugas tanpa nomor urut resmi dan memanggil mereka berdasarkan ingatan petugas yang bertugas.',
    ],
    scores: [4, 5, 2, 3, 1],
    explanation:
      'Opsi B (poin 5) memastikan transformasi digital tidak mengecualikan warga yang belum memiliki akses perangkat dan jaringan.',
  },
  {
    id: 'p5-tkp-28',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Anda menemukan grup percakapan warga menyebarkan tangkapan layar jadwal layanan keliling instansi Anda yang sudah kedaluwarsa, sehingga warga datang pada hari yang salah. Tindakan Anda adalah...',
    options: [
      'Membiarkan saja karena kesalahan berasal dari warga yang menyebarkan informasi lama tanpa memeriksa kebenarannya terlebih dahulu.',
      'Menyalahkan bagian humas instansi di grup tersebut karena dianggap lalai memperbarui informasi jadwal layanan keliling kepada warga.',
      'Kirim klarifikasi resmi berisi jadwal terbaru, minta admin menyematkannya, dan perbarui kanal informasi instansi secara berkala.',
      'Mengubah jadwal layanan mengikuti jadwal lama yang beredar agar warga yang sudah terlanjur datang tidak merasa kecewa berat.',
      'Meminta admin grup menghapus seluruh percakapan dan mengancam melaporkan penyebar jadwal lama kepada aparat penegak hukum setempat.',
    ],
    scores: [3, 1, 5, 4, 2],
    explanation:
      'Opsi C (poin 5) meluruskan informasi secara cepat melalui kanal yang sama dan mencegah pengulangan dengan pembaruan berkala.',
  },
  {
    id: 'p5-tkp-29',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Perangkat tablet inventaris tim lapangan Anda hilang saat bertugas dan di dalamnya terdapat data pendataan warga yang belum tersinkron. Langkah Anda adalah...',
    options: [
      'Meminta tim menghapus seluruh data pendataan hari itu dari laporan agar kehilangan perangkat tidak diketahui oleh pimpinan instansi.',
      'Membeli tablet pengganti dengan uang pribadi dan tidak melaporkan kehilangan tersebut agar tidak dianggap lalai menjaga inventaris.',
      'Menyalahkan rekan satu tim yang terakhir memegang perangkat tersebut di hadapan atasan sebelum dilakukan pemeriksaan lebih lanjut.',
      'Laporkan segera, minta akses perangkat dicabut dan data diamankan, lalu rekonstruksi data dari catatan cadangan tim.',
      'Menunggu beberapa hari dengan harapan perangkat ditemukan warga dan dikembalikan ke posko tanpa perlu melapor kepada atasan.',
    ],
    scores: [2, 3, 1, 5, 4],
    explanation:
      'Opsi D (poin 5) memprioritaskan keamanan data warga dan akuntabilitas inventaris melalui pelaporan serta pengamanan akses segera.',
  },
  {
    id: 'p5-tkp-30',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Sistem peringatan dini banjir instansi Anda mengirim notifikasi ke warga, tetapi sebagian warga lanjut usia tidak memahami bunyi dan isi pesan peringatan tersebut. Sikap Anda adalah...',
    options: [
      'Meminta warga lanjut usia pindah ke wilayah yang tidak rawan banjir agar sistem peringatan tidak perlu disesuaikan untuk mereka.',
      'Menonaktifkan notifikasi untuk warga lanjut usia karena pesan yang tidak dipahami hanya akan menimbulkan kepanikan di lingkungan.',
      'Mengirim notifikasi yang sama berulang kali dengan huruf lebih besar agar warga lanjut usia akhirnya memahami isi pesan peringatan.',
      'Menganggap warga lanjut usia akan dibantu keluarganya masing-masing sehingga tidak perlu ada penyesuaian cara penyampaian peringatan.',
      'Uji pesan bersama warga, sederhanakan bahasa dan bunyi sirene, serta libatkan kader lingkungan untuk penyampaian langsung.',
    ],
    scores: [2, 1, 4, 3, 5],
    explanation:
      'Opsi E (poin 5) memastikan teknologi peringatan benar-benar dipahami dan dapat ditindaklanjuti oleh kelompok paling rentan.',
  },
  {
    id: 'p5-tkp-31',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Rekan tim lapangan mengusulkan memakai aplikasi pelacak lokasi pribadi yang tidak resmi agar koordinasi pergerakan tim lebih mudah dipantau. Sikap Anda adalah...',
    options: [
      'Gunakan kanal resmi instansi, sampaikan kebutuhan fitur pelacakan ke pengelola sistem, dan batasi data lokasi yang dibagikan.',
      'Memakai aplikasi tersebut hanya untuk anggota tim yang bersedia, tanpa memberi tahu atasan mengenai penggunaannya selama bertugas.',
      'Meminta rekan tersebut membagikan akun pelacaknya kepada seluruh tim agar semua orang dapat memantau pergerakan satu sama lain.',
      'Menyetujui usulan tersebut karena kemudahan koordinasi lapangan jauh lebih penting daripada pertimbangan keamanan data lokasi pegawai.',
      'Menolak seluruh penggunaan teknologi pelacakan lokasi dalam tugas lapangan karena dianggap mengawasi gerak-gerik pegawai secara berlebihan.',
    ],
    scores: [5, 2, 1, 3, 4],
    explanation:
      'Opsi A (poin 5) memenuhi kebutuhan koordinasi melalui kanal resmi yang aman dan mendorong perbaikan sistem secara kelembagaan.',
  },
  {
    id: 'p5-tkp-32',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Saat bertugas di lapangan, Anda menyadari perhitungan kebutuhan logistik yang Anda buat kemarin keliru dan menyebabkan kekurangan pasokan di satu titik distribusi. Tindakan Anda adalah...',
    options: [
      'Menyalahkan data awal dari perangkat desa yang menurut Anda tidak akurat sehingga perhitungan kebutuhan logistik menjadi keliru.',
      'Akui kekeliruan ke atasan dan tim, hitung ulang kebutuhan, atur redistribusi, dan catat perbaikan untuk penyaluran berikutnya.',
      'Mengurangi jatah penerima di titik tersebut secara diam-diam agar pasokan yang tersedia terlihat mencukupi sampai akhir distribusi.',
      'Menyembunyikan kekeliruan tersebut dan berharap titik distribusi lain memiliki sisa pasokan yang dapat menutup kekurangan tersebut.',
      'Meminta warga yang belum menerima bantuan untuk menunggu tanpa penjelasan mengenai penyebab kekurangan pasokan di titik distribusi.',
    ],
    scores: [2, 5, 3, 4, 1],
    explanation:
      'Opsi B (poin 5) menunjukkan tanggung jawab profesional: mengakui kesalahan, memperbaikinya, dan mencegah pengulangan.',
  },
  {
    id: 'p5-tkp-33',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda ditugaskan memimpin tim lapangan yang anggotanya jauh lebih senior dan berpengalaman daripada Anda. Sebagian tampak meremehkan arahan Anda. Sikap Anda adalah...',
    options: [
      'Menghindari memberi arahan langsung dan menyampaikan instruksi melalui anggota tim lain yang lebih diterima oleh para senior.',
      'Menegaskan jabatan Anda berulang kali dalam setiap arahan agar anggota tim senior menghormati kewenangan yang Anda miliki.',
      'Sampaikan tujuan dan pembagian tugas dengan jelas, dengarkan masukan senior, dan putuskan berdasarkan data serta tanggung jawab.',
      'Menyerahkan seluruh pengambilan keputusan kepada anggota paling senior agar Anda tidak perlu berhadapan dengan penolakan tim.',
      'Melaporkan anggota tim yang meremehkan Anda kepada atasan dan meminta mereka diganti sebelum tugas lapangan dimulai secara resmi.',
    ],
    scores: [1, 2, 5, 3, 4],
    explanation:
      'Opsi C (poin 5) memimpin dengan kejelasan, penghargaan terhadap pengalaman, dan keberanian mengambil keputusan yang bertanggung jawab.',
  },
  {
    id: 'p5-tkp-34',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Di lokasi tugas luar kota, Anda ditawari fasilitas menginap dan kendaraan pribadi oleh pihak yang sedang mengajukan izin ke instansi Anda. Sikap Anda adalah...',
    options: [
      'Menerima tawaran tersebut karena fasilitas dinas yang tersedia memang kurang nyaman untuk menunjang tugas lapangan Anda selama ini.',
      'Meminta pihak tersebut memberikan fasilitas yang sama kepada seluruh anggota tim agar tidak ada yang merasa diperlakukan berbeda.',
      'Menerima kendaraan saja tetapi menolak penginapan agar pemberian tersebut tidak terlihat terlalu besar di mata rekan satu tim.',
      'Tolak dengan sopan, gunakan fasilitas resmi sesuai ketentuan, dan laporkan tawaran tersebut melalui kanal integritas instansi.',
      'Menunda jawaban sampai proses perizinan pihak tersebut selesai, lalu menerima tawarannya sebagai bentuk terima kasih pribadi.',
    ],
    scores: [2, 1, 4, 5, 3],
    explanation:
      'Opsi D (poin 5) menghindari gratifikasi dan konflik kepentingan, serta memperkuat budaya integritas melalui pelaporan resmi.',
  },
  {
    id: 'p5-tkp-35',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Jadwal piket posko malam Anda bentrok dengan acara keluarga penting yang sudah lama direncanakan, sementara rekan pengganti sedang sakit. Langkah Anda adalah...',
    options: [
      'Tidak datang piket tanpa pemberitahuan karena acara keluarga tersebut jauh lebih penting dan rekan lain pasti akan menggantikan.',
      'Datang piket tetapi tidur sepanjang malam di posko karena keesokan harinya Anda masih harus menghadiri acara keluarga tersebut.',
      'Bertukar jadwal secara diam-diam dengan petugas posko lain tanpa mencatat perubahan tersebut dalam daftar piket resmi instansi.',
      'Meminta rekan yang sedang sakit tetap datang piket karena jadwal yang sudah ditetapkan tidak boleh diubah dengan alasan apa pun.',
      'Sampaikan kendala lebih awal ke koordinator, bantu cari pengganti yang sah, dan pastikan posko tidak kosong sebelum Anda pergi.',
    ],
    scores: [1, 2, 4, 3, 5],
    explanation:
      'Opsi E (poin 5) menyeimbangkan tanggung jawab tugas dan kebutuhan pribadi melalui komunikasi awal dan kepastian pengganti.',
  },
  {
    id: 'p5-tkp-36',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Laporan lapangan Anda dikembalikan atasan dengan banyak coretan karena dinilai kurang runtut, padahal Anda merasa sudah bekerja keras menyusunnya. Respons Anda adalah...',
    options: [
      'Pelajari coretan atasan, perbaiki struktur laporan, dan minta contoh laporan yang baik sebagai acuan penyusunan berikutnya.',
      'Meminta rekan lain memperbaiki laporan tersebut atas nama Anda agar Anda tidak perlu membaca coretan atasan yang menyakitkan.',
      'Mengeluh kepada rekan kerja bahwa atasan tidak menghargai kerja keras Anda dalam menyusun laporan lapangan yang panjang tersebut.',
      'Mengirim ulang laporan yang sama dengan perubahan sampul saja karena isi laporan menurut Anda sudah benar dan lengkap seluruhnya.',
      'Menunda perbaikan laporan sampai atasan menanyakan kembali hasil revisinya pada rapat evaluasi berikutnya di kantor instansi.',
    ],
    scores: [5, 4, 3, 2, 1],
    explanation:
      'Opsi A (poin 5) menerima umpan balik secara profesional dan mengubahnya menjadi perbaikan kualitas kerja yang nyata.',
  },
  {
    id: 'p5-tkp-37',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Saat verifikasi lapangan, Anda menemukan rekan satu tim mencatat kunjungan yang sebenarnya tidak ia lakukan agar target kunjungan tercapai. Sikap Anda adalah...',
    options: [
      'Mengubah catatan rekan tersebut diam-diam tanpa sepengetahuannya agar laporan tim terlihat benar di hadapan atasan langsung.',
      'Tegur secara pribadi, minta data diperbaiki dan kunjungan benar-benar dilakukan, lalu laporkan bila perbuatan itu berulang.',
      'Ikut mencatat kunjungan fiktif untuk diri Anda sendiri agar capaian Anda tidak terlihat lebih rendah daripada rekan satu tim.',
      'Membiarkannya karena target kunjungan tim memang berat dan rekan tersebut biasanya bekerja dengan baik pada tugas-tugas lainnya.',
      'Menyebarkan perbuatan rekan tersebut ke grup percakapan kantor agar ia jera dan rekan lain tidak meniru perilaku yang sama.',
    ],
    scores: [3, 5, 1, 4, 2],
    explanation:
      'Opsi B (poin 5) menegakkan integritas data dengan cara yang proporsional: perbaikan, kunjungan nyata, dan eskalasi bila berulang.',
  },
  {
    id: 'p5-tkp-38',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda baru menguasai separuh materi teknis yang harus disampaikan dalam sosialisasi lapangan besok, sementara narasumber utama berhalangan hadir. Langkah Anda adalah...',
    options: [
      'Tetap menyampaikan seluruh materi dengan mengarang jawaban atas pertanyaan yang tidak Anda kuasai agar peserta tidak meragukan Anda.',
      'Membatalkan sosialisasi tanpa pemberitahuan kepada peserta yang sudah terlanjur datang dari desa-desa yang jaraknya cukup jauh.',
      'Pelajari materi inti malam ini, siapkan batasan topik yang jelas, dan atur narasumber pendamping untuk pertanyaan teknis lanjutan.',
      'Meminta peserta membaca sendiri bahan sosialisasi yang dibagikan karena materi tersebut sebenarnya dapat dipelajari secara mandiri.',
      'Mengalihkan sosialisasi menjadi sesi curhat bebas agar peserta tetap merasa acara berjalan meskipun materi utama tidak tersampaikan.',
    ],
    scores: [1, 2, 5, 4, 3],
    explanation:
      'Opsi C (poin 5) menunjukkan kesiapan dan kejujuran batas kompetensi, tanpa mengorbankan kebutuhan peserta sosialisasi.',
  },
  {
    id: 'p5-tkp-39',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Di posko bantuan, seorang relawan membagikan selebaran yang mengajak warga menolak bantuan pemerintah dan menyebut negara tidak sah. Tindakan Anda adalah...',
    options: [
      'Membagikan selebaran tandingan yang menyerang kelompok relawan tersebut agar warga mengetahui keburukan mereka secara lebih jelas.',
      'Merampas seluruh selebaran dan mengusir relawan tersebut dari posko di hadapan warga agar mereka tidak berani berbuat serupa.',
      'Meminta warga yang menerima selebaran untuk menyerahkannya kepada Anda dan mencatat nama mereka untuk dilaporkan ke aparat.',
      'Hentikan penyebaran di area posko secara persuasif, jelaskan aturan kegiatan, dan laporkan melalui koordinator serta kanal resmi.',
      'Membiarkan selebaran tersebut beredar karena relawan berhak menyampaikan pendapatnya kepada warga yang berada di posko bantuan.',
    ],
    scores: [1, 2, 4, 5, 3],
    explanation:
      'Opsi D (poin 5) menghentikan penyebaran paham anti-negara di fasilitas publik secara persuasif dan melalui mekanisme resmi.',
  },
  {
    id: 'p5-tkp-40',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Saat pendataan di lapangan, seorang warga menolak dicatat karena meyakini program pemerintah adalah tipu daya dan mengajak tetangganya ikut menolak. Sikap Anda adalah...',
    options: [
      'Mencatat tetangga yang ikut menolak sebagai kelompok berbahaya dalam laporan lapangan tanpa verifikasi lebih lanjut mengenai mereka.',
      'Memaksa warga tersebut tetap dicatat karena pendataan program pemerintah bersifat wajib bagi seluruh warga tanpa pengecualian.',
      'Mengancam warga tersebut tidak akan menerima layanan publik apa pun selamanya apabila tetap menolak proses pendataan program.',
      'Meninggalkan lokasi pendataan dan membatalkan program di lingkungan tersebut karena warga dianggap tidak kooperatif terhadap pemerintah.',
      'Jelaskan tujuan dan hak warga dengan tenang, beri ruang bertanya, libatkan tokoh setempat, dan catat penolakan secara faktual.',
    ],
    scores: [3, 4, 2, 1, 5],
    explanation:
      'Opsi E (poin 5) menghadapi penolakan berbasis misinformasi dengan dialog, keterlibatan tokoh lokal, dan pencatatan yang faktual.',
  },
  {
    id: 'p5-tkp-41',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Grup relawan lapangan yang Anda kelola mulai dipenuhi unggahan yang memuji aksi kekerasan terhadap kelompok tertentu. Langkah Anda sebagai admin adalah...',
    options: [
      'Hapus unggahan bermuatan kekerasan, ingatkan aturan grup, batasi pelaku berulang, dan laporkan konten ekstrem melalui kanal resmi.',
      'Keluar dari grup relawan tersebut tanpa penjelasan agar Anda tidak ikut terseret persoalan yang ditimbulkan oleh unggahan anggota.',
      'Membalas unggahan tersebut dengan ejekan terhadap kelompok pelaku agar anggota grup lain tidak berani mengunggah hal serupa.',
      'Mengarsipkan seluruh unggahan anggota grup untuk diserahkan kepada siapa pun yang meminta tanpa melalui prosedur resmi yang berlaku.',
      'Membiarkan unggahan tersebut karena grup relawan bersifat informal dan setiap anggota bebas menyampaikan pendapatnya masing-masing.',
    ],
    scores: [5, 4, 2, 1, 3],
    explanation:
      'Opsi A (poin 5) menjaga ruang koordinasi tetap aman dari glorifikasi kekerasan dan menempuh pelaporan resmi untuk konten ekstrem.',
  },
  {
    id: 'p5-tkp-42',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Dalam kegiatan karang taruna yang didampingi instansi Anda, seorang peserta mengajak pemuda lain bergabung dengan kelompok yang menolak Pancasila dan berlatih kekerasan. Tindakan Anda adalah...',
    options: [
      'Mengusir peserta tersebut dari kegiatan dan mengumumkan namanya sebagai orang berbahaya kepada seluruh pemuda yang hadir saat itu.',
      'Hentikan ajakan tersebut, sampaikan nilai kebangsaan secara inklusif, dampingi peserta yang diajak, dan laporkan melalui jalur resmi.',
      'Merekam percakapan peserta secara diam-diam lalu menyebarkannya ke media sosial agar masyarakat mengetahui perbuatan yang ia lakukan.',
      'Meminta peserta lain menjauhi pemuda tersebut dalam seluruh kegiatan lingkungan agar pengaruhnya tidak menyebar kepada siapa pun.',
      'Mengabaikan ajakan tersebut karena kegiatan karang taruna bukan forum untuk membahas persoalan ideologi para pesertanya masing-masing.',
    ],
    scores: [2, 5, 1, 4, 3],
    explanation:
      'Opsi B (poin 5) melindungi pemuda dari rekrutmen ekstrem melalui penghentian, pendampingan, dan pelaporan yang bertanggung jawab.',
  },
  {
    id: 'p5-tkp-43',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Bantuan dari donatur untuk korban bencana disyaratkan hanya boleh diterima warga dari kelompok keyakinan tertentu, padahal kebutuhan di pengungsian merata. Sikap Anda adalah...',
    options: [
      'Mendahulukan kelompok yang disyaratkan donatur, lalu menjanjikan kelompok lain akan menerima bantuan pada kesempatan berikutnya.',
      'Menerima syarat tersebut karena bantuan donatur sangat dibutuhkan dan jumlahnya cukup besar untuk kebutuhan pengungsi saat ini.',
      'Tolak syarat diskriminatifnya, tawarkan penyaluran berbasis kebutuhan melalui posko resmi, dan cari sumber bantuan lain bila donatur menolak.',
      'Menerima bantuan tersebut lalu membagikannya diam-diam kepada semua warga tanpa memberi tahu donatur mengenai perubahan penerima.',
      'Meminta donatur menyalurkan sendiri bantuannya di luar posko agar instansi Anda tidak terlibat dalam pembagian yang diskriminatif.',
    ],
    scores: [1, 2, 5, 4, 3],
    explanation:
      'Opsi C (poin 5) menjaga prinsip kemanusiaan dan keadilan penyaluran bantuan tanpa diskriminasi berdasarkan keyakinan.',
  },
  {
    id: 'p5-tkp-44',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Di dinding fasilitas umum yang baru direnovasi instansi Anda, muncul coretan simbol dan slogan kelompok ekstrem yang dilihat banyak warga. Langkah Anda adalah...',
    options: [
      'Membiarkan coretan tersebut karena menghapusnya membutuhkan biaya tambahan yang tidak tersedia dalam anggaran pemeliharaan fasilitas.',
      'Menutup coretan tersebut dengan poster program instansi tanpa melaporkan keberadaannya kepada pengelola fasilitas maupun atasan Anda.',
      'Mencurigai kelompok warga tertentu sebagai pelaku coretan dan menyampaikan tuduhan tersebut dalam forum lingkungan tanpa bukti kuat.',
      'Dokumentasikan untuk laporan, hapus atau tutup coretan segera, dan tingkatkan pengawasan area bersama pengelola serta warga setempat.',
      'Memotret coretan tersebut dan mengunggahnya ke media sosial pribadi dengan komentar sinis agar viral dan diketahui banyak orang.',
    ],
    scores: [3, 4, 1, 5, 2],
    explanation:
      'Opsi D (poin 5) menghilangkan propaganda ekstrem dari ruang publik dan memperkuat pengawasan bersama tanpa tuduhan tanpa bukti.',
  },
  {
    id: 'p5-tkp-45',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Seorang rekan tim lapangan menolak bekerja sama dengan relawan dari latar belakang keyakinan berbeda dan meminta relawan itu dipindahkan dari tim. Sikap Anda adalah...',
    options: [
      'Memindahkan relawan tersebut ke tim lain agar suasana kerja tim Anda kembali nyaman dan tidak terjadi perdebatan berkepanjangan.',
      'Meminta rekan Anda tetap bekerja sama tetapi membatasi interaksi mereka hanya pada hal-hal yang sangat mendesak saja.',
      'Melaporkan relawan tersebut kepada koordinator karena kehadirannya dianggap menimbulkan ketidaknyamanan bagi anggota tim yang lain.',
      'Membiarkan rekan Anda memilih sendiri anggota tim yang ia sukai karena kenyamanan kerja merupakan hak setiap pegawai instansi.',
      'Tegaskan pembagian tugas berdasarkan kompetensi, fasilitasi kerja sama yang setara, dan tindak lanjuti penolakan diskriminatif itu.',
    ],
    scores: [3, 4, 2, 1, 5],
    explanation:
      'Opsi E (poin 5) menolak diskriminasi dalam tim dan menegakkan kerja sama profesional berdasarkan kompetensi, bukan latar belakang.',
  },
];
