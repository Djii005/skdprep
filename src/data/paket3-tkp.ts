// Paket 3 TKP — 45 soal orisinal. Provenance: p3-tkp-1..8 Gemini Helium (direview & diperbaiki), sisanya agent-authored.
import type { Question } from '../types';

export const PAKET3_TKP: Question[] = [
  {
    id: 'p3-tkp-1',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Anda adalah ASN baru di bagian layanan perizinan lingkungan. Seorang pelaku UMKM bingung memahami istilah teknis hukum pada panduan pengisian dokumen sehingga kesulitan menjabarkan rincian kegiatan usahanya di portal layanan. Sikap Anda yang paling tepat adalah...',
    options: [
      'Mengarahkan pelaku usaha tersebut untuk membaca ulang bagian penjelasan panduan dan bertanya kepada penyelia jika masih bingung.',
      'Membantu menerjemahkan istilah-istilah teknis yang sulit tersebut secara lisan dengan sabar hingga ia memahami maksud setiap poinnya.',
      'Menyampaikan bahwa standar bahasa regulasi memang demikian sehingga sebaiknya ia menyewa konsultan agar lebih cepat paham.',
      'Menjelaskan istilah teknis dengan bahasa sederhana dan contoh bidang usahanya, lalu mencatat masukan untuk glosarium panduan.',
      'Memintanya menebak saja maksud istilah tersebut agar seluruh kolom segera terisi dan urusan cepat selesai.',
    ],
    scores: [3, 4, 2, 5, 1],
    explanation:
      'Opsi D (poin 5) adalah jawaban terbaik (skor 5) karena memberikan penjelasan yang adaptif, solutif, dan berorientasi pada perbaikan kualitas layanan jangka panjang melalui pembaruan glosarium.',
  },
  {
    id: 'p3-tkp-2',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Sebagai ASN baru di dinas sosial, Anda didekati seorang peneliti lepas yang meminta daftar kontak dan alamat penerima manfaat program daerah tanpa surat izin resmi, dengan alasan hendak melakukan survei kemanusiaan. Tindakan yang paling sesuai adalah...',
    options: [
      'Menolak sopan demi kerahasiaan data pribadi, menjelaskan prosedur izin riset resmi, dan menawarkan data agregat anonim.',
      'Menyatakan bahwa Anda tidak memiliki wewenang mengambil keputusan dan memintanya berdiskusi langsung dengan atasan Anda.',
      'Mengirimkan seluruh basis data penerima manfaat tersebut demi mendukung kegiatan kemanusiaan tanpa memedulikan aturan kerahasiaan.',
      'Memberikan sebagian informasi seperti nama kelurahan dan nomor telepon tertentu yang dianggap tidak terlalu sensitif tanpa izin resmi.',
      'Menolak permintaan tersebut dengan ramah sesuai ketentuan perlindungan data dan mengarahkannya mengurus surat rekomendasi resmi ke pimpinan instansi.',
    ],
    scores: [5, 3, 1, 2, 4],
    explanation:
      'Opsi A (poin 5) adalah jawaban terbaik karena tegas menjaga kerahasiaan data pribadi sekaligus tetap solutif dengan menawarkan prosedur resmi dan alternatif data agregat yang legal.',
  },
  {
    id: 'p3-tkp-3',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Anda adalah ASN baru di bagian konsultasi ketenagakerjaan. Lima belas menit sebelum jam kerja berakhir, seorang pekerja dari luar kota datang dengan wajah cemas karena baru mengalami pemutusan hubungan kerja mendadak dan membutuhkan informasi awal mengenai hak-haknya. Apa yang Anda lakukan?',
    options: [
      'Langsung menutup meja layanan lebih awal dan mengabaikan kedatangannya karena merasa bukan kewajiban bekerja di luar jam normal.',
      'Mendengarkan ringkasan persoalannya secara singkat sebelum jam tutup lalu memberikan brosur panduan hak pekerja beserta kontak resmi pengaduan.',
      'Mengeluh karena harus menunda waktu pulang, namun tetap menjawab pertanyaannya secara terburu-buru tanpa penjelasan yang memadai.',
      'Menyampaikan secara sopan bahwa jam layanan hampir berakhir dan mengarahkannya mendaftar sesi konsultasi penuh pada esok pagi.',
      'Tetap melayani konsultasi awal dengan empati, mencatat detail kasusnya, dan menjadwalkan tindak lanjut resmi esok hari.',
    ],
    scores: [1, 4, 2, 3, 5],
    explanation:
      'Opsi E (poin 5) adalah jawaban terbaik karena menunjukkan empati, profesionalisme, dan kepastian tindak lanjut terhadap situasi mendesak masyarakat.',
  },
  {
    id: 'p3-tkp-4',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Sebagai ASN baru di dinas perdagangan yang melayani pendampingan sertifikasi produk, Anda ditugaskan membantu seorang perajin yang ternyata merupakan pesaing usaha keluarga Anda sendiri. Bagaimana sikap Anda?',
    options: [
      'Melaporkan konflik kepentingan kepada atasan, meminta tugas dialihkan, dan memastikan perajin tetap dilayani tepat waktu.',
      'Tetap memberikan pelayanan standar secara objektif dan setara tanpa mengungkapkan hubungan persaingan usaha keluarga Anda.',
      'Melayani perajin tersebut secara sekadarnya saja dibandingkan pemohon lain agar usaha keluarga Anda tidak tersaingi terlalu cepat.',
      'Menjalankan pendampingan sesuai prosedur dan membatasi komunikasi hanya pada kebutuhan sertifikasi.',
      'Sengaja menghambat proses verifikasi atau membocorkan informasi model bisnis pemohon kepada keluarga Anda demi melindungi usaha keluarga.',
    ],
    scores: [5, 4, 2, 3, 1],
    explanation:
      'Opsi A (poin 5) paling tepat karena konflik kepentingan dinyatakan terbuka dan tugas dialihkan tanpa mengorbankan layanan.',
  },
  {
    id: 'p3-tkp-5',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Sebagai ASN baru pengelola kanal pengaduan tertulis di balai penyuluhan pertanian, Anda menerima surat kritik tajam dari seorang petani yang merasa materi penyuluhan sebelumnya tidak cocok dengan kondisi tanah di desanya sehingga sebagian panennya gagal. Respons terbaik Anda adalah...',
    options: [
      'Mengabaikan surat tersebut dan menghapusnya dari daftar tindak lanjut agar citra unit penyuluhan tidak terlihat buruk di hadapan pimpinan.',
      'Mencatat keluhan petani ke dalam rekapitulasi laporan bulanan instansi sesuai SOP dan menunggu jadwal rapat evaluasi rutin.',
      'Membalas surat dengan permohonan maaf atas ketidakpuasan tersebut dan meneruskan rincian keluhan ke tim teknis untuk ditindaklanjuti pada rapat teknis berikutnya.',
      'Merespons empatik, mengakui keterbatasan materi, mengoordinasikan peninjauan tanah desa dengan penyuluh lapangan, dan menyesuaikan materi.',
      'Menjawab surat bahwa materi sudah sesuai standar nasional sehingga kegagalan panen kemungkinan besar akibat kesalahan penerapan oleh petani sendiri.',
    ],
    scores: [1, 3, 4, 5, 2],
    explanation:
      'Opsi D (poin 5) adalah jawaban terbaik karena terbuka terhadap kritik, berempati, dan menindaklanjuti keluhan secara nyata hingga ke perbaikan substansi layanan.',
  },
  {
    id: 'p3-tkp-6',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Anda adalah ASN baru di badan pendapatan daerah yang baru mengalihkan pendaftaran konsultasi pajak bumi dan bangunan ke aplikasi ponsel pintar. Seorang nelayan tradisional yang terbiasa berkomunikasi tatap muka dan tidak memiliki ponsel pintar datang menanyakan perubahan objek pajaknya. Langkah Anda adalah...',
    options: [
      'Tetap melayani tatap muka dengan ramah, membantu input permohonan lewat perangkat kantor, dan menginformasikan saluran non-digital yang tersedia.',
      'Menertawakan ketidaktahuannya terhadap perkembangan teknologi dan menyuruhnya pulang karena menghambat modernisasi kantor.',
      'Menegaskan bahwa seluruh proses kini wajib mandiri lewat ponsel pintar sehingga ia harus membelinya terlebih dahulu sebelum bisa dilayani.',
      'Menyampaikan kebijakan baru terkait aplikasi tersebut dan menyarankan nelayan meminta bantuan keluarga atau perangkat desa untuk mengaksesnya.',
      'Membantu menjelaskan alur perubahan objek pajak secara langsung dan mengarahkan petugas loket lain yang sedang luang untuk membantu pengisian data hingga permohonan tercatat.',
    ],
    scores: [5, 1, 2, 3, 4],
    explanation:
      'Opsi A (poin 5) adalah jawaban terbaik karena menjamin inklusivitas layanan publik sehingga kesenjangan digital tidak menghalangi hak warga.',
  },
  {
    id: 'p3-tkp-7',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Sebagai ASN baru di unit informasi pelatihan kerja pemerintah daerah, Anda baru menerima pemberitahuan bahwa jadwal wawancara peserta dimajukan dua hari karena perubahan mendadak dari panitia pusat, padahal kemarin Anda sudah membagikan jadwal lama kepada peserta. Tindakan yang paling tepat adalah...',
    options: [
      'Memperbarui pengumuman di papan informasi dan mengirim pesan pemberitahuan massal kepada seluruh peserta beserta permohonan maaf atas perubahan mendadak tersebut.',
      'Memperbarui informasi di situs web saja tanpa memberi tahu peserta secara langsung, dengan harapan mereka rutin memantau pengumuman sendiri.',
      'Melaporkan perubahan jadwal tersebut kepada koordinator panitia dan menunggu instruksi teknis mengenai cara penyampaiannya kepada peserta.',
      'Menyembunyikan keterlambatan penyampaian informasi tersebut dan menyalahkan peserta yang tidak mengetahui jadwal baru pada hari wawancara.',
      'Segera menghubungi seluruh peserta lewat saluran resmi, meminta maaf, dan memastikan konfirmasi penerimaan jadwal baru.',
    ],
    scores: [4, 2, 3, 1, 5],
    explanation:
      'Opsi E (poin 5) adalah jawaban terbaik (skor 5) karena sangat proaktif, bertanggung jawab, dan memastikan informasi penting benar-benar diterima oleh seluruh peserta melalui konfirmasi.',
  },
  {
    id: 'p3-tkp-8',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Anda adalah ASN baru di layanan terpadu instansi perdagangan. Seorang perajin makanan menanyakan status hasil uji laboratorium produknya yang dijadwalkan selesai kemarin. Setelah dicek, sampel tertahan di unit teknis karena lonjakan pengujian, padahal ia membutuhkan kepastian untuk mengikuti pameran dagang minggu depan. Sikap Anda adalah...',
    options: [
      'Menjelaskan dengan jujur bahwa pengujian masih berlangsung di unit teknis, segera menanyakan perkiraan waktu selesai melalui telepon, dan mengabari perajin hasilnya.',
      'Mengarahkan perajin untuk datang dan menanyakan langsung status pengujian sampelnya ke bagian laboratorium yang berwenang.',
      'Memberikan janji palsu bahwa hasil pasti keluar sore ini agar perajin segera pergi, lalu mengabaikan tindak lanjut dengan unit teknis.',
      'Meminta perajin menunggu saja tanpa kejelasan waktu karena Anda merasa keterlambatan tersebut bukan tanggung jawab bagian Anda.',
      'Menghubungi unit teknis untuk progres dan estimasi pasti, menyampaikan situasi jujur dengan empati, dan membantu surat keterangan proses uji untuk pameran.',
    ],
    scores: [4, 3, 1, 2, 5],
    explanation:
      'Opsi E (poin 5) adalah jawaban terbaik karena memadukan koordinasi lintas unit, transparansi jujur, empati, dan solusi alternatif konkret untuk kebutuhan pemohon.',
  },
  {
    id: 'p3-tkp-9',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Mitra dari organisasi masyarakat ingin ikut merancang program literasi, tetapi usul mereka bertentangan dengan pedoman teknis instansi. Sikap Anda adalah...',
    options: [
      'Mengajak mitra memetakan usul yang sejalan pedoman, menjelaskan batas aturan, dan menyepakati peran masing-masing.',
      'Menolak seluruh masukan mitra karena pedoman teknis tidak boleh dibahas dengan pihak luar.',
      'Menerima semua usul mitra agar hubungan tetap harmonis meskipun menyimpang dari pedoman.',
      'Mencatat masukan mitra dan meneruskannya ke atasan tanpa memberi tanggapan apa pun.',
      'Meminta mitra menyesuaikan usulnya dengan pedoman secara tertulis lalu membahas kembali rancangan programnya pada pertemuan berikutnya.',
    ],
    scores: [5, 2, 1, 3, 4],
    explanation:
      'Opsi A (poin 5) menjaga kemitraan sekaligus kepatuhan pedoman melalui dialog dan pembagian peran yang jelas.',
  },
  {
    id: 'p3-tkp-10',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Seorang kontak di instansi lain sering membantu mempercepat data untuk unit Anda. Kini ia meminta dibalas dengan akses istimewa ke layanan kantor Anda. Sikap Anda adalah...',
    options: [
      'Berterima kasih, menjelaskan layanan mengikuti antrean dan prosedur sama, serta menawarkan bantuan informasi resmi.',
      'Memberi akses istimewa sebagai balas budi agar kerja sama berikutnya tetap lancar.',
      'Mengabaikan permintaannya dan berhenti berkomunikasi dengannya.',
      'Menyampaikan permintaan itu ke atasan tanpa menjelaskan aturan layanan kepadanya.',
      'Menolak akses istimewa secara sopan dan menunjukkan jalur layanan resmi beserta syarat dan estimasi waktunya agar dapat ia gunakan.',
    ],
    scores: [5, 1, 2, 3, 4],
    explanation:
      'Opsi A (poin 5) menolak balas budi yang melanggar kesetaraan layanan sambil tetap menjaga hubungan profesional.',
  },
  {
    id: 'p3-tkp-11',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Tim Anda dan tim mitra memakai definisi indikator keberhasilan yang berbeda sehingga data gabungan tidak dapat dibandingkan. Langkah Anda adalah...',
    options: [
      'Mengusulkan pertemuan menyamakan definisi, kamus data, dan contoh pengisian sebelum pengumpulan berikutnya.',
      'Memakai definisi tim Anda saja dan membiarkan mitra menyesuaikan sendiri.',
      'Mengubah data mitra agar tampak sesuai dengan definisi tim Anda.',
      'Melaporkan perbedaan definisi kepada atasan dan menunggu keputusan.',
      'Membuat tabel padanan definisi kedua tim untuk dipakai sementara selama data gabungan masih dikumpulkan dari masing-masing wilayah.',
    ],
    scores: [5, 2, 1, 3, 4],
    explanation:
      'Opsi A (poin 5) menyelesaikan akar masalah melalui kesepakatan definisi dan kamus data bersama.',
  },
  {
    id: 'p3-tkp-12',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Dalam forum koordinasi, perwakilan daerah menyampaikan kendala yang belum pernah Anda dengar dan berpotensi mengubah rencana. Sikap Anda adalah...',
    options: [
      'Memotong pembicaraan karena agenda forum harus selesai tepat waktu.',
      'Mencatat kendala tersebut untuk dibahas pada forum berikutnya setelah data pendukungnya dilengkapi oleh perwakilan daerah yang menyampaikan kendala itu.',
      'Memberi kesempatan perwakilan daerah menjelaskan kendalanya secara singkat.',
      'Mengabaikan kendala tersebut karena rencana awal sudah disetujui pimpinan.',
      'Menggali data pendukung kendala itu, menilai dampaknya bersama forum, dan menyepakati penyesuaian rencana bila perlu.',
    ],
    scores: [2, 3, 4, 1, 5],
    explanation:
      'Opsi E (poin 5) mendengarkan, memverifikasi, dan menindaklanjuti kendala secara kolaboratif.',
  },
  {
    id: 'p3-tkp-13',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Mitra kerja menawarkan sponsor kegiatan kantor dengan syarat logo perusahaannya dipasang lebih besar daripada logo instansi dan ia memilih pembicara. Sikap Anda adalah...',
    options: [
      'Menerima syarat sponsor karena kegiatan membutuhkan dana tambahan.',
      'Menolak sponsor tersebut tanpa menjelaskan ketentuan kerja sama instansi.',
      'Mengalihkan tawaran sponsor ke unit lain agar bukan Anda yang menolak.',
      'Menjelaskan ketentuan netralitas dan tata cara kerja sama, lalu menawarkan skema dukungan yang tidak mengendalikan isi kegiatan.',
      'Menerima sponsor tetapi menegosiasikan ukuran logo agar lebih kecil, sementara pemilihan pembicara tetap mengikuti usulan perusahaan sponsor.',
    ],
    scores: [1, 3, 2, 5, 4],
    explanation:
      'Opsi D (poin 5) menjaga netralitas instansi sambil tetap membuka kerja sama yang sesuai aturan.',
  },
  {
    id: 'p3-tkp-14',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Rekan dari unit lain berulang kali datang meminta bantuan mendesak di luar jam kerja untuk tugas yang sebenarnya dapat direncanakan. Sikap Anda adalah...',
    options: [
      'Selalu membantu tanpa batas agar hubungan antarunit tetap baik, meskipun permintaan mendesak di luar jam kerja itu berulang hampir setiap pekan.',
      'Menolak semua permintaannya mulai sekarang tanpa penjelasan.',
      'Membantu bila Anda sedang luang dan memintanya memberi tahu lebih awal lain kali.',
      'Membantu sambil menyebarkan keluhan tentang rekan tersebut ke grup kantor.',
      'Membantu kali ini, lalu menyepakati mekanisme permintaan dan tenggat yang wajar untuk berikutnya.',
    ],
    scores: [3, 2, 4, 1, 5],
    explanation:
      'Opsi E (poin 5) tetap kolaboratif tetapi menetapkan batas dan mekanisme kerja yang sehat.',
  },
  {
    id: 'p3-tkp-15',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Anda menemukan kontak ahli dari jejaring profesional yang relevan dengan masalah unit, tetapi belum ada prosedur resmi mengundangnya. Langkah Anda adalah...',
    options: [
      'Mengundang ahli tersebut atas nama pribadi dan memintanya bekerja tanpa surat tugas.',
      'Menyimpan kontaknya saja karena prosedur resmi belum tersedia.',
      'Meminta ahli tersebut memberi rekomendasi berbayar kepada unit Anda.',
      'Mengusulkan ke atasan skema narasumber sesuai ketentuan, menyiapkan kebutuhan materi, dan menghubungi ahli melalui jalur resmi.',
      'Menanyakan kesediaan ahli tersebut menjadi narasumber pada kegiatan mendatang dan mencatat topik yang dapat ia sampaikan untuk unit Anda.',
    ],
    scores: [2, 3, 1, 5, 4],
    explanation: 'Opsi D (poin 5) memanfaatkan jejaring secara profesional melalui prosedur resmi.',
  },
  {
    id: 'p3-tkp-16',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Hasil survei bersama menunjukkan program kolaborasi tidak mencapai target di satu wilayah. Mitra cenderung menyalahkan warga. Sikap Anda adalah...',
    options: [
      'Mengajak mitra menelaah data per wilayah, mendengar masukan warga, dan menyusun perbaikan bersama.',
      'Ikut menyalahkan warga agar hubungan dengan mitra tidak rusak.',
      'Menyembunyikan hasil survei wilayah tersebut dari laporan bersama.',
      'Menyampaikan hasil survei apa adanya dalam rapat evaluasi bersama mitra, termasuk wilayah yang belum mencapai target program kolaborasi tersebut.',
      'Mengusulkan evaluasi penyebab tidak tercapainya target sebelum program dilanjutkan.',
    ],
    scores: [5, 1, 2, 3, 4],
    explanation:
      'Opsi A (poin 5) berorientasi pada pembelajaran bersama dan perbaikan berbasis data serta suara warga.',
  },
  {
    id: 'p3-tkp-17',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Seorang pegawai baru berasal dari daerah yang mayoritas warganya berbeda agama dengan lingkungan kantor. Ia tampak canggung saat kegiatan keagamaan kantor. Sikap Anda adalah...',
    options: [
      'Mengajaknya berbincang, menjelaskan kegiatan bersifat sukarela, dan memastikan ia tak wajib mengikuti ritual agama lain.',
      'Membiarkannya saja karena urusan keyakinan adalah urusan pribadi.',
      'Mendorongnya ikut seluruh rangkaian agar cepat membaur dengan pegawai lain.',
      'Menghindari mengajaknya dalam kegiatan kantor apa pun agar tidak canggung.',
      'Menanyakan apakah ia nyaman mengikuti kegiatan kantor dan menawarkan pendampingan seperlunya selama masa penyesuaian di lingkungan kerja baru.',
    ],
    scores: [5, 3, 2, 1, 4],
    explanation:
      'Opsi A (poin 5) menghormati kebebasan beragama sekaligus membantu pegawai baru beradaptasi.',
  },
  {
    id: 'p3-tkp-18',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Dalam penyusunan jadwal piket, seorang rekan meminta tidak dijadwalkan pada hari ibadah mingguan agamanya, sedangkan rekan lain menilai itu perlakuan istimewa. Sikap Anda adalah...',
    options: [
      'Menolak permintaan tersebut agar semua pegawai diperlakukan persis sama.',
      'Memenuhi permintaan tanpa mengatur pengganti sehingga piket kosong.',
      'Mencarikan rekan pengganti yang bersedia bertukar jadwal dengannya untuk hari ibadah tersebut, lalu menyampaikan hasil tukaran kepada koordinator piket.',
      'Menyindir rekan tersebut di depan tim karena dianggap mencari kemudahan.',
      'Mengatur jadwal adil dengan mempertimbangkan waktu ibadah semua pegawai dan kebutuhan layanan, lalu mengomunikasikannya terbuka.',
    ],
    scores: [2, 3, 4, 1, 5],
    explanation:
      'Opsi E (poin 5) menyeimbangkan keadilan jadwal, kebebasan beribadah, dan keberlangsungan layanan.',
  },
  {
    id: 'p3-tkp-19',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Materi sosialisasi kantor hanya tersedia dalam bahasa Indonesia formal, padahal sebagian warga sasaran lebih memahami bahasa daerah. Langkah Anda adalah...',
    options: [
      'Tetap memakai materi formal karena bahasa Indonesia adalah bahasa resmi.',
      'Meminta warga belajar bahasa Indonesia terlebih dahulu sebelum mengikuti sosialisasi.',
      'Menambahkan penjelasan lisan dalam bahasa daerah saat sosialisasi berlangsung, terutama pada bagian istilah yang sulit dipahami warga sasaran program.',
      'Mengganti seluruh materi ke bahasa daerah tanpa versi bahasa Indonesia.',
      'Menyediakan ringkasan dwibahasa dan pendamping penerjemah lokal, sambil tetap memakai bahasa Indonesia sebagai bahasa utama.',
    ],
    scores: [3, 1, 4, 2, 5],
    explanation:
      'Opsi E (poin 5) meningkatkan akses pemahaman warga tanpa meninggalkan bahasa resmi.',
  },
  {
    id: 'p3-tkp-20',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Seorang rekan perempuan yang baru kembali dari cuti melahirkan sering diberi tugas ringan tanpa ditanya, padahal ia ingin kembali ke tugas utamanya. Sikap Anda adalah...',
    options: [
      'Membiarkan pembagian tugas itu karena dianggap bentuk perhatian kepada rekan yang baru kembali bekerja setelah menjalani cuti melahirkan.',
      'Menganggap perempuan pascamelahirkan memang sebaiknya tidak memegang tugas penting.',
      'Menambah tugasnya melebihi rekan lain agar membuktikan kemampuannya.',
      'Menanyakan kesiapan dan keinginannya, lalu mengusulkan pembagian tugas berdasarkan kompetensi dan kesepakatan dengan atasan.',
      'Mendukungnya bila ia menyampaikan keberatan kepada atasan.',
    ],
    scores: [3, 1, 2, 5, 4],
    explanation: 'Opsi D (poin 5) menghormati otonomi dan kompetensi rekan tanpa stereotip gender.',
  },
  {
    id: 'p3-tkp-21',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Di lingkungan kantor, beredar candaan tentang logat dan makanan khas daerah asal seorang pegawai. Ia tersenyum, tetapi kemudian menjadi pendiam. Sikap Anda adalah...',
    options: [
      'Ikut tertawa karena candaan tersebut dianggap biasa di kantor.',
      'Melaporkan semua pegawai yang tertawa ke atasan tanpa berbicara dengan mereka.',
      'Diam saja karena rekan tersebut tidak menyampaikan protes secara terbuka.',
      'Menegur sopan bahwa candaan asal daerah dapat menyinggung, mengalihkan pembicaraan, dan menanyakan kabar rekan itu secara pribadi.',
      'Tidak ikut bercanda dan mengajak rekan tersebut bergabung dalam percakapan lain yang lebih netral bersama beberapa pegawai dari unit berbeda.',
    ],
    scores: [1, 2, 3, 5, 4],
    explanation:
      'Opsi D (poin 5) menghentikan candaan yang merendahkan secara santun dan peduli pada dampaknya.',
  },
  {
    id: 'p3-tkp-22',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Kantor akan mengadakan bakti sosial di desa yang memiliki pantangan adat tertentu terkait hari dan lokasi kegiatan. Langkah Anda adalah...',
    options: [
      'Tetap menjalankan jadwal awal karena program kantor lebih penting daripada pantangan lokal.',
      'Membatalkan bakti sosial tanpa berdiskusi dengan tokoh desa.',
      'Menanyakan pantangan tersebut kepada perangkat desa sebelum menentukan jadwal, termasuk hari dan lokasi yang sebaiknya dihindari selama kegiatan berlangsung.',
      'Berdiskusi dengan tokoh adat dan perangkat desa untuk menyesuaikan hari, lokasi, dan tata cara kegiatan tanpa mengurangi tujuan program.',
      'Menyerahkan seluruh penyesuaian kepada panitia lokal tanpa pendampingan.',
    ],
    scores: [1, 2, 4, 5, 3],
    explanation:
      'Opsi D (poin 5) menghormati kearifan lokal melalui dialog dan penyesuaian yang terencana.',
  },
  {
    id: 'p3-tkp-23',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Seorang warga penyandang disabilitas intelektual datang bersama pendamping, tetapi pendamping selalu menjawab pertanyaan yang ditujukan kepadanya. Sikap Anda adalah...',
    options: [
      'Berbicara hanya kepada pendamping karena dianggap lebih cepat memahami.',
      'Mengarahkan pertanyaan dengan bahasa sederhana langsung kepada warga, memberi waktu menjawab, dan melibatkan pendamping seperlunya.',
      'Meminta warga datang kembali tanpa pendamping agar dapat dilayani langsung.',
      'Melayani seperti biasa tanpa menyesuaikan cara berkomunikasi.',
      'Menanyakan kepada pendamping cara komunikasi yang paling nyaman bagi warga tersebut, termasuk kecepatan bicara dan kebutuhan alat bantu yang digunakan.',
    ],
    scores: [2, 5, 1, 3, 4],
    explanation:
      'Opsi B (poin 5) menghormati otonomi warga penyandang disabilitas dengan komunikasi yang aksesibel.',
  },
  {
    id: 'p3-tkp-24',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Instansi mewajibkan autentikasi dua faktor, tetapi beberapa rekan membagikan kode verifikasi ke grup agar pekerjaan tidak terhambat. Sikap Anda adalah...',
    options: [
      'Ikut membagikan kode Anda bila sedang tidak berada di kantor.',
      'Diam saja karena kebiasaan itu sudah lama berjalan.',
      'Tidak ikut membagikan kode dan menyarankan rekan memakai akun masing-masing.',
      'Melaporkan grup tersebut ke atasan tanpa memberi tahu rekan-rekan, agar pimpinan yang menegur kebiasaan membagikan kode verifikasi itu.',
      'Mengingatkan risiko keamanan, menolak membagikan kode pribadi, dan mengusulkan pengaturan akses resmi per petugas.',
    ],
    scores: [1, 2, 4, 3, 5],
    explanation:
      'Opsi E (poin 5) melindungi keamanan akun dan menawarkan pengaturan akses yang benar.',
  },
  {
    id: 'p3-tkp-25',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Anda menemukan tautan formulir layanan palsu yang meniru situs instansi dan meminta data kependudukan warga. Langkah Anda adalah...',
    options: [
      'Mengabaikannya karena bukan situs resmi instansi Anda.',
      'Mencoba mengisi formulir palsu itu dengan data asal untuk melihat isinya.',
      'Melaporkan tautan itu kepada atasan langsung pada hari yang sama agar dapat diteruskan kepada unit yang berwenang menangani keamanan informasi instansi.',
      'Mengirim tautan tersebut ke grup kantor tanpa peringatan agar rekan waspada.',
      'Menyimpan tangkapan layar sebagai bukti, melaporkan ke unit TI dan kanal pengaduan resmi, serta mengumumkan kanal resmi kepada warga.',
    ],
    scores: [2, 1, 4, 3, 5],
    explanation:
      'Opsi E (poin 5) mengamankan bukti, melaporkan, dan memperingatkan warga melalui kanal resmi.',
  },
  {
    id: 'p3-tkp-26',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Aplikasi absensi baru sering gagal mencatat lokasi pegawai lapangan yang bekerja di daerah sinyal lemah. Sikap Anda adalah...',
    options: [
      'Meminta pegawai lapangan memalsukan titik lokasi agar absensi tercatat.',
      'Mengumpulkan bukti kegagalan dari beberapa pegawai, mengusulkan mode luring/penanda manual terverifikasi, dan memberi panduan sementara.',
      'Menyuruh pegawai lapangan mencari sinyal sejauh apa pun setiap hari.',
      'Menunggu sampai pengembang aplikasi memperbaiki masalahnya sendiri.',
      'Menyampaikan keluhan pegawai lapangan kepada pengelola aplikasi melalui laporan tertulis yang memuat contoh waktu dan lokasi kegagalan pencatatan.',
    ],
    scores: [1, 5, 2, 3, 4],
    explanation:
      'Opsi B (poin 5) berbasis bukti dan mengusulkan solusi yang tidak mendorong pemalsuan data.',
  },
  {
    id: 'p3-tkp-27',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Anda diminta membuat video pendek layanan publik, tetapi belum pernah mengedit video. Tenggatnya dua hari lagi. Langkah Anda adalah...',
    options: [
      'Menolak tugas tersebut karena bukan keahlian utama Anda dan menyarankan tugas video diberikan kepada pegawai yang sudah terbiasa mengedit.',
      'Mengunduh video instansi lain dan mengganti logonya agar cepat selesai.',
      'Mempelajari dasar penyuntingan dari tutorial resmi, membuat draf sederhana, dan meminta masukan rekan sebelum tayang.',
      'Membuat video seadanya tanpa memeriksa ketepatan informasi layanan.',
      'Meminta bantuan rekan yang terbiasa mengedit video.',
    ],
    scores: [2, 1, 5, 3, 4],
    explanation:
      'Opsi C (poin 5) menunjukkan kemauan belajar, tetap menjaga akurasi, dan terbuka pada masukan.',
  },
  {
    id: 'p3-tkp-28',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Data layanan unit Anda tersebar di banyak berkas dengan nama tidak seragam sehingga sulit dicari saat audit. Langkah Anda adalah...',
    options: [
      'Membiarkannya karena selama ini pekerjaan tetap berjalan.',
      'Menghapus berkas lama yang dianggap tidak penting tanpa persetujuan.',
      'Mengusulkan penamaan dan folder baku, memetakan berkas aktif, dan memigrasikannya bertahap dengan daftar inventaris.',
      'Memindahkan semua berkas ke komputer pribadi agar lebih mudah Anda kelola.',
      'Merapikan berkas yang menjadi tanggung jawab Anda sendiri dengan nama yang lebih jelas agar mudah ditemukan saat dibutuhkan untuk audit.',
    ],
    scores: [3, 1, 5, 2, 4],
    explanation: 'Opsi C (poin 5) menata arsip digital secara sistematis dan dapat diaudit.',
  },
  {
    id: 'p3-tkp-29',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Seorang warga mengirim dokumen melalui pesan pribadi ke nomor Anda karena mengira itu nomor resmi layanan. Sikap Anda adalah...',
    options: [
      'Memproses dokumen dari pesan pribadi tersebut agar warga tidak kecewa, lalu meneruskannya secara manual kepada petugas layanan yang bertugas hari itu.',
      'Mengarahkan warga ke kanal resmi, menjelaskan nomor Anda bukan kanal layanan, dan menghapus dokumen dari ponsel setelah terkirim resmi.',
      'Meneruskan dokumen itu ke grup kantor agar segera ditangani.',
      'Membalas singkat bahwa ia salah nomor tanpa memberi tahu kanal resmi.',
      'Memberi tahu alamat kanal resmi layanan kepada warga tersebut.',
    ],
    scores: [2, 5, 1, 3, 4],
    explanation: 'Opsi B (poin 5) menjaga keamanan data dan mengarahkan warga ke kanal resmi.',
  },
  {
    id: 'p3-tkp-30',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Pembaruan sistem membuat beberapa menu berpindah tempat dan antrean layanan melambat pada hari pertama. Sikap Anda adalah...',
    options: [
      'Mengeluh di depan warga bahwa sistem baru menyusahkan petugas.',
      'Kembali memakai catatan manual tanpa mencatat ke sistem sama sekali.',
      'Mempelajari menu baru, membuat catatan pintasan untuk tim, dan menyampaikan kendala spesifik ke pengelola sistem.',
      'Menunggu hingga terbiasa dengan tampilan baru tersebut melalui pemakaian sehari-hari, meskipun antrean layanan pada awalnya berjalan lebih lambat.',
      'Bertanya kepada rekan yang sudah memahami menu baru.',
    ],
    scores: [2, 1, 5, 3, 4],
    explanation: 'Opsi C (poin 5) beradaptasi aktif dan membantu tim serta perbaikan sistem.',
  },
  {
    id: 'p3-tkp-31',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Anda melihat rekan mengunggah foto kegiatan yang memuat wajah anak-anak penerima bantuan ke media sosial pribadi tanpa izin. Sikap Anda adalah...',
    options: [
      'Ikut membagikan unggahan tersebut karena tujuannya mempromosikan program.',
      'Mengingatkan rekan tentang persetujuan dan perlindungan anak, memintanya menurunkan unggahan, dan mengusulkan dokumentasi resmi yang aman.',
      'Diam saja karena unggahan itu berada di akun pribadi rekan.',
      'Melaporkan rekan tersebut ke atasan tanpa berbicara dengannya.',
      'Menyarankan rekan mengaburkan wajah anak-anak pada unggahan berikutnya dan membatasi keterangan lokasi kegiatan agar identitas penerima bantuan tidak mudah dikenali.',
    ],
    scores: [1, 5, 2, 3, 4],
    explanation:
      'Opsi B (poin 5) melindungi anak dan privasi penerima bantuan secara langsung dan solutif.',
  },
  {
    id: 'p3-tkp-32',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda menemukan kesalahan hitung pada rekap yang menjadi dasar keputusan atasan, tetapi keputusan sudah diumumkan. Langkah Anda adalah...',
    options: [
      'Diam saja agar tidak menimbulkan masalah baru.',
      'Mengoreksi rekap diam-diam tanpa memberi tahu pihak yang memakai data lama, dengan harapan keputusan yang terlanjur diumumkan tidak perlu diubah lagi.',
      'Segera menyampaikan kesalahan dan dampaknya kepada atasan, menyiapkan data koreksi, dan mengusulkan pemberitahuan kepada pihak terkait.',
      'Menyalahkan rekan yang membantu menyusun rekap tersebut.',
      'Memperbaiki rekap dan menyerahkan versi baru kepada atasan.',
    ],
    scores: [2, 3, 5, 1, 4],
    explanation:
      'Opsi C (poin 5) jujur, bertanggung jawab, dan mengelola dampak koreksi secara terbuka.',
  },
  {
    id: 'p3-tkp-33',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Tugas Anda selesai lebih awal, sedangkan rekan satu tim kewalahan dengan tenggat hari ini. Sikap Anda adalah...',
    options: [
      'Pulang lebih awal tanpa memberi tahu siapa pun.',
      'Menawarkan bantuan pada bagian yang dapat Anda kerjakan dan menyepakati pembagian agar tidak tumpang tindih.',
      'Mengambil alih seluruh tugas rekan dan mengklaimnya sebagai capaian Anda.',
      'Menunggu rekan meminta bantuan terlebih dahulu, karena khawatir tawaran bantuan justru dianggap mencampuri tanggung jawab pekerjaannya hari ini.',
      'Membantu bila rekan tersebut meminta bantuan secara langsung.',
    ],
    scores: [2, 5, 1, 3, 4],
    explanation:
      'Opsi B (poin 5) proaktif membantu tanpa mengambil alih atau mengklaim pekerjaan rekan.',
  },
  {
    id: 'p3-tkp-34',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Atasan memberi umpan balik bahwa laporan Anda terlalu panjang dan sulit dipahami pimpinan. Respons Anda adalah...',
    options: [
      'Membela diri bahwa laporan panjang menunjukkan ketelitian.',
      'Meminta contoh laporan yang diharapkan dan merevisi struktur laporan berikutnya mengikuti urutan serta gaya bahasa pada contoh tersebut.',
      'Menerima masukan, mempelajari kebutuhan pembaca, membuat ringkasan eksekutif, dan meminta umpan balik atas draf perbaikan.',
      'Mengabaikan masukan tersebut pada laporan berikutnya.',
      'Memendekkan laporan berikutnya sebisa Anda.',
    ],
    scores: [2, 4, 5, 1, 3],
    explanation:
      'Opsi C (poin 5) menerima kritik secara profesional dan memperbaiki kualitas komunikasi tertulis.',
  },
  {
    id: 'p3-tkp-35',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda ditawari menjadi pembicara berbayar di luar jam kerja dengan materi yang sama persis dengan tugas dinas Anda. Langkah Anda adalah...',
    options: [
      'Menerima tawaran itu tanpa memberi tahu atasan karena di luar jam kerja.',
      'Menolak semua kegiatan di luar kantor agar aman.',
      'Memeriksa ketentuan benturan kepentingan dan izin kegiatan luar, lalu meminta persetujuan tertulis bila diizinkan.',
      'Memakai data internal instansi sebagai bahan presentasi berbayar.',
      'Berkonsultasi kepada atasan sebelum menerima tawaran tersebut, termasuk menyampaikan besaran honor dan materi yang akan dibawakan di acara itu.',
    ],
    scores: [2, 3, 5, 1, 4],
    explanation:
      'Opsi C (poin 5) memastikan kegiatan luar tidak menimbulkan benturan kepentingan atau penyalahgunaan data.',
  },
  {
    id: 'p3-tkp-36',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Dalam rapat, usulan Anda dikritik tajam oleh rekan senior di depan peserta lain. Sikap Anda adalah...',
    options: [
      'Membalas kritik dengan menyinggung kesalahan lama rekan tersebut.',
      'Diam dan tidak lagi menyampaikan usulan pada rapat berikutnya.',
      'Menanggapi substansi kritik dengan tenang, meminta contoh perbaikan, dan menyempurnakan usulan setelah rapat.',
      'Meminta atasan menegur rekan senior tersebut karena membuat Anda malu di depan peserta rapat yang berasal dari beberapa unit kerja lain.',
      'Mendengarkan kritik tersebut dan mencatat poin yang relevan.',
    ],
    scores: [1, 2, 5, 3, 4],
    explanation: 'Opsi C (poin 5) dewasa menghadapi kritik dan berfokus pada perbaikan substansi.',
  },
  {
    id: 'p3-tkp-37',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda menyadari keterampilan presentasi Anda lemah, padahal jabatan menuntut sering memaparkan program ke masyarakat. Langkah Anda adalah...',
    options: [
      'Menghindari tugas presentasi dengan menyerahkannya selalu kepada rekan.',
      'Berlatih terstruktur, meminta umpan balik setelah presentasi, dan mengikuti pelatihan komunikasi yang relevan.',
      'Membaca seluruh teks presentasi agar tidak melakukan kesalahan, meskipun cara itu membuat paparan terdengar kaku dan kurang menarik bagi masyarakat.',
      'Memalsukan data program agar presentasi terlihat meyakinkan.',
      'Mempersiapkan materi presentasi lebih awal dari biasanya.',
    ],
    scores: [2, 5, 3, 1, 4],
    explanation: 'Opsi B (poin 5) mengembangkan kompetensi secara aktif dan terukur.',
  },
  {
    id: 'p3-tkp-38',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Seorang rekan meminta Anda menandatangani daftar hadir kegiatan yang tidak Anda ikuti agar kuota peserta terpenuhi. Sikap Anda adalah...',
    options: [
      'Menandatangani daftar hadir tersebut untuk membantu rekan.',
      'Menolak dengan sopan, menjelaskan daftar hadir adalah dokumen pertanggungjawaban, dan menyarankan pencatatan peserta sebenarnya.',
      'Menandatangani dengan nama samaran agar tidak terlacak.',
      'Menghindar tanpa memberi jawaban yang jelas.',
      'Menolak menandatangani daftar hadir tersebut karena Anda memang tidak mengikuti kegiatan yang dicatat dalam dokumen pertanggungjawaban itu.',
    ],
    scores: [1, 5, 2, 3, 4],
    explanation:
      'Opsi B (poin 5) menolak pemalsuan dokumen sambil menawarkan pencatatan yang benar.',
  },
  {
    id: 'p3-tkp-39',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Seorang peserta pelatihan menyebarkan selebaran yang mengajak menolak membayar pajak karena negara dianggap tidak sah. Sikap Anda adalah...',
    options: [
      'Mengumpulkan selebaran, melaporkannya kepada penyelenggara dan atasan sesuai aturan, serta menjaga suasana pelatihan tetap kondusif.',
      'Membiarkan selebaran beredar karena peserta berhak menyampaikan pendapat.',
      'Membaca selebaran itu keras-keras untuk mempermalukan penyebarnya.',
      'Meminta peserta berhenti menyebarkan selebaran selama pelatihan berlangsung dan menyimpan sisa selebaran agar tidak dibagikan kepada peserta lainnya.',
      'Mencatat kejadian tersebut untuk laporan kegiatan.',
    ],
    scores: [5, 2, 1, 4, 3],
    explanation:
      'Opsi A (poin 5) menghentikan penyebaran ajakan melanggar hukum melalui jalur resmi tanpa memicu keributan.',
  },
  {
    id: 'p3-tkp-40',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Rekan Anda mulai mengisolasi diri, sering mengakses konten kekerasan ekstrem di jam istirahat, dan berubah sikap terhadap rekan berbeda keyakinan. Sikap Anda adalah...',
    options: [
      'Mengucilkannya dari tim agar tidak memengaruhi pegawai lain.',
      'Menyebarkan kecurigaan tentang rekan tersebut ke seluruh kantor.',
      'Diam saja karena keyakinan pribadi bukan urusan kantor, selama rekan tersebut masih menyelesaikan tugas-tugas yang menjadi tanggung jawabnya.',
      'Mendekatinya empatik, mengajak berdiskusi, dan menyampaikan kekhawatiran melalui jalur pembinaan bila ada indikasi membahayakan.',
      'Mengajaknya mengikuti kegiatan positif bersama tim.',
    ],
    scores: [2, 1, 3, 5, 4],
    explanation:
      'Opsi D (poin 5) peduli dan waspada tanpa menghakimi, serta memakai jalur pembinaan yang tepat.',
  },
  {
    id: 'p3-tkp-41',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Warga meminta kantor memasang spanduk yang menolak keberadaan rumah ibadah kelompok minoritas di lingkungannya. Sikap Anda adalah...',
    options: [
      'Memasang spanduk tersebut karena merupakan aspirasi warga.',
      'Menolak permintaan itu dan menjelaskan setiap warga berhak beribadah serta menyampaikan aspirasi melalui musyawarah yang menghormati hukum.',
      'Meminta warga memasang spanduknya sendiri di luar kantor.',
      'Menerima surat permintaan warga untuk diteruskan ke atasan.',
      'Menolak memasang spanduk bernada penolakan terhadap kelompok tertentu karena kantor harus melayani seluruh warga tanpa membedakan latar belakangnya.',
    ],
    scores: [1, 5, 2, 3, 4],
    explanation:
      'Opsi B (poin 5) melindungi hak beribadah dan mengarahkan aspirasi ke jalur yang sah.',
  },
  {
    id: 'p3-tkp-42',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Dalam diskusi internal, seorang pegawai menyatakan kelompok tertentu tidak pantas menjadi ASN karena asal-usulnya. Sikap Anda adalah...',
    options: [
      'Diam saja agar diskusi tidak menjadi panjang dan agenda internal berikutnya dapat segera dibahas oleh seluruh peserta yang hadir.',
      'Menegaskan ASN dinilai dari kompetensi dan integritas, bukan asal-usul, serta mengajak diskusi kembali ke substansi.',
      'Setuju diam-diam karena merasa kelompok tersebut memang berbeda.',
      'Mengalihkan topik pembicaraan ke agenda berikutnya.',
      'Menertawakan pernyataan tersebut bersama peserta lain.',
    ],
    scores: [3, 5, 1, 4, 2],
    explanation:
      'Opsi B (poin 5) menolak diskriminasi secara tegas dan menjaga diskusi tetap profesional.',
  },
  {
    id: 'p3-tkp-43',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Anda menerima pesan berantai yang mengklaim bencana alam adalah hukuman bagi daerah yang dihuni kelompok tertentu dan mengajak memboikot bantuan untuk mereka. Sikap Anda adalah...',
    options: [
      'Meneruskan pesan tersebut agar warga lebih waspada.',
      'Menghapus pesan itu dari ponsel Anda saja.',
      'Tidak meneruskan, memeriksa kebenaran informasi, menyampaikan klarifikasi resmi, dan melaporkan ajakan boikot bantuan melalui kanal tersedia.',
      'Membalas pesan tersebut dengan bantahan singkat di grup, tanpa memeriksa sumber resmi atau melaporkan ajakan boikot bantuan yang terkandung di dalamnya.',
      'Membiarkan pesan beredar karena bukan Anda yang membuatnya.',
    ],
    scores: [1, 3, 5, 4, 2],
    explanation:
      'Opsi C (poin 5) memutus rantai hoaks diskriminatif dan mengarahkan pada informasi resmi.',
  },
  {
    id: 'p3-tkp-44',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Seorang tokoh masyarakat menawarkan bantuan dana kegiatan kantor asalkan penerima manfaat dipilih dari kelompoknya saja. Sikap Anda adalah...',
    options: [
      'Menerima dana tersebut dan mengikuti syarat pemberi bantuan.',
      'Menolak dana tersebut tanpa menjelaskan kriteria penerima manfaat program, karena khawatir penjelasan panjang justru menimbulkan perdebatan dengan tokoh masyarakat itu.',
      'Menerima dana tetapi diam-diam membagikannya ke semua kelompok.',
      'Menjelaskan penerima manfaat ditentukan kriteria kebutuhan objektif; bantuan hanya diterima tanpa syarat diskriminatif dan melalui prosedur resmi.',
      'Menolak syarat pemilihan penerima manfaat berdasarkan kelompok.',
    ],
    scores: [1, 3, 2, 5, 4],
    explanation: 'Opsi D (poin 5) menjaga keadilan program dan integritas pengelolaan bantuan.',
  },
  {
    id: 'p3-tkp-45',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Pada peringatan hari besar nasional, seorang pegawai menolak berdiri saat lagu kebangsaan dan mengajak pegawai lain duduk sebagai protes terhadap negara. Sikap Anda adalah...',
    options: [
      'Ikut duduk agar tidak dianggap tidak solider dengan rekan.',
      'Memarahi pegawai tersebut di depan seluruh peserta upacara.',
      'Tetap mengikuti upacara khidmat, lalu mengajak rekan berdiskusi dan menyampaikan persoalan pembinaan kepada atasan bila ajakan berulang.',
      'Diam saja dan berpura-pura tidak melihat kejadian tersebut, karena khawatir teguran di tengah upacara justru mengganggu kekhidmatan acara.',
      'Tetap berdiri mengikuti upacara sampai selesai.',
    ],
    scores: [1, 2, 5, 3, 4],
    explanation:
      'Opsi C (poin 5) menunjukkan sikap kebangsaan dan menangani ajakan penolakan secara bijak.',
  },
];
