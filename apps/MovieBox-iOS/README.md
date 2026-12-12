# MovieBox Play untuk iPhone

Prototipe independen untuk iOS 15 ke atas. Unduh [IPA uji](./MovieBox-Play-unsigned.ipa) dan tanda tangani dengan identitas serta profil provisioning yang berlaku untuk perangkat Anda sebelum memasang. Belum diuji pada iPhone. Tidak terkait dengan penerbit MovieBox.

- **Beranda** membuka [MovieBox Web](https://moviebox.ph/id) melalui SafariServices. Situs dapat mengalihkan ke domain lain. Periksa alamat sebelum masuk.
- **Akun → Buka situs untuk cek Premium** membuka situs yang sama. Ketersediaan menu, login dan hak berlangganan ditentukan oleh layanan. Aplikasi tidak memverifikasi, memberikan, atau memindahkan Premium dari Android.
- **Video lokal** menyimpan salinan melalui IndexedDB jika ruang tersedia. Simpan file asli Anda karena data aplikasi dapat dihapus. **Offline** hanya berisi video yang diimpor.
- **Tautan** menerima HTTPS untuk format yang didukung iOS seperti MP4 dan HLS. Tautan dan posisi terakhir disimpan lokal tanpa enkripsi tambahan. Hindari tautan dengan token rahasia.
- Pencarian hanya mencakup koleksi lokal dan contoh. Video dan gambar contoh berasal dari [Google sample bucket](https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4) dan memerlukan internet. Tidak ada konten APK atau data akun dalam paket.

## Build

Gunakan Python 3 dengan Pillow. Pada macOS dengan Xcode, jalankan `python3 package.py` untuk mengompilasi dengan SDK iPhoneOS. Pada Linux, pasang juga `ziglang==0.13.0`. Build Linux menggunakan deklarasi Objective-C minimal dan stub linker yang dibuat oleh cross.py. Hasilnya eksperimental dan belum melalui pengujian dengan SDK Apple. Jalankan `unzip -t MovieBox-Play-unsigned.ipa` untuk memeriksa arsip. Pemeriksaan ini tidak menguji instalasi atau pemutaran di iOS.

## 1.0.2

Build Linux menyisakan 4096 byte setelah perintah Mach-O untuk proses signing. Gunakan profil yang mengizinkan ID aplikasi akhir dan perangkat Anda. Jika profil memakai App ID spesifik, gunakan profil untuk aplikasi ini atau pilih ID yang sesuai dan yang Anda kuasai saat signing. Jangan memakai ID aplikasi lain yang sudah terpasang. IPA pada repositori belum ditandatangani. Pengujian penyisipan perintah tanda tangan dilakukan di memori tanpa kredensial Apple.
