// Materi belajar per sub-topik: 21 subtopik resmi KepmenPANRB 674/2026
// (5 TWK, 10 TIU, 6 TKP). Konten orisinal, ringkas, berorientasi pola soal.
import type { StudyMaterial } from '../types';

export const STUDY_MATERIALS: StudyMaterial[] = [
  // --- TWK ---
  {
    id: 'twk-nas',
    category: 'TWK',
    subtopic: 'Nasionalisme',
    title: 'Nasionalisme & Identitas Kebangsaan',
    tag: 'HOTS Kasus',
    summary:
      'Mengukur kemampuan mewujudkan kepentingan nasional dengan tetap mempertahankan identitas kebangsaan tanpa sikap chauvinisme.',
    keyPoints: [
      'Utamakan kepentingan umum di atas golongan/pribadi dalam setiap kasus pelayanan ASN.',
      'Bedakan nasionalisme (cinta tanah air konstruktif) vs chauvinisme (merendahkan bangsa lain).',
      'Kuasai tonggak sejarah: Budi Utomo (1908), Sumpah Pemuda (1928), Proklamasi (1945).',
      'Bahasa Indonesia adalah bahasa persatuan; penggunaannya di ruang resmi memperkuat identitas bersama.',
      'Produk dan budaya dalam negeri dipromosikan dengan kualitas, bukan dengan melarang yang asing secara membabi buta.',
    ],
    formula: 'Pola Jawaban: Inklusif + Cinta Produk/Budaya Dalam Negeri + Tidak Diskriminatif.',
    trik: 'Cari opsi yang mengajak semua pihak ikut serta (inklusif) dan memberi manfaat nyata, bukan sekadar slogan atau simbol.',
    jebakan:
      'Opsi chauvinis terdengar patriotik: menolak semua hal asing, mewajibkan satu budaya, atau merendahkan daerah/bangsa lain.',
  },
  {
    id: 'twk-int',
    category: 'TWK',
    subtopic: 'Integritas',
    title: 'Integritas & Antikorupsi',
    tag: 'Bobot Tinggi',
    summary:
      'Keselarasan antara pikiran, perkataan, dan perbuatan sesuai kode etik ASN dan aturan perundang-undangan.',
    keyPoints: [
      '9 Nilai KPK: Jujur, Peduli, Mandiri, Disiplin, Tanggung Jawab, Kerja Keras, Sederhana, Berani, Adil.',
      'Tolak gratifikasi yang terkait jabatan; bila terlanjur diterima, laporkan kepada UPG paling lambat 10 hari kerja atau langsung ke KPK paling lambat 30 hari kerja sejak diterima.',
      'Utamakan mekanisme whistleblowing resmi saat menemukan pelanggaran.',
      'Konflik kepentingan wajib dihindari: jangan menangani urusan keluarga/kerabat sendiri.',
      'Aset dan fasilitas dinas hanya untuk tugas resmi, bukan kepentingan pribadi.',
    ],
    formula: 'Pola Jawaban: Objektif + Transparan + Taat SOP Tanpa Konflik Kepentingan.',
    trik: 'Urutan aman: tolak → catat → laporkan lewat jalur resmi. Opsi yang memuat ketiganya biasanya kunci.',
    jebakan:
      'Opsi "terima dulu, sumbangkan nanti" atau "diam demi menjaga nama baik kantor" — keduanya tetap pelanggaran integritas.',
  },
  {
    id: 'twk-bela',
    category: 'TWK',
    subtopic: 'Bela Negara',
    title: 'Bela Negara Non-Militer',
    tag: 'Pancasila & UUD 45',
    summary:
      'Kesadaran bela negara melalui profesi dan kehidupan sehari-hari: cinta tanah air, sadar berbangsa dan bernegara, setia pada Pancasila, rela berkorban, dan kemampuan awal bela negara.',
    keyPoints: [
      'Bela negara adalah hak dan kewajiban warga negara (Pasal 27 ayat 3 UUD 1945), bukan hanya tugas TNI/Polri.',
      'Nilai dasar bela negara: cinta tanah air, kesadaran berbangsa dan bernegara, setia pada Pancasila, rela berkorban, kemampuan awal bela negara.',
      'Bentuk non-militer: taat hukum, bayar pajak, lawan hoaks pemecah persatuan, jaga ketahanan pangan/energi, berprestasi di profesi.',
      'Komponen cadangan bersifat sukarela dan dilatih; komponen pendukung adalah sumber daya nasional lainnya.',
      'Ancaman non-militer meliputi ideologi, politik, ekonomi, sosial budaya, dan teknologi/informasi.',
    ],
    formula: 'Cek Fokus Kasus: Kontribusi nyata sesuai profesi = bela negara non-militer.',
    trik: 'Pilih opsi berupa tindakan konkret sesuai peran tokoh dalam soal, bukan sekadar pernyataan cinta tanah air.',
    jebakan:
      'Opsi yang menganggap bela negara hanya urusan militer, atau yang mengorbankan hukum/kemanusiaan atas nama negara.',
  },
  {
    id: 'twk-konsensus',
    category: 'TWK',
    subtopic: 'Empat Konsensus Kebangsaan',
    title: 'Empat Konsensus Kebangsaan',
    tag: 'Pancasila & UUD 45',
    summary:
      'Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika sebagai kesepakatan dasar kehidupan berbangsa dan bernegara.',
    keyPoints: [
      'Sila ke-2: kemanusiaan/HAM/adab. Sila ke-5: keadilan sosial/pemerataan ekonomi/fasilitas publik.',
      'Pasal kunci UUD 1945: Pasal 1(2) kedaulatan rakyat, 27 bela negara, 28A–J HAM, 30 Hankam.',
      'Wawasan Nusantara = kesatuan wilayah/ideologi; Ketahanan Nasional = keuletan menghadapi ancaman.',
      'NKRI adalah negara kesatuan: otonomi daerah berjalan dalam bingkai persatuan, bukan federalisme.',
      'Bhinneka Tunggal Ika: perbedaan suku, agama, dan budaya dilindungi dan dilayani setara.',
    ],
    formula:
      'Cek Fokus Kasus: Keadilan personal/martabat = Sila 2 | Pemerataan/kesejahteraan = Sila 5.',
    trik: 'Petakan kata kunci soal ke sila/pasal dulu (musyawarah = sila 4, ibadah = sila 1), baru nilai opsinya.',
    jebakan:
      'Opsi yang menukar sila yang mirip (2 vs 5) atau mengatasnamakan otonomi untuk menolak kebijakan nasional yang sah.',
  },
  {
    id: 'twk-bind',
    category: 'TWK',
    subtopic: 'Bahasa Indonesia',
    title: 'Bahasa Indonesia (EYD V & Kalimat Efektif)',
    tag: 'Ketelitian',
    summary:
      'Keterampilan memahami ide pokok paragraf, ejaan resmi, tanda baca, dan kalimat efektif kedinasan.',
    keyPoints: [
      'Hindari pleonasme: "para hadirin sekalian", "naik ke atas", "banyak-banyak terima kasih".',
      'Periksa kalimat berawalan "Bagi..." atau "Dalam...": pastikan subjek dan predikatnya tetap jelas, bukan sekadar menghindari kata pembuka tersebut.',
      'Gunakan koma sebelum tetapi, melainkan, dan sedangkan yang menghubungkan dua klausa setara; periksa struktur kalimatnya, bukan sekadar keberadaan konjungsinya.',
      'Kata serapan baku mengikuti KBBI/EYD: "analisis", "sistem", "risiko", "jadwal" — bukan bentuk lisan.',
      'Huruf kapital untuk nama diri; nama jabatan ditulis kapital bila diikuti nama orang atau dipakai sebagai nama diri, bukan untuk jabatan umum.',
      'Ide pokok biasanya di kalimat utama; kalimat lain adalah penjelas, contoh, atau rincian.',
    ],
    formula: 'Kalimat Efektif = Minimal S + P + Hemat Kata + Sejajar + Logis.',
    trik: 'Untuk kalimat efektif, coret kata yang maknanya sudah terkandung kata lain; sisa terpendek yang utuh biasanya benar.',
    jebakan:
      'Kalimat panjang terdengar resmi padahal ambigu atau tidak bersubjek; juga kata tidak baku yang terasa akrab di telinga.',
  },
  // --- TIU ---
  {
    id: 'tiu-silogisme',
    category: 'TIU',
    subtopic: 'Silogisme',
    title: 'Silogisme & Penalaran Deduktif',
    tag: 'Logika',
    summary:
      'Menarik kesimpulan yang pasti benar dari dua premis, termasuk modus ponens, modus tollens, dan kuantor semua/sebagian.',
    keyPoints: [
      'Modus ponens: (P → Q, P) ⇒ Q. Modus tollens: (P → Q, ~Q) ⇒ ~P.',
      '"Semua A adalah B" + "Sebagian B adalah C" tidak menjamin hubungan A–C.',
      "Periksa posisi term tengah: 'Semua B adalah A' + 'Sebagian B adalah C' ⇒ 'Sebagian A adalah C'; tetapi 'Semua A adalah B' + 'Sebagian C adalah B' tidak menghasilkan kesimpulan pasti tentang A–C.",
      "Dalam logika kuantor, 'sebagian' berarti sekurang-kurangnya satu; negasinya adalah 'tidak ada'. 'Sebagian' tidak dengan sendirinya berarti 'sebagian tidak'. Negasi 'semua' adalah 'ada yang tidak'.",
      'Kesimpulan hanya boleh memakai term yang ada di premis; jangan tambah informasi baru.',
    ],
    formula: 'Gambar diagram Venn untuk kuantor; rantai implikasi untuk jika–maka.',
    trik: 'Uji opsi dengan contoh penyangkal: jika bisa dibayangkan satu kasus premis benar tapi opsi salah, opsi gugur.',
    jebakan:
      'Membalik implikasi (P → Q dianggap Q → P) dan menganggap "sebagian" berarti "sebagian tidak".',
  },
  {
    id: 'tiu-ind',
    category: 'TIU',
    subtopic: 'Penalaran Induktif',
    title: 'Penalaran Induktif',
    tag: 'Baru 2026',
    isNew: true,
    summary:
      'Menggantikan Analogi Kata. Menarik kecenderungan umum atau kesimpulan logis dari sekumpulan fakta atau data kasus spesifik.',
    keyPoints: [
      'Hindari kesimpulan dengan kata mutlak ("pasti", "selalu", "semua") jika premis hanya data sampel.',
      'Pilih opsi yang menggambarkan korelasi atau kecenderungan yang didukung langsung oleh data.',
      'Jangan menambahkan asumsi di luar teks yang diberikan.',
      'Korelasi bukan sebab-akibat: dua hal naik bersama belum tentu satu menyebabkan yang lain.',
      'Semakin besar dan beragam sampel, semakin kuat generalisasinya.',
    ],
    formula: 'Fakta Khusus (Data 1, 2, 3) → Kecenderungan/Generalisasi Moderat.',
    trik: 'Pilih opsi berbahasa lunak ("cenderung", "berkaitan", "pada umumnya") yang persis sebatas data.',
    jebakan:
      'Opsi sebab-akibat mutlak dan opsi yang memperluas kesimpulan ke populasi yang tidak diteliti.',
  },
  {
    id: 'tiu-analitis',
    category: 'TIU',
    subtopic: 'Penalaran Analitis',
    title: 'Penalaran Analitis (Urutan & Posisi)',
    tag: 'Logika',
    summary:
      'Menyusun urutan, posisi duduk, atau pasangan dari sekumpulan syarat dan batasan yang diberikan.',
    keyPoints: [
      'Tulis semua syarat sebagai simbol singkat sebelum mencoba susunan.',
      'Mulai dari syarat paling mengikat: posisi pasti, pasangan tetap, atau larangan berdampingan.',
      'Untuk soal "yang pasti benar", uji tiap opsi di semua susunan yang sah.',
      'Meja bundar: tetapkan satu orang sebagai patokan untuk memotong rotasi yang sama.',
      "'Tepat di sebelah' berarti langsung berdampingan tanpa selingan; baca redaksi soal untuk membedakannya dari 'di sebelah' yang tidak selalu berarti berdampingan langsung.",
    ],
    formula: 'Syarat pasti → pasangan → larangan → sisa diisi terakhir.',
    trik: 'Buat tabel posisi dan coret kemungkinan; jangan mengandalkan ingatan visual.',
    jebakan:
      'Menganggap satu susunan contoh sebagai satu-satunya susunan, padahal opsi lain juga mungkin.',
  },
  {
    id: 'tiu-berhitung',
    category: 'TIU',
    subtopic: 'Berhitung',
    title: 'Berhitung Cepat',
    tag: 'Cepat & Akurat',
    summary:
      'Operasi bilangan, pecahan, persen, pangkat, dan akar dengan cara pintas yang aman di bawah tekanan waktu.',
    keyPoints: [
      'Hafalkan pecahan–persen umum: 1/8 = 12,5%, 1/6 ≈ 16,67%, 3/8 = 37,5%, 5/6 ≈ 83,33%.',
      'Persen bertingkat dikalikan, bukan dijumlah: naik 20% lalu turun 20% ≠ kembali semula.',
      'FPB untuk membagi rata terbesar; KPK untuk kejadian berulang bersama.',
      'Kuadrat 1–30 dan pangkat dua berurutan mempercepat soal akar dan deret.',
      'Sederhanakan sebelum mengalikan: coret faktor bersama pada pecahan.',
    ],
    formula:
      'Diskon bertingkat: harga × (1 − a) × (1 − b), dengan a dan b dalam bentuk desimal; misalnya diskon 20% ditulis a = 0,20.',
    trik: 'Estimasi dulu untuk mengeliminasi opsi jauh, hitung persis hanya untuk opsi yang berdekatan.',
    jebakan:
      'Menjumlahkan persen dari basis yang berbeda dan salah urutan operasi (kali/bagi sebelum tambah/kurang).',
  },
  {
    id: 'tiu-deret',
    category: 'TIU',
    subtopic: 'Deret Angka',
    title: 'Deret Angka & Huruf',
    tag: 'Pola',
    summary:
      'Menemukan pola selisih, rasio, dua deret berselang, atau pola huruf untuk menentukan suku berikutnya.',
    keyPoints: [
      'Langkah pertama selalu selisih antarsuku; jika belum berpola, cek selisih tingkat dua.',
      'Rasio tetap = deret geometri; selisih tetap = deret aritmetika.',
      'Pola naik-turun teratur sering berarti dua deret berselang (ganjil/genap terpisah).',
      'Kenali bilangan prima, kuadrat, kubik, dan Fibonacci yang menyamar.',
      'Deret huruf: ubah ke nomor urut abjad (A=1 … Z=26), lalu perlakukan seperti deret angka.',
    ],
    formula: 'Selisih → selisih kedua → rasio → pisah ganjil/genap.',
    trik: 'Tulis selisih di bawah deret; pola yang tadinya tersembunyi biasanya langsung terlihat.',
    jebakan:
      'Memaksakan pola rumit padahal deretnya dua pola sederhana berselang, atau lupa pola bisa berbalik arah.',
  },
  {
    id: 'tiu-num',
    category: 'TIU',
    subtopic: 'Perbandingan Kuantitatif',
    title: 'Perbandingan Kuantitatif P–Q–R',
    tag: 'Cepat & Akurat',
    summary:
      'Membandingkan dua atau tiga besaran (P, Q, R) dan menentukan hubungan terbesar, terkecil, atau tidak dapat ditentukan.',
    keyPoints: [
      'Samakan satuan dan bentuk (pecahan/desimal/persen) sebelum membandingkan.',
      'Hati-hati domain variabel tanpa batas: uji nilai 0, 1, pecahan, dan negatif.',
      'Jika hubungan berubah tergantung nilai variabel, jawabannya "tidak dapat ditentukan".',
      'Perbandingan berbalik nilai: Pekerja₁ × Waktu₁ = Pekerja₂ × Waktu₂.',
      'Untuk tiga besaran, urutkan dua yang mudah dulu, baru masukkan yang ketiga.',
    ],
    formula: 'Pecahan Cepat: 1/8 = 12,5% | 1/6 ≈ 16,67% | 1/3 ≈ 33,33% | 3/8 = 37,5%.',
    trik: 'Uji nilai yang diizinkan domain, misalnya x = -2, 0, 1/2, 1, dan 2, untuk membongkar hubungan semu.',
    jebakan:
      'Menganggap x² selalu lebih besar dari x — salah untuk 0 < x < 1; juga lupa tanda negatif membalik pertidaksamaan.',
  },
  {
    id: 'tiu-cerita',
    category: 'TIU',
    subtopic: 'Soal Cerita',
    title: 'Soal Cerita Aritmetika',
    tag: 'Terapan',
    summary:
      'Menerjemahkan cerita sehari-hari — kerja bersama, jarak-kecepatan, campuran, untung-rugi — menjadi persamaan.',
    keyPoints: [
      'Kerja bersama: jumlahkan kecepatan kerja (1/waktu), bukan waktunya.',
      'Berpapasan: kecepatan dijumlah; menyusul: kecepatan dikurang.',
      'Rata-rata gabungan ditimbang jumlah data, bukan rata-rata dari rata-rata.',
      'Untung/rugi persen dihitung dari harga beli, kecuali soal menyebut lain.',
      'Tulis yang diketahui dan ditanya dalam satu baris sebelum menghitung.',
    ],
    formula: 'Waktu bersama = 1 / (1/a + 1/b). Jarak = kecepatan × waktu.',
    trik: 'Pilih variabel untuk besaran yang ditanya; besaran lain nyatakan terhadap variabel itu.',
    jebakan:
      'Menjumlahkan waktu kerja bersama secara langsung dan memakai basis persen yang salah.',
  },
  {
    id: 'tiu-serial',
    category: 'TIU',
    subtopic: 'Serial',
    title: 'Serial Gambar & Simbol',
    tag: 'Figural',
    summary:
      'Menentukan gambar/simbol berikutnya dari pola jumlah elemen, rotasi, arsiran, atau pergantian bentuk.',
    keyPoints: [
      'Hitung elemen dulu: jumlah sisi, titik, garis, atau bangun kecil di tiap gambar.',
      'Perhatikan rotasi dengan sudut tetap dan arah putar yang konsisten.',
      'Arsiran sering bergantian atau berpindah satu langkah tiap gambar.',
      'Dua pola bisa berjalan bersamaan: bentuk berubah, jumlah elemen berubah.',
      'Eliminasi opsi berdasarkan satu ciri pasti sebelum mencocokkan semua ciri.',
    ],
    formula: 'Jumlah → rotasi → arsiran → posisi: uji satu ciri per putaran eliminasi.',
    trik: 'Bandingkan gambar 1–3–5 dan 2–4–6; serial figural sering dua pola berselang.',
    jebakan: 'Fokus pada bentuk besar dan melewatkan elemen kecil yang justru berpola paling rapi.',
  },
  {
    id: 'tiu-analogi',
    category: 'TIU',
    subtopic: 'Analogi',
    title: 'Analogi Figural',
    tag: 'Figural',
    summary:
      'Menerapkan hubungan perubahan dari pasangan gambar pertama ke pasangan kedua: A : B :: C : ?',
    keyPoints: [
      'Rumuskan perubahan A→B dengan kata: bertambah, berputar, terarsir, terbalik, mengecil.',
      'Terapkan perubahan yang persis sama ke C, bukan perubahan yang mirip.',
      'Cek jumlah elemen dan orientasi secara terpisah; keduanya bisa berubah bersamaan.',
      'Cermin (pencerminan) berbeda dari rotasi 180° — perhatikan sisi kiri-kanan.',
    ],
    formula: 'A → B = aturan; C + aturan = jawaban.',
    trik: 'Tulis aturan dalam satu kalimat pendek sebelum melihat opsi, agar tidak tergoda opsi yang "mirip".',
    jebakan: 'Memilih gambar yang mirip B secara tampilan, padahal aturannya diterapkan ke C.',
  },
  {
    id: 'tiu-mat',
    category: 'TIU',
    subtopic: 'Penalaran Matriks',
    title: 'Penalaran Matriks 3×3',
    tag: 'Baru 2026',
    isNew: true,
    summary:
      'Menggantikan Ketidaksamaan Gambar. Menemukan pola perubahan visual dalam grid 3×3 secara baris (horizontal) atau kolom (vertikal).',
    keyPoints: [
      'Cek 4 operasi utama: Penjumlahan/pengurangan elemen, rotasi sudut tetap, jumlah sisi/titik, dan arsiran/XOR.',
      'Validasi aturan pada baris 1 dan baris 2 sebelum menentukan sel baris 3 kolom 3.',
      'Eliminasi opsi jawaban berdasarkan jumlah elemen atau orientasi terlebih dahulu.',
      'Jika pola baris tidak ketemu, uji pola kolom dengan operasi yang sama.',
      'XOR pada dua sel pertama: elemen yang muncul di kedua sel hilang pada sel ketiga, sedangkan elemen yang muncul hanya di salah satu sel tetap ada.',
    ],
    formula: 'Uji Baris 1 → Konfirmasi Baris 2 → Terapkan ke Baris 3.',
    trik: 'Hitung total elemen tiap baris/kolom dulu — pola jumlah adalah yang tercepat untuk eliminasi.',
    jebakan:
      'Mengunci satu aturan dari baris 1 tanpa mengujinya di baris 2; aturan semu sering lolos di satu baris saja.',
  },
  // --- TKP ---
  {
    id: 'tkp-all',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    title: 'Pelayanan Publik',
    tag: 'Skala 1–5',
    summary:
      'Memberikan layanan yang ramah, cepat, solutif, dan sesuai SOP kepada masyarakat tanpa membeda-bedakan.',
    keyPoints: [
      'Sapa, dengarkan keluhan sampai selesai, lalu beri solusi atau alternatif yang jelas.',
      'Tetap pada SOP: membantu bukan berarti melanggar prosedur atau memotong antrean.',
      'Kelompok rentan (lansia, disabilitas, ibu hamil) diberi fasilitas dan prioritas layanan sesuai SOP, tanpa mengabaikan verifikasi dan prosedur yang wajib.',
      'Jika tidak bisa menyelesaikan, arahkan ke unit/pejabat yang tepat dan pastikan tindak lanjutnya.',
      'Jangan menerima imbalan dalam bentuk apa pun atas layanan yang memang tugas.',
    ],
    formula: 'Poin 5 = Ramah + Solutif + Sesuai SOP + Tuntas.',
    trik: 'Cari opsi paling aktif: yang menyelesaikan masalah warga saat itu juga, bukan yang sekadar sopan.',
    jebakan:
      'Opsi ramah tapi pasif ("silakan menunggu", "bukan wewenang saya") kalah dari opsi yang bertindak.',
  },
  {
    id: 'tkp-jejaring',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    title: 'Jejaring Kerja',
    tag: 'Skala 1–5',
    summary:
      'Membangun dan memelihara hubungan kerja yang produktif di dalam dan di luar organisasi untuk mencapai tujuan bersama.',
    keyPoints: [
      'Bangun komunikasi sebelum butuh: kenali mitra kerja dan jaga hubungan baik.',
      'Konflik antarunit diselesaikan lewat koordinasi dan data, bukan saling menyalahkan.',
      'Berbagi informasi yang relevan mempercepat kerja bersama; jangan menahan demi kepentingan unit sendiri.',
      'Hargai peran pihak lain dan beri kredit yang adil atas kontribusi mereka.',
      'Jaringan dipakai untuk tujuan organisasi, bukan kepentingan pribadi.',
    ],
    formula: 'Poin 5 = Proaktif berkoordinasi + Win-win + Tujuan organisasi.',
    trik: 'Opsi yang mengajak pihak terkait duduk bersama dan menyepakati langkah biasanya tertinggi.',
    jebakan:
      'Opsi yang bekerja sendiri demi cepat, atau memanfaatkan relasi untuk keuntungan pribadi/kelompok.',
  },
  {
    id: 'tkp-sosbud',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    title: 'Sosial Budaya',
    tag: 'Skala 1–5',
    summary:
      'Peka dan adaptif terhadap keberagaman sosial budaya masyarakat serta lingkungan kerja yang majemuk.',
    keyPoints: [
      'Hormati adat, bahasa, dan kebiasaan setempat selama tidak bertentangan dengan hukum.',
      'Saat bertugas di daerah baru, pelajari budaya lokal dan libatkan tokoh masyarakat.',
      'Perbedaan latar belakang rekan kerja adalah kekayaan, bukan bahan candaan atau penilaian.',
      'Program pemerintah disosialisasikan dengan pendekatan budaya agar diterima masyarakat.',
      'Tolak diskriminasi berbasis suku, agama, ras, dan antargolongan dalam layanan.',
    ],
    formula: 'Poin 5 = Adaptif + Menghormati + Melibatkan masyarakat.',
    trik: 'Pilih opsi yang menyesuaikan cara, bukan mengubah tujuan: pendekatan lokal, target tetap.',
    jebakan:
      'Opsi yang memaksakan kebiasaan daerah asal atau menganggap budaya setempat sebagai penghambat.',
  },
  {
    id: 'tkp-tik',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    title: 'Adaptasi TIK & Literasi Digital',
    tag: 'Skala 1–5',
    summary:
      'Adaptif terhadap perkembangan teknologi informasi: mau belajar sistem baru, membantu rekan, dan menjaga keamanan data.',
    keyPoints: [
      'Sistem/aplikasi baru dipelajari dan dipakai, bukan ditolak karena sudah nyaman cara lama.',
      'Bantu rekan yang kesulitan teknologi dengan sabar; jangan ambil alih tugasnya selamanya.',
      'Waspadai phishing: jangan klik tautan/lampiran mencurigakan, verifikasi pengirim.',
      'Data pribadi dan data kantor tidak dibagikan ke aplikasi/pihak yang tidak berwenang.',
      'Manfaatkan teknologi untuk mempercepat layanan, tetap dalam aturan keamanan informasi.',
    ],
    formula: 'Poin 5 = Mau belajar + Membantu rekan + Aman data.',
    trik: 'Opsi yang belajar sekaligus mengajari orang lain mengalahkan opsi yang hanya bisa sendiri.',
    jebakan:
      'Opsi jalan pintas digital yang membocorkan data (kirim berkas kantor ke email pribadi, pakai akun bersama).',
  },
  {
    id: 'tkp-profesionalisme',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    title: 'Profesionalisme',
    tag: 'Skala 1–5',
    summary:
      'Bekerja kompeten, bertanggung jawab, disiplin, dan berorientasi hasil sesuai standar profesi ASN.',
    keyPoints: [
      'Tugas diselesaikan tuntas dan tepat waktu; kendala dilaporkan beserta usulan solusi.',
      'Kesalahan diakui dan diperbaiki, bukan ditutupi atau dilempar ke orang lain.',
      'Terus mengembangkan kompetensi: pelatihan, belajar mandiri, mengikuti perkembangan bidang.',
      'Kritik dan masukan diterima sebagai bahan perbaikan, bukan serangan pribadi.',
      'Prioritas diatur berdasarkan urgensi dan dampak, bukan kedekatan dengan pemberi tugas.',
    ],
    formula: 'Poin 5 = Tuntas + Bertanggung jawab + Terus belajar.',
    trik: 'Cari opsi yang memuat inisiatif melebihi perintah minimal tanpa melanggar kewenangan.',
    jebakan:
      'Opsi yang menunggu perintah untuk hal yang jelas menjadi tanggung jawabnya, atau bekerja hanya saat diawasi.',
  },
  {
    id: 'tkp-antiradikal',
    category: 'TKP',
    subtopic: 'Anti-Radikalisme',
    title: 'Anti-Radikalisme',
    tag: 'Skala 1–5',
    summary:
      'Menolak paham radikal dan intoleran, menjaga persatuan, serta menyikapi provokasi dengan cara yang edukatif dan sesuai hukum.',
    keyPoints: [
      'Hoaks dan ujaran kebencian tidak diteruskan; verifikasi dulu, laporkan lewat jalur resmi.',
      'Perbedaan keyakinan dihormati; tidak ada pemaksaan paham di lingkungan kerja.',
      'Rekan yang terpapar paham ekstrem didekati secara persuasif dan dilaporkan melalui jalur resmi, terutama bila membahayakan.',
      'Nilai Pancasila dan konstitusi menjadi pegangan di atas loyalitas kelompok mana pun.',
      'Provokasi di media sosial disikapi tenang: klarifikasi faktual, bukan balas menyerang.',
    ],
    formula: 'Poin 5 = Tegas menolak + Edukatif + Jalur resmi.',
    trik: 'Opsi terbaik tegas pada pahamnya, lembut pada orangnya: edukasi plus laporan resmi.',
    jebakan:
      'Opsi diam saja demi menghindari konflik, atau opsi main hakim sendiri di luar prosedur.',
  },
];
