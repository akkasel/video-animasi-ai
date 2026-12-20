// Semua perintah render. Pakai lewat npm:
//   npm run cek   -- <nama> [frame,frame,...]  gambar diam untuk dicek (out/<nama>-cek/)
//   npm run draf  -- <nama> [awal-akhir]       video kecil cepat (out/<nama>-draf.mp4). Contoh potongan: 0-150
//   npm run final -- <nama>                    video 1080x1920 (out/<nama>-final.mp4)
//   Dirender per potongan 300 frame dan bisa dilanjutkan: kalau terhenti, jalankan perintah yang sama lagi.
//   npm run layar -- <nama> f1,f2,f3,f4,f5     isi gambar monitor penutup (public/<nama>/layar/)
//   npm run gambar -- <id>                     satu gambar, misalnya untuk thumbnail (out/<id>.png)
import { bundle } from "@remotion/bundler";
import { renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync, existsSync, readdirSync, renameSync, writeFileSync, statSync } from "node:fs";
import { execSync } from "node:child_process";
import path from "node:path";
const [mode, nama, daftar] = process.argv.slice(2);
if (!mode || !nama) { console.error("Contoh: npm run draf -- ketel"); process.exit(1); }
// Di Linux tanpa kartu grafis (misalnya lingkungan chat Claude) pakai chrome-headless-shell kalau ada, dan render grafis lewat perangkat lunak.
const cariChrome = () => { if (process.platform !== "linux") return null; try { return execSync("find /opt/pw-browsers -name chrome-headless-shell -type f 2>/dev/null | head -1").toString().trim() || null; } catch { return null; } };
const browser = { browserExecutable: process.env.PERANG_CHROME || cariChrome(), chromiumOptions: (process.env.PERANG_GL || process.platform === "linux") ? { gl: process.env.PERANG_GL || "swangle" } : {} };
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
  // Video dirender per potongan (300 frame). Kalau proses terhenti, jalankan perintah yang sama lagi: potongan yang sudah jadi dilewati.
  const props = mode === "draf" ? kecil : {}, c = await komposisi(props), out = ke(`out/${nama}-${mode}.mp4`), mulai = Date.now();
  const [a, b] = daftar ? daftar.split("-").map(Number) : [0, c.durationInFrames - 1], ukuran = Number(process.env.PERANG_POTONG || 300);
  const dir = ke(`out/${nama}-${mode}-bagian/x`).replace(/x$/, ""), bagian = [];
  for (let f = a; f <= b; f += ukuran) bagian.push([f, Math.min(f + ukuran - 1, b)]);
  const nama2 = (r) => path.join(dir, `${String(r[0]).padStart(5, "0")}-${String(r[1]).padStart(5, "0")}`);
  for (const [i, r] of bagian.entries()) {
    const file = nama2(r) + ".mp4";
    if (existsSync(file)) { console.log(`Bagian ${i + 1}/${bagian.length} sudah jadi, dilewati`); continue; }
    console.log(`Bagian ${i + 1}/${bagian.length} (frame ${r[0]}-${r[1]})`); tanda = -1;
    await renderMedia({ serveUrl, composition: c, codec: "h264", outputLocation: file + ".tmp.mp4", frameRange: r, inputProps: props, scale: mode === "draf" ? 0.5 : 1, crf: mode === "draf" ? 24 : 17, muted: true, onProgress: lapor, ...browser });
    renameSync(file + ".tmp.mp4", file);
  }
  const suara = path.join(dir, "suara.aac"); let adaSuara = false;
  { try { await renderMedia({ serveUrl, composition: c, codec: "aac", outputLocation: suara, frameRange: [a, b], inputProps: props, ...browser }); adaSuara = existsSync(suara) && statSync(suara).size > 1000; } catch { adaSuara = false; } }
  writeFileSync(path.join(dir, "daftar.txt"), bagian.map((r) => `file '${path.basename(nama2(r))}.mp4'`).join("\n") + "\n");
  const q = (x) => `"${x}"`;
  execSync(`npx remotion ffmpeg -v error -y -f concat -safe 0 -i ${q(path.join(dir, "daftar.txt"))} ${adaSuara ? `-i ${q(suara)} -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -shortest` : "-c copy"} -movflags +faststart ${q(out)}`, { stdio: "inherit" });
  console.log(`Selesai dalam ${Math.round((Date.now() - mulai) / 60000)} menit: ${out}`);
} else if (mode === "gambar") {
  const c = await komposisi(), out = ke(`out/${nama}.png`); await renderStill({ serveUrl, composition: c, frame: 0, output: out, ...browser }); console.log("  ", out);
} else { console.error("Mode tidak dikenal:", mode); process.exit(1); }
