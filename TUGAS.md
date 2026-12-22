# TUGAS

> Diurus oleh agen sesuai AGENTS.md bagian 9. Pemilik repo cukup menulis permintaan di chat.
> Saat tugas ditutup, kosongkan hanya bagian "Tugas aktif". Bagian lain jangan dihapus.

## Tugas aktif

### Lengkapi fondasi struktur, dokumentasi, dan pengujian
- **Status:** menunggu persetujuan
- **Branch:** chore/rapikan-struktur-proyek
- **Tanggal mulai:** 2026-12-23

#### Tujuan
Melengkapi hasil perapian struktur proyek dengan konvensi aset statis, tes otomatis ringan tanpa dependensi baru, dokumentasi hubungan antarmodul, serta pemeriksaan browser.

#### Checklist
| No | Pekerjaan | File terkait | Status | Bukti atau tes |
|----|-----------|--------------|--------|----------------|
| 1 | Audit referensi gambar, ikon, font, dan aset statis; susun lokasi aset yang memang diperlukan | index.html, js/**, assets/**, manifest.json | BELUM | Daftar referensi dan lokasi |
| 2 | Perbaiki URL CDN PeerJS yang saat ini salah terbentuk di index.html | index.html | BELUM | Pastikan URL script benar dan ter-load |
| 3 | Tambahkan tes otomatis ringan memakai kemampuan bawaan Node.js, tanpa library baru | tests/** | BELUM | Jalankan node --test |
| 4 | Dokumentasikan entry point, urutan pemuatan script, pembagian core/features, data, dan service worker | docs/arsitektur.md | BELUM | Cocokkan dokumentasi dengan file aktual |
| 5 | Audit dan sesuaikan daftar cache serta versi cache PWA jika perubahan aset/index memang memerlukannya | sw.js | BELUM | Periksa URL cache dan strategi update |
| 6 | Jalankan pemeriksaan browser desktop dan HP sejauh akses memungkinkan; catat hasil serta batasan | index.html, sw.js, seluruh fitur terkait | BELUM DITES | Console, pemuatan aset, navigasi, refresh; multiplayer bila terdampak |

#### Jangan diubah
- Jangan mengubah format data soal, localStorage, atau protokol pesan multiplayer.
- Jangan menambah dependensi, framework, atau layanan eksternal.
- Jangan mengubah konfigurasi GitHub Actions/deploy.
- Jangan mengubah AGENTS.md atau branch main.
- Jangan melakukan refactor fitur yang tidak terkait.

#### Selesai kalau
- Lokasi aset statis jelas dan seluruh referensinya valid.
- Kesalahan URL PeerJS diperbaiki.
- Tes otomatis dapat dijalankan tanpa dependensi tambahan.
- Dokumentasi arsitektur sesuai implementasi aktual.
- Cache PWA konsisten dengan file yang digunakan.
- Hasil tes browser dicatat; hal yang tidak bisa dijalankan ditandai BELUM DITES.

#### Pertanyaan yang belum jelas
- Belum ada. Jika audit menemukan aset yang perlu dipindah atau perubahan di luar daftar file, berhenti dan minta persetujuan.

#### Perubahan rencana
- [2026-12-23] Audit awal menemukan src PeerJS di index.html salah karena prefiks js/features/ ikut menempel pada URL CDN. Perbaikan dimasukkan ke rencana karena menghalangi tes browser.

#### Ditunda atau temuan lain (jangan dikerjakan tanpa persetujuan)
- -

#### Langkah berikutnya
- Menunggu persetujuan pemilik repo atas rencana sebelum mengubah kode.
