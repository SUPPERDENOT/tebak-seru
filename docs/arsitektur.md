# Arsitektur Tebak Seru

## Gambaran umum

Tebak Seru adalah aplikasi web tanpa bundler. `index.html` menjadi entry point dan memuat stylesheet serta skrip JavaScript klasik secara berurutan. Objek dan fungsi didefinisikan pada scope global, sehingga urutan pemuatan merupakan bagian dari kontrak aplikasi.

## Struktur direktori

- `index.html`: markup semua layar, kontrol UI, serta urutan pemuatan skrip.
- `assets/css/style.css`: stylesheet utama.
- `js/core/`: logika inti yang dipakai lintas fitur.
- `js/features/`: fitur UI dan pengalaman pemain.
- `data/soal-contoh.json`: data soal awal saat penyimpanan lokal belum tersedia.
- `manifest.json`: metadata instalasi PWA.
- `sw.js`: service worker dan daftar precache.
- `tests/`: pemeriksaan struktur dan referensi aset menggunakan test runner bawaan Node.js.

## Modul inti

| File | Tanggung jawab |
| --- | --- |
| `soal.js` | Normalisasi, validasi, penyimpanan, dan pemuatan kuis melalui localStorage serta data contoh. |
| `skor.js` | Perhitungan poin dan pengurutan skor. |
| `suara.js` | Efek suara dan musik yang dibuat melalui Web Audio API. |
| `koneksi.js` | Koneksi PeerJS/WebRTC antara host dan peserta. |
| `app.js` | Orkestrasi alur host/peserta, ronde, pesan multiplayer, dan registrasi service worker. |
| `baca.js` | Antrean pembacaan teks melalui layanan text-to-speech. |
| `nama.js` | Pembuatan nama acak dan penyaringan nama. |
| `config.js` | Konfigurasi integrasi mode lain; saat ini tidak dimuat oleh `index.html`. |

## Modul fitur

- `avatar.js`, `profil.js`, `reaksi.js`, `maskot.js`: identitas, progres, reaksi, dan umpan balik visual pemain.
- `pustaka.js`, `editor-soal.js`, `impor.js`, `laporan.js`: pengelolaan kuis, penyuntingan, impor, dan laporan.
- `lobi.js`: ruang tunggu, kesiapan, tim, serta papan coret-coret.
- `tema.js`: pilihan tema tampilan.
- `mini.js`, `memori.js`, `hitung.js`, `dino.js`: mini game.
- `pr.js`: mode latihan mandiri.

Modul berinteraksi melalui objek global (misalnya `App`, `Soal`, `Konek`, `Pustaka`, dan `Tema`) serta elemen DOM dengan ID yang didefinisikan di `index.html`.

## Urutan pemuatan

Urutan skrip di bagian akhir `index.html` harus dipertahankan. `soal.js`, `skor.js`, `suara.js`, dan `koneksi.js` dimuat sebelum `app.js`; fitur yang dipanggil oleh alur utama dimuat setelahnya. Jangan mengubahnya menjadi modul ES atau mengacak urutannya tanpa refactor terencana.

PeerJS dimuat dari CDN sebelum skrip aplikasi karena `koneksi.js` menggunakan konstruktor global `Peer`.

## Data dan media

- Kuis, profil, dan progres disimpan pada penyimpanan browser (localStorage/sessionStorage).
- Data contoh dibaca dari `data/soal-contoh.json`.
- Gambar soal yang diunggah dikompresi menjadi data URL dan disimpan bersama data kuis; gambar tidak memerlukan file aset terpisah.
- Ikon/avatar utama menggunakan emoji dan CSS. Audit tidak menemukan kumpulan file gambar/ikon statis yang perlu dipindahkan ke `assets/images` atau `assets/icons`.
- Font Baloo 2, PeerJS, dan layanan text-to-speech diambil dari layanan eksternal.

## PWA dan cache

`app.js` mendaftarkan `sw.js`. Service worker melakukan precache terhadap entry point, manifest, stylesheet, skrip aplikasi, dan data contoh. Jika daftar file yang di-cache berubah, perbarui daftar `F` dan naikkan konstanta cache `C` agar instalasi lama tidak memakai cache kedaluwarsa.

## Pengujian

Jalankan pemeriksaan statis dengan Node.js:

```sh
node --test tests/*.test.js
```

Tes ini memeriksa referensi lokal di HTML, URL CDN PeerJS, dan keberadaan file precache. Tes ini bukan pengganti pengujian UI, perangkat HP, atau multiplayer dua perangkat.


## Kebijakan pemeliharaan dokumentasi

Dokumen ini adalah referensi untuk memahami struktur dan alur aplikasi, bukan gerbang atau prasyarat pengerjaan fitur.

Perbarui bagian yang terdampak ketika perubahan mengubah struktur direktori, tanggung jawab modul, urutan/alur utama, komunikasi antarmodul, model atau penyimpanan data, integrasi, maupun mekanisme PWA. Perubahan bug lokal, teks, styling, atau UI yang tidak mengubah arsitektur tidak wajib mengubah dokumen ini.

Implementasi dan pengujian fitur boleh berjalan lebih dahulu. Jika dokumentasi arsitektur belum sempat diperbarui, catat sebagai tindak lanjut dan selesaikan tanpa menahan pekerjaan fitur.
