# Panduan dari nol

Ikuti urutannya dari atas. Setiap langkah ada tanda "Berhasil kalau", supaya kamu tahu kapan boleh lanjut.

## Gambaran singkat

| Tahap | Waktu | Seberapa sering |
|---|---|---|
| Persiapan (langkah 1 sampai 4) | sekitar 20 menit | sekali saja |
| Render contoh (langkah 5) | 10 sampai 30 menit | sekali, untuk memastikan semuanya jalan |
| Bikin video baru (langkah 6) | setengah jam untuk naskah dan rencana gambar, ditambah waktu render | setiap video |

Waktu render tergantung laptop. Laptop tanpa kartu grafis lebih lambat. Render final (1080p) lebih lama dari draf, bisa sampai satu jam atau lebih. Selama render, biarkan aplikasi Claude tetap terbuka dan jangan tutup laptop.

## 1. Pasang Node.js

1. Buka [nodejs.org](https://nodejs.org), unduh versi **LTS**.
2. Jalankan file yang terunduh, klik Next sampai selesai. Pilihan bawaan sudah benar.
3. Restart laptop.

Berhasil kalau: setelah restart, Claude nanti bisa menjalankan perintahnya tanpa error `node tidak dikenal` (dicek otomatis di langkah 4).

## 2. Pasang aplikasi Claude

1. Unduh aplikasi desktop Claude dari halaman [Claude Code desktop](https://code.claude.com/docs/en/desktop-quickstart) (pilih Mac atau Windows).
2. Masuk dengan akun Claude kamu. Tab **Code** hanya tersedia untuk langganan berbayar.

Berhasil kalau: kamu melihat tab **Code** di aplikasi. Kalau tab itu tidak ada, akun kamu belum berlangganan berbayar.

## 3. Taruh folder proyek

1. Ekstrak file ZIP ini (di Windows: klik kanan, **Extract All**).
2. Di dalamnya ada folder `bikin-video-animasi-dengan-ai`. Pindahkan ke tempat yang gampang dicari, misalnya folder Dokumen.
3. Hindari folder yang tersinkron otomatis (OneDrive, iCloud, Google Drive). Proyek ini membuat banyak file kecil dan sinkronisasi bikin lambat.

Berhasil kalau: kamu membuka folder `bikin-video-animasi-dengan-ai` dan langsung melihat file `README.md`, `PANDUAN.md`, dan folder `src`. Kalau yang terlihat cuma satu folder lagi dengan nama sama, itu folder yang benar ada di dalamnya.

## 4. Buka di Claude

1. Buka aplikasi Claude, klik tab **Code**.
2. Pilih folder `bikin-video-animasi-dengan-ai` sebagai folder kerja.
3. Ketik: `Siapkan proyek ini`.
4. Claude akan memasang semua yang dibutuhkan. Kalau Claude minta izin menjalankan perintah, setujui. Proses ini sekitar 2 sampai 5 menit dan butuh internet.

Berhasil kalau: Claude menulis bahwa proyek sudah siap dan menawarkan render contoh.

## 5. Coba render contoh

Ketik: `Render draf contoh Perang Ketel`.

Hasilnya ada di folder `out`, nama file `ketel-draf.mp4`. Draf ukurannya kecil supaya cepat, perkirakan 10 sampai 30 menit. Selama render, laptop terasa berat dan kipas berisik. Itu normal.

Berhasil kalau: file `ketel-draf.mp4` bisa diputar dan durasinya sekitar 30 detik. Kalau gagal atau layar hitam, buka [MASALAH.md](MASALAH.md), atau salin pesan error-nya ke Claude dan tulis "tolong perbaiki".

## 6. Bikin cerita sendiri

Ketik `/bikin-video-animasi-dengan-ai` diikuti ceritanya. Contoh:

```
/bikin-video-animasi-dengan-ai Perang Babi tahun 1859
```

Claude akan:

1. Bertanya soal narasi dan kata kunci ajakan di akhir video.
2. Mengecek fakta dan menunjukkan naskah. Baca dan setujui, atau minta diubah.
3. Kalau pakai ElevenLabs: Claude memberi naskahnya, kamu buat suaranya di [elevenlabs.io](https://elevenlabs.io), unduh MP3-nya, lalu lampirkan di chat.
4. Menunjukkan papan adegan (rencana gambar per kalimat). Setujui atau minta diubah.
5. Membuat adegan, mengecek gambarnya sendiri, lalu merender draf.
6. Kamu tonton drafnya, sebutkan detik yang mau diubah. Contoh: "detik 12 mukanya kepotong, mundurin kameranya".
7. Setelah oke, Claude merender versi final: `out/<nama>-final.mp4`.

Hasil pertama belum tentu pas. Biasanya perlu satu sampai dua kali revisi.

## Tips hemat kuota Claude

- Pakai satu chat untuk satu video.
- Sebutkan perubahan sekaligus dalam satu pesan, jangan satu per satu.
- Setujui naskah dan papan adegan dengan teliti. Perubahan setelah render jauh lebih mahal.
- Kalau kuota habis, tunggu sampai terisi lagi, lalu lanjutkan di chat yang sama.
