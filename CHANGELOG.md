# Changelog

Semua perubahan penting proyek dicatat di sini, dengan entri terbaru di bagian atas.

Tanggal menggunakan tanggal commit GitHub (UTC). Hash dan pesan commit merujuk commit pekerjaan yang dicatat, bukan commit yang menambahkan entri changelog ini. Riwayat commit Git tetap menjadi sumber untuk menelusuri commit pencatatan changelog.

## 2026-12-22

### Penyelesaian pencatatan
- **Branch:** `chore/rapikan-struktur-proyek`
- **HEAD pekerjaan:** `d2477327f7d9a71db8f56627af923b06673cfd26`
- **Commit:** `docs: mark documentation workflow task complete`
- **Changed:** Menandai seluruh checklist tata kelola changelog dan dokumentasi sebagai selesai di `TUGAS.md`.


### Dokumentasi dan aturan pemeliharaan
- **Branch:** `chore/rapikan-struktur-proyek`
- **HEAD pekerjaan:** `ebc6914b1fd7a9d230321591fc5bf58688514c90`
- **Commit:** `docs: clarify architecture documentation policy`
- **Changed:** Menegaskan bahwa `docs/arsitektur.md` hanya perlu diperbarui saat struktur, alur, modul, data, integrasi, atau mekanisme PWA berubah. Dokumentasi tidak boleh menahan implementasi maupun pengujian fitur.

- **Branch:** `chore/rapikan-struktur-proyek`
- **HEAD pekerjaan:** `28811bcd392ba8c71f0a09df546909e85e685a2c`
- **Commit:** `docs: define changelog and architecture update rules`
- **Changed:** Menambahkan aturan pencatatan changelog, validasi hash setelah commit, format tanggal, kategori perubahan, dan batas kewajiban pembaruan dokumentasi arsitektur di `AGENTS.md`.

- **Branch:** `chore/rapikan-struktur-proyek`
- **HEAD pekerjaan:** `73283022d6dc944f856f6440a7869b88e9aae111`
- **Commit:** `docs: align task scope with approved documentation update`
- **Changed:** Menyelaraskan daftar tugas agar pembaruan `AGENTS.md` yang telah disetujui tercakup dan tidak bertentangan dengan larangan pada tugas sebelumnya.

- **Branch:** `chore/rapikan-struktur-proyek`
- **HEAD pekerjaan:** `27411be16cb28a0928d84cd2b095a64dcd2d5178`
- **Commit:** `docs: add changelog and documentation workflow task`
- **Added:** Mencatat pekerjaan pembuatan changelog dan aturan pemeliharaan dokumentasi di `TUGAS.md`.

### Fondasi struktur dan pemeriksaan proyek
- **Branch:** `chore/rapikan-struktur-proyek`
- **HEAD pekerjaan:** `3a8fbe1a064f48485fec1996837c5e02e3046679`
- **Commit:** `chore: add project docs and structure checks`
- **Added:** Tes struktur berbasis Node.js di `tests/structure.test.js` dan dokumentasi arsitektur awal di `docs/arsitektur.md`.
- **Changed:** Daftar precache service worker disesuaikan dengan struktur direktori baru, manifest dimasukkan, dan versi cache dinaikkan.
- **Fixed:** URL CDN PeerJS di `index.html` diperbaiki agar menggunakan URL absolut yang benar.
- **Tests:** Tercatat 3 tes struktur lulus dan pemeriksaan sintaks JavaScript lulus. Pengujian browser desktop, HP, dan multiplayer dua perangkat belum dijalankan.

### Perapian struktur sumber
- **Branch:** `chore/rapikan-struktur-proyek`
- **HEAD pekerjaan:** `9f3b1dbb1ede9f88c9245499b62bee236d88a4cd`
- **Commit:** `chore: organize source files into folders`
- **Changed:** Memindahkan stylesheet ke `assets/css/`, data contoh ke `data/`, serta mengelompokkan JavaScript ke `js/core/` dan `js/features/`.
