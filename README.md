# Anggaran Keluarga Hartono

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/yorstann/anggaran-keluarga-hartono-2/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/yorstann/anggaran-keluarga-hartono-2/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Perencana anggaran rumah tangga berbahasa Indonesia, dalam Rupiah — untuk
Keluarga Hartono di Yogyakarta (Andi, staf gudang; Sari, katering rumahan;
Raka dan Nisa). Situs statis yang benar-benar berfungsi: buka
`app/index.html` di peramban, tanpa server dan tanpa jaringan. Semua angka
tersimpan lokal di peramban (localStorage); tidak ada data yang dikirim ke
mana pun.

Satu angka, satu sumber: pemasukan Rp14.000.000, rencana amplop
Rp13.701.000, terpakai Rp13.534.000, sisa kas Rp466.000 — dan 32 transaksi
November dijumlahkan tepat ke angka tiap amplop, jadi kartu, donat, tren,
dan daftar transaksi tidak pernah selisih satu sama lain.

## Run it

```sh
# Buka langsung di peramban, tanpa server:
# app/index.html
# atau sajikan dari folder app:
cd app && python3 -m http.server 8080
```

## Yang bisa dilakukan

- **Ringkasan November 2026** — pemasukan Rp14.000.000, terpakai
  Rp13.534.000, sisa kas Rp466.000, dan dana darurat 3,1 bulan; donat
  pengeluaran per kelompok; peringatan amplop (2 jebol, 5 hampir penuh);
  tren pemasukan vs pengeluaran Juni–November; tautan ke empat halaman baru.
- **Amplop (zero-based)** — 17 amplop dalam tiga kelompok; setiap rupiah
  pemasukan ditugaskan sampai sisa yang belum ditugaskan Rp299.000. Batas
  tiap amplop bisa diubah langsung dan tersimpan di peramban; amplop yang
  jebol (PLN, Makan di Luar) terlihat merah, yang hampir penuh kuning.
- **Arus Kas 12 bulan (baru)** — Desember 2025–November 2026, sisa total
  Rp9.166.000 (rata-rata Rp763.833/bulan), bulan paling tipis Februari
  (Rp400.000), dan tiga skenario Desember: normal, katering sepi −20%
  (lengkap dengan rencana potongan berurutan), dan tambah 2 pesanan.
- **Kalkulator 50/30/20** — masukkan penghasilan sebulan dan lihat
  pembagian ideal kebutuhan/keinginan/tabungan dibandingkan dengan rencana
  keluarga ini (kebutuhan 56,9% karena KPR, tabungan tetap 21,4%).
- **Utang & Cicilan (baru)** — empat utang (KPR BTN Rp312.000.000, motor,
  paylater, cicilan HP 0%) dengan simulator snowball vs avalanche yang
  benar-benar menghitung: geser dana ekstra dan lihat bulan sampai lunas
  serta total bunga berubah. Paylater lunas 4 bulan; KPR ±14 tahun.
- **Jatuh Tempo (baru)** — 11 tagihan November yang sudah dibayar
  (Rp9.144.000) dan 11 tagihan Desember yang menunggu (Rp9.141.000),
  masing-masing bisa ditandai dibayar dan tersimpan di peramban.
- **Dana Darurat & Tujuan** — runway dana darurat 3,1 dari 6 bulan
  (Rp24.750.000 dari target Rp47.826.000 = 6× kebutuhan pokok), empat dana
  cadangan yang iurannya dijumlahkan tepat ke amplop Dana Cadangan
  (Rp850.000/bulan), dan target Umrah 2028 serta laptop Raka.
- **Transaksi** — 32 transaksi November yang nyata dan konsisten dengan
  amplop; tambah transaksi, hapus yang ditambahkan sendiri, cari, saring
  per amplop, unduh CSV/JSON.
- **Harga & Acuan (baru)** — harga enam bahan pokok dari PIHPS Bank
  Indonesia 27 November 2026 (total Rp983.650/bulan), UMK Kota Yogyakarta
  2026 Rp2.827.593 (Keputusan Gubernur DIY No. 443 Tahun 2025), UMP DIY
  Rp2.417.495, dan catatan jujur bahwa keluarga ini belum terdaftar BPJS
  Kesehatan (Rp140.000/bulan untuk empat orang).
- **Tips Hemat** — delapan langkah yang spesifik untuk keluarga ini,
  masing-masing dengan perkiraan hemat per bulan (total potensi
  ±Rp2.163.000/bulan), plus urutan pemakaian kalau semuanya dijalankan.
- **Layout HP** — tampil penuh tanpa geser mendatar di lebar 390px.

## Struktur

- `app/index.html` — kerangka halaman, rel navigasi, dan wadah tampilan
- `app/style.css` — tampilan hijau hutan di atas kertas krem, responsif
- `app/data.js` — satu sumber angka: keluarga, 17 amplop, 32 transaksi,
  tren 6 dan 12 bulan, dana cadangan, tujuan, 4 utang, 22 tagihan jatuh
  tempo, harga pasar PIHPS, acuan upah, tips — plus simulator pelunasan
- `app/charts.js` — donat dan grafik batang SVG buatan tangan, tanpa library
- `app/views.js` — render kesepuluh tampilan dan semua interaksi
- `app/main.js` — state localStorage, routing hash, dan tampilan staged
  `?shot=`
- `main.ts` — menyalin `app/` dan `screenshots/` ke `/output` lalu menulis
  `dossier.json` (memeriksa batas dan memastikan dossier deterministis)
- `shots.json` — tampilan yang dipakai untuk keempat screenshot

Dibangun untuk bounty make.fun "Make the best household budget site".
Coba make.fun sendiri: https://make.fun/r/2qd39n6s
