# Bikin Video Animasi dengan AI: short animasi sejarah pakai Claude

Proyek ini bikin video pendek animasi kartun 30 detik (1080x1920, cocok untuk Reels, TikTok dan Shorts) tentang cerita sejarah yang aneh. Kamu cukup ngobrol dengan Claude. Claude yang menulis naskah, menyusun adegan, dan merender videonya.

| Pembuka | Tengah | Penutup |
|---|---|---|
| ![Pembuka](docs/gambar/contoh-pembuka.jpg) | ![Tengah](docs/gambar/contoh-tengah.jpg) | ![Penutup](docs/gambar/contoh-penutup.jpg) |

Contoh di folder ini: **Perang Ketel (1784)**, perang yang korban paling terkenalnya sepanci sup.

## Yang kamu butuhkan

- Laptop Windows atau Mac
- Langganan Claude berbayar (untuk tab Code di aplikasi Claude)
- Node.js (gratis)
- Opsional: akun ElevenLabs untuk narasi AI. Bisa juga pakai suara sendiri, atau tanpa narasi.

## Mulai

Ikuti [PANDUAN.md](PANDUAN.md). Singkatnya:

1. Pasang Node.js dan aplikasi Claude.
2. Buka folder ini di tab **Code** aplikasi Claude.
3. Ketik: `Siapkan proyek ini`, lalu `/bikin-video-animasi-dengan-ai Perang Babi tahun 1859`.

Ide cerita ada di [IDE-CERITA.md](IDE-CERITA.md). Kalau ada error, lihat [MASALAH.md](MASALAH.md).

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
