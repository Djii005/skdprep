// Pendalaman materi TIU: langkah pengerjaan + contoh soal terbahas.
// Contoh dibuat baru untuk materi, bukan diambil dari bank soal.
import type { MaterialExtra } from './materialExtras';

export const MATERIAL_EXTRAS_TIU: MaterialExtra[] = [
  {
    materialId: 'tiu-silogisme',
    langkah: [
      'Lingkari kata penentu arah: semua, sebagian, tidak ada, jika, hanya jika, dan kecuali. Kata-kata inilah yang menentukan kesimpulan, bukan isi ceritanya.',
      'Terjemahkan premis jika–maka menjadi panah, misalnya "jika lulus verifikasi maka berstempel" ditulis V → S. Ingat panah tidak boleh dibalik.',
      'Untuk kuantor, gambar dua lingkaran Venn secara kasar: lingkaran yang seluruhnya di dalam lingkaran lain untuk "semua", dan irisan bertanda titik untuk "sebagian".',
      'Uji setiap opsi dengan contoh penyangkal: bayangkan keadaan yang membuat semua premis benar tetapi opsi itu salah. Jika keadaan itu mungkin, opsi gugur.',
      'Pilih opsi yang tetap benar di semua keadaan yang diizinkan premis, termasuk opsi "tidak dapat disimpulkan" bila memang tidak ada hubungan yang dipaksa.',
      'Kecepatan: soal silogisme idealnya selesai di bawah 60 detik. Jika diagram Venn mulai bercabang lebih dari dua kemungkinan, tandai dan lewati dulu, kembali setelah soal hitungan yang lebih pasti.',
    ],
    contoh: {
      soal: 'Premis 1: Semua berkas yang lulus verifikasi diberi stempel hijau. Premis 2: Sebagian dokumen di meja Rani diberi stempel hijau. Kesimpulan yang pasti benar adalah … A. Semua dokumen di meja Rani lulus verifikasi. B. Sebagian dokumen di meja Rani pasti lulus verifikasi. C. Tidak ada dokumen di meja Rani yang lulus verifikasi. D. Tidak dapat disimpulkan bahwa sebagian dokumen di meja Rani lulus verifikasi. E. Sebagian dokumen di meja Rani pasti tidak lulus verifikasi.',
      pembahasan:
        'Jawaban: D. Premis 1 berbentuk V → S (lulus verifikasi → berstempel hijau), bukan sebaliknya. Dokumen berstempel hijau di meja Rani bisa saja berstempel karena alasan lain, jadi opsi B tidak dipaksa benar; ini contoh penyangkalnya. Opsi A lebih kuat lagi sehingga ikut gugur, opsi C dan E juga tidak dipaksa karena dokumen berstempel itu mungkin saja memang lulus verifikasi. Satu-satunya penarikan sah dari premis 1 adalah kontraposisinya, "tidak berstempel hijau → tidak lulus verifikasi", dan itu tidak ditanyakan di sini. Karena tidak ada hubungan Rani–verifikasi yang dipaksa, kesimpulan yang pasti benar adalah D.',
    },
  },
  {
    materialId: 'tiu-ind',
    langkah: [
      'Baca data sebagai batas kesimpulan: catat siapa yang diamati, berapa banyak, dan apa yang benar-benar berubah. Kesimpulan tidak boleh melampaui tiga hal itu.',
      'Bedakan tiga tingkat klaim: deskripsi data (paling aman), kecenderungan/korelasi (sedang), dan sebab-akibat mutlak (paling berisiko). Pilih tingkat tertinggi yang masih didukung data, biasanya tingkat tengah.',
      'Coret opsi berkata mutlak seperti pasti, selalu, semua, dan terbukti menyebabkan, kecuali datanya memang mencakup seluruh populasi tanpa kecuali.',
      'Coret opsi yang menyebut kelompok, tempat, atau waktu yang tidak ada di data, misalnya menyimpulkan untuk seluruh instansi dari sampel satu kota.',
      'Waspadai arah sebab yang terbalik dan faktor ketiga: dua hal yang naik bersama bisa sama-sama disebabkan hal lain.',
      'Kecepatan: opsi induktif biasanya gugur karena satu kata. Pindai kata mutlak dan kata sebab (menyebabkan, karena, akibat) dulu; bila tersisa dua opsi lunak, pilih yang ruang lingkupnya paling sempit sesuai data. Lewati bila paragraf data sangat panjang dan opsi sama panjangnya.',
    ],
    contoh: {
      soal: 'Selama tiga bulan, 12 unit kerja yang memakai pengingat digital untuk tenggat laporan diamati. Pada 9 unit, keterlambatan laporan menurun; pada 3 unit, keterlambatan tetap. Kesimpulan yang paling tepat adalah … A. Pengingat digital pasti menyebabkan keterlambatan menurun di semua unit kerja. B. Pada unit yang diamati, pemakaian pengingat digital berkaitan dengan penurunan keterlambatan pada sebagian besar unit. C. Seluruh instansi pemerintah akan mengalami penurunan keterlambatan bila memakai pengingat digital. D. Pengingat digital tidak berguna karena ada unit yang keterlambatannya tetap. E. Keterlambatan laporan selalu turun setiap kali pengingat digital dipakai.',
      pembahasan:
        'Jawaban: B. Data hanya mencakup 12 unit selama tiga bulan, dengan 9 menurun dan 3 tetap, jadi klaim sebab-akibat mutlak pada A dan E gugur oleh 3 unit yang tetap. Opsi C memperluas kesimpulan ke seluruh instansi yang tidak diamati. Opsi D terlalu jauh ke arah berlawanan karena mengabaikan 9 unit yang menurun. Opsi B persis sebatas data: memakai kata "berkaitan" (bukan "menyebabkan") dan membatasi ruang lingkup pada unit yang diamati serta "sebagian besar" (9 dari 12).',
    },
  },
  {
    materialId: 'tiu-analitis',
    langkah: [
      'Salin syarat ke simbol singkat di kertas coretan: A < B untuk "A sebelum B", AB untuk "tepat berdampingan", dan coretan posisi untuk yang sudah pasti.',
      'Tempatkan syarat paling mengikat lebih dulu: posisi yang disebut pasti, pasangan tetap yang bergerak sebagai satu blok, lalu larangan berdampingan.',
      'Perlakukan pasangan "tepat setelah/sebelum" sebagai satu blok dan hitung blok itu sebagai satu unsur saat mencoba susunan.',
      'Untuk pertanyaan "susunan yang mungkin", uji tiap opsi terhadap daftar syarat satu per satu dan coret opsi pada pelanggaran pertama; tidak perlu menyusun dari nol.',
      'Untuk pertanyaan "yang pasti benar", buat minimal dua susunan sah yang berbeda; pernyataan yang berubah di antara keduanya berarti tidak pasti.',
      'Kecepatan: batasi percobaan susunan maksimal dua kali. Jika syaratnya lebih dari lima dan belum ada posisi yang terkunci setelah 90 detik, tandai, kerjakan soal lain, lalu kembali dengan tabel posisi.',
    ],
    contoh: {
      soal: 'Lima pegawai — Andi, Bella, Citra, Dodi, dan Eka — presentasi berurutan. Syarat: Eka presentasi terakhir; Bella tepat setelah Andi; Citra sebelum Dodi. Susunan yang mungkin adalah … A. Andi, Bella, Eka, Citra, Dodi. B. Bella, Andi, Citra, Dodi, Eka. C. Citra, Andi, Bella, Dodi, Eka. D. Andi, Citra, Bella, Dodi, Eka. E. Dodi, Citra, Andi, Bella, Eka.',
      pembahasan:
        'Jawaban: C. Uji tiap opsi terhadap tiga syarat. A gugur karena Eka tidak terakhir. B gugur karena Bella sebelum Andi, bukan tepat setelahnya. D gugur karena Andi dan Bella diselingi Citra. E gugur karena Dodi sebelum Citra. Opsi C memenuhi semuanya: Eka terakhir, blok Andi–Bella berurutan tepat di posisi 2–3, dan Citra (posisi 1) sebelum Dodi (posisi 4). Cara cepatnya memang mengeliminasi opsi per syarat, bukan menyusun kelima nama dari awal.',
    },
  },
  {
    materialId: 'tiu-berhitung',
    langkah: [
      'Lihat opsi sebelum menghitung: jika opsi berjauhan, estimasi kasar cukup; jika opsi berdekatan, baru hitung persis.',
      'Ubah persen dan pecahan ke bentuk yang paling ramah: 15% dari 240 lebih mudah sebagai 10% + 5% = 24 + 12, dan 0,75 dikenali sebagai 3/4.',
      'Sederhanakan sebelum mengalikan: coret faktor bersama pada pecahan dan bagi bilangan besar dengan penyebutnya lebih dulu.',
      'Ikuti urutan operasi dengan sadar: kurung, pangkat/akar, kali/bagi, baru tambah/kurang. Lingkari bagian kali/bagi agar tidak tertukar.',
      'Untuk persen bertingkat, kalikan faktornya satu per satu dari basis terbaru; jangan pernah menjumlahkan persennya.',
      'Kecepatan: target 45–60 detik per soal. Jika hitungan menuntut perkalian tiga digit tanpa jalan pintas dan opsinya berdekatan, lewati dan kembali belakangan; satu soal berhitung tidak boleh memakan waktu dua soal lain.',
    ],
    contoh: {
      soal: 'Nilai dari 0,75 × 48 + 15% dari 240 − 2³ adalah … A. 56. B. 60. C. 64. D. 72. E. 80.',
      pembahasan:
        'Jawaban: C. Kerjakan kali dan pangkat dulu. 0,75 = 3/4, jadi 0,75 × 48 = 3 × (48/4) = 3 × 12 = 36. Berikutnya 15% dari 240 = 10% dari 240 + 5% dari 240 = 24 + 12 = 36. Lalu 2³ = 8. Jumlahkan: 36 + 36 − 8 = 64. Pemeriksaan ulang dengan cara lain: 15% × 240 = 0,15 × 240 = 36, dan 36 + 36 = 72, dikurangi 8 tetap 64.',
    },
  },
  {
    materialId: 'tiu-deret',
    langkah: [
      'Tulis selisih antarsuku tepat di bawah deret. Jika selisihnya berpola (naik tetap, berlipat, atau berurutan), suku berikutnya tinggal ditambah selisih lanjutan.',
      'Jika selisih pertama acak, hitung selisih tingkat dua; pola kuadrat biasanya baru terlihat di tingkat ini.',
      'Jika deret naik-turun atau selisihnya bergantian tanda, pisahkan suku ganjil dan genap lalu perlakukan sebagai dua deret.',
      'Cek rasio bila bilangan membesar cepat, dan kenali bilangan istimewa yang menyamar: prima, kuadrat, kubik, dan jumlah dua suku sebelumnya.',
      'Untuk deret huruf, ubah huruf menjadi nomor abjad (A=1 sampai Z=26), cari pola angkanya, lalu kembalikan ke huruf; ingat setelah Z kembali ke A bila polanya melingkar.',
      'Kecepatan: beri waktu maksimal 60 detik untuk menemukan pola selisih/rasio/pisah ganjil-genap. Jika tiga cara itu gagal, tandai dan lewati; deret yang polanya tidak ketemu cepat biasanya memang dirancang sebagai penguras waktu.',
    ],
    contoh: {
      soal: 'Suku berikutnya dari deret 5, 9, 15, 23, 33, 45, … adalah … A. 55. B. 57. C. 59. D. 61. E. 63.',
      pembahasan:
        'Jawaban: C. Selisih antarsuku: 9−5=4, 15−9=6, 23−15=8, 33−23=10, 45−33=12. Selisihnya bilangan genap berurutan 4, 6, 8, 10, 12, sehingga selisih berikutnya 14. Suku berikutnya = 45 + 14 = 59. Pemeriksaan ulang: deret ini juga sama dengan n² + n + 3 untuk n = 1, 2, 3, … (1+1+3=5, 4+2+3=9, 9+3+3=15, 16+4+3=23, 25+5+3=33, 36+6+3=45), sehingga suku ketujuh = 49 + 7 + 3 = 59. Dua cara memberi hasil sama.',
    },
  },
  {
    materialId: 'tiu-num',
    langkah: [
      'Samakan dulu satuan dan bentuk semua besaran: ubah pecahan, persen, dan akar menjadi nilai desimal atau bilangan bulat yang sebanding.',
      'Hitung tiap besaran secara terpisah dan tulis nilainya di samping label P, Q, R sebelum membandingkan, agar tidak tertukar di tengah jalan.',
      'Jika ada variabel, periksa domainnya: apakah variabel boleh nol, pecahan di antara 0 dan 1, atau negatif. Uji nilai-nilai batas itu karena di situlah hubungan biasanya berbalik.',
      'Untuk tiga besaran, urutkan dua yang paling mudah dihitung, lalu sisipkan besaran ketiga; jangan membandingkan tiga-tiganya sekaligus.',
      'Jika hubungan berubah tergantung nilai variabel yang diizinkan, jawabannya "tidak dapat ditentukan" — itu jawaban sah, bukan tanda menyerah.',
      'Kecepatan: banyak soal P–Q–R selesai hanya dengan menyamakan bentuk tanpa hitungan penuh. Jika setelah penyamaan bentuk masih harus menghitung akar/pangkat besar, estimasi dengan mengkuadratkan kedua sisi; lewati bila variabelnya tanpa batas dan opsinya mirip.',
    ],
    contoh: {
      soal: 'Diketahui P = 3/8 dari 96, Q = 40% dari 85, dan R = √144 + 20. Urutan yang benar adalah … A. P > Q > R. B. Q > P > R. C. P > R > Q. D. R > P > Q. E. Q > R > P.',
      pembahasan:
        'Jawaban: A. Hitung satu per satu. P = 3/8 × 96 = 3 × (96/8) = 3 × 12 = 36. Q = 40% × 85 = 0,4 × 85 = 34. R = √144 + 20 = 12 + 20 = 32. Jadi P = 36, Q = 34, R = 32, sehingga urutannya P > Q > R. Pemeriksaan ulang: 3/8 = 37,5% dan 37,5% dari 96 = 36; 40% dari 85 adalah 4 × 8,5 = 34. Hasilnya konsisten.',
    },
  },
  {
    materialId: 'tiu-cerita',
    langkah: [
      'Tulis tiga hal dalam satu baris: yang diketahui, yang ditanya, dan satuan jawabannya. Soal cerita yang terasa panjang biasanya hanya punya dua angka yang relevan.',
      'Pilih variabel untuk besaran yang ditanya, lalu nyatakan besaran lain terhadap variabel itu sebelum membuat persamaan.',
      'Untuk kerja bersama, ubah waktu menjadi kecepatan kerja (1/waktu) dan jumlahkan kecepatannya; untuk jarak, tentukan apakah kecepatannya dijumlah (berpapasan) atau dikurang (menyusul).',
      'Perhatikan basis persen: untung/rugi dari harga beli, diskon dari harga sebelum diskon, dan kenaikan dari nilai awal — salah basis adalah kesalahan paling umum.',
      'Setelah dapat angka, uji kewajaran: waktu bersama harus lebih singkat dari waktu tercepat sendirian, dan sisa pekerjaan tidak boleh negatif.',
      'Kecepatan: jika setelah membaca dua kali persamaannya belum terbentuk, gambar garis waktu atau tabel kecil; bila tetap buntu dalam 90 detik, tandai dan lewati karena soal cerita lain biasanya lebih lurus.',
    ],
    contoh: {
      soal: 'Sebuah pekerjaan dapat diselesaikan A sendirian dalam 6 jam dan B sendirian dalam 4 jam. Mereka bekerja bersama selama 1 jam, lalu B berhenti dan A melanjutkan sendirian. Berapa lama lagi A bekerja sampai pekerjaan selesai? A. 3 jam 30 menit. B. 4 jam. C. 4 jam 12 menit. D. 4 jam 30 menit. E. 5 jam.',
      pembahasan:
        'Jawaban: A. Kecepatan A = 1/6 pekerjaan per jam dan B = 1/4 per jam. Bersama selama 1 jam mereka menyelesaikan 1/6 + 1/4 = 2/12 + 3/12 = 5/12 pekerjaan. Sisa pekerjaan = 1 − 5/12 = 7/12. A sendirian mengerjakan 1/6 = 2/12 per jam, jadi waktu tambahan = (7/12) ÷ (2/12) = 7/2 = 3,5 jam = 3 jam 30 menit. Pemeriksaan ulang: dalam 3,5 jam A menyelesaikan 3,5 × 1/6 = 7/12, dan 5/12 + 7/12 = 1 pekerjaan penuh.',
    },
  },
  {
    materialId: 'tiu-serial',
    langkah: [
      'Inventarisasi ciri tiap gambar secara terpisah: jumlah elemen kecil, arah/orientasi, arsiran, dan posisi. Tulis sebagai daftar angka, misalnya bintang 1-2-3-4 dan panah atas-kanan-bawah-kiri.',
      'Uji pola jumlah lebih dulu karena paling cepat: bertambah tetap, berkurang, atau bergantian antara dua nilai.',
      'Uji rotasi berikutnya: tentukan sudut putar dan arahnya dari gambar 1 ke 2, lalu pastikan gambar 2 ke 3 memakai sudut dan arah yang sama.',
      'Jika dua ciri berubah bersamaan, selesaikan satu ciri sampai tuntas untuk mengeliminasi opsi, baru gunakan ciri kedua untuk memilih di antara sisa opsi.',
      'Bandingkan gambar ganjil (1, 3, 5) dan genap (2, 4, 6) bila pola lurus tidak ketemu; serial sering menyembunyikan dua pola berselang.',
      'Kecepatan: eliminasi opsi ciri demi ciri, jangan mencocokkan gambar utuh. Jika setelah memeriksa jumlah dan rotasi masih ada tiga opsi tersisa, lewati dan kembali dengan mata segar.',
    ],
    contoh: {
      soal: 'Empat gambar berurutan digambarkan sebagai berikut. Gambar 1: 1 bintang kecil, panah menghadap ke atas. Gambar 2: 2 bintang kecil, panah menghadap ke kanan. Gambar 3: 3 bintang kecil, panah menghadap ke bawah. Gambar 4: 4 bintang kecil, panah menghadap ke kiri. Gambar berikutnya adalah … A. 5 bintang, panah ke atas. B. 5 bintang, panah ke kanan. C. 4 bintang, panah ke atas. D. 6 bintang, panah ke atas. E. 5 bintang, panah ke bawah.',
      pembahasan:
        'Jawaban: A. Ada dua pola berjalan bersamaan. Jumlah bintang bertambah satu tiap gambar: 1, 2, 3, 4, sehingga berikutnya 5 bintang; ini menggugurkan C dan D. Panah berputar 90° searah jarum jam tiap langkah: atas → kanan → bawah → kiri, sehingga berikutnya kembali ke atas; ini menggugurkan B dan E. Gabungan kedua pola memberi 5 bintang dengan panah ke atas, yaitu opsi A.',
    },
  },
  {
    materialId: 'tiu-analogi',
    langkah: [
      'Tulis perubahan A menjadi B sebagai daftar aturan pendek, misalnya "sisi berkurang satu, warna dibalik, titik bertambah satu", sebelum melihat opsi jawaban.',
      'Pisahkan aturan menurut ciri: bentuk/jumlah sisi, arsiran/warna, jumlah elemen kecil, ukuran, dan orientasi. Setiap ciri diperiksa sendiri-sendiri.',
      'Terapkan daftar aturan yang sama persis ke gambar C; jangan tergoda memilih gambar yang tampilannya mirip B.',
      'Bedakan pencerminan dari rotasi: cermin membalik kiri-kanan tetapi atas tetap atas, sedangkan rotasi 180° membalik keduanya.',
      'Eliminasi opsi yang melanggar satu aturan saja, lalu cocokkan sisa opsi dengan aturan berikutnya sampai tersisa satu.',
      'Kecepatan: aturan analogi yang benar biasanya bisa ditulis dalam satu kalimat. Jika setelah membandingkan A dan B dua kali aturannya belum terumuskan, lewati dulu; memaksakan tebakan dari kemiripan tampilan hampir selalu salah.',
    ],
    contoh: {
      soal: 'Perhatikan pasangan gambar berikut. Gambar A: persegi putih dengan 1 titik di tengah. Gambar B: segitiga hitam dengan 2 titik di tengah. Gambar C: heksagon (segi enam) putih dengan 2 titik di tengah. Gambar yang tepat untuk melengkapi A : B :: C : ? adalah … A. Segi enam hitam dengan 3 titik. B. Segi lima hitam dengan 3 titik. C. Segi lima putih dengan 3 titik. D. Segi lima hitam dengan 2 titik. E. Segi empat hitam dengan 3 titik.',
      pembahasan:
        'Jawaban: B. Aturan A → B ada tiga: jumlah sisi berkurang satu (persegi 4 sisi menjadi segitiga 3 sisi), warna dibalik (putih menjadi hitam), dan titik bertambah satu (1 menjadi 2). Terapkan ke C: heksagon 6 sisi menjadi segi lima 5 sisi, putih menjadi hitam, dan 2 titik menjadi 3 titik. Hasilnya segi lima hitam dengan 3 titik, yaitu opsi B. Opsi A salah pada jumlah sisi, C salah pada warna, D salah pada jumlah titik, dan E mengurangi sisi sebanyak dua.',
    },
  },
  {
    materialId: 'tiu-mat',
    langkah: [
      'Pilih arah uji: mulai dari baris. Tulis isi tiap sel sebagai data ringkas, misalnya "lingkaran-2 titik", agar pola antar sel mudah dibandingkan.',
      'Uji operasi yang paling umum berurutan: jumlah elemen (sel ketiga = jumlah atau selisih dua sel pertama), siklus bentuk, rotasi, lalu arsiran/XOR.',
      'Aturan yang ditemukan di baris 1 wajib dikonfirmasi di baris 2 sebelum dipakai; aturan yang hanya cocok di satu baris hampir pasti kebetulan.',
      'Jika pola baris gagal di baris 2, ulangi operasi yang sama secara kolom; jangan mencampur arah di tengah jalan.',
      'Terapkan aturan terkonfirmasi ke baris 3 untuk menentukan sel kanan bawah, lalu eliminasi opsi ciri demi ciri: bentuk dulu, jumlah elemen kemudian.',
      'Kecepatan: hitung total elemen per baris lebih dulu karena pola jumlah adalah eliminator tercepat. Jika dua arah (baris dan kolom) sama-sama gagal setelah sekitar 90 detik, tandai dan lewati; matriks adalah soal termahal di TIU.',
    ],
    contoh: {
      soal: 'Grid 3×3 berisi bentuk dan titik. Baris 1: lingkaran 2 titik, persegi 3 titik, segitiga 5 titik. Baris 2: persegi 4 titik, segitiga 1 titik, lingkaran 5 titik. Baris 3: segitiga 3 titik, lingkaran 4 titik, sel terakhir kosong. Isi sel terakhir adalah … A. Persegi 6 titik. B. Persegi 7 titik. C. Segitiga 7 titik. D. Lingkaran 7 titik. E. Persegi 8 titik.',
      pembahasan:
        'Jawaban: B. Ada dua aturan baris. Pertama, jumlah titik sel ketiga adalah jumlah dua sel sebelumnya: baris 1 memberi 2 + 3 = 5 dan baris 2 memberi 4 + 1 = 5, sehingga baris 3 memberi 3 + 4 = 7 titik. Kedua, bentuk berputar dalam siklus lingkaran → persegi → segitiga → lingkaran: baris 1 berjalan lingkaran, persegi, segitiga dan baris 2 berjalan persegi, segitiga, lingkaran, sehingga baris 3 yang dimulai segitiga, lingkaran harus ditutup persegi. Gabungannya adalah persegi dengan 7 titik, yaitu opsi B.',
    },
  },
];
