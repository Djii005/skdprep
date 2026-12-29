# SKDPrep

**SKDPrep** adalah website gratis yang saya buat untuk membantu persiapan menghadapi tes **SKD CPNS** (Seleksi Kompetensi Dasar), disusun mengacu pada aturan **KepmenPANRB 674/2026**.

Tujuannya sederhana: menyediakan tempat latihan dan evaluasi yang rapi, nyaman dipakai, gratis tanpa paywall, dan bisa langsung digunakan tanpa wajib membuat akun.

## Apa saja yang ada di SKDPrep?

### 1. Simulasi CAT Penuh
- **5 paket simulasi penuh** (total 550 soal HOTS) yang mencakup **TWK, TIU, dan TKP**.
- Menggunakan format 110 soal dengan waktu 100 menit (serta opsi 130 menit untuk disabilitas sensorik netra) dan urutan subtes sesuai ujian resmi.
- Hasil langsung dibandingkan dengan **ambang batas (passing grade)** berdasarkan formasi yang dipilih.
- Dilengkapi papan coretan (scratchpad) di layar ujian dan penyimpanan otomatis agar progres tidak hilang.

### 2. Mode Latihan Lainnya
- **Latihan per subtes** (fokus TWK, TIU, atau TKP saja).
- **Mini TO** (20 soal) dan **Paket Acak** untuk latihan cepat.
- **Soal Harian** (10 soal per hari) lengkap dengan pencatat streak belajar.
- **Ulangi Soal Salah**, mengumpulkan soal-soal yang sebelumnya dijawab keliru agar bisa dilatih ulang.
- **Tantang Teman 1v1**, berbagi tautan agar teman mengerjakan 15 soal yang sama persis lalu membandingkan hasilnya.

### 3. Materi, Strategi & Glosarium
- Ringkasan materi untuk **21 subtopik** resmi, dilengkapi **langkah pengerjaan**, **contoh soal terbahas**, serta bagian **Trik & Jebakan** yang sering muncul di soal.
- **Glosarium** berisi 176 istilah penting beserta mode kartu kilat untuk hafalan cepat.
- Panduan **strategi manajemen waktu** saat menghadapi CAT.

### 4. Evaluasi & Analisis Kelemahan
- Pemetaan **kelemahan per subtopik** untuk melihat bagian mana yang paling perlu diperbaiki.
- Grafik perkembangan skor, analisis kecepatan menjawab, dan tipe kesalahan.
- Kartu hasil dan sertifikat latihan yang bisa dibagikan, serta opsi **cetak pembahasan** untuk dipelajari ulang.

### 5. Nyaman Dipakai Sehari-hari
- Bisa dipasang ke layar utama HP/desktop dan tetap **dapat dibuka saat offline** setelah kunjungan pertama.
- Tersedia pilihan **mode gelap**, mode baca sepia, dan pengatur waktu belajar (Pomodoro).

---

Dibuat oleh **Surya** ([@Djii005](https://github.com/Djii005)). Semoga membantu teman-teman pejuang ASN mempersiapkan SKD dengan lebih terarah.

---

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Build produksi: `npm run build`. Supabase bersifat opsional — tanpa
`VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` (lihat `.env.example`)
aplikasi berjalan 100% lokal sebagai tamu. Di Cloudflare, kedua variabel
itu diatur di dashboard environment variables, bukan di repo.

Catatan perbaikan terbaru: [docs/FIXES-2026-12-29.md](docs/FIXES-2026-12-29.md).
