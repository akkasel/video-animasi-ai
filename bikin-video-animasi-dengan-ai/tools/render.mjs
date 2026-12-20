// Semua perintah render. Pakai lewat npm:
//   npm run cek   -- <nama> [frame,frame,...]  gambar diam untuk dicek (out/<nama>-cek/)
//   npm run draf  -- <nama> [awal-akhir]       video kecil cepat (out/<nama>-draf.mp4). Contoh potongan: 0-150
//   npm run final -- <nama>                    video 1080x1920 (out/<nama>-final.mp4)
//   npm run layar -- <nama> f1,f2,f3,f4,f5     isi gambar monitor penutup (public/<nama>/layar/)
//   npm run gambar -- <id>                     satu gambar, misalnya untuk thumbnail (out/<id>.png)
import { bundle } from "@remotion/bundler";
import { renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync } from "node:fs";
import path from "node:path";
const [mode, nama, daftar] = process.argv.slice(2);
if (!mode || !nama) { console.error("Contoh: npm run draf -- ketel"); process.exit(1); }
const browser = { browserExecutable: process.env.PERANG_CHROME || null, chromiumOptions: process.env.PERANG_GL ? { gl: process.env.PERANG_GL } : {} };
console.log("Menyiapkan proyek...");
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.tsx") }), kecil = { mutu: 0.5 };
const komposisi = (props = {}) => selectComposition({ serveUrl, id: nama, inputProps: props, ...browser });
const frames = (s) => (s ?? "").split(",").filter(Boolean).map(Number);
const ke = (p) => { mkdirSync(path.dirname(p), { recursive: true }); return p; };
let tanda = -1; const lapor = ({ progress }) => { const p = Math.floor(progress * 20); if (p > tanda) { tanda = p; process.stdout.write(`  ${p * 5}%\n`); } };

if (mode === "cek" || mode === "layar") {
  const c = await komposisi(kecil), daftarFrame = frames(daftar).length ? frames(daftar) : Array.from({ length: Math.ceil(c.durationInFrames / 45) }, (_, i) => i * 45);
  for (const [i, f] of daftarFrame.entries()) {
    const out = mode === "cek" ? `out/${nama}-cek/${String(f).padStart(4, "0")}.jpg` : `public/${nama}/layar/${i}.jpg`;
    await renderStill({ serveUrl, composition: c, frame: f, output: ke(out), inputProps: kecil, scale: 0.5, imageFormat: "jpeg", ...browser }); console.log("  ", out);
  }
} else if (mode === "draf" || mode === "final") {
  const props = mode === "draf" ? kecil : {}, c = await komposisi(props), out = ke(`out/${nama}-${mode}.mp4`), mulai = Date.now();
  await renderMedia({ serveUrl, composition: c, codec: "h264", outputLocation: out, frameRange: daftar ? (daftar.split("-").map(Number)) : null, inputProps: props, scale: mode === "draf" ? 0.5 : 1, crf: mode === "draf" ? 24 : 17, onProgress: lapor, ...browser });
  console.log(`Selesai dalam ${Math.round((Date.now() - mulai) / 60000)} menit: ${out}`);
} else if (mode === "gambar") {
  const c = await komposisi(), out = ke(`out/${nama}.png`); await renderStill({ serveUrl, composition: c, frame: 0, output: out, ...browser }); console.log("  ", out);
} else { console.error("Mode tidak dikenal:", mode); process.exit(1); }
