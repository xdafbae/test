Proses Bisnis Sistem Pembelian & Validasi Aksesoris
Sistem ini digunakan untuk mencatat pembelian aksesoris oleh Petugas A dan melakukan proses validasi ulang oleh Petugas B. Tujuan validasi adalah memastikan tidak ada kesalahan input, manipulasi data, atau ketidaksesuaian jumlah barang.
Authentication & Role Management
Sistem memiliki fitur Register + Login dengan field berikut:
Username
Password
Password Confirmation
Role
petugas_a
petugas_b
Catatan:
 Role menentukan akses fitur pada sistem.
Input Pembelian Aksesoris (Petugas A)
Role petugas_a dapat membuat data pembelian aksesoris dengan field:
Nama Aksesoris
Qty (disimpan sebagai qty_a)
Harga
Catatan (opsional)
 	Ketentuan:
Petugas A dapat CRUD (Create, Read, Update, Delete). 
Qty yang diinput Petugas A tidak terlihat oleh Petugas B.
Setelah Petugas A membuat data, status validasi otomatis = pending.
Semua data otomatis menyimpan user_id sesuai user yang login (untuk audit trail).


Validasi Pembelian (Petugas B)
Role petugas_b dapat melakukan validasi pembelian yang diinput Petugas A dengan klik button validasi.


Yang dapat dilihat Petugas B:
Nama Aksesoris
Harga
Catatan 
Status Validasi
(Qty milik Petugas A tidak ditampilkan.)
Yang diinput Petugas B:
Qty Validasi (qty_b)
Logika Validasi:
Jika qty_b === qty_a → Status = Valid
Jika qty_b !== qty_a → Status = Tidak valid / gagal validasi
Setelah validasi berhasil dilakukan, status pembelian langsung diperbarui dari “pending” menjadi “valid”.
Ketentuan Tambahan:
Petugas B tidak bisa mengedit/hapus data Petugas A.
Sistem mencatat user_id Petugas B yang melakukan validasi (audit).




Teknologi yang Wajib Digunakan (Instruksi Pengerjaan Test)
Kandidat wajib mengerjakan sistem menggunakan teknologi berikut:
Backend: Laravel
Database: MySQL
Frontend: React.js
Struktur API, logic, validasi, dan aturan role harus diterapkan sesuai proses bisnis di atas.

