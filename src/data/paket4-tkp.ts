// Paket 4 TKP — 45 soal orisinal (agent-authored, swarm 2026-12-29).
// Komposisi: Pelayanan Publik 8, Jejaring Kerja 8, Sosial Budaya 7,
// Adaptasi TIK 8, Profesionalisme 7, Anti-Radikalisme 7.
import type { Question } from '../types';

export const PAKET4_TKP: Question[] = [
  {
    id: 'p4-tkp-1',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Papan petunjuk di kantor Anda membingungkan sehingga banyak warga salah loket dan harus mengantre ulang. Anda yang bertugas di meja informasi melihat kejadian ini berulang setiap hari. Sikap Anda adalah...',
    options: [
      'Mengantar warga ke loket yang benar, mencatat titik kebingungan yang paling sering terjadi, dan mengusulkan perbaikan papan petunjuk kepada atasan.',
      'Meminta petugas keamanan menyaring warga di pintu dan mengarahkan mereka, sementara Anda tetap fokus menyelesaikan berkas yang menumpuk di meja Anda.',
      'Menjelaskan arah loket dengan sabar setiap kali ada warga yang bertanya, karena mengganti papan petunjuk adalah urusan bagian umum dan bukan kewenangan Anda.',
      'Membiarkan warga mencari sendiri loketnya agar mereka belajar membaca petunjuk, sebab antrean ulang adalah konsekuensi dari kurang teliti membaca.',
      'Memasang kertas tulisan tangan seadanya di dinding dekat pintu masuk agar warga membaca sendiri arah loket yang mereka tuju sebelum masuk antrean.',
    ],
    scores: [5, 2, 3, 1, 4],
    explanation:
      'Opsi A (poin 5) menolong warga saat itu juga sekaligus mengusulkan perbaikan akar masalah berdasarkan catatan kejadian nyata.',
  },
  {
    id: 'p4-tkp-2',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang ibu menangis di loket karena bantuan sosialnya berhenti, padahal ia merasa masih memenuhi syarat. Sistem menunjukkan datanya tidak lagi aktif, tetapi ia membawa surat keterangan dari kelurahan. Sikap Anda adalah...',
    options: [
      'Menjanjikan bantuan akan cair bulan depan agar ibu tersebut tenang dan segera meninggalkan loket, meskipun Anda belum tahu kepastiannya.',
      'Menenangkan ibu tersebut, memeriksa riwayat datanya, menjelaskan kemungkinan penyebab, dan membantu mengajukan sanggahan resmi beserta surat kelurahannya.',
      'Menjelaskan bahwa keputusan sistem tidak dapat diubah petugas loket dan menyarankan ibu tersebut pulang menunggu pemutakhiran data periode berikutnya yang dijadwalkan oleh dinas terkait.',
      'Meminta ibu tersebut berhenti menangis agar tidak mengganggu pengantre lain, lalu memanggil nomor antrean berikutnya sesuai urutan yang berlaku.',
      'Mencatat keluhannya di buku pengaduan dan memberinya nomor telepon unit terkait agar ia dapat menanyakan sendiri tindak lanjutnya dari rumah.',
    ],
    scores: [2, 5, 3, 1, 4],
    explanation:
      'Opsi B (poin 5) empatik, memeriksa fakta, dan membuka jalur sanggahan resmi tanpa memberi janji yang belum pasti.',
  },
  {
    id: 'p4-tkp-3',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Ruang tunggu penuh dan kursi prioritas sudah terisi. Seorang ibu hamil dan seorang lansia dengan tongkat datang bersamaan, sementara beberapa pengantre muda duduk sambil bermain ponsel. Sikap Anda adalah...',
    options: [
      'Mengarahkan keduanya menunggu di luar ruangan agar ruang tunggu tidak semakin sesak dan antrean di dalam tetap berjalan tertib seperti biasa.',
      'Mengumumkan lewat pengeras suara bahwa kursi prioritas hanya untuk yang membutuhkan, lalu berharap ada pengantre yang sukarela memberikan kursinya.',
      'Menyapa keduanya, menawarkan kursi prioritas dengan meminta pengantre muda bergeser secara sopan, dan memastikan keduanya duduk dengan aman.',
      'Memberikan kursi Anda sendiri kepada salah satu dari mereka, lalu kembali bekerja dan membiarkan pengantre lain tetap duduk seperti semula.',
      'Meminta keduanya berdiri menunggu karena kursi prioritas sudah penuh dan aturan antrean kursi berlaku siapa cepat dia dapat tanpa kecuali.',
    ],
    scores: [1, 3, 5, 4, 2],
    explanation:
      'Opsi C (poin 5) memastikan kedua warga rentan mendapat tempat duduk melalui permintaan sopan, bukan sekadar pengumuman.',
  },
  {
    id: 'p4-tkp-4',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang pemohon yang permohonannya ditolak merekam Anda dengan ponsel sambil berbicara keras menuduh petugas tidak adil. Pengantre lain mulai memperhatikan. Sikap Anda adalah...',
    options: [
      'Meminta pemohon menghapus rekaman saat itu juga dan mengancam menghentikan layanan apabila ia terus merekam petugas yang sedang bekerja.',
      'Memanggil petugas keamanan untuk mengeluarkan pemohon dari ruangan karena perilakunya dianggap mengganggu ketertiban dan kenyamanan pengantre lain.',
      'Diam saja dan melanjutkan pekerjaan berikutnya, karena menanggapi pemohon yang emosi hanya akan memperpanjang keributan di ruang layanan.',
      'Tetap tenang, mengajaknya ke ruang konsultasi, menjelaskan dasar penolakan dan jalur keberatan resmi yang dapat ia tempuh.',
      'Menjelaskan alasan penolakan secara singkat di depan pengantre lain agar semua orang tahu bahwa keputusan petugas sudah sesuai aturan yang berlaku.',
    ],
    scores: [2, 1, 3, 5, 4],
    explanation:
      'Opsi D (poin 5) meredakan situasi, menjaga privasi pemohon, dan tetap memberi penjelasan serta jalur keberatan resmi.',
  },
  {
    id: 'p4-tkp-5',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Jadwal layanan berubah karena kegiatan mendadak, tetapi pengumuman hanya dipasang di papan kantor. Warga dari desa jauh sudah terlanjur datang dan kecewa. Sikap Anda adalah...',
    options: [
      'Mencatat nama warga yang datang, meminta maaf, dan berjanji akan menghubungi mereka secara pribadi apabila ada perubahan jadwal berikutnya.',
      'Meminta warga kembali besok pagi-pagi sekali agar mendapat nomor antrean pertama sebagai bentuk kompensasi atas perjalanan yang sia-sia hari ini.',
      'Menjelaskan bahwa pengumuman sudah dipasang sesuai prosedur, sehingga warga yang datang seharusnya memeriksa papan pengumuman terlebih dahulu sebelum berangkat.',
      'Menawarkan agar berkas mereka dititipkan kepada petugas keamanan untuk diproses besok tanpa perlu datang lagi, meskipun belum ada prosedur penitipan resmi.',
      'Meminta maaf, melayani kebutuhan mendesak mereka sebisa mungkin, mencatat kontaknya, dan mengusulkan pengumuman perubahan lewat kanal daring resmi.',
    ],
    scores: [4, 3, 2, 1, 5],
    explanation:
      'Opsi E (poin 5) mengakui kekurangan komunikasi, membantu warga yang sudah datang, dan memperbaiki kanal pengumuman ke depan.',
  },
  {
    id: 'p4-tkp-6',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang warga tiga kali gagal mengunggah dokumen karena format berkasnya ditolak sistem, dan ia tidak memahami notifikasi kesalahan yang muncul. Ia mulai putus asa. Sikap Anda adalah...',
    options: [
      'Memandu warga mengubah format berkasnya langkah demi langkah sampai unggahan berhasil, lalu menunjukkan cara membaca notifikasi kesalahan.',
      'Meminta warga mencetak dokumennya dan menyerahkan secara manual, walaupun layanan tersebut sebenarnya hanya menerima pengajuan melalui sistem daring.',
      'Menyarankan warga memakai jasa warung internet di seberang kantor yang biasa membantu pengunggahan dokumen untuk keperluan administrasi warga.',
      'Mengunggahkan dokumen memakai akun dan perangkat Anda agar cepat selesai, karena warga sudah tiga kali gagal dan antrean di belakangnya panjang.',
      'Menjelaskan bahwa sistem memang hanya menerima format tertentu dan warga harus menyesuaikan berkasnya sendiri sebelum mencoba mengunggah kembali dari rumah.',
    ],
    scores: [5, 4, 3, 1, 2],
    explanation:
      'Opsi A (poin 5) menyelesaikan masalah sekaligus membekali warga kemampuan mandiri, tanpa mengambil alih akun atau melanggar prosedur.',
  },
  {
    id: 'p4-tkp-7',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Di luar kantor, seorang calo menawarkan jasa mempercepat pengurusan dokumen kepada pengantre dengan imbalan uang. Beberapa warga tampak tertarik. Sikap Anda adalah...',
    options: [
      'Menyarankan warga yang terburu-buru memakai jasa calo tersebut asalkan mereka sendiri yang menanggung risikonya apabila dokumennya bermasalah.',
      'Mengingatkan warga bahwa layanan resmi gratis dan berstandar waktu jelas, serta melaporkan keberadaan calo kepada atasan dan petugas keamanan.',
      'Menegur calo tersebut secara langsung di depan warga dan memintanya pergi, tanpa melibatkan atasan atau petugas keamanan kantor Anda.',
      'Memasang pengumuman besar di ruang tunggu bahwa kantor tidak bekerja sama dengan calo, lalu melanjutkan pelayanan seperti biasa tanpa laporan lanjutan.',
      'Membiarkan saja karena calo berada di luar pagar kantor sehingga bukan lagi wilayah tanggung jawab petugas layanan di dalam gedung.',
    ],
    scores: [1, 5, 4, 3, 2],
    explanation:
      'Opsi B (poin 5) melindungi warga dengan informasi resmi dan menindaklanjuti lewat atasan serta keamanan, bukan konfrontasi sendiri.',
  },
  {
    id: 'p4-tkp-8',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Saat Anda menawarkan survei kepuasan, seorang warga menolak karena takut kritiknya membuat layanan berikutnya dipersulit. Sikap Anda adalah...',
    options: [
      'Mengisikan survei atas nama warga tersebut dengan penilaian positif berdasarkan kesan Anda bahwa ia sebenarnya puas dengan pelayanan hari ini.',
      'Melewatkan warga tersebut tanpa memaksa, lalu menawarkan survei kepada pengantre berikutnya sesuai urutan agar sampel tetap wajar.',
      'Menjelaskan survei bersifat anonim dan tidak memengaruhi layanan, menawarkan pengisian mandiri, dan menghormati keputusannya bila tetap menolak.',
      'Memaksa warga mengisi survei karena target responden unit Anda bulan ini belum tercapai dan atasan meminta jumlah pengisi ditingkatkan sesuai target yang ditetapkan pimpinan unit Anda.',
      'Mengatakan bahwa penolakan akan dicatat, sehingga sebaiknya ia mengisi dengan penilaian baik agar urusannya ke depan tetap lancar.',
    ],
    scores: [3, 4, 5, 2, 1],
    explanation:
      'Opsi C (poin 5) jujur soal anonimitas, tidak memaksa, dan menjaga integritas data kepuasan layanan.',
  },
  {
    id: 'p4-tkp-9',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Data jumlah penerima program dari dinas mitra berbeda jauh dengan data unit Anda, padahal akan dipakai dalam laporan bersama besok. Sikap Anda adalah...',
    options: [
      'Memakai data unit Anda saja karena Anda lebih percaya pada pendataan tim sendiri dibandingkan data yang dikirimkan oleh dinas mitra.',
      'Mengirimkan kedua versi data kepada pimpinan dan membiarkan pimpinan memilih angka mana yang akan dipakai dalam laporan bersama tersebut.',
      'Menunda laporan sampai dinas mitra mengakui datanya keliru, karena laporan bersama tidak boleh terbit dengan angka yang masih diperdebatkan.',
      'Menghubungi mitra untuk menyandingkan sumber dan tanggal data, menyepakati angka yang valid, dan mencatat perbedaan yang belum terjelaskan.',
      'Merata-ratakan kedua angka agar terlihat kompromi dan laporan dapat selesai tepat waktu tanpa perlu perdebatan panjang dengan dinas mitra.',
    ],
    scores: [2, 4, 3, 5, 1],
    explanation:
      'Opsi D (poin 5) menyelesaikan perbedaan lewat penelusuran sumber data bersama, bukan memilih sepihak atau mengarang angka tengah.',
  },
  {
    id: 'p4-tkp-10',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Email resmi Anda ke unit lain tidak dibalas selama seminggu, padahal persetujuan mereka dibutuhkan sebelum tenggat program. Sikap Anda adalah...',
    options: [
      'Mengerjakan bagian mereka sendiri tanpa persetujuan resmi, karena tenggat program lebih penting daripada prosedur koordinasi antarunit.',
      'Mengirim ulang email yang sama setiap hari dengan huruf kapital pada subjek agar unit tersebut merasa terdesak untuk segera membalas.',
      'Mengeluhkan unit tersebut di grup percakapan kantor agar rekan lain tahu siapa yang menyebabkan program berpotensi terlambat.',
      'Menunggu saja sampai mereka membalas, sebab mengirim pengingat dianggap tidak sopan dan dapat merusak hubungan baik antarunit kerja.',
      'Mengirim pengingat sopan berisi ringkasan kebutuhan dan tenggat, menelepon kontaknya, dan menyiapkan eskalasi ke atasan bila tetap buntu.',
    ],
    scores: [3, 2, 1, 4, 5],
    explanation:
      'Opsi E (poin 5) proaktif mengejar persetujuan lewat kanal resmi dengan eskalasi terukur, tanpa melanggar kewenangan unit lain.',
  },
  {
    id: 'p4-tkp-11',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Ruang rapat bersama dipesan dua unit pada jam yang sama karena kesalahan pencatatan. Rapat unit Anda dihadiri tamu dari luar kota yang sudah tiba. Sikap Anda adalah...',
    options: [
      'Berdiskusi dengan unit lain mencari ruang pengganti atau tukar jadwal, memastikan tamu luar kota tetap terlayani dengan baik.',
      'Mempertahankan ruang rapat karena tamu Anda sudah datang, dan meminta unit lain mencari tempat lain tanpa menawarkan bantuan apa pun.',
      'Membatalkan rapat unit Anda dan meminta tamu luar kota pulang, karena menghindari konflik antarunit lebih penting daripada agenda yang sudah disusun.',
      'Meminta bagian umum memutuskan siapa yang berhak memakai ruangan, sementara kedua unit dan tamu menunggu di lorong tanpa kepastian.',
      'Mengalah dan memindahkan rapat unit Anda ke kantin kantor, walaupun pembahasan bersifat sensitif dan tamu luar kota merasa tidak nyaman.',
    ],
    scores: [5, 4, 1, 2, 3],
    explanation:
      'Opsi A (poin 5) menyelesaikan bentrok lewat negosiasi dan solusi ruang pengganti tanpa mengorbankan tamu maupun unit lain.',
  },
  {
    id: 'p4-tkp-12',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Seorang peserta magang lintas unit sering bertanya hal dasar kepada Anda karena mentor resminya di unit asal jarang hadir. Pekerjaan Anda sendiri sedang padat. Sikap Anda adalah...',
    options: [
      'Memintanya mengumpulkan semua pertanyaan dan baru akan Anda jawab pada akhir minggu apabila pekerjaan utama Anda sudah selesai dikerjakan.',
      'Membantu menjawab pertanyaan mendesak, mengarahkannya ke panduan tertulis, dan menyampaikan kebutuhan pendampingan ini kepada koordinator magang.',
      'Mengabaikan pertanyaannya agar ia belajar mandiri, sebab peserta magang seharusnya sudah dibekali pengetahuan dasar dari kampus asalnya.',
      'Menjawab seperlunya dengan singkat dan menyuruhnya bertanya kepada mentor resminya saja agar batas tanggung jawab antarunit tetap jelas.',
      'Mengambil alih seluruh pendampingan magang tersebut secara permanen, termasuk menilai kinerjanya, karena mentor resminya dianggap tidak peduli.',
    ],
    scores: [3, 5, 1, 4, 2],
    explanation:
      'Opsi B (poin 5) membantu secara proporsional dan meneruskan masalah pendampingan ke koordinator, bukan mengambil alih atau mengabaikan.',
  },
  {
    id: 'p4-tkp-13',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Perusahaan mitra CSR menawarkan bantuan peralatan untuk program Anda, tetapi meminta daftar nama dan nomor telepon seluruh peserta program sebagai syarat. Sikap Anda adalah...',
    options: [
      'Meminta peserta menandatangani persetujuan di tempat saat kegiatan berlangsung agar data mereka dapat segera diserahkan kepada perusahaan mitra.',
      'Menerima bantuan dan menyerahkan daftar peserta, karena perusahaan mitra berhak mengetahui siapa saja penerima manfaat dari bantuannya.',
      'Menjelaskan data pribadi tidak dapat dibagikan, menawarkan laporan agregat dan dokumentasi kegiatan, dan meneruskan tawaran ke atasan untuk diputuskan.',
      'Memberikan daftar nama peserta saja tanpa nomor telepon sebagai jalan tengah, karena nama dianggap bukan data yang bersifat sensitif.',
      'Menolak seluruh bantuan perusahaan tersebut dan memutuskan kerja sama, karena permintaan data peserta dianggap sebagai niat yang mencurigakan dan berpotensi melanggar ketentuan perlindungan data pribadi.',
    ],
    scores: [4, 1, 5, 2, 3],
    explanation:
      'Opsi C (poin 5) menjaga data pribadi, menawarkan alternatif laporan yang sah, dan melibatkan atasan dalam keputusan kerja sama.',
  },
  {
    id: 'p4-tkp-14',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Tim gabungan Anda tersebar di tiga zona waktu dan rapat daring selalu dijadwalkan pada jam yang memberatkan anggota di wilayah timur. Sikap Anda sebagai koordinator adalah...',
    options: [
      'Mempertahankan jadwal yang sama karena mayoritas anggota berada di zona waktu Anda dan perubahan jadwal akan membingungkan semua orang.',
      'Membagi tim menjadi dua kelompok rapat terpisah menurut zona waktu, lalu Anda menyampaikan hasil masing-masing kelompok secara lisan kepada kelompok lainnya.',
      'Meminta anggota wilayah timur menyesuaikan diri karena mereka jumlahnya paling sedikit dan program ini dipimpin dari kantor pusat Anda.',
      'Mengatur jadwal bergilir yang adil, menyediakan rekaman dan notulen, serta membuka masukan tertulis sebelum keputusan diambil.',
      'Mengusulkan rapat diganti seluruhnya dengan pesan tertulis, walaupun beberapa keputusan penting membutuhkan diskusi langsung antaranggota tim.',
    ],
    scores: [3, 2, 1, 5, 4],
    explanation:
      'Opsi D (poin 5) adil terhadap semua zona waktu dan memastikan anggota yang berhalangan tetap dapat memberi masukan.',
  },
  {
    id: 'p4-tkp-15',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Atasan unit Anda dan atasan unit mitra memberi instruksi yang bertentangan mengenai urutan pengerjaan proyek bersama. Anda berada di tengah. Sikap Anda adalah...',
    options: [
      'Mengikuti instruksi atasan Anda sendiri saja, karena loyalitas kepada pimpinan langsung adalah kewajiban utama seorang pegawai negeri sipil.',
      'Diam dan menunda pekerjaan sampai salah satu atasan menyadari pertentangan tersebut dan mengubah instruksinya dengan sendirinya.',
      'Meminta rekan setim memilih instruksi mana yang akan diikuti bersama, karena keputusan kelompok terasa lebih aman daripada keputusan pribadi.',
      'Mengerjakan kedua versi urutan sekaligus agar kedua atasan merasa instruksinya dipatuhi, walaupun hasilnya tidak efisien dan membingungkan tim.',
      'Memaparkan pertentangan instruksi beserta dampaknya kepada kedua atasan dan meminta keputusan bersama yang terdokumentasi.',
    ],
    scores: [4, 1, 3, 2, 5],
    explanation:
      'Opsi E (poin 5) mengangkat konflik instruksi secara terbuka kepada pemilik keputusan, bukan memilih diam-diam atau menunda.',
  },
  {
    id: 'p4-tkp-16',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Rilis keberhasilan program bersama hanya menyebut instansi Anda, padahal mitra komunitas kecil berperan besar di lapangan. Anda yang menyusun draf rilis berikutnya. Sikap Anda adalah...',
    options: [
      'Menyebut kontribusi mitra secara spesifik dalam rilis dan mengonfirmasi kutipan mereka sebelum diterbitkan ke publik.',
      'Menghapus semua penyebutan pihak mana pun dari rilis agar tidak ada yang merasa dirugikan oleh pembagian kredit keberhasilan program.',
      'Meminta mitra membuat rilis mereka sendiri apabila ingin dikenal publik, karena setiap pihak berhak mempromosikan perannya masing-masing.',
      'Membiarkan format rilis seperti sebelumnya karena instansi pemerintah memang harus menjadi wajah utama setiap program yang dibiayai negara.',
      'Menambahkan nama mitra di bagian akhir rilis sebagai ucapan terima kasih umum tanpa menjelaskan peran mereka secara rinci kepada publik.',
    ],
    scores: [5, 1, 3, 2, 4],
    explanation:
      'Opsi A (poin 5) memberi pengakuan yang adil dan spesifik kepada mitra serta memverifikasi kutipan sebelum publikasi.',
  },
  {
    id: 'p4-tkp-17',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Nama seorang rekan baru sulit diucapkan oleh kebanyakan pegawai, sehingga mereka menyingkatnya seenaknya dan ia terlihat tidak nyaman. Sikap Anda adalah...',
    options: [
      'Memanggilnya dengan sebutan umum seperti Mas atau Mbak saja agar Anda tidak salah mengucapkan nama lengkapnya di depan orang lain.',
      'Ikut memakai singkatan tersebut karena lebih praktis dan rekan baru lama-lama akan terbiasa dipanggil dengan nama singkat itu.',
      'Mengusulkan ia memakai nama panggilan yang lebih mudah diucapkan agar komunikasi di kantor berjalan lebih cepat dan tidak canggung.',
      'Menertawakan kesulitan pengucapan tersebut bersama rekan lain agar suasana kantor terasa akrab dan rekan baru tidak merasa kaku.',
      'Menanyakan cara pengucapan yang benar kepadanya, memakainya secara konsisten, dan mengingatkan rekan lain dengan cara yang ringan.',
    ],
    scores: [4, 3, 2, 1, 5],
    explanation:
      'Opsi E (poin 5) menghormati identitas rekan dengan mempelajari pengucapan namanya dan memberi contoh kepada pegawai lain.',
  },
  {
    id: 'p4-tkp-18',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Seorang warga di ruang tunggu menolak duduk bersebelahan dengan pengantre dari kelompok etnis tertentu dan meminta petugas memindahkan orang tersebut. Sikap Anda adalah...',
    options: [
      'Memindahkan pengantre yang dimaksud ke kursi lain agar suasana ruang tunggu kembali tenang dan tidak terjadi keributan di depan publik.',
      'Menawarkan warga yang keberatan untuk menunggu di luar ruangan sampai nomor antreannya dipanggil oleh petugas loket yang bertugas.',
      'Menjelaskan dengan sopan bahwa semua warga berhak atas layanan dan tempat duduk yang sama, serta menawarkan kursi lain kepadanya bila ia tetap tidak nyaman.',
      'Mengabaikan permintaan tersebut dan berpura-pura tidak mendengar, karena urusan tempat duduk pengantre bukan tanggung jawab petugas layanan yang sedang bertugas di loket pada hari itu.',
      'Memarahi warga tersebut di depan pengantre lain agar ia malu dan tidak mengulangi permintaan yang bersifat diskriminatif itu lagi.',
    ],
    scores: [1, 4, 5, 2, 3],
    explanation:
      'Opsi C (poin 5) menolak diskriminasi dengan tegas namun sopan, tanpa memindahkan pihak yang menjadi sasaran penolakan.',
  },
  {
    id: 'p4-tkp-19',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Menjelang hari besar keagamaan mayoritas, kantor Anda memasang dekorasi besar di area layanan publik, sementara hari besar agama lain tidak pernah ditandai. Seorang warga mempertanyakannya. Sikap Anda adalah...',
    options: [
      'Melepas seluruh dekorasi saat itu juga agar tidak ada warga yang merasa dibedakan oleh tampilan ruang layanan publik kantor Anda.',
      'Menjelaskan bahwa dekorasi mengikuti mayoritas warga setempat, sehingga wajar apabila hari besar lain tidak mendapat perlakuan yang sama di kantor.',
      'Menjawab bahwa warga tersebut terlalu sensitif, sebab dekorasi hari besar hanyalah hiasan musiman yang tidak perlu dipersoalkan secara berlebihan.',
      'Menanggapi dengan terbuka, menyampaikan masukan itu kepada atasan, dan mengusulkan penandaan hari besar yang inklusif dan proporsional.',
      'Meneruskan pertanyaan warga tersebut kepada atasan tanpa menyampaikan pendapat, karena urusan dekorasi kantor bukan kewenangan Anda sebagai petugas.',
    ],
    scores: [3, 2, 1, 5, 4],
    explanation:
      'Opsi D (poin 5) menghargai masukan warga dan mendorong kebijakan ruang publik yang inklusif bagi semua kelompok.',
  },
  {
    id: 'p4-tkp-20',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Seorang pegawai memakai pakaian adat daerah asalnya pada hari yang ditentukan kantor, lalu seorang warga mengejek penampilannya di depan pengantre. Sikap Anda adalah...',
    options: [
      'Meminta pegawai tersebut berganti pakaian biasa agar warga berhenti mengejek dan pelayanan dapat berjalan tanpa gangguan lebih lanjut.',
      'Diam saja karena ejekan ditujukan kepada pegawai lain, dan campur tangan Anda dikhawatirkan justru memperbesar persoalan di ruang publik.',
      'Menegur warga tersebut dengan keras di depan pengantre agar ia jera dan tidak berani mengejek penampilan pegawai pemerintah lagi.',
      'Mengajak pegawai tersebut beristirahat di ruang dalam sampai warga yang mengejek selesai dilayani dan meninggalkan area kantor Anda.',
      'Menenangkan situasi, menegaskan pakaian adat adalah bagian dari keberagaman yang dihormati, dan memastikan pelayanan tetap berjalan tertib.',
    ],
    scores: [2, 3, 4, 1, 5],
    explanation:
      'Opsi E (poin 5) membela martabat pegawai dan nilai keberagaman tanpa memperkeruh suasana ruang layanan.',
  },
  {
    id: 'p4-tkp-21',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Kegiatan gotong royong lingkungan yang Anda koordinasikan bentrok dengan jadwal ibadah sebagian warga. Beberapa warga mengusulkan tetap berjalan seperti rencana. Sikap Anda adalah...',
    options: [
      'Menggeser jam kegiatan atau membagi sesi agar warga dapat beribadah dan tetap ikut, setelah bermusyawarah dengan perwakilan warga.',
      'Membatalkan kegiatan gotong royong bulan ini agar tidak ada pihak yang merasa jadwalnya diabaikan oleh panitia penyelenggara kegiatan.',
      'Meminta warga yang beribadah memilih antara ibadah dan gotong royong, karena keduanya adalah pilihan pribadi yang harus mereka putuskan sendiri.',
      'Mempertahankan jadwal semula karena kegiatan sudah diumumkan jauh hari dan perubahan mendadak akan membingungkan warga yang sudah bersiap.',
      'Membebaskan warga yang beribadah dari kegiatan tanpa mengubah jadwal, walaupun mereka sebenarnya ingin ikut bergotong royong bersama tetangganya.',
    ],
    scores: [5, 2, 1, 3, 4],
    explanation:
      'Opsi A (poin 5) mencari jadwal yang menghormati ibadah sekaligus menjaga partisipasi warga melalui musyawarah.',
  },
  {
    id: 'p4-tkp-22',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Materi sosialisasi program kantor Anda hanya menampilkan gambar warga dari satu kelompok etnis, padahal wilayah layanan Anda sangat beragam. Sikap Anda adalah...',
    options: [
      'Membiarkan materi tersebut karena gambar hanyalah ilustrasi dan yang terpenting adalah isi program yang disampaikan kepada masyarakat luas.',
      'Mengusulkan revisi visual yang mewakili keberagaman warga dan melibatkan perwakilan komunitas dalam peninjauan materi berikutnya.',
      'Mengganti semua gambar manusia dengan gambar gedung dan logo instansi agar tidak ada kelompok yang merasa tidak terwakili dalam materi.',
      'Menambahkan keterangan kecil bahwa gambar hanya ilustrasi, lalu tetap memakai materi yang sama untuk kegiatan sosialisasi berikutnya.',
      'Menarik seluruh materi sosialisasi dan menunda program sampai ada anggaran baru untuk membuat materi yang benar-benar sempurna.',
    ],
    scores: [2, 5, 4, 3, 1],
    explanation:
      'Opsi B (poin 5) memperbaiki representasi secara nyata dan melibatkan komunitas, bukan sekadar memberi keterangan ilustrasi.',
  },
  {
    id: 'p4-tkp-23',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Seorang rekan mengajukan cuti pada hari raya agamanya yang merupakan minoritas di kantor, tetapi atasan ragu mengabulkan karena saat itu sedang musim sibuk. Anda diminta pendapat sebagai rekan setim. Sikap Anda adalah...',
    options: [
      'Menyarankan rekan tersebut menunda perayaan hari rayanya ke akhir pekan agar jadwal kerja tim tidak terganggu pada musim sibuk.',
      'Menolak membantu menutup tugasnya karena cuti hari raya minoritas dianggap tidak sepenting cuti pada hari raya mayoritas pegawai.',
      'Mengatakan bahwa keputusan sepenuhnya hak atasan dan Anda tidak ingin ikut campur dalam urusan cuti pegawai lain di kantor.',
      'Mengusulkan rekan tersebut tetap masuk setengah hari pada hari rayanya sebagai kompromi antara kebutuhan ibadah dan kebutuhan kantor.',
      'Mendukung pengajuan cutinya dan menawarkan penyesuaian pembagian tugas tim agar layanan tetap berjalan selama ia berhari raya.',
    ],
    scores: [2, 1, 3, 4, 5],
    explanation:
      'Opsi E (poin 5) menghormati hak beribadah rekan minoritas sambil menjaga kelangsungan layanan lewat penyesuaian tugas.',
  },
  {
    id: 'p4-tkp-24',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Anda melihat kata sandi aplikasi dinas ditempel pada catatan kecil di monitor rekan yang sedang bertugas di loket terbuka. Sikap Anda adalah...',
    options: [
      'Memotret catatan tersebut sebagai bukti untuk dilaporkan kepada atasan tanpa memberi tahu rekan yang bersangkutan terlebih dahulu.',
      'Menggunakan kata sandi tersebut untuk masuk ke akunnya dan menggantinya dengan kata sandi baru yang menurut Anda lebih aman.',
      'Menegur rekan tersebut di depan pengantre agar ia segera mencabut catatan kata sandi dari monitornya saat itu juga.',
      'Mengingatkan rekan secara pribadi untuk mencabutnya, menyarankan pengelola kata sandi, dan mengusulkan pengingat keamanan berkala bagi petugas loket.',
      'Membiarkan saja karena kata sandi tersebut milik rekan Anda sendiri dan ia yang akan menanggung risiko apabila akunnya disalahgunakan oleh pihak yang tidak bertanggung jawab.',
    ],
    scores: [3, 1, 4, 5, 2],
    explanation:
      'Opsi D (poin 5) mengatasi risiko keamanan secara langsung dan mendidik, tanpa mempermalukan rekan atau mengakses akunnya.',
  },
  {
    id: 'p4-tkp-25',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Anda menemukan USB tanpa label tergeletak di area parkir kantor. Seorang rekan menyarankan mencolokkannya ke komputer loket untuk melihat pemiliknya. Sikap Anda adalah...',
    options: [
      'Membuang USB tersebut ke tempat sampah terdekat agar tidak ada pegawai lain yang tergoda untuk mencolokkannya ke komputer kantor.',
      'Mencolokkannya sebentar saja untuk membuka berkas pertama, karena rasa penasaran dan niat mengembalikan kepada pemiliknya adalah alasan yang baik.',
      'Menyerahkan USB kepada petugas keamanan tanpa mencolokkannya, dan mengingatkan rekan tentang risiko perangkat asing bagi keamanan sistem.',
      'Menyimpan USB tersebut di laci meja Anda sampai ada pegawai yang mengaku kehilangan dan datang menanyakannya kepada Anda secara langsung.',
      'Mencolokkan USB tersebut ke komputer pribadi Anda di rumah agar jaringan kantor tidak terpengaruh apabila isinya ternyata berbahaya.',
    ],
    scores: [3, 1, 5, 4, 2],
    explanation:
      'Opsi C (poin 5) mengikuti prosedur keamanan perangkat asing dan mencegah rekan lain melakukan tindakan berisiko.',
  },
  {
    id: 'p4-tkp-26',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Pembaruan keamanan aplikasi dinas sudah tersedia sebulan, tetapi banyak rekan menunda memasangnya karena takut tampilan berubah dan mengganggu kerja. Sikap Anda adalah...',
    options: [
      'Memasang pembaruan di perangkat Anda, mempelajari perubahannya, lalu membagikan panduan singkat dan menawarkan pendampingan kepada rekan.',
      'Memasang pembaruan di semua komputer rekan sepulang kerja tanpa memberi tahu mereka, demi keamanan sistem kantor secara keseluruhan.',
      'Menyarankan rekan mematikan pengingat pembaruan otomatis agar notifikasi tidak mengganggu konsentrasi saat melayani warga di loket.',
      'Menunda memasang pembaruan sampai atasan memerintahkan secara tertulis, karena risiko keamanan adalah tanggung jawab bagian teknologi informasi.',
      'Memasang pembaruan hanya pada komputer loket yang jarang dipakai agar apabila terjadi masalah, layanan utama tidak ikut terganggu.',
    ],
    scores: [5, 2, 1, 3, 4],
    explanation:
      'Opsi A (poin 5) memberi teladan adopsi teknologi yang aman dan membantu rekan beradaptasi, bukan memaksa diam-diam.',
  },
  {
    id: 'p4-tkp-27',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Untuk mempercepat koordinasi, rekan Anda membuat grup percakapan pribadi berisi foto KTP dan nomor telepon warga yang sedang diproses. Sikap Anda adalah...',
    options: [
      'Melaporkan rekan tersebut langsung ke inspektorat tanpa pernah mengingatkannya, karena pelanggaran data pribadi adalah kesalahan yang sangat serius.',
      'Menolak memakai grup itu, mengingatkan risiko kebocoran data pribadi, dan mengusulkan kanal resmi instansi untuk koordinasi berkas.',
      'Tetap di dalam grup tetapi tidak pernah membuka foto yang dikirim, agar Anda tidak dianggap menolak kerja sama dengan rekan setim.',
      'Meminta admin grup mengganti nama grup menjadi nama yang tidak mencolok agar keberadaan data warga di dalamnya tidak mudah diketahui orang lain.',
      'Ikut bergabung dan memanfaatkan data di grup tersebut karena cara ini terbukti mempercepat penyelesaian berkas warga setiap harinya.',
    ],
    scores: [4, 5, 3, 2, 1],
    explanation:
      'Opsi B (poin 5) menghentikan praktik berisiko dan menyediakan alternatif kanal resmi, dimulai dari pengingat kepada rekan.',
  },
  {
    id: 'p4-tkp-28',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Anda ingin memakai layanan AI publik untuk meringkas notulen rapat internal yang memuat rencana mutasi pegawai yang belum diumumkan. Sikap Anda adalah...',
    options: [
      'Mengunggah notulen lengkap karena layanan AI tersebut menyatakan data pengguna tidak disimpan untuk pelatihan model mereka.',
      'Mengunggah notulen pada malam hari di luar jam kerja agar kemungkinan terpantau oleh sistem pengawasan instansi menjadi lebih kecil.',
      'Tidak mengunggah materi sensitif ke layanan publik; memakai alat resmi instansi atau meringkas sendiri dan berkonsultasi soal pedoman AI.',
      'Meminta rekan lain mengunggahnya memakai akun pribadinya agar apabila terjadi kebocoran, bukan akun Anda yang tercatat sebagai pengunggah.',
      'Menghapus nama pegawai dari notulen sebelum mengunggahnya, lalu menyusun kembali ringkasannya dengan nama yang benar setelah selesai.',
    ],
    scores: [2, 3, 5, 1, 4],
    explanation:
      'Opsi C (poin 5) melindungi informasi kepegawaian yang belum publik dan mendorong kejelasan pedoman penggunaan AI.',
  },
  {
    id: 'p4-tkp-29',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Seorang warga tunanetra menyampaikan bahwa situs layanan instansi Anda tidak terbaca oleh pembaca layar, sehingga ia selalu bergantung pada orang lain. Sikap Anda adalah...',
    options: [
      'Mencatat keluhannya sebagai masukan umum dan berjanji akan menyampaikannya apabila ada rapat evaluasi situs pada akhir tahun nanti.',
      'Menawarkan bantuan mengisikan formulir daring untuknya setiap kali ia membutuhkan layanan, tanpa meneruskan keluhannya kepada pengelola situs.',
      'Menjelaskan bahwa situs tersebut sudah mengikuti standar desain pemerintah dan menyarankan ia meminta bantuan keluarga untuk mengaksesnya.',
      'Berterima kasih atas laporannya, membantu kebutuhannya saat ini, dan meneruskan temuan aksesibilitas itu kepada pengelola situs untuk diperbaiki.',
      'Menyarankan ia datang langsung ke kantor saja karena layanan tatap muka memang lebih cocok untuk penyandang disabilitas seperti dirinya.',
    ],
    scores: [4, 3, 2, 5, 1],
    explanation:
      'Opsi D (poin 5) melayani kebutuhan saat ini sekaligus mendorong perbaikan aksesibilitas digital bagi semua pengguna.',
  },
  {
    id: 'p4-tkp-30',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Layar komputer loket menampilkan peringatan bahwa berkas terenkripsi dan meminta tebusan, sementara antrean warga sedang panjang. Sikap Anda adalah...',
    options: [
      'Membayar tebusan memakai dana pribadi agar layanan segera pulih dan warga tidak menunggu terlalu lama di ruang tunggu kantor.',
      'Memindahkan antrean ke loket lain dan memberi tahu atasan, tetapi membiarkan komputer yang terinfeksi tetap terhubung ke jaringan.',
      'Mematikan komputer dan berharap peringatan tersebut hilang dengan sendirinya saat komputer dinyalakan kembali beberapa jam kemudian.',
      'Tetap melayani warga memakai komputer yang sama karena aplikasi layanan masih terbuka dan terlihat berjalan seperti biasanya.',
      'Memutus jaringan komputer itu, melaporkan insiden ke tim TIK dan atasan, serta mengalihkan layanan ke prosedur cadangan yang aman.',
    ],
    scores: [1, 4, 2, 3, 5],
    explanation:
      'Opsi E (poin 5) adalah respons insiden yang benar: isolasi perangkat, laporkan, dan jaga layanan lewat prosedur cadangan.',
  },
  {
    id: 'p4-tkp-31',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    question:
      'Seorang rekan mengunggah foto kartu identitas pegawai dan swafoto di depan layar berisi data warga ke media sosial pribadinya. Sikap Anda adalah...',
    options: [
      'Mengingatkannya secara pribadi agar menghapus unggahan tersebut dan menjelaskan risiko penyalahgunaan identitas serta data warga yang terlihat.',
      'Ikut mengunggah foto serupa agar terlihat kompak dengan rekan setim dan menunjukkan kebanggaan sebagai pegawai instansi pemerintah.',
      'Melaporkan unggahan tersebut ke platform media sosial agar dihapus, tanpa pernah berbicara langsung dengan rekan yang mengunggahnya.',
      'Mengabaikannya karena media sosial pribadi adalah urusan masing-masing pegawai di luar jam kerja dan di luar kewenangan kantor.',
      'Mengomentari unggahan tersebut dengan candaan agar ia menyadari sendiri bahwa foto yang ia bagikan sebenarnya tidak pantas untuk publik dan dapat membahayakan data warga yang terlihat.',
    ],
    scores: [5, 1, 4, 2, 3],
    explanation:
      'Opsi A (poin 5) menghentikan paparan data dengan cepat melalui pengingat langsung yang edukatif kepada rekan.',
  },
  {
    id: 'p4-tkp-32',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda tidak sengaja mengirim email berisi catatan internal penilaian berkas ke alamat warga pemohon. Email tersebut belum dibalas. Sikap Anda adalah...',
    options: [
      'Menyalahkan sistem email kantor yang dianggap salah memilih alamat tujuan, padahal Anda sendiri yang mengetikkan alamat tersebut.',
      'Segera memberi tahu atasan, mengirim klarifikasi sopan kepada warga, dan mengikuti prosedur penanganan insiden data yang berlaku.',
      'Berharap warga tidak membacanya dan tidak melakukan apa pun, karena mengakui kesalahan hanya akan menimbulkan persoalan baru bagi Anda.',
      'Mengirim email susulan berisi permintaan agar warga menghapus email sebelumnya tanpa menjelaskan isi dan alasan permintaan tersebut.',
      'Meminta rekan yang mengelola server email menarik kembali pesan tersebut diam-diam tanpa mencatat kejadian itu dalam laporan apa pun.',
    ],
    scores: [2, 5, 1, 4, 3],
    explanation:
      'Opsi B (poin 5) mengakui kesalahan secara transparan, memberi klarifikasi, dan mengikuti prosedur insiden yang berlaku.',
  },
  {
    id: 'p4-tkp-33',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Setelah urusannya selesai, seorang warga memberi Anda amplop berisi uang sebagai tanda terima kasih dan bersikeras Anda menerimanya. Sikap Anda adalah...',
    options: [
      'Menerima amplop dan membaginya rata kepada seluruh petugas loket agar tidak ada kecemburuan di antara rekan yang bertugas hari itu.',
      'Menolak amplop dengan sopan dan menyarankan warga menyampaikan terima kasih tertulis melalui kanal resmi, tanpa melaporkan tawaran tersebut.',
      'Menolak dengan sopan sambil menjelaskan layanan adalah tugas dan sudah dibayar negara, lalu melaporkan tawaran tersebut sesuai ketentuan gratifikasi.',
      'Menerima amplop lalu menyumbangkannya ke kotak amal kantor agar uang tersebut bermanfaat dan Anda tidak merasa bersalah menerimanya.',
      'Menerima amplop tersebut karena layanan sudah selesai dan pemberian itu murni tanda terima kasih tanpa kaitan dengan keputusan apa pun.',
    ],
    scores: [1, 4, 5, 3, 2],
    explanation:
      'Opsi C (poin 5) menolak gratifikasi terkait jabatan dan melaporkannya sesuai ketentuan, meski layanan telah selesai.',
  },
  {
    id: 'p4-tkp-34',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Tugas pengarsipan rutin terasa membosankan dan Anda tergoda menyerahkan seluruhnya kepada pegawai magang agar Anda dapat mengerjakan hal yang lebih menarik. Sikap Anda adalah...',
    options: [
      'Meminta atasan memindahkan tugas pengarsipan kepada unit lain dengan alasan kompetensi Anda terlalu tinggi untuk pekerjaan administratif rutin.',
      'Menyelesaikan pengarsipan sendiri dengan teliti pada akhir minggu, tanpa melibatkan pegawai magang atau mengusulkan perbaikan proses.',
      'Menyerahkan seluruh pengarsipan kepada magang karena tugas rutin memang cocok untuk pembelajaran pegawai yang baru bergabung di unit Anda.',
      'Tetap mengerjakan bagian Anda dengan teliti, melibatkan magang sebagai pembelajaran terarah, dan mengusulkan perbaikan cara pengarsipan.',
      'Mengerjakan pengarsipan asal selesai tanpa memeriksa ketepatannya, karena tugas tersebut dianggap tidak berpengaruh pada penilaian kinerja Anda.',
    ],
    scores: [1, 4, 2, 5, 3],
    explanation:
      'Opsi D (poin 5) tetap bertanggung jawab atas tugas rutin sambil membimbing magang dan memperbaiki proses kerja.',
  },
  {
    id: 'p4-tkp-35',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Dalam presentasi di depan publik, atasan Anda menyebutkan angka capaian yang keliru dan Anda memegang data yang benar. Sikap Anda adalah...',
    options: [
      'Mengoreksi atasan secara terbuka saat itu juga dengan suara lantang agar publik tidak menerima informasi yang salah dari instansi Anda.',
      'Menyampaikan koreksi melalui catatan kecil kepada atasan setelah acara selesai agar ia dapat meralatnya pada kesempatan berikutnya.',
      'Membahas kekeliruan atasan tersebut dengan rekan-rekan setelah acara selesai sebagai bahan candaan tentang pimpinan yang kurang teliti.',
      'Diam saja selama presentasi dan membiarkan angka keliru tersebut menjadi bahan pemberitaan media yang hadir meliput acara tersebut.',
      'Menyiapkan data pendukung, menyampaikan koreksi secara santun saat sesi tanya jawab, dan memastikan rilis resmi memuat angka yang benar.',
    ],
    scores: [3, 4, 2, 1, 5],
    explanation:
      'Opsi E (poin 5) menjaga kebenaran informasi publik tanpa mempermalukan atasan, dan memastikan koreksi masuk dokumen resmi.',
  },
  {
    id: 'p4-tkp-36',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Menjelang ujian sertifikasi kompetensi, seorang teman menawarkan bocoran soal yang katanya berasal dari peserta gelombang sebelumnya. Sikap Anda adalah...',
    options: [
      'Menolak bocoran tersebut, belajar dari materi resmi, dan mengingatkan teman tentang risiko sanksi bagi peserta yang memakai bocoran.',
      'Menerima bocoran dan membagikannya kepada rekan setim agar peluang kelulusan unit Anda secara keseluruhan menjadi lebih besar.',
      'Melihat bocoran tersebut sekilas saja untuk gambaran umum, tetapi tetap belajar materi resmi agar tidak merasa sepenuhnya curang.',
      'Melaporkan teman tersebut kepada panitia ujian tanpa pernah mengingatkannya, agar ia jera menawarkan bocoran kepada peserta lain.',
      'Menolak memakai bocoran, tetapi menyimpannya untuk berjaga-jaga apabila materi ujian ternyata jauh lebih sulit dari perkiraan Anda dan waktu belajar yang tersisa sudah sangat terbatas.',
    ],
    scores: [5, 1, 2, 4, 3],
    explanation:
      'Opsi A (poin 5) menolak kecurangan secara utuh dan mengingatkan teman tentang konsekuensinya.',
  },
  {
    id: 'p4-tkp-37',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda diminta memberi masukan penilaian kinerja sahabat dekat Anda di kantor, yang belakangan sering terlambat menyelesaikan tugas. Sikap Anda adalah...',
    options: [
      'Memberi penilaian buruk secara berlebihan agar terlihat objektif di mata atasan, walaupun sebagian keterlambatan bukan kesalahan sahabat Anda.',
      'Memberi masukan jujur berbasis bukti pekerjaan, menyampaikan area perbaikan secara pribadi, dan memisahkan urusan pertemanan dari penilaian.',
      'Menolak memberi masukan dengan alasan hubungan pertemanan, tanpa menawarkan data pekerjaan apa pun yang sebenarnya Anda ketahui dengan baik.',
      'Membicarakan keterlambatan sahabat Anda kepada rekan lain terlebih dahulu untuk memastikan penilaian Anda sejalan dengan pendapat mayoritas tim.',
      'Memberi penilaian sangat baik agar persahabatan tetap terjaga dan sahabat Anda tidak merasa dikhianati oleh orang terdekatnya sendiri.',
    ],
    scores: [1, 5, 4, 3, 2],
    explanation:
      'Opsi B (poin 5) jujur dan berbasis bukti sambil tetap menjaga hubungan baik lewat penyampaian yang pribadi dan membangun.',
  },
  {
    id: 'p4-tkp-38',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda menemukan celah pada prosedur lembur yang memungkinkan pegawai mengklaim jam lembur yang tidak dikerjakan, dan beberapa rekan sudah memanfaatkannya. Sikap Anda adalah...',
    options: [
      'Ikut memanfaatkan celah tersebut sesekali saja, karena rekan lain sudah melakukannya dan Anda merasa dirugikan bila tidak ikut.',
      'Mengingatkan rekan yang memanfaatkan celah tersebut agar lebih berhati-hati supaya tidak ketahuan oleh pemeriksaan internal instansi.',
      'Tidak memanfaatkan celah itu, melaporkan temuan kepada atasan atau unit pengawasan, dan mengusulkan perbaikan prosedur klaim lembur.',
      'Diam saja dan tidak ikut memanfaatkan, tetapi juga tidak melaporkan, demi menjaga hubungan baik dengan rekan-rekan di unit Anda.',
      'Mengingatkan rekan secara pribadi agar berhenti memanfaatkan celah tersebut, tanpa melaporkan temuan atau mengusulkan perbaikan prosedur.',
    ],
    scores: [1, 2, 5, 3, 4],
    explanation:
      'Opsi C (poin 5) menolak keuntungan tidak sah dan mendorong penutupan celah prosedur melalui jalur resmi.',
  },
  {
    id: 'p4-tkp-39',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Beredar pesan berantai yang mengklaim bantuan pemerintah hanya akan diberikan kepada kelompok agama tertentu dan mengajak warga menolak program tersebut. Warga bertanya kepada Anda. Sikap Anda adalah...',
    options: [
      'Meminta warga menghapus pesan tersebut dari ponselnya dan tidak membahasnya lagi, tanpa memberikan penjelasan apa pun tentang program bantuan.',
      'Menjawab bahwa Anda tidak tahu dan menyarankan warga mengikuti saja isi pesan berantai tersebut agar tidak ketinggalan informasi penting.',
      'Menjelaskan secara singkat bahwa bantuan tidak dibatasi kelompok agama tertentu, tanpa menunjukkan sumber resmi atau cara memeriksa informasi.',
      'Menjelaskan kriteria penerima yang sebenarnya, menunjukkan sumber resmi, dan mengajak warga memeriksa informasi sebelum menyebarkannya.',
      'Meneruskan pesan tersebut ke grup keluarga untuk berjaga-jaga, karena informasi bantuan memang sering berubah tanpa pengumuman resmi.',
    ],
    scores: [3, 2, 4, 5, 1],
    explanation:
      'Opsi D (poin 5) meluruskan hoaks dengan fakta kriteria program dan sumber resmi tanpa merendahkan warga yang bertanya.',
  },
  {
    id: 'p4-tkp-40',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Seorang rekan membagikan meme yang mengejek kelompok minoritas di grup percakapan kantor dan beberapa anggota menertawakannya. Sikap Anda adalah...',
    options: [
      'Mengirim meme balasan yang mengejek kelompok rekan tersebut agar ia merasakan sendiri bagaimana rasanya menjadi bahan ejekan.',
      'Keluar dari grup percakapan tersebut tanpa penjelasan, karena Anda tidak ingin terlibat dalam percakapan yang tidak sehat di kantor.',
      'Menyimpan tangkapan layar meme tersebut untuk bahan laporan suatu hari nanti, tanpa melakukan apa pun saat kejadian berlangsung.',
      'Menegur pengirim secara pribadi dan menyampaikan di grup bahwa konten ejekan kelompok tidak pantas di lingkungan kerja pemerintah.',
      'Ikut menertawakan agar tidak dianggap kaku oleh rekan-rekan, karena meme tersebut hanya candaan dan tidak ditujukan kepada pegawai tertentu.',
    ],
    scores: [2, 3, 4, 5, 1],
    explanation:
      'Opsi D (poin 5) menghentikan normalisasi ejekan kelompok di ruang kerja secara tegas namun tetap menjaga hubungan profesional.',
  },
  {
    id: 'p4-tkp-41',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Seorang warga menolak dilayani oleh Anda karena asal daerah Anda dan meminta petugas dari daerahnya sendiri. Sikap Anda adalah...',
    options: [
      'Tetap melayani dengan profesional, menjelaskan semua petugas melayani setara, dan melibatkan atasan bila penolakan berlanjut mengganggu layanan.',
      'Menjelaskan asal daerah Anda secara panjang lebar untuk membuktikan bahwa Anda layak melayani warga dari daerah mana pun juga.',
      'Meminta warga tersebut pulang dan kembali lain hari apabila ia sudah bersedia dilayani oleh petugas yang sedang bertugas.',
      'Memanggil petugas dari daerah warga tersebut agar urusannya cepat selesai dan tidak terjadi keributan di ruang layanan publik yang dapat mengganggu pengantre lain yang sedang menunggu.',
      'Menolak melayani warga tersebut sebagai balasan, karena ia telah menghina asal daerah Anda di depan pengantre yang lain.',
    ],
    scores: [5, 3, 2, 4, 1],
    explanation:
      'Opsi A (poin 5) mempertahankan kesetaraan layanan tanpa mengalah pada diskriminasi asal daerah, dengan eskalasi bila perlu.',
  },
  {
    id: 'p4-tkp-42',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Dalam pelatihan internal, narasumber tamu berulang kali menyisipkan ajakan membenci kelompok tertentu dan peserta mulai gelisah. Anda adalah panitia pendamping. Sikap Anda adalah...',
    options: [
      'Menunggu sampai pelatihan selesai, lalu menyampaikan keberatan Anda hanya kepada sesama panitia tanpa meneruskannya kepada penyelenggara resmi.',
      'Mengingatkan narasumber secara santun untuk kembali ke materi, mencatat kejadian tersebut, dan melaporkannya kepada penyelenggara pelatihan.',
      'Merekam seluruh sesi dan mengunggahnya ke media sosial pribadi agar publik mengetahui isi pelatihan internal instansi Anda hari itu.',
      'Membiarkan narasumber menyelesaikan materinya karena menginterupsi tamu undangan dianggap tidak sopan dalam budaya kerja instansi pemerintah.',
      'Mengajak peserta keluar ruangan bersama-sama sebagai bentuk protes terbuka terhadap materi yang disampaikan narasumber tamu tersebut.',
    ],
    scores: [4, 5, 1, 2, 3],
    explanation:
      'Opsi B (poin 5) menghentikan penyebaran ujaran kebencian di forum resmi dan menindaklanjutinya lewat penyelenggara.',
  },
  {
    id: 'p4-tkp-43',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Grup alumni Anda ramai membahas ajakan memboikot usaha milik kelompok tertentu disertai ancaman kekerasan. Beberapa anggota mengajak Anda ikut menyebarkan ajakan itu. Sikap Anda adalah...',
    options: [
      'Keluar dari grup alumni tersebut agar nama Anda tidak dikaitkan dengan pembahasan yang sedang berlangsung di dalamnya saat ini.',
      'Menyebarkan ajakan tersebut hanya kepada kontak yang Anda kenal baik, karena Anda merasa tidak bertanggung jawab atas isi pesannya.',
      'Menolak ikut, menyampaikan keberatan atas ajakan kekerasan, dan melaporkan konten ancaman tersebut melalui fitur pelaporan platform.',
      'Diam saja di dalam grup dan tidak ikut menyebarkan, walaupun ajakan kekerasan tersebut terus dibahas oleh anggota lainnya.',
      'Ikut berkomentar mendukung boikot tetapi menolak bagian ancaman kekerasannya, agar tetap diterima oleh mayoritas anggota grup alumni.',
    ],
    scores: [4, 2, 5, 3, 1],
    explanation:
      'Opsi C (poin 5) menolak ajakan kekerasan secara aktif dan melaporkan konten ancaman, bukan sekadar diam atau keluar grup.',
  },
  {
    id: 'p4-tkp-44',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Di pagar fasilitas publik yang Anda kelola terpasang spanduk provokatif yang menolak keberadaan kelompok minoritas di lingkungan tersebut. Sikap Anda adalah...',
    options: [
      'Menambah spanduk tandingan berisi pesan yang menyerang balik kelompok pemasang agar mereka merasakan perlakuan yang sama dari warga lain.',
      'Menutupi tulisan spanduk dengan cat seadanya tanpa izin atasan, karena yang terpenting pesan provokatif tersebut tidak lagi terbaca warga yang melintas di sekitar fasilitas publik tersebut setiap hari.',
      'Mencopot spanduk tersebut sendirian pada malam hari agar tidak ada warga yang melihat dan mempertanyakan tindakan Anda keesokan harinya.',
      'Mendokumentasikan spanduk, berkoordinasi dengan atasan dan aparat setempat untuk pencopotan resmi, serta memastikan fasilitas tetap aman bagi semua warga.',
      'Membiarkan spanduk tersebut terpasang karena mencopotnya dapat memancing kemarahan pihak yang memasang dan menimbulkan keributan baru.',
    ],
    scores: [1, 3, 4, 5, 2],
    explanation:
      'Opsi D (poin 5) menangani provokasi lewat koordinasi resmi dan dokumentasi, menjaga fasilitas publik aman untuk semua.',
  },
  {
    id: 'p4-tkp-45',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    question:
      'Pegawai baru di unit Anda bercerita ia ditekan senior untuk mengikuti pertemuan eksklusif yang mengajarkan penolakan terhadap dasar negara. Ia takut menolak. Sikap Anda adalah...',
    options: [
      'Mendengarkan dan menenangkannya, lalu menyarankan ia melapor sendiri tanpa menawarkan pendampingan atau jalur pengaduan yang aman.',
      'Mendengarkan ceritanya, meyakinkan ia berhak menolak, dan membantunya melaporkan tekanan tersebut melalui jalur pengaduan yang aman.',
      'Menemani pegawai baru tersebut menghadiri pertemuan itu untuk melihat sendiri isinya sebelum memutuskan sikap apa yang akan diambil.',
      'Menyarankan ia mengikuti saja pertemuan tersebut agar diterima oleh senior, karena penolakan dapat berdampak buruk pada penilaian kinerjanya.',
      'Mengatakan bahwa urusan keyakinan adalah pilihan pribadi masing-masing pegawai dan Anda tidak ingin ikut campur dalam persoalan tersebut.',
    ],
    scores: [4, 5, 2, 1, 3],
    explanation:
      'Opsi B (poin 5) melindungi pegawai baru dari tekanan paham anti-negara dan membuka jalur pelaporan yang aman baginya.',
  },
];
