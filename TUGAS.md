# TUGAS

> Diurus oleh agen sesuai AGENTS.md bagian 9. Pemilik repo cukup menulis permintaan di chat.
> Saat tugas ditutup, kosongkan hanya bagian "Tugas aktif". Bagian lain jangan dihapus.

## Tugas aktif

### Perbaiki panel Host yang tidak terbuka
- **Status:** perbaikan kode selesai; pengujian browser menunggu
- **Branch:** chore/rapikan-struktur-proyek
- **Tanggal mulai:** 2026-12-23

#### Tujuan
Memastikan tombol "Kuis Saya" dapat membuka panel Host saat data kuis contoh perlu dimuat.

#### Checklist
| No | Pekerjaan | File terkait | Status | Bukti atau tes |
|----|-----------|--------------|--------|----------------|
| 1 | Telusuri alur tombol Kuis Saya sampai pemuatan data kuis | index.html, js/features/pustaka.js, js/core/soal.js | SELESAI | Pustaka.buka() menunggu Soal.semua(); kegagalan fetch mencegah show('s-pustaka'). |
| 2 | Perbaiki path data contoh agar sesuai lokasi file aktual | js/core/soal.js | SELESAI | Fetch fallback kini memakai data/soal-contoh.json sesuai lokasi file. |
| 3 | Jalankan tes otomatis dan verifikasi panel Host di browser | tests/*.test.js, browser desktop/HP | BELUM DITES | Perlu tes lokal pemilik repo; multiplayer ikut diperiksa sebagai regresi. |

#### Jangan diubah
- Jangan mengubah format data soal, localStorage, atau protokol multiplayer.
- Jangan mengubah desain panel, service worker, atau konfigurasi deploy.
- Jangan mengubah branch main atau riwayat commit.
- Jangan mengerjakan isu lain di luar panel Host.

#### Selesai kalau
- Pustaka.buka() berhasil melewati pemuatan data contoh saat localStorage kosong.
- Panel Kuis Saya tampil saat tombol Kuis Saya ditekan.
- Tes otomatis lulus dan tes browser dicatat; yang belum bisa dijalankan ditandai BELUM DITES.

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
Membuat riwayat pekerjaan yang bisa ditelusuri melalui CHANGELOG.md dan menjaga docs/arsitektur.md tetap berguna tanpa menjadi penghambat implementasi.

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

### Perbaiki fallback Service Worker saat jaringan dan cache gagal
- **Status:** implementasi selesai; tes fokus lulus; suite penuh dan browser BELUM DITES
- **Branch:** chore/rapikan-struktur-proyek
- **Tanggal mulai:** 2026-12-23

#### Tujuan
Memastikan handler fetch Service Worker selalu menyelesaikan fallback dengan objek Response yang valid ketika jaringan gagal, termasuk saat file tidak tersedia di cache.

#### Checklist
| No | Pekerjaan | File terkait | Status | Bukti atau tes |
|----|-----------|--------------|--------|----------------|
| 1 | Ubah fallback agar memakai respons cache jika tersedia dan Response.error() jika tidak | sw.js | SELESAI | Commit `d1a3ab37928d0f4ad7b264f907d3304878e613fd` |
| 2 | Tambahkan tes regresi untuk cache hit dan cache miss tanpa dependensi baru | tests/sw.test.js | SELESAI | 3 tes fokus lulus; suite `tests/*.test.js` BELUM DITES |
| 3 | Catat perubahan dan hasil tes di changelog | docs/changelog/2026.md | SELESAI | Entri 2026-12-22 mencatat hash implementasi dan tes yang terverifikasi |

#### Jangan diubah
- Jangan mengubah strategi precache, daftar file precache, atau konfigurasi deploy.
- Jangan mengubah format data, localStorage, atau protokol multiplayer.
- Jangan mengubah branch main atau riwayat commit.
- Jangan menambahkan dependensi.

#### Selesai kalau
- Cache hit mengembalikan respons cache.
- Cache miss setelah kegagalan jaringan mengembalikan Response.error(), bukan undefined.
- Tes regresi lulus; jika tidak dapat dijalankan, tandai BELUM DITES.
- Changelog mencatat branch, tanggal, hash commit implementasi, pesan commit, dan hasil tes sebenarnya.

