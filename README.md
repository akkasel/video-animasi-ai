# Bikin Video Animasi dengan AI

Bikin video pendek animasi kartun 30 detik (1080x1920, cocok untuk Reels, TikTok dan Shorts) tentang cerita sejarah yang aneh. Kamu cukup ngobrol dengan Claude. Claude yang menulis naskah, menyusun adegan, dan merender videonya.

| Pembuka | Tengah | Penutup |
|---|---|---|
| ![Pembuka](docs/gambar/contoh-pembuka.jpg) | ![Tengah](docs/gambar/contoh-tengah.jpg) | ![Penutup](docs/gambar/contoh-penutup.jpg) |

Contoh di repo ini: **Perang Ketel (1784)**, perang yang korban paling terkenalnya sepanci sup.

## Cara pakai (tanpa pasang apa-apa)

1. Buka chat baru di [claude.ai](https://claude.ai) (web, aplikasi desktop, atau HP).
2. Pastikan fitur **Code execution and file creation** menyala: Settings, lalu Capabilities.
3. Salin alamat halaman GitHub ini dari address bar, lalu tulis di chat:

```
Ikuti panduan di https://github.com/akkasel/video-animasi-ai, lalu bikinin video tentang Perang Babi tahun 1859
```

4. Jawab beberapa pertanyaan Claude, setujui naskah dan rencana gambar, tonton draf, lalu terima video finalnya.

Kalau Claude bilang tidak bisa membuka GitHub, klik **Code, Download ZIP** di halaman ini, lampirkan ZIP-nya ke chat, dan tulis: `Ikuti panduan di dalam ZIP ini, bikinin video tentang ...`.

Langkah lengkap, perkiraan waktu, dan cara mengatasi masalah ada di [PANDUAN.md](PANDUAN.md).

## Yang perlu kamu siapkan

- Akun Claude. Akun gratis bisa dicoba, tapi kuotanya kecil. Satu video butuh banyak langkah, jadi akun berbayar jauh lebih lega.
- Opsional: akun [ElevenLabs](https://elevenlabs.io) untuk narasi AI. Bisa juga pakai suara sendiri, atau tanpa narasi.
- Waktu: naskah dan rencana gambar sekitar setengah jam. Render draf 10 sampai 30 menit, render final bisa satu jam atau lebih. Selama render, biarkan chat tetap terbuka.

Mau jalankan di laptop sendiri lewat tab Code di aplikasi Claude (butuh langganan berbayar)? Lihat jalur B di [PANDUAN.md](PANDUAN.md).

Ide cerita ada di [IDE-CERITA.md](IDE-CERITA.md). Kalau ada error, lihat [MASALAH.md](MASALAH.md).

## Untuk Claude (kalau kamu membaca ini dari chat)

User memberi link repo ini dan meminta video. Lakukan:

1. `git clone <link repo> proyek`, lalu masuk ke folder itu. Kalau GitHub tidak bisa dijangkau, pakai ZIP yang dilampirkan user.
2. `npm install` (2 sampai 5 menit).
3. Baca `.claude/skills/bikin-video-animasi-dengan-ai/SKILL.md` sampai habis, lalu ikuti urutan kerjanya. Di chat biasa file `CLAUDE.md` tidak terbaca otomatis, jadi semua aturannya ada di SKILL.md.

## Isi folder

| Folder | Isi |
|---|---|
| `.claude/skills/bikin-video-animasi-dengan-ai/` | Instruksi untuk Claude: urutan kerja, aturan gaya, cek fakta |
| `src/engine/` | Mesin animasi: tokoh, benda, kamera, garis tinta, teks |
| `src/cerita/ketel/` | Contoh lengkap Perang Ketel |
| `src/cerita/thumbnail/` | Contoh gambar untuk thumbnail (Napoleon, perampokan berlian) |
| `tools/` | Alat bantu: efek suara, ukur waktu narasi, render |
| `public/ketel/` | Narasi, efek suara, musik dan gambar untuk contoh |

## Lisensi dan pihak ketiga

- Lisensi proyek ini: lihat [LISENSI.md](LISENSI.md).
- [Remotion](https://www.remotion.dev/docs/license) gratis untuk perorangan dan tim sampai 3 orang, termasuk untuk konten komersial. Perusahaan yang lebih besar perlu lisensi berbayar dari Remotion.
- [three.js](https://github.com/mrdoob/three.js) berlisensi MIT.
- Font Lilita One berlisensi SIL Open Font License.
- Efek suara dan musik dibuat dari rumus di `tools/suara/`, tanpa sampel milik orang lain.
