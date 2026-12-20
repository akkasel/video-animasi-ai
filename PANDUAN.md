# Panduan dari nol

Ada dua jalur. Jalur A paling gampang dan tidak perlu pasang apa-apa. Jalur B untuk yang mau menjalankan semuanya di laptop sendiri.

| | Jalur A: chat biasa | Jalur B: tab Code di laptop |
|---|---|---|
| Yang dipasang | Tidak ada | Aplikasi Claude desktop |
| Akun Claude | Gratis atau berbayar | Harus berbayar |
| Tempat render | Server Claude | Laptop kamu |
| Kuota | Gratis cepat habis, berbayar lebih lega | Memakai kuota langganan |

Setiap langkah ada tanda "Berhasil kalau", supaya kamu tahu kapan boleh lanjut.

## Jalur A: chat biasa

### 1. Nyalakan fitur eksekusi kode

1. Buka [claude.ai](https://claude.ai) dan masuk. Bisa juga lewat aplikasi desktop atau HP.
2. Buka Settings, lalu Capabilities. Pastikan **Code execution and file creation** menyala.

Berhasil kalau: toggle itu berstatus aktif.

### 2. Mulai chat baru dan tempel perintah

Salin alamat halaman GitHub proyek ini dari address bar, lalu tulis di chat baru:

```
Ikuti panduan di <alamat halaman GitHub ini>, lalu bikinin video tentang Perang Babi tahun 1859
```

Ganti ceritanya sesukamu. Kalau belum punya ide, tulis "kasih 3 ide cerita dulu".

Kalau Claude bilang tidak bisa membuka GitHub: klik **Code, Download ZIP** di halaman GitHub, lampirkan ZIP-nya ke chat, dan tulis `Ikuti panduan di dalam ZIP ini, bikinin video tentang ...`.

Berhasil kalau: Claude mulai memasang proyek (sekitar 2 sampai 5 menit) lalu mengajukan pertanyaan pertama.

### 3. Jawab pertanyaan, setujui naskah

Claude akan:

1. Bertanya soal narasi dan kata kunci ajakan di akhir video.
2. Mengecek fakta dan menunjukkan naskah. Baca dan setujui, atau minta diubah.
3. Kalau pakai ElevenLabs: Claude memberi naskahnya, kamu buat suaranya di [elevenlabs.io](https://elevenlabs.io), unduh MP3-nya, lalu lampirkan di chat.
4. Menunjukkan rencana gambar per kalimat. Setujui atau minta diubah.

Berhasil kalau: kamu sudah menyetujui naskah dan rencana gambar. Ubah di tahap ini jauh lebih murah daripada setelah render.

### 4. Tonton draf

Claude membuat draf kecil. Perkirakan 10 sampai 30 menit. Selama itu, biarkan chat terbuka dan jangan tutup tab atau aplikasinya.

Tonton draf, lalu sebutkan detik yang mau diubah. Contoh: "detik 12 mukanya kepotong, mundurin kameranya". Hasil pertama belum tentu pas, biasanya perlu satu sampai dua kali revisi.

Berhasil kalau: kamu menerima file `.mp4` draf dan bisa memutarnya.

### 5. Terima video final

Setelah draf disetujui, Claude merender versi final 1080p. Ini lebih lama dari draf, bisa satu jam atau lebih.

Kalau proses berhenti di tengah jalan (kuota habis, chat terputus), tulis `lanjutkan render`. Render dibagi per potongan, jadi potongan yang sudah jadi tidak diulang.

Berhasil kalau: kamu menerima file final berukuran 1080x1920 dan durasi sekitar 30 detik.

## Jalur B: tab Code di laptop

Butuh langganan Claude berbayar. Dokumentasi Claude Code menyebut tab Code tidak tersedia di paket gratis.

### 1. Pasang aplikasi Claude

1. Unduh aplikasi desktop dari halaman [Claude Code desktop](https://code.claude.com/docs/en/desktop-quickstart) (Mac atau Windows).
2. Masuk dengan akun berbayar kamu.

Berhasil kalau: kamu melihat tab **Code**.

### 2. Taruh folder proyek

1. Klik **Code, Download ZIP** di halaman GitHub ini, lalu ekstrak (di Windows: klik kanan, **Extract All**).
2. Pindahkan foldernya ke tempat yang gampang dicari, misalnya Dokumen. Hindari folder yang tersinkron otomatis (OneDrive, iCloud, Google Drive).

Berhasil kalau: kamu melihat `README.md` dan folder `src` langsung di dalam foldernya. Kalau yang terlihat cuma satu folder lagi dengan nama sama, itu folder yang benar ada di dalamnya.

### 3. Buka di Claude

1. Di tab **Code**, pilih folder proyek sebagai folder kerja.
2. Ketik: `Siapkan proyek ini`. Setujui kalau Claude minta izin. Sekitar 2 sampai 5 menit dan butuh internet.
3. Ketik: `/bikin-video-animasi-dengan-ai Perang Babi tahun 1859`.

Berhasil kalau: Claude menulis bahwa proyek siap, lalu mengajukan pertanyaan pertama. Langkah berikutnya sama dengan jalur A, mulai dari langkah 3.

Kalau Node.js belum ada di laptop dan Claude memintanya, pasang versi **LTS** dari [nodejs.org](https://nodejs.org), restart laptop, lalu ulangi. Waktu render tergantung laptop. Laptop tanpa kartu grafis lebih lambat dan akan terasa berat saat merender. Itu normal.

## Tips hemat kuota

- Satu chat untuk satu video.
- Sebutkan perubahan sekaligus dalam satu pesan, jangan satu per satu.
- Setujui naskah dan rencana gambar dengan teliti. Perubahan setelah render jauh lebih mahal.
- Kalau kuota habis, tunggu sampai terisi lagi, lalu lanjutkan di chat yang sama.
- Di akun gratis, kerjakan satu tahap per sesi: naskah dulu, rencana gambar di sesi berikutnya, lalu render.

Kalau ada masalah, lihat [MASALAH.md](MASALAH.md), atau salin pesan error-nya ke Claude dan tulis "tolong perbaiki".
