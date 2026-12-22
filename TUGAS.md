# TUGAS

> Diurus oleh agen sesuai AGENTS.md bagian 9. Pemilik repo cukup menulis permintaan di chat.
> Saat tugas ditutup, kosongkan hanya bagian "Tugas aktif". Bagian lain jangan dihapus.

## Tugas aktif

### Lengkapi fondasi struktur, dokumentasi, dan pengujian
- **Status:** menunggu tes browser
- **Branch:** chore/rapikan-struktur-proyek
- **Tanggal mulai:** 2026-12-23

#### Tujuan
Melengkapi hasil perapian struktur proyek dengan konvensi aset statis, tes otomatis ringan tanpa dependensi baru, dokumentasi hubungan antarmodul, serta pemeriksaan browser.

#### Checklist
| No | Pekerjaan | File terkait | Status | Bukti atau tes |
|----|-----------|--------------|--------|----------------|
| 1 | Audit referensi gambar, ikon, font, dan aset statis; susun lokasi aset yang memang diperlukan | index.html, js/**, assets/**, manifest.json | SELESAI | Tidak ditemukan berkas gambar/ikon statis terpisah; gambar soal disimpan sebagai data URL, ikon memakai emoji/CSS. |
| 2 | Perbaiki URL CDN PeerJS yang salah terbentuk di index.html | index.html | SELESAI | URL kini absolut ke cdnjs PeerJS 1.5.4. |
| 3 | Tambahkan tes otomatis ringan memakai kemampuan bawaan Node.js, tanpa library baru | tests/structure.test.js | SELESAI | `node --test tests/*.test.js`: 3 tes lulus. |
| 4 | Dokumentasikan entry point, urutan pemuatan script, pembagian core/features, data, dan service worker | docs/arsitektur.md | SELESAI | Dokumentasi dibuat berdasarkan struktur dan alur kode yang diaudit. |
| 5 | Audit dan sesuaikan daftar cache serta versi cache PWA | sw.js | SELESAI | Daftar precache memakai path baru, mencakup manifest, dan versi cache dinaikkan ke ts-2. |
| 6 | Jalankan pemeriksaan browser desktop dan HP sejauh akses memungkinkan; catat hasil serta batasan | index.html, sw.js, seluruh fitur terkait | BELUM DITES | Belum dijalankan di browser nyata; butuh uji UI, HP, refresh, dan multiplayer dua perangkat. |

### Catatan tata kelola dokumentasi
- **Status:** SELESAI
- **Branch:** chore/rapikan-struktur-proyek
- **Tanggal mulai:** 2026-12-23

#### Tujuan
Membuat riwayat pekerjaan yang bisa ditelusuri melalui CHANGELOG.md dan menjaga docs/arsitektur.md tetap berguna tanpa menjadi penghambat implementasi fitur.

#### Checklist
| No | Pekerjaan | File terkait | Status | Bukti atau tes |
|----|-----------|--------------|--------|----------------|
| 1 | Buat CHANGELOG.md dengan tanggal, branch, hash commit/HEAD, pesan commit, dan rincian perubahan | CHANGELOG.md | SELESAI | Entri awal mencatat commit pekerjaan yang dapat diverifikasi; tanggal memakai tanggal commit GitHub (UTC). |
| 2 | Tetapkan aturan pembaruan changelog setiap pekerjaan selesai | AGENTS.md | SELESAI | Aturan tanggal, hash, kategori, dan pencatatan setelah commit ditambahkan. |
| 3 | Tegaskan bahwa dokumentasi arsitektur diperbarui hanya saat perubahan arsitektural relevan dan tidak boleh menahan fitur | docs/arsitektur.md | SELESAI | Kebijakan pemeliharaan ditambahkan; dokumentasi tidak menjadi prasyarat fitur. |

#### Jangan diubah
- Jangan mengubah kode aplikasi, format data, protokol multiplayer, service worker, atau konfigurasi deploy.
- Jangan mengubah branch main atau riwayat commit.

#### Selesai kalau
- CHANGELOG.md punya format konsisten dan entri awal yang bisa diverifikasi.
- AGENTS.md memuat prosedur pencatatan perubahan dan aturan hash commit yang akurat.
- docs/arsitektur.md menjelaskan batas kewajiban pembaruan dokumentasi.

#### Perubahan rencana
- [2026-12-23] Pekerjaan changelog dan tata kelola dokumentasi ditambahkan setelah disetujui pemilik repo.

#### Langkah berikutnya
- Selesaikan CHANGELOG.md, AGENTS.md, dan docs/arsitektur.md tanpa mengubah implementasi aplikasi.

#### Jangan diubah (tugas struktur sebelumnya)
- Jangan mengubah format data soal, localStorage, atau protokol pesan multiplayer.
- Jangan menambah dependensi, framework, atau layanan eksternal.
- Jangan mengubah konfigurasi GitHub Actions/deploy.
- Jangan mengubah branch main.
- Jangan melakukan refactor fitur yang tidak terkait.

#### Selesai kalau (tugas struktur sebelumnya)
- Lokasi aset statis jelas dan seluruh referensinya valid.
- Kesalahan URL PeerJS diperbaiki.
- Tes otomatis dapat dijalankan tanpa dependensi tambahan.
- Dokumentasi arsitektur sesuai implementasi aktual.
- Cache PWA konsisten dengan file yang digunakan.
- Hasil tes browser dicatat; hal yang tidak bisa dijalankan ditandai BELUM DITES.

#### Pertanyaan yang belum jelas
- Belum ada.

#### Perubahan rencana (tugas struktur sebelumnya)
- [2026-12-23] Audit awal menemukan src PeerJS di index.html salah karena prefiks js/features/ ikut menempel pada URL CDN. URL diperbaiki.
- [2026-12-23] Audit aset tidak menemukan gambar/ikon statis terpisah yang perlu dipindah; karena itu tidak dibuat folder kosong assets/images atau assets/icons.

#### Ditunda atau temuan lain (jangan dikerjakan tanpa persetujuan)
- Pemeriksaan browser desktop/HP dan multiplayer dua perangkat masih tertunda.
- Audit menemukan kredensial TURN tertanam di kode klien pada js/core/koneksi.js. Ini perlu penanganan keamanan terpisah: rotasi kredensial dan pemindahan penerbitan kredensial sementara ke sisi server. Tidak diubah dalam tugas ini karena berada di luar ruang lingkup yang disetujui.

#### Langkah berikutnya (tugas struktur sebelumnya)
- Jalankan pengujian browser desktop dan HP, termasuk refresh dan multiplayer dua perangkat; catat hasilnya.

### Pengarsipan changelog tahunan
- **Status:** SELESAI
- **Branch:** chore/rapikan-struktur-proyek
- **Tanggal mulai:** 2026-12-23

#### Tujuan
Menjadikan CHANGELOG.md indeks singkat dan menyimpan riwayat lengkap dalam arsip tahunan yang dikelompokkan per bulan, tanpa kehilangan keterlacakan commit.

#### Checklist
| No | Pekerjaan | File terkait | Status | Bukti atau tes |
|----|-----------|--------------|--------|----------------|
| 1 | Pindahkan seluruh riwayat 2026 ke docs/changelog/2026.md dan kelompokkan berdasarkan bulan | CHANGELOG.md, docs/changelog/2026.md | SELESAI | Arsip 2026 dibuat; seluruh entri historis dari indeks lama dipertahankan. |
| 2 | Jadikan CHANGELOG.md indeks arsip tahunan | CHANGELOG.md | SELESAI | Indeks menunjuk ke arsip 2026 dan menjelaskan aturan ringkas. |
| 3 | Tetapkan prosedur arsip tahunan dan pengelompokan bulanan | AGENTS.md | SELESAI | Aturan tahun berjalan, tanggal UTC, hash, dan kondisi pemecahan arsip dicatat. |
| 4 | Validasi tautan dan kelengkapan arsip; catat commit migrasi | CHANGELOG.md, docs/changelog/2026.md, AGENTS.md | SELESAI | File indeks dan arsip berhasil dibaca dari branch; seluruh entri lama dipertahankan; commit migrasi dicatat di arsip. |

#### Jangan diubah
- Jangan mengubah kode aplikasi, format data, protokol multiplayer, service worker, atau konfigurasi deploy.
- Jangan mengubah branch main atau riwayat commit.
- Jangan menghapus entri changelog historis.

#### Selesai kalau
- CHANGELOG.md hanya menjadi indeks yang mengarah ke arsip tahunan.
- Seluruh entri historis tetap ada di arsip 2026 dengan pengelompokan bulanan.
- AGENTS.md menjelaskan cara membuat arsip tahun baru tanpa membuat file bulanan rutin.
- Semua tautan internal yang relevan valid dan hash commit migrasi tercatat tanpa referensi hash yang mengada-ada.
