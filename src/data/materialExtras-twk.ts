// Pendalaman materi TWK: langkah pengerjaan + contoh soal terbahas.
// Konten orisinal; contoh soal dibuat baru, bukan dari bank soal.
import type { MaterialExtra } from './materialExtras';

export const MATERIAL_EXTRAS_TWK: MaterialExtra[] = [
  {
    materialId: 'twk-nas',
    langkah: [
      'Tandai ketegangan dalam soal: biasanya identitas/kepentingan bangsa berhadapan dengan keterbukaan, kepentingan golongan, atau kenyamanan pribadi.',
      'Catat siapa saja yang terdampak keputusan tokoh, termasuk kelompok kecil yang mudah terlewat.',
      'Coret opsi yang menutup diri secara membabi buta, memaksakan satu identitas, atau merendahkan pihak lain — itu chauvinisme, bukan nasionalisme.',
      'Coret juga opsi yang hanya berupa slogan, seremoni, atau simbol tanpa tindakan yang dirasakan warga.',
      'Pilih opsi yang memberi manfaat konkret bagi kepentingan bersama sambil tetap membuka ruang bagi semua kelompok untuk ikut serta.',
      'Terakhir, cek netralitas ASN: keputusan harus bisa dijelaskan sebagai pelayanan publik, bukan keberpihakan pada kelompok tokoh sendiri.',
    ],
    contoh: {
      soal: `Sebuah kantor pelayanan publik akan mengadakan pekan budaya untuk memperingati hari jadi kota. Panitia mengusulkan hanya tarian dari suku mayoritas yang ditampilkan agar acara "lebih mencerminkan jati diri daerah", padahal kota tersebut dihuni banyak suku pendatang yang sudah lama menetap. Sikap kepala kantor yang paling tepat adalah …
A. Menyetujui usul panitia karena budaya mayoritas memang harus didahulukan.
B. Membatalkan pekan budaya agar tidak menimbulkan perdebatan antarsuku.
C. Mengundang perwakilan berbagai komunitas untuk menampilkan budaya masing-masing dalam satu rangkaian acara bersama.
D. Mengganti seluruh pertunjukan dengan budaya asing agar terkesan modern dan terbuka.
E. Mewajibkan semua pegawai mengenakan pakaian adat suku mayoritas selama acara berlangsung.`,
      pembahasan: `Langkah 1–2: ketegangannya adalah jati diri daerah versus keberagaman warga; yang terdampak bukan hanya suku mayoritas, tetapi juga komunitas pendatang yang ikut membangun kota. Langkah 3: opsi A dan E memaksakan satu identitas, sedangkan D justru menghapus identitas lokal — ketiganya gugur. Langkah 4: opsi B menghindari masalah tanpa memberi manfaat apa pun. Langkah 5–6: opsi C merayakan identitas kota secara konkret dan inklusif, dan kepala kantor tetap netral sebagai pelayan semua warga. Kunci: C.`,
    },
  },
  {
    materialId: 'twk-int',
    langkah: [
      'Kenali bentuk pelanggarannya lebih dulu: hadiah terkait jabatan, benturan kepentingan, pemalsuan dokumen, penyalahgunaan fasilitas, atau perintah atasan yang melanggar aturan.',
      'Tanyakan aturan mainnya: SOP, kode etik, atau ketentuan apa yang mengatur situasi itu? Keputusan harus berpijak pada aturan, bukan pada rasa sungkan.',
      'Pisahkan diri dari kepentingan pribadi — bila urusan menyangkut keluarga, kerabat, atau keuntungan sendiri, alihkan penanganan ke petugas lain.',
      'Tolak bagian yang melanggar secara sopan dan jelas, tanpa ikut menikmati hasilnya dalam bentuk apa pun.',
      'Dokumentasikan kejadian apa adanya (waktu, pihak, bukti) selagi ingatan masih segar.',
      'Sampaikan melalui jalur resmi yang berwenang menangani, bukan diselesaikan diam-diam atau dibocorkan ke pihak luar.',
    ],
    contoh: {
      soal: `Menjelang akhir tahun anggaran, seorang rekan meminta Anda menandatangani berita acara penerimaan 20 unit komputer. Saat Anda periksa, barangnya belum tiba di gudang. Rekan itu berkata, "Tanda tangan saja dulu, barangnya pasti datang minggu depan, yang penting administrasi beres." Sikap Anda yang paling tepat adalah …
A. Menandatangani karena rekan tersebut sudah lama bekerja dan dapat dipercaya.
B. Menandatangani, tetapi menuliskan catatan kecil bahwa barang belum diterima.
C. Menolak menandatangani sebelum barang benar-benar diterima dan diperiksa, lalu mencatat permintaan tersebut dan melaporkannya kepada atasan/pejabat pengelola barang.
D. Menolak dengan marah dan menyebarkan cerita ini ke seluruh pegawai agar rekan itu jera.
E. Meminta rekan itu menandatangani atas nama Anda agar Anda tidak terlibat.`,
      pembahasan: `Langkah 1: ini pemalsuan dokumen penerimaan — berita acara menyatakan barang diterima padahal belum. Langkah 2: aturan pengadaan mewajibkan pemeriksaan fisik sebelum berita acara ditandatangani, jadi rasa percaya pada rekan (A) dan catatan kecil (B) tidak mengubah fakta bahwa dokumennya tidak benar. Langkah 4: penolakan harus jelas, dan E hanya memindahkan pelanggaran ke orang lain. Langkah 5–6: catat kejadiannya dan laporkan lewat jalur resmi; D salah karena mempermalukan di depan umum bukan mekanisme penanganan. Kunci: C.`,
    },
  },
  {
    materialId: 'twk-bela',
    langkah: [
      'Tentukan jenis ancamannya: militer atau non-militer (hoaks dan disinformasi, krisis pangan/energi, serangan siber, lunturnya nilai kebangsaan, dan sejenisnya).',
      'Lihat peran tokoh dalam soal — profesinya, jabatannya, dan kewenangan yang realistis ia miliki.',
      'Saring opsi yang menganggap bela negara hanya urusan tentara, atau yang mengajak bertindak di luar hukum atas nama negara.',
      'Utamakan tindakan yang bisa diverifikasi: memeriksa fakta, memakai data resmi, dan berkoordinasi dengan instansi terkait sebelum bertindak atau menyebarkan informasi.',
      'Pilih kontribusi konkret sesuai peran tokoh yang memperkuat ketahanan masyarakat, bukan sekadar pernyataan semangat.',
    ],
    contoh: {
      soal: `Di grup percakapan pegawai, beredar pesan berantai yang mengklaim stok beras di daerah Anda akan habis dalam tiga hari dan mengajak semua orang memborong beras. Pesan itu tidak mencantumkan sumber resmi. Anda adalah pegawai dinas yang menangani ketahanan pangan. Tindakan yang paling tepat adalah …
A. Meneruskan pesan itu ke keluarga dan tetangga agar mereka tidak kehabisan.
B. Ikut memborong beras lebih dulu sebelum stok benar-benar habis.
C. Memeriksa data stok dan distribusi resmi, berkoordinasi dengan instansi terkait, lalu menyampaikan klarifikasi resmi kepada masyarakat.
D. Mengabaikan pesan tersebut karena urusan pangan bukan tugas pertahanan negara.
E. Menuntut pengirim pesan dihukum berat tanpa memeriksa kebenaran isinya terlebih dahulu.`,
      pembahasan: `Langkah 1: ancamannya non-militer berupa disinformasi yang dapat memicu kepanikan dan kelangkaan buatan. Langkah 2: tokoh adalah pegawai ketahanan pangan, jadi ia punya akses data dan kewenangan klarifikasi. Langkah 3: D keliru karena bela negara bukan hanya urusan militer, dan E melompat ke hukuman tanpa verifikasi. Langkah 4–5: A dan B justru memperparah kepanikan; tindakan yang benar adalah verifikasi data resmi, koordinasi, lalu klarifikasi — kontribusi nyata sesuai profesi. Kunci: C.`,
    },
  },
  {
    materialId: 'twk-konsensus',
    langkah: [
      'Baca kata kunci kasusnya, lalu tentukan dulu payungnya: Pancasila, UUD 1945, NKRI, atau Bhinneka Tunggal Ika.',
      'Bila payungnya Pancasila, petakan nilai yang paling menonjol: Ketuhanan (1), kemanusiaan dan martabat (2), persatuan (3), musyawarah dan perwakilan (4), keadilan sosial dan pemerataan (5).',
      'Bila soalnya menyebut pasal, cocokkan bunyi ketentuannya, bukan sekadar nomor yang terasa akrab.',
      'Waspadai opsi yang menukar nilai yang berdekatan, misalnya martabat manusia (sila ke-2) dengan pemerataan kesejahteraan (sila ke-5).',
      'Untuk kasus kewilayahan, bedakan otonomi daerah dalam negara kesatuan dari gagasan negara federal atau pemisahan diri.',
      'Pilih opsi yang nilainya paling langsung menjawab inti kasus, bukan yang sekadar terdengar patriotik.',
    ],
    contoh: {
      soal: `Warga sebuah kelurahan bermusyawarah untuk menentukan prioritas perbaikan jalan lingkungan. Setiap ketua RT menyampaikan usulan warganya, pendapat yang berbeda didengarkan, dan keputusan diambil berdasarkan mufakat yang mengutamakan kepentingan bersama. Perilaku warga tersebut terutama mencerminkan pengamalan Pancasila sila …
A. Pertama
B. Kedua
C. Ketiga
D. Keempat
E. Kelima`,
      pembahasan: `Langkah 1: payungnya Pancasila, karena soal menanyakan sila. Langkah 2: kata kuncinya adalah bermusyawarah, pendapat didengarkan, dan mufakat — itu ranah sila keempat tentang kerakyatan yang dipimpin hikmat kebijaksanaan dalam permusyawaratan/perwakilan. Langkah 4: jangan tertukar dengan sila kelima (pemerataan hasil pembangunan) hanya karena objeknya perbaikan jalan, atau sila ketiga (persatuan) hanya karena warga rukun; inti perilakunya adalah cara mengambil keputusan. Kunci: D.`,
    },
  },
  {
    materialId: 'twk-bind',
    langkah: [
      'Temukan subjek dan predikatnya. Kalimat yang diawali keterangan panjang sering kehilangan subjek — bila tidak ada yang melakukan tindakan, kalimat itu gugur.',
      'Coret kata yang maknanya sudah terkandung dalam kata lain (pleonasme), lalu baca ulang: bila makna tidak berubah, kata itu memang berlebih.',
      'Periksa kesejajaran bentuk kata dalam rincian atau pasangan penghubung; unsur yang sejajar harus berbentuk sama.',
      'Cek kata baku menurut KBBI dan huruf kapital: nama diri dan jabatan yang diikuti nama orang ditulis kapital, jabatan umum tidak.',
      'Periksa tanda baca, terutama koma sebelum kata penghubung antarklausa dan pemisah rincian.',
      'Baca kalimatnya sekali lagi sebagai orang awam: bila masih bisa ditafsirkan dua cara, kalimat itu belum efektif meski terdengar resmi.',
    ],
    contoh: {
      soal: `Kalimat yang paling efektif adalah …
A. Bagi para pegawai yang belum mengumpulkan laporan, dimohon untuk segera mengumpulkan laporannya.
B. Kepala dinas meminta seluruh pegawai mengumpulkan laporan paling lambat hari Jumat.
C. Laporan itu harus dikumpulkan paling lambat hari Jumat dikarenakan oleh permintaan kepala dinas.
D. Seluruh pegawai sekalian diminta untuk mengumpulkan laporan-laporan mereka masing-masing.
E. Kepala dinas meminta agar supaya laporan dikumpulkan sebelum hari Jumat tiba.`,
      pembahasan: `Langkah 1: opsi A tidak bersubjek jelas — "bagi para pegawai … dimohon" tidak menyebut siapa yang memohon. Langkah 2: D berlebih kata ("sekalian", "laporan-laporan mereka masing-masing") dan E menumpuk penghubung "agar supaya" yang maknanya sama. Langkah 6: C janggal dan berputar ("dikarenakan oleh permintaan") sehingga maksudnya kabur. Opsi B memiliki subjek (kepala dinas), predikat (meminta), dan keterangan waktu yang jelas tanpa kata berlebih. Kunci: B.`,
    },
  },
];
