# RuangKelas • Smart School System

Aplikasi web untuk guru dengan antarmuka Bahasa Indonesia. Semua proses berjalan di peramban. Tidak perlu akun, kunci API, atau layanan AI eksternal.

## Menjalankan

Unduh ZIP repositori, ekstrak, lalu buka `apps/smart-school/index.html` di peramban modern yang mengizinkan penyimpanan lokal. Untuk alamat lokal yang konsisten, jalankan dari folder aplikasi dengan Python 3:

```sh
python -m http.server 8080 --bind 127.0.0.1
```

Buka http://127.0.0.1:8080/ dan gunakan alamat yang sama setiap kali. Aplikasi dimulai dengan 24 siswa fiktif dan dua kelas. Pilih **Kosongkan data** di Beranda untuk menghapus seluruh data lokal termasuk data tambahan Anda. Tindakan ini memerlukan konfirmasi dan tidak bisa dibatalkan.

## Alur kerja

1. **Siswa** — tambahkan nama samaran, NIS unik dan kelas. Pilih Kelola untuk mengubah atau menghapus. Gunakan pemilih kelas di bagian atas untuk membatasi tampilan.
2. **Presensi** — pilih tanggal dan isi status. Pengisian massal mempertahankan status yang sudah diisi. Persentase hari ini dihitung dari presensi yang sudah dicatat.
3. **Nilai** — pilih mata pelajaran, masukkan nilai 0–100 dan pindahkan fokus. Entri baru menggantikan nilai sebelumnya. Rerata dihitung dari semua entri terisi, termasuk nol.
4. **Jadwal** — masukkan jadwal mingguan. Sistem memeriksa kesamaan jam mulai untuk guru atau kelas yang sama.
5. **Asisten AI** — coba “Siapa yang tidak hadir?” atau “Saran kegiatan belajar”. Jawaban mengikuti filter kelas dan tanggal hari ini.
6. **Siswa → Unduh CSV** — ekspor identitas, nilai dan riwayat presensi kelas terpilih. CSV tidak mencakup jadwal dan tidak dapat diimpor kembali melalui aplikasi.

## Cara kerja AI

Klasifikasi teks lokal menggunakan TF-IDF dan kemiripan kosinus terhadap contoh berlabel di ai.js. Enam topik mencakup jumlah siswa, kehadiran, ketidakhadiran, nilai, jadwal, dan saran belajar. Aplikasi menghitung statistik dan memilih saran berbasis aturan untuk mata pelajaran dengan rerata terendah. Ambang 75 hanya contoh. Pertanyaan di luar topik dapat salah dikenali. Periksa hasil sebelum mengambil keputusan.

## Batas penggunaan

Prototipe satu pengguna. Data tersimpan di localStorage tanpa enkripsi khusus, tanpa autentikasi, sinkronisasi, maupun pencadangan otomatis. Menghapus data situs dapat menghilangkan catatan. Gunakan data fiktif saat mencoba. Sebelum penggunaan operasional dengan data siswa, siapkan kontrol akses, penyimpanan server yang terlindungi dan pencadangan. Jangan unggah data siswa atau CSV ke repositori publik.

## Pengujian

Dari folder aplikasi gunakan Node.js untuk pengujian klasifikasi dan logika:

```sh
node test.cjs
```

Untuk pengujian antarmuka ukuran 390 dan 1280 piksel di lingkungan pengembangan dengan Python:

```sh
python -m pip install playwright
python -m playwright install chromium
python test_browser.py
```
