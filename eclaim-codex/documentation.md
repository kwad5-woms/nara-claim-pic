# E-Claim · Panduan implementasi portal PIC Insurance

Ekstrak paket ini ke root project dengan folder `references/` di sebelah dokumen. Jalankan **satu prompt per tahap** dari folder tersebut. Setiap prompt mengasumsikan tahap sebelumnya selesai. Tujuan akhirnya adalah portal desktop yang dapat dipakai untuk meninjau dan memutuskan klaim kendaraan dengan tampilan mengikuti rekaman.

## Acuan dan batas pekerjaan

[Desain Figma](https://www.figma.com/design/fcAwGh0udOChreeEpHjD2G/Untitled?node-id=0-1) · [Prototipe](https://www.figma.com/proto/fcAwGh0udOChreeEpHjD2G/Untitled?node-id=0-1)

The screenshots below are original video frames. Some show the page after scrolling. Match the application area only. Ignore the cursor, Figma toolbar, hotspot highlights and playback controls. Exact font names, spacing tokens and original vehicle photos were not available from Dev Mode. Use the closest local assets and record any visible differences.

**Lingkup rekaman:** login internal, dashboard, antrean, detail, keputusan PIC dan riwayat. Validator memeriksa dokumen sebelum PIC dan menerima hasil sesudahnya. Rekaman tidak memperlihatkan portal Validator, proses cetak SPK, isi Profil, atau pemulihan password. Hubungkan fitur itu bila sudah tersedia di project. Jika belum, catat dependensinya tanpa mengarang layar atau mengklaim integrasi sudah aktif.

## Tahap 1 · Struktur aplikasi dan data demo

> Periksa repository, instruksi lokal, stack, autentikasi, komponen, routing dan pola penyimpanan. Gunakan stack yang sudah ada. Jika repository kosong, gunakan Laravel + Blade + SQLite untuk demo lokal sebagai pilihan implementasi. Buat struktur minimum untuk pengguna PIC, klaim, lampiran, hasil validasi dan keputusan. Sediakan seed demo yang bisa dijalankan ulang. Pisahkan status validasi Validator dari keputusan PIC. Gunakan satu sumber data untuk dashboard, antrean dan riwayat agar angka ikut berubah setelah keputusan.

| Nomor klaim | Pemohon | Kendaraan | Keputusan awal |
|---|---|---|---|
| CLM-2026-024 | Rizky Aditya | Toyota Avanza | Menunggu approval |
| CLM-2026-023 | Maya Lestari | Honda Brio | Menunggu approval |
| CLM-2026-022 | Dewi Anggraini | Daihatsu Xenia | APPROVED |
| CLM-2026-021 | Arman Hakim | Suzuki Ertiga | REJECTED |
| CLM-2026-020 | Bima Prasetyo | Mitsubishi Xpander | APPROVED |

**Acceptance:** Five claims appear on the dashboard. Only the two VALID claims awaiting a PIC decision appear in Pengajuan Masuk. Use fictitious local credentials and sample attachments.

## Tahap 2 · Login, navigasi dan dashboard

> Buka gambar 01–03 sebelum menulis UI. Buat login dua panel: form putih di kiri dan panel biru berisi alur Validator → PIC → Validator di kanan. Implementasikan login, tampil/sembunyikan password, Ingat saya, proteksi halaman internal, dan Keluar sesuai pola project. Pada dashboard, cocokkan sidebar, penanda menu aktif, header, urutan empat kartu, grafik horizontal, Antrean keputusan dan tabel Klaim terbaru. Hubungkan Buka pengajuan ke antrean dan Lihat Detail ke klaim yang dipilih. Pertahankan label, urutan, perataan dan warna status pada gambar.

![Login](references/01-login.jpg)
![Dashboard bagian atas](references/02-dashboard.jpg)
![Dashboard saat digulir](references/03-dashboard-list.jpg)

**Acceptance:** Initial counters read 5 / 2 / 2 / 1. Opening the first pending row shows CLM-2026-024.

## Tahap 3 · Pengajuan Masuk dan Detail Claim

> Bangun daftar klaim VALID yang belum diputuskan. Sediakan pencarian nomor klaim atau nama pemohon, kontrol Filter dan Reset. Pilihan dalam filter tidak diperlihatkan; gunakan dimensi data yang tersedia dan dokumentasikan pilihan implementasimu. Pada detail, ikuti dua kolom: data pemohon dan kendaraan, laporan kejadian, GPS, kronologi, kerusakan dan bengkel di kiri; foto, STNK, SIM, surat kepolisian dan hasil validasi di kanan. Tampilkan status lampiran kosong secara eksplisit. Sediakan pratinjau untuk berkas yang tersedia. Letakkan Reject dan Approve di bagian bawah seperti gambar. Pertahankan tautan kembali ke Pengajuan Masuk.

![Daftar setelah klaim 024 disetujui](references/08-inbox.jpg)
![Detail bagian atas](references/04-detail.jpg)
![Detail bagian bawah](references/05-decision.jpg)

**Acceptance:** The same claim opens from either entry point. Claim 024 shows VALID in the validation panel and Menunggu approval in the claim header. Its missing police report has no active preview.

## Tahap 4 · Approve dan Riwayat Keputusan

> Saat Approve diklik, buka modal konfirmasi berisi nomor klaim, nama pemohon dan tujuan Cetak SPK. Batal atau tutup mengembalikan pengguna ke detail. Hanya “Ya, approve” yang menyimpan keputusan. Di server, periksa peran PIC, status VALID dan keputusan masih pending. Simpan keputusan, PIC, waktu dan tujuan tindak lanjut dalam satu transaksi. Lindungi dari klik ganda dan dua PIC yang memutuskan bersamaan. Bila integrasi Validator belum ada, simpan status siap ditindaklanjuti secara lokal. Arahkan ke Riwayat Keputusan dengan pesan hasil, baris baru, badge dan catatan sesuai gambar.

![Konfirmasi approve](references/06-approve.jpg)
![Riwayat sesudah approve](references/07-history-approved.jpg)

**Acceptance:** Approving 024 leaves only 023 in the queue. Counters become 5 / 1 / 3 / 1. Refreshing the page preserves the decision.

## Tahap 5 · Reject dengan alasan wajib

> Saat Reject diklik, buka modal “Isi remarks penolakan”. Untuk menyamai demo, tampilkan dua pilihan: “Perjelas foto kerusakan.” dan “Verifikasi kembali data kejadian.” Jika Lanjutkan diklik tanpa pilihan, tetap di modal dan tampilkan “Pilih remarks sebelum melanjutkan.” Setelah alasan dipilih, Lanjutkan membuka Konfirmasi REJECT yang menampilkan klaim dan alasan. Ubah remarks kembali ke langkah sebelumnya. Hanya “Ya, reject” menyimpan keputusan dan alasan, dengan pemeriksaan server dan transaksi yang sama seperti approve. Catat tujuan tindak lanjut validasi ulang dan tampilkan hasil di riwayat.

![Pilihan catatan](references/09-remarks.jpg)
![Validasi saat alasan kosong](references/10-validation.jpg)
![Konfirmasi reject](references/11-reject.jpg)
![Riwayat akhir](references/12-history-final.jpg)

**Acceptance:** Rejecting 023 with the second reason puts that exact reason in history. The queue is empty, the counters read 5 / 0 / 3 / 2, and refreshing cannot create a second decision.

## Tahap 6 · Pemeriksaan akhir

> Jalankan aplikasi dari seed awal. Ikuti urutan rekaman: login → dashboard → detail 024 → approve → riwayat → pengajuan masuk → detail 023 → reject tanpa alasan → pilih alasan → konfirmasi → riwayat. Cek juga Batal, Ubah remarks, pencarian, reset, filter status riwayat, refresh dan akses langsung tanpa login. Bandingkan tangkapan layar implementasi dengan referensi pada posisi scroll yang sama. Koreksi selisih terbesar dulu: proporsi sidebar, pembagian kolom, kepadatan tabel, posisi tombol, lalu tipografi dan warna. Laporkan cara menjalankan project, akun demo lokal, hasil pemeriksaan dan perbedaan yang masih terlihat.

**Done when:** Both decisions persist, history agrees with the queue and dashboard, and the desktop screens match the supplied references as closely as the available assets allow.
