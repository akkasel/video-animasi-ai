// Cari waktu tiap kalimat di narasi, lalu tulis src/cerita/<nama>/jeda.json (dalam frame, 30 fps).
// Pakai: npm run jeda -- <nama> [laju]   contoh: npm run jeda -- ketel 1.14
// Perlu: public/<nama>/narasi.mp3 dan src/cerita/<nama>/naskah.txt (naskah yang dibacakan, persis).
import { execSync } from "node:child_process";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
const [nama, lajuArg] = process.argv.slice(2), laju = Number(lajuArg ?? 1);
if (!nama) { console.error("Tulis nama cerita. Contoh: npm run jeda -- ketel"); process.exit(1); }
const audio = ["mp3", "wav", "m4a"].map((x) => `public/${nama}/narasi.${x}`).find(existsSync), naskah = `src/cerita/${nama}/naskah.txt`;
if (!audio) { console.error(`Narasi tidak ditemukan. Simpan sebagai public/${nama}/narasi.mp3`); process.exit(1); }
if (!existsSync(naskah)) { console.error(`Naskah tidak ditemukan: ${naskah}`); process.exit(1); }
const kalimat = readFileSync(naskah, "utf8").replace(/\s+/g, " ").match(/[^.!?]+[.!?]+["”]?|[^.!?]+$/g).map((s) => s.trim()).filter(Boolean);
const sementara = path.join(os.tmpdir(), `jeda-${Date.now()}.wav`);
execSync(`npx remotion ffmpeg -v error -y -i "${audio}" -ac 1 -ar 8000 -c:a pcm_s16le "${sementara}"`, { stdio: ["ignore", "inherit", "inherit"] });
const wav = readFileSync(sementara); rmSync(sementara); let p = 12; while (wav.toString("ascii", p, p + 4) !== "data") p += 8 + wav.readUInt32LE(p + 4);
const sampel = new Int16Array(wav.buffer.slice(wav.byteOffset + p + 8, wav.byteOffset + p + 8 + (wav.readUInt32LE(p + 4) & ~1))), J = 80; // jendela 10 ms
const rms = Array.from({ length: Math.floor(sampel.length / J) }, (_, i) => { let s = 0; for (let k = 0; k < J; k++) s += sampel[i * J + k] ** 2; return Math.sqrt(s / J); });
const batas = Math.max(...rms) * 0.06, suara = rms.map((r) => r > batas);
// cari semua jeda (minimal 120 ms) di antara suara
const awal = suara.indexOf(true), akhir = suara.lastIndexOf(true), jeda = [];
for (let i = awal, mulai = -1; i <= akhir; i++) { if (!suara[i] && mulai < 0) mulai = i; if (suara[i] && mulai >= 0) { if (i - mulai >= 12) jeda.push([mulai, i]); mulai = -1; } }
// Pilih satu jeda untuk tiap batas kalimat: yang panjang dan dekat dengan posisi perkiraan
// (perkiraan = panjang teks kalimat sebelumnya dibanding seluruh naskah). Dicari dengan pemrograman dinamis.
const huruf = kalimat.map((k) => k.replace(/[^\p{L}\p{N}]/gu, "").length), total = huruf.reduce((a, b) => a + b, 0);
const kira = huruf.slice(0, -1).map((_, n) => awal + ((akhir - awal) * huruf.slice(0, n + 1).reduce((a, b) => a + b, 0)) / total);
const nilai = (n, j) => (jeda[j][1] - jeda[j][0]) - 1.2 * Math.abs((jeda[j][0] + jeda[j][1]) / 2 - kira[n]);
const B = kira.length, G = jeda.length, terbaik = Array.from({ length: B }, () => new Array(G).fill(-Infinity)), asal = Array.from({ length: B }, () => new Array(G).fill(-1));
for (let n = 0; n < B; n++) for (let j = n; j < G; j++) { if (n === 0) { terbaik[0][j] = nilai(0, j); continue; } for (let q = n - 1; q < j; q++) if (terbaik[n - 1][q] + nilai(n, j) > terbaik[n][j]) { terbaik[n][j] = terbaik[n - 1][q] + nilai(n, j); asal[n][j] = q; } }
const pilih = []; if (B && G >= B) { let j = terbaik[B - 1].indexOf(Math.max(...terbaik[B - 1])); for (let n = B - 1; n >= 0; n--) { pilih.unshift(jeda[j]); j = asal[n][j]; } }
if (pilih.length < B) console.warn(`Peringatan: jeda di audio (${G}) lebih sedikit dari batas kalimat (${B}). Cek hasilnya, atau pisahkan kalimat dengan jeda lebih jelas.`);
const fr = (i) => Math.round(((i * 0.01) / laju) * 30), hasil = kalimat.map((teks, n) => ({ teks, mulai: fr(n ? pilih[n - 1]?.[1] ?? akhir : awal), selesai: fr(n < pilih.length ? pilih[n][0] : akhir) }));
writeFileSync(`src/cerita/${nama}/jeda.json`, JSON.stringify({ laju, totalFrame: fr(akhir), kalimat: hasil }, null, 1));
console.log(`Narasi ${(akhir * 0.01).toFixed(1)} detik, setelah laju ${laju}x: ${(akhir * 0.01 / laju).toFixed(1)} detik (${fr(akhir)} frame)\n`);
for (const k of hasil) console.log(`${String(k.mulai).padStart(4)}-${String(k.selesai).padEnd(4)} ${k.teks}`);
if (fr(akhir) > 900) console.log("\nLebih dari 30 detik. Pangkas naskah atau naikkan laju (maksimal sekitar 1,15).");
