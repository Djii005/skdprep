// Pendalaman materi TKP: cara mengurutkan opsi dari poin 5 ke poin 1
// per subtopik + contoh skenario baru dengan peringkat lengkap.
// Konten orisinal; contoh bukan dari bank soal.
import type { MaterialExtra } from './materialExtras';

export const MATERIAL_EXTRAS_TKP: MaterialExtra[] = [
  {
    materialId: 'tkp-all',
    langkah: [
      'Tentukan dulu kebutuhan nyata warga dalam skenario: layanan apa yang ia cari, hambatannya apa (dokumen kurang, antrean, sistem lambat, tidak paham alur), dan bagian mana yang masih bisa diproses hari ini.',
      'Saring tanda bahaya poin 1–2: menerima imbalan, memotong antrean karena kedekatan, menyuruh pulang tanpa penjelasan, atau melempar warga ke unit lain tanpa verifikasi. Opsi seperti ini gugur lebih dulu.',
      'Cari bahan wajib poin 5: menyapa dan memeriksa kebutuhan, memberi solusi konkret saat itu juga, tetap di dalam SOP, dan menutup dengan kepastian tindak lanjut (tanda terima, jadwal, atau kontak yang bisa dihubungi).',
      'Bedakan poin 4 dari poin 5: poin 4 biasanya sudah membantu tetapi pasif atau setengah jalan, misalnya memberi nomor antrean dan estimasi waktu tanpa memeriksa berkas; poin 5 memeriksa, memproses yang bisa diproses, dan memberi kepastian.',
      'Opsi yang hanya sopan tetapi tidak menyelesaikan apa pun ("silakan menunggu", "bukan wewenang saya") hampir selalu di tengah ke bawah, kalah dari opsi yang bertindak.',
      'Terakhir, cek keadilan layanan: opsi terbaik tidak mengorbankan warga lain yang antre dan tidak memberi perlakuan istimewa di luar ketentuan fasilitas kelompok rentan.',
    ],
    contoh: {
      soal: `Seorang warga datang ke loket layanan membawa berkas yang ternyata kurang satu dokumen pendukung, sementara antrean di belakangnya cukup panjang. Sikap Anda adalah...
A. Meminta warga pulang dan kembali besok setelah dokumennya lengkap.
B. Memeriksa berkas yang ada, memproses bagian yang bisa diproses, memberi daftar tertulis dokumen yang kurang beserta tanda terima dan jadwal penyelesaian.
C. Mendahulukan berkas warga tersebut karena ia menawarkan uang terima kasih agar dibantu lebih cepat.
D. Memberi nomor antrean dan perkiraan waktu tunggu, lalu memintanya menunggu giliran pemeriksaan.
E. Mengarahkan warga ke loket unit lain tanpa memeriksa berkasnya terlebih dahulu.`,
      pembahasan: `Peringkat: B (5) > D (4) > E (3) > A (2) > C (1).
B poin 5 karena lengkap: berkas diperiksa, yang bisa diproses tetap jalan, kekurangan dijelaskan tertulis, dan warga pulang dengan kepastian jadwal — solutif tanpa melanggar SOP.
D poin 4: tertib dan informatif soal antrean, tetapi pasif; warga menunggu tanpa tahu berkasnya kurang, sehingga berpotensi bolak-balik.
E poin 3: ada arahan, tetapi melempar warga tanpa verifikasi; bisa saja ia sebenarnya sudah di loket yang benar.
A poin 2: warga disuruh pulang tanpa pemeriksaan dan tanpa kepastian, padahal sebagian proses bisa dimulai.
C poin 1: menerima imbalan dan memotong antrean adalah pelanggaran integritas, seburuk apa pun niat membantunya.`,
    },
  },
  {
    materialId: 'tkp-jejaring',
    langkah: [
      'Petakan pihak yang terlibat dan kepentingan masing-masing: unit Anda, unit mitra, atasan, dan tujuan organisasi yang harus tercapai. Soal jejaring selalu tentang hubungan antar-pihak, bukan kecepatan pribadi.',
      'Saring tanda bahaya poin 1–2: menyalahkan unit lain di depan forum, menahan informasi demi keunggulan unit sendiri, memakai relasi untuk kepentingan pribadi, atau membatalkan koordinasi sepihak tanpa kabar.',
      'Cari bahan wajib poin 5: menghubungi pihak terkait secara proaktif, mencocokkan data atau fakta bersama, menyepakati langkah dan pembagian peran, lalu mendokumentasikan kesepakatan agar tidak terulang.',
      'Bedakan poin 4 dari poin 5: poin 4 biasanya eskalasi yang benar (melapor atasan disertai usulan) tetapi belum menyelesaikan masalah antar-pihak; poin 5 menyelesaikan di level pelaksana dengan win-win.',
      'Opsi bekerja sendiri agar cepat selesai umumnya poin 3: masalah sesaat beres, tetapi hubungan dan akar masalah antarunit tidak diperbaiki.',
      'Beri kredit secara adil dalam opsi yang Anda pilih; opsi yang mengambil alih pengakuan atas kerja pihak lain turun peringkatnya.',
    ],
    contoh: {
      soal: `Menjelang rapat koordinasi, Anda menemukan angka pada laporan unit Anda berbeda dengan angka unit mitra untuk program yang sama, padahal keduanya akan dipresentasikan. Langkah Anda adalah...
A. Menyampaikan di rapat bahwa angka unit mitra yang keliru agar unit Anda tidak disalahkan.
B. Memperbaiki angka unit Anda sendiri diam-diam mengikuti angka unit mitra.
C. Mengusulkan rapat ditunda tanpa memberi tahu alasannya kepada unit mitra.
D. Menghubungi penanggung jawab unit mitra, mencocokkan sumber data bersama, menyepakati angka yang dipakai, dan mencatat penyebab selisihnya.
E. Melaporkan selisih angka kepada atasan dan mengusulkan forum pencocokan data antarunit.`,
      pembahasan: `Peringkat: D (5) > E (4) > B (3) > C (2) > A (1).
D poin 5 karena proaktif berkoordinasi: data dicocokkan dari sumbernya, ada kesepakatan bersama, dan penyebab selisih dicatat sehingga jejaring justru menguat.
E poin 4: jalur eskalasi dan usulannya tepat, tetapi masalah belum selesai dan masih menunggu forum; cocok bila koordinasi langsung mentok.
B poin 3: cepat dan menghindari konflik, tetapi mengorbankan akurasi data dan tidak menyelesaikan akar selisih.
C poin 2: menunda tanpa komunikasi merugikan semua pihak dan menggerus kepercayaan mitra.
A poin 1: menyalahkan mitra di forum demi menyelamatkan muka unit sendiri adalah lawan dari jejaring kerja.`,
    },
  },
  {
    materialId: 'tkp-sosbud',
    langkah: [
      'Baca konteks budayanya: bahasa yang dipakai warga, jadwal kegiatan adat atau keagamaan setempat, dan tokoh yang dihormati. Target program tidak berubah; yang disesuaikan adalah caranya.',
      'Saring tanda bahaya poin 1–2: menganggap budaya setempat sebagai penghambat, memaksakan kebiasaan daerah asal, menjadikan perbedaan latar belakang bahan candaan, atau membedakan layanan berdasarkan identitas warga.',
      'Cari bahan wajib poin 5: melibatkan tokoh masyarakat atau perangkat setempat, menyesuaikan jadwal dan bahasa pendamping, dan tetap menyampaikan substansi program secara utuh.',
      'Bedakan poin 4 dari poin 5: poin 4 biasanya hanya menyesuaikan satu sisi (misalnya menyediakan penerjemah) tetapi mengabaikan sisi lain (jadwal tetap bentrok); poin 5 menyesuaikan keduanya.',
      'Opsi menunda atau membatalkan sepihak tanpa konsultasi berada di tengah: niatnya menghindari bentrok, tetapi masyarakat tidak dilibatkan dalam keputusan.',
      'Pastikan opsi pilihan tidak melanggar hukum dan tidak mengorbankan kelompok mana pun; penghormatan budaya berhenti di batas aturan dan keselamatan.',
    ],
    contoh: {
      soal: `Anda ditugaskan mensosialisasikan program bantuan di sebuah wilayah yang warganya sehari-hari berbahasa daerah, dan jadwal yang sudah ditetapkan ternyata bersamaan dengan kegiatan adat tahunan setempat. Langkah Anda adalah...
A. Berkoordinasi dengan perangkat dan tokoh setempat untuk menggeser jadwal, menyiapkan pendamping berbahasa daerah, dan menyampaikan materi program secara utuh.
B. Tetap pada jadwal dan bahasa resmi, warga dipersilakan menyesuaikan diri.
C. Menunda sosialisasi dan menetapkan jadwal baru secara sepihak dari kantor.
D. Menyediakan penerjemah bahasa daerah, tetapi jadwal tetap pada hari kegiatan adat.
E. Melaporkan kegiatan adat tersebut sebagai penghambat program agar ditertibkan.`,
      pembahasan: `Peringkat: A (5) > D (4) > C (3) > B (2) > E (1).
A poin 5 karena adaptif menyeluruh: masyarakat dilibatkan lewat tokohnya, jadwal dan bahasa disesuaikan, tujuan program tetap tercapai.
D poin 4: hambatan bahasa teratasi, tetapi bentrok jadwal membuat warga tetap harus memilih antara adat dan sosialisasi.
C poin 3: bentrok dihindari, namun keputusan sepihak tanpa melibatkan warga bisa menimbulkan jadwal baru yang juga tidak cocok.
B poin 2: kaku dan memindahkan seluruh beban penyesuaian kepada warga.
E poin 1: memandang budaya setempat sebagai musuh program; merusak kepercayaan dan bertentangan dengan semangat pelayanan yang inklusif.`,
    },
  },
  {
    materialId: 'tkp-tik',
    langkah: [
      'Identifikasi dua hal sekaligus: keterampilan digital apa yang dituntut skenario, dan data apa yang berisiko bocor bila jalan pintas diambil. Soal TIK hampir selalu menguji keduanya.',
      'Saring tanda bahaya poin 1–2: berbagi kata sandi atau akun, mengirim berkas kantor ke email/aplikasi pribadi, mengklik tautan mencurigakan, atau menolak sistem baru mentah-mentah karena nyaman cara lama.',
      'Cari bahan wajib poin 5: mau mempelajari sistem baru, membantu rekan sampai bisa mandiri (bukan mengambil alih selamanya), dan memakai kanal resmi yang aman untuk data.',
      'Bedakan poin 4 dari poin 5: poin 4 biasanya menyelesaikan kendala teknis (minta admin mereset akses, menemani sekali) tetapi belum membangun kemandirian; poin 5 mendampingi sampai rekan paham langkahnya.',
      'Opsi mengambil alih seluruh tugas rekan yang gaptek umumnya poin 3: pekerjaan selesai, tetapi rekan tidak belajar dan beban menumpuk pada Anda.',
      'Untuk pesan mencurigakan, urutan amannya: jangan klik, verifikasi pengirim lewat kanal lain, lalu laporkan ke pengelola TI; opsi yang meneruskan pesan "untuk peringatan" tanpa verifikasi turun peringkatnya.',
    ],
    contoh: {
      soal: `Kantor Anda baru beralih ke aplikasi arsip digital. Seorang rekan kesulitan masuk dan meminta kata sandi akun Anda, atau meminta berkas arsip dikirim ke email pribadinya agar bisa ia kerjakan dari rumah. Sikap Anda adalah...
A. Memberikan kata sandi akun Anda agar pekerjaan rekan tidak terhambat.
B. Mengerjakan seluruh tugas arsip rekan tersebut untuk seterusnya.
C. Menolak membantu dan fokus menyelesaikan pekerjaan Anda sendiri.
D. Meminta admin mereset akses rekan dan menemaninya mencoba masuk satu kali.
E. Mendampingi rekan masuk dengan akunnya sendiri, mengajarinya langkah pengarsipan, memakai kanal resmi kantor, dan mencatat kendalanya untuk admin.`,
      pembahasan: `Peringkat: E (5) > D (4) > B (3) > C (2) > A (1).
E poin 5 karena tiga unsur sekaligus: rekan belajar sampai mandiri, data tetap di kanal resmi, dan kendala terdokumentasi untuk perbaikan sistem.
D poin 4: aman dan membantu, tetapi pendampingan sekali belum tentu membuat rekan bisa mengulang sendiri.
B poin 3: niat membantu, tetapi rekan tidak pernah belajar dan ketergantungan justru dilembagakan.
C poin 2: tidak melanggar keamanan, tetapi abai terhadap rekan dan tujuan bersama.
A poin 1: berbagi kata sandi membuka akses data kantor kepada pihak yang tidak terverifikasi; mengirim berkas ke email pribadi sama buruknya.`,
    },
  },
  {
    materialId: 'tkp-profesionalisme',
    langkah: [
      'Tentukan tanggung jawab Anda dalam skenario dan standar hasilnya: apa yang harus tuntas, kapan tenggatnya, dan siapa yang terdampak bila hasilnya keliru atau terlambat.',
      'Saring tanda bahaya poin 1–2: menutupi kesalahan, menyalahkan rekan, menunggu ditegur untuk hal yang jelas tugas Anda, atau bekerja rapi hanya saat diawasi.',
      'Cari bahan wajib poin 5: mengakui dan memperbaiki kesalahan secara terbuka, menyelesaikan tugas sampai tuntas, melaporkan kendala disertai usulan solusi, dan mencegah pengulangan.',
      'Bedakan poin 4 dari poin 5: poin 4 biasanya sudah bertanggung jawab tetapi lambat atau menunggu izin untuk langkah yang sebenarnya dalam kewenangan Anda; poin 5 bertindak segera dalam kewenangan dan tetap melaporkan.',
      'Opsi memperbaiki diam-diam tanpa memberi tahu penerima hasil umumnya poin 3: niatnya baik, tetapi menimbulkan dua versi data dan menghilangkan jejak akuntabilitas.',
      'Untuk soal kritik dan beban kerja, opsi terbaik menerima masukan sebagai bahan perbaikan dan mengatur prioritas berdasarkan urgensi serta dampak, bukan kedekatan personal.',
    ],
    contoh: {
      soal: `Setelah laporan bulanan terkirim ke unit penerima, Anda menyadari ada kesalahan angka pada laporan yang Anda susun. Langkah Anda adalah...
A. Diam saja dan berharap kesalahan itu tidak disadari penerima.
B. Menyampaikan bahwa kesalahan berasal dari data rekan yang membantu Anda.
C. Segera memberi tahu atasan dan penerima, mengirim laporan koreksi, menjelaskan penyebabnya, dan mengusulkan pemeriksaan berlapis agar tidak terulang.
D. Memperbaiki berkas laporan diam-diam tanpa memberi tahu penerima.
E. Menyusun laporan koreksi lengkap, lalu menunggu persetujuan atasan sebelum memberi tahu penerima.`,
      pembahasan: `Peringkat: C (5) > E (4) > D (3) > B (2) > A (1).
C poin 5 karena utuh: kesalahan diakui, pihak terdampak segera tahu, koreksi terkirim, dan ada pencegahan agar tidak berulang.
E poin 4: bertanggung jawab dan koreksinya siap, tetapi penerima terlanjur memakai angka keliru selama menunggu persetujuan.
D poin 3: angka akhirnya benar di berkas Anda, tetapi penerima memegang versi lama dan tidak ada jejak koreksi resmi.
B poin 2: melempar tanggung jawab kepada rekan merusak kepercayaan dan tidak menyelesaikan kesalahan.
A poin 1: menutupi kesalahan adalah pelanggaran integritas profesional, apa pun kecilnya angka yang keliru.`,
    },
  },
  {
    materialId: 'tkp-antiradikal',
    langkah: [
      'Kenali bentuk masalahnya: hoaks, ujaran kebencian, ajakan memusuhi kelompok tertentu, atau rekan yang mulai terpapar paham ekstrem. Pisahkan antara paham yang harus ditolak dan orang yang tetap harus diperlakukan manusiawi.',
      'Saring tanda bahaya poin 1–2: meneruskan pesan provokatif "agar waspada", ikut menyebarkan kebencian, main hakim sendiri, atau diam total padahal ada risiko nyata bagi orang lain.',
      'Cari bahan wajib poin 5: tidak meneruskan, meluruskan dengan fakta dari sumber resmi secara tenang, mengajak berhenti, dan melaporkan lewat jalur resmi bila berlanjut atau membahayakan.',
      'Bedakan poin 4 dari poin 5: poin 4 biasanya menghentikan penyebaran (menghapus pesan sebagai admin) tetapi tanpa edukasi dan tanpa laporan; poin 5 menambah klarifikasi dan tindak lanjut resmi.',
      'Opsi membalas menyerang pengirim umumnya poin 3: niat menolaknya benar, tetapi caranya memperkeruh suasana dan bisa menjadi provokasi balasan.',
      'Jaga batasnya: perbedaan keyakinan dan pendapat yang sah dihormati; yang dilawan adalah ajakan kekerasan, kebencian, dan pemaksaan paham, bukan identitas seseorang.',
    ],
    contoh: {
      soal: `Di grup percakapan kantor, seorang rekan membagikan pesan berantai berisi tuduhan tanpa sumber yang mengajak memusuhi kelompok tertentu. Sikap Anda adalah...
A. Meneruskan pesan itu ke grup lain agar semua orang waspada.
B. Diam saja dan keluar dari grup percakapan tersebut.
C. Membalas dengan kata-kata keras kepada pengirim di grup agar ia jera.
D. Menegur dengan sopan, meluruskan informasi dengan rujukan resmi, mengajak grup berhenti menyebarkannya, dan melaporkan ke admin atau jalur resmi bila berlanjut.
E. Menghapus pesan tersebut sebagai admin grup tanpa penjelasan apa pun.`,
      pembahasan: `Peringkat: D (5) > E (4) > C (3) > B (2) > A (1).
D poin 5 karena tegas pada pahamnya dan lembut pada orangnya: ada klarifikasi faktual, ajakan berhenti, dan jalur resmi bila pesan terus menyebar.
E poin 4: penyebaran berhenti, tetapi anggota grup tidak mendapat penjelasan dan pengirim tidak mendapat pembinaan maupun tindak lanjut.
C poin 3: menolak provokasi, namun dengan serangan balik yang mudah memicu konflik baru dan mengaburkan substansi klarifikasi.
B poin 2: Anda tidak ikut menyebar, tetapi membiarkan pesan kebencian bekerja pada anggota grup lain.
A poin 1: meneruskan pesan tanpa verifikasi berarti ikut menyebarkan hoaks dan kebencian, berlawanan dengan tugas menjaga persatuan.`,
    },
  },
];
