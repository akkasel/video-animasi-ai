import * as THREE from "three";
import { awan, benda, bentuk, bola, cat, kincir, kotak, kumpul, pohon, tabung } from "../../engine/benda";
import { Orang, type Tokoh } from "../../engine/orang";
import { cahaya, langit, papanTulis } from "../../engine/suasana";
import { campur, dadu, halus, jepit, maju, masuk, pegas } from "../../engine/waktu";
import type { Adegan } from "../../engine/panggung";
import { buatKetel, KAPTEN, KENA } from "./ketel";
// Semua adegan short "Perang Ketel". Angka frame mengikuti waktu kata di narasi.
const SIANG: [number, string][] = [[0, "#3f97e0"], [0.5, "#a9dbf5"], [1, "#d8f0f7"]], SEBELUM = (f: number) => f - 600;
const kedip = (f: number, ...n: number[]) => n.some((x) => f >= x && f < x + 4);

export const SERDADU: Tokoh = { kulit: "#f6cfa8", baju: "#2f6f9f", celana: "", lebar: 1.05, alis: "#c9772e",
  badan: (g) => { g.poli("#f28c38", [-0.5, 0.74, 0.5, 0.74, 0.5, 0.65, -0.5, 0.65], { garis: 0.018, teduh: false }); for (const y of [1, 0.88, 0.55]) g.titik("#ffe3a3", 0, y, 0.02); },
  topi: (g) => { g.halus("#3a3f52", "M-0.2 0.28 L-0.17 0.62 L0.17 0.62 L0.2 0.28Z"); g.halus("#3a3f52", "M-0.42 0.24 Q0 0.38 0.42 0.24 Q0.3 0.17 0 0.2 Q-0.3 0.17 -0.42 0.24Z"); g.poli("#f28c38", [-0.19, 0.32, 0.19, 0.32, 0.185, 0.41, -0.185, 0.41], { garis: 0.016, teduh: false }); g.halus("#e08a3a", "M-0.2 -0.2 Q-0.1 -0.06 0 -0.1 Q0.1 -0.06 0.2 -0.2 Q0.1 -0.14 0 -0.15 Q-0.1 -0.14 -0.2 -0.2Z", { garis: 0.016 }); } };
const KAISAR: Tokoh = { kulit: "#ffd9bd", baju: "#3f7d54", celana: "", lebar: 1.15, alis: "#6d6a78",
  belakang: (g) => g.halus("#c9324a", "M-0.2 1.1 L0.2 1.1 C0.5 0.8 0.56 0.3 0.5 0.06 L-0.5 0.06 C-0.56 0.3 -0.5 0.8 -0.2 1.1Z"),
  badan: (g) => { g.halus("#fff3dc", "M-0.1 1.2 L0.1 1.2 L0.13 0.35 L-0.13 0.35Z", { garis: 0.02 }); g.poli("#f5c433", [-0.34, 1.02, -0.24, 1.1, 0.32, 0.6, 0.24, 0.5], { garis: 0.018, teduh: false }); g.elips("#f5c433", 0.14, 0.86, 0.055, 0.055, 0, { garis: 0.016 }); },
  topi: (g) => { for (const x of [-0.32, 0.32]) for (const y of [0.1, 0, -0.1]) g.elips("#efecf5", x, y, 0.08, 0.052, 0, { garis: 0.022 }); g.halus("#efecf5", "M-0.33 0.13 C-0.36 0.36 -0.18 0.46 0 0.46 C0.18 0.46 0.36 0.36 0.33 0.13 C0.2 0.25 -0.2 0.25 -0.33 0.13Z", { garis: 0.026 }); g.poli("#f5c433", [-0.22, 0.4, -0.26, 0.68, -0.12, 0.54, 0, 0.74, 0.12, 0.54, 0.26, 0.68, 0.22, 0.4]); for (const x of [-0.26, 0, 0.26]) g.elips("#e0445c", x, x ? 0.69 : 0.75, 0.035, 0.035, 0, { garis: 0.014, teduh: false }); } };

// 2. Sungai digembok
export const adeganSungai: Adegan = (s, kam) => {
  s.background = langit(SIANG); s.fog = new THREE.Fog("#bfe2f2", 24, 70); cahaya(s, { luas: 8 });
  const air = benda(new THREE.BoxGeometry(60, 0.2, 90), "#3fa3c9", [0, -0.5, -30]); s.add(air);
  for (const d of [-1, 1]) { s.add(kotak(9, 1, 70, d < 0 ? "#7cc055" : "#6fb34e", [d * 7, -0.5, -28])); s.add(kotak(0.4, 1.1, 70, "#c98a4e", [d * 2.4, -0.5, -28])); }
  const r = dadu(8), buih = Array.from({ length: 16 }, (_, i) => { const b = kotak(0.5 + r() * 0.4, 0.02, 0.07, "#d8f4fb", [(r() - 0.5) * 4, -0.39, 3 - i * 1.5]); b.userData.tanpaTinta = true; s.add(b); return b; });
  const k = kincir(); k.g.position.set(3.5, 0, -11); s.add(k.g); for (const [x, z, q] of [[-4, -6, 1.2], [-5.4, -9, 1.5], [-3.7, -13, 1.3], [3.7, -15, 1.3], [5.6, -12, 1.5]]) { const p = pohon(q); p.position.set(x, 0, z); s.add(p); }
  for (const [x, y, z, q] of [[-3.4, 11, -34, 2], [3.8, 13.5, -36, 2.4]]) { const a = awan(q); a.position.set(x, y, z); s.add(a); }
  const tiang = (x: number) => s.add(kotak(0.5, 1.9, 0.5, "#8c8fa5", [x, 0.8, 0]), kotak(0.66, 0.2, 0.66, "#a9adc2", [x, 1.8, 0])); tiang(-2.5); tiang(2.5);
  const rantai = Array.from({ length: 15 }, (_, i) => { const m = benda(new THREE.TorusGeometry(0.17, 0.05, 8, 20), "#b9bccd"); m.scale.x = 1.35; m.rotation.x = i % 2 ? Math.PI / 2 : 0.2; s.add(m); return m; });
  const gembok = kumpul(kotak(1.5, 1.25, 0.5, "#f5b93a"), kotak(1.5, 0.16, 0.54, "#d99422", [0, -0.42, 0]), benda(new THREE.TorusGeometry(0.46, 0.11, 12, 28, Math.PI), "#b9bccd", [0, 0.62, 0]), benda(new THREE.CylinderGeometry(0.16, 0.16, 0.06, 20), "#3a2a44", [0, 0.1, 0.26], [Math.PI / 2, 0, 0]), kotak(0.12, 0.36, 0.06, "#3a2a44", [0, -0.12, 0.26])); s.add(gembok);
  const o = new Orang(SERDADU); o.position.set(-0.72, -0.1, 2.2); s.add(kotak(2.6, 0.3, 1.3, "#c98a4e", [-1.3, -0.25, 2.2]), o);
  return (f) => {
    const jatuh = maju(f, 14, 27), m = pegas(f, 27, 14, 2), y = campur(5.5, 1.15, jatuh * jatuh) ; gembok.position.set(0.62, y, 0.12); gembok.rotation.z = 0.12 * (1 - m) * (f > 27 ? 1 : 0) + Math.sin(f * 0.1) * 0.02; gembok.scale.set(1 + 0.12 * (f >= 27 ? 1 - m : 0), 1 - 0.12 * (f >= 27 ? 1 - m : 0), 1);
    rantai.forEach((b, i) => { const x = (i / 14) * 2 - 1; b.position.set(x * 2.4, 1.55 - (1 - x * x) * (0.12 + 0.5 * (f > 27 ? m : 0)), 0); });
    buih.forEach((b, i) => (b.position.x += Math.sin(f * 0.1 + i) * 0.004)); k.b.rotation.z = -f * 0.03;
    o.pasang({ muka: f < 20 ? "santai" : kedip(f, 40) ? "kedip" : "sombong", kepala: Math.sin(f * 0.12) * 0.04, kiri: f < 27 ? [-0.36, 0.64] : [-0.1, 0.8], kanan: f < 27 ? [0.36, 0.64] : [0.1, 0.72], gepeng: -0.05 * (f >= 27 ? 1 - m : 0) });
    const g = f >= 27 ? Math.exp(-(f - 27) / 4) * 0.08 * (f % 2 ? 1 : -1) : 0; kam.position.set(0.25 + g, 2.6 + g, campur(11.8, 11.1, f / 64)); kam.lookAt(0.1, 1.45, 0); return { fokus: kam.position.z - 1, kuat: 8 };
  };
};

// 3. Kaisar ngambek
export const adeganKaisar: Adegan = (s, kam) => {
  s.background = new THREE.Color("#7d3b52"); cahaya(s, { atas: "#fff0e0", bawah: "#8a5c86", redup: 1.3, dari: [-4, 8, 8] });
  for (let x = -5; x < 5; x++) for (let z = -4; z < 4; z++) s.add(kotak(1, 0.1, 1, (x + z) % 2 ? "#f3e6cf" : "#c9a27c", [x + 0.5, -0.05, z + 0.5]));
  s.add(kotak(12, 8, 0.2, "#b5566b", [0, 4, -4]), kotak(12, 0.9, 0.3, "#f3e6cf", [0, 0.45, -3.9])); for (let x = -4.5; x <= 4.5; x += 1.5) s.add(kotak(0.12, 6, 0.06, "#c66a7c", [x, 4, -3.86]));
  s.add(kotak(2.5, 3.6, 0.12, "#f5c433", [0, 3.5, -3.85])); const jendela = papanTulis(2.1, 3.2, (c) => { const g = c.createLinearGradient(0, 0, 0, 3.2); g.addColorStop(0, "#58a8e6"); g.addColorStop(1, "#d8f0f7"); c.fillStyle = g; c.fillRect(0, 0, 2.1, 3.2); c.fillStyle = "#7cc055"; c.beginPath(); c.ellipse(1, 3.3, 1.6, 0.8, 0, 0, 7); c.fill(); c.fillStyle = "#f5c433"; c.fillRect(1.01, 0, 0.08, 3.2); c.fillRect(0, 1.5, 2.1, 0.08); }); jendela.position.set(0, 3.5, -3.77); s.add(jendela);
  for (const d of [-1, 1]) for (let i = 0; i < 4; i++) s.add(tabung(0.24, 0.3, 5, i % 2 ? "#c9324a" : "#a8263d", [d * (1.45 + i * 0.36), 3.1, -3.5], undefined, 12));
  s.add(kotak(5, 0.16, 1.4, "#9a5a33", [0, 0.86, 2.2]), kotak(5, 0.8, 0.1, "#7c4426", [0, 0.4, 2.75]));
  const peta = papanTulis(3, 1.2, (c) => { c.fillStyle = "#f3dfb0"; c.fillRect(0, 0, 3, 1.2); c.strokeStyle = "#4fb0d6"; c.lineWidth = 0.34; c.beginPath(); c.moveTo(0, 0.55); c.bezierCurveTo(0.9, 0.2, 1.8, 0.95, 3, 0.6); c.stroke(); c.fillStyle = "#d8382f"; c.font = "bold .3px sans-serif"; c.fillText("X", 2.5, 0.72); }); peta.rotation.x = -Math.PI / 2; peta.position.set(0, 0.95, 2.2); s.add(peta);
  const mini = kumpul(bentuk([-0.3, 0.14, -0.22, -0.08, 0.22, -0.08, 0.34, 0.16], 0.2, "#8c4f2b"), tabung(0.018, 0.018, 0.62, "#6b4327", [0, 0.38, 0]), kotak(0.36, 0.34, 0.02, "#fff6e0", [0, 0.42, 0.03]), kotak(0.2, 0.12, 0.02, "#f5c433", [0.1, 0.66, 0])); s.add(mini);
  const o = new Orang(KAISAR, 620); o.position.set(0, 0, 0.5); o.scale.setScalar(1.12); s.add(o); const uap = Array.from({ length: 6 }, () => { const b = bola(0.15, "#ffffff"); b.castShadow = false; s.add(b); return b; });
  return (f) => {
    const marah = halus(maju(f, 34, 42)), tunjuk = pegas(f, 62, 14, 1.6), entak = f > 36 && f < 62 ? Math.abs(Math.sin((f - 36) * 0.5)) : 0;
    o.position.y = entak * 0.13; o.position.x = f > 40 && f < 62 ? Math.sin(f * 2.2) * 0.015 : 0;
    const L: [number, number] = [campur(-0.36, -0.46, marah), campur(0.66, 1.16 + Math.sin(f * 0.9) * 0.1 * (1 - tunjuk), marah)], R0: [number, number] = [campur(0.36, 0.46, marah), campur(0.66, 1.16 - Math.sin(f * 0.9) * 0.1, marah)];
    o.pasang({ muka: f < 34 ? (kedip(f, 14) ? "kedip" : "sombong") : f < 62 ? "kesal" : "kaget", kiri: [campur(L[0], -0.34, tunjuk), campur(L[1], 0.7, tunjuk)], kanan: [campur(R0[0], 0.74, tunjuk), campur(R0[1], 0.98, tunjuk)], condong: 0.14 * tunjuk, kepala: -0.05 + 0.1 * tunjuk, gepeng: f > 36 && f < 62 ? 0.06 * (1 - entak) : 0 });
    uap.forEach((b, i) => { const h = ((f - 38 + i * 5) % 26) / 26; b.visible = f > 40 && f < 70 && h > 0; b.position.set((i % 2 ? 1 : -1) * (0.46 + h * 0.5), 1.75 + h * 0.55, 0.45); b.scale.setScalar(Math.sin(h * Math.PI) * 1.2 + 0.001); });
    mini.position.set(campur(-1.35, 1.05, halus(maju(f, 66, 112))), 1.1 + Math.abs(Math.sin(f * 0.3)) * 0.03, 2.25); mini.rotation.z = Math.sin(f * 0.3) * 0.08;
    const d = halus(maju(f, 58, 80)); kam.position.set(0, campur(2.5, 3.3, d), campur(8.6, 8.9, d) - f * 0.004); kam.lookAt(0, campur(1.55, 1.4, d), 0.5); return { fokus: campur(8.1, 7.4, d), kuat: 8 };
  };
};

// 4. Disuruh berhenti, jalan terus
export const adeganKapten = buatKetel(SEBELUM, ({ s, kam, koki, kapten, sendok }) => {
  const o = new Orang(SERDADU, 520), tanda = kumpul(tabung(0.03, 0.03, 0.9, "#f3e6cf", [0, -0.5, 0]), benda(new THREE.CylinderGeometry(0.36, 0.36, 0.05, 8), "#ffffff", [0, 0.2, -0.01], [Math.PI / 2, Math.PI / 8, 0]), benda(new THREE.CylinderGeometry(0.32, 0.32, 0.06, 8), "#d8382f", [0, 0.2, 0], [Math.PI / 2, Math.PI / 8, 0]), kotak(0.4, 0.1, 0.07, "#ffffff", [0, 0.2, 0.01])); s.add(o, tanda); koki.visible = sendok.visible = false;
  return (f) => {
    const datang = pegas(f, 62, 16, 1.3), pergi = maju(f, 93, 122), x = campur(-3.2, -0.62, datang) - pergi * pergi * 3.4, ay = Math.sin(f * 0.55) * 0.16 * (1 - pergi);
    koki.visible = sendok.visible = false; o.position.set(x, 0.15 + Math.sin(f * 0.16) * 0.04, -2.1); const T: [number, number] = [0.5 + ay * 0.5, 1.42]; o.pasang({ muka: f < 93 ? "kesal" : "kaget", kiri: [-0.5, 1.1 + ay], kanan: T, condong: -0.1 * pergi }); tanda.position.set(x + T[0], o.position.y + T[1] + 0.34, -2.05); tanda.rotation.z = -ay * 1.4;
    const lirik = -0.032 * halus(maju(f, 70, 76)) * (1 - halus(maju(f, 88, 92)));
    kapten.pasang({ muka: kedip(f, 22, 60, 98) ? "kedip" : "sombong", kiri: [-0.3, 0.74], kanan: [0.3, 0.74], kepala: 0.06 + Math.sin(f * 0.11) * 0.04, condong: Math.sin(f * 0.11) * 0.02, gepeng: Math.sin(f * 0.22) * 0.008, lirik });
    const d = halus(maju(f, 54, 74)); kam.position.set(campur(0.86, 0.22, d), campur(1.72, 1.9, d), campur(6.3, 9, d) - f * 0.003); kam.lookAt(campur(0.8, 0.14, d), campur(1.42, 1.36, d), 0); return { fokus: kam.position.z, kuat: campur(11, 7, d) };
  };
});

// 5. Dor, lalu jangkar
export const adeganDor = buatKetel((f) => f + KENA - 4, ({ kam }) => (f) => { const d = masuk(maju(f, 4, 30)), g = f >= 4 ? Math.exp(-(f - 4) / 6) * 0.15 * (f % 2 ? 1 : -1) : 0; kam.position.set(-0.5 + g, 1.5 + g, campur(7.2, 8.4, d)); kam.lookAt(0.02, 1.4, 0); return { fokus: kam.position.z, kuat: 10 }; });
export const adeganJangkar: Adegan = (s, kam) => {
  s.background = langit(SIANG); s.fog = new THREE.Fog("#bfe2f2", 24, 70); cahaya(s, { luas: 7 });
  for (let i = 0; i < 9; i++) s.add(kotak(9, 0.46, 0.3, i % 2 ? "#9a5a33" : "#8c4f2b", [0, 0.2 + i * 0.47, -1 - i * 0.02])); s.add(kotak(9, 0.26, 0.5, "#f0b93a", [0, 3.25, -0.95]), kotak(9, 0.2, 0.6, "#a9623a", [0, 4.5, -1]), kotak(9, 0.6, 0.2, "#9a5a33", [0, 4.2, -1.15]));
  for (const x of [-1.5, 1.5]) s.add(kotak(0.86, 0.8, 0.1, "#f0b93a", [x, 2.15, -0.9]), kotak(0.62, 0.56, 0.12, "#2b2230", [x, 2.15, -0.88]));
  s.add(kotak(40, 0.2, 14, "#3fa3c9", [0, -0.35, 2])); const r = dadu(3), tetes = Array.from({ length: 26 }, (_, i) => { const b = bola(0.06 + r() * 0.1, i % 3 ? "#d8f4fb" : "#6cc3df"); s.add(b); const a = r() * 6.28, q = 0.6 + r() * 1.7; return { b, v: [Math.cos(a) * q, 3.5 + r() * 3.5, Math.sin(a) * q * 0.6 + 0.4] }; });
  const cincin = [0, 1].map(() => { const m = benda(new THREE.TorusGeometry(0.6, 0.06, 8, 36), "#d8f4fb", [0, -0.22, 0.6], [Math.PI / 2, 0, 0]); s.add(m); return m; });
  const b = "#5a5f78", jangkar = kumpul(tabung(0.09, 0.09, 1.5, b, [0, 0, 0]), tabung(0.07, 0.07, 0.9, "#9a5a33", [0, 0.52, 0], [0, 0, Math.PI / 2]), benda(new THREE.TorusGeometry(0.17, 0.05, 8, 20), b, [0, 0.9, 0]), benda(new THREE.TorusGeometry(0.62, 0.09, 10, 30, Math.PI), b, [0, -0.14, 0], [0, 0, Math.PI]), benda(new THREE.ConeGeometry(0.17, 0.34, 8), b, [-0.62, 0, 0]), benda(new THREE.ConeGeometry(0.17, 0.34, 8), b, [0.62, 0, 0])); s.add(jangkar);
  const tali = Array.from({ length: 22 }, (_, i) => { const m = benda(new THREE.TorusGeometry(0.1, 0.034, 6, 16), "#b9bccd"); m.scale.y = 1.4; m.rotation.y = i % 2 ? Math.PI / 2 : 0; s.add(m); return m; });
  const o = new Orang(KAPTEN, 480); o.position.set(0.95, 3.95, -1.45); s.add(o);
  return (f) => {
    const q = maju(f, 18, 30), y = campur(3.3, -0.9, q * q), dt = (f - 28) / 30; jangkar.position.set(-0.1, y, 0.6); jangkar.rotation.z = Math.sin(f * 0.3) * 0.08 * (1 - q); jangkar.visible = f < 33;
    tali.forEach((m, i) => { m.position.set(-0.1, y + 1.05 + i * 0.22, 0.6); m.visible = m.position.y > -0.2; });
    tetes.forEach(({ b, v }) => { b.visible = dt > 0; const yy = -0.2 + v[1] * dt - 4.9 * dt * dt; b.position.set(-0.1 + v[0] * dt, yy, 0.6 + v[2] * dt); if (yy < -0.3) b.visible = false; }); cincin.forEach((m, i) => { const a = maju(f, 28 + i * 6, 52 + i * 6); m.visible = a > 0 && a < 1; m.scale.set(0.4 + a * 2, 0.4 + a * 2, 1 - a * 0.8); });
    o.pasang({ muka: f < 28 ? "kesal" : "datar", condong: -0.25, kepala: -0.1, kiri: [-0.42, 0.62], kanan: [0.3, 0.6], sup: 1.2 });
    const g = f >= 28 ? Math.exp(-(f - 28) / 4) * 0.09 * (f % 2 ? 1 : -1) : 0; kam.position.set(-0.2 + g, campur(3.2, 2.5, halus(q)) + g, 11.6); kam.lookAt(0, campur(3.3, 2.5, halus(q)), 0); return { fokus: 11, kuat: 5 };
  };
};

// 6. Diputar balik, lalu hujan peluru
export const adeganMundur = buatKetel((f) => KENA + 44 - f * 1.78);
export const adeganHujan = buatKetel(SEBELUM, ({ s, kam, koki, kapten, sendok, ketel, uap }) => {
  const P = [[-1.2, 0, 0.7], [0.4, 0, 1], [-0.3, 0, 0.9], [1.35, 0, 0.6], [-0.9, 0, 1], [0.1, 0, 1.1], [-1.3, 0, 0.6], [0.2, 0, 0.8], [1.5, 0, 0.5], [-0.5, 0, 0.9]].map(([x, , z], i) => {
    const b = bola(0.15, "#33303d"), asap = [0, 1, 2].map((j) => { const a = bola(0.13, j % 2 ? "#e9dfcd" : "#ffffff"); a.castShadow = false; s.add(a); return a; }), serpih = [0, 1, 2, 3].map(() => { const k = kotak(0.22, 0.05, 0.08, "#c98a4e"); s.add(k); return k; }), tembak = [0, 1].map((j) => { const a = bola(0.55 - j * 0.15, "#ffffff"); a.castShadow = false; s.add(a); return a; }); s.add(b); return { b, asap, serpih, tembak, x, z, m: 26 + i * 6 }; });
  return (f) => {
    P.forEach(({ b, asap, serpih, tembak, x, z, m }, i) => { const p = maju(f, m, m + 13), d = f - m - 13; b.visible = p > 0 && d < 0; b.position.set(campur(-0.6 + (i % 4) * 0.4, x, p), campur(-0.4, 0.15, p) + Math.sin(p * Math.PI) * (2.4 + (i % 3) * 0.5), campur(-14, z, p));
      asap.forEach((a, j) => { const q = jepit(d / 14); a.visible = d >= 0 && q < 1; a.position.set(x + (j - 1) * (0.15 + q * 0.3), 0.15 + q * 0.6 + j * 0.06, z); a.scale.setScalar(Math.sin(q * Math.PI) * 1.2 + 0.001); });
      serpih.forEach((k, j) => { const t = d / 30; k.visible = t >= 0 && t < 0.55; k.position.set(x + (j - 1.5) * t * 1.8, 0.1 + 3.4 * t - 6.5 * t * t, z); k.rotation.set(t * 9, t * 7 + j, t * 11); });
      tembak.forEach((a, j) => { const q = jepit((f - m) / 22); a.visible = q > 0 && q < 1; a.position.set(-1.6 + (i % 4) * 0.95 + j * 0.4, -0.5 + q * 0.8, -13.6); a.scale.setScalar(Math.sin(Math.sqrt(q) * Math.PI) + 0.001); }); });
    const takut = halus(maju(f, 28, 36)), h = takut * (0.5 + 0.5 * Math.sin(f * 1.1)), luka = f >= 74, e = halus(maju(f, 64, 78));
    koki.pasang({ muka: f < 28 ? "santai" : "kaget", gepeng: 0.13 * takut + 0.03 * h, kiri: [campur(-0.4, -0.3, takut), campur(0.64, 1.62, takut)], kanan: [campur(0.4, 0.3, takut), campur(0.64, 1.62, takut)], condong: 0.06 * Math.sin(f * 0.8) * takut }); sendok.visible = false;
    kapten.pasang({ muka: f < 28 ? "sombong" : !luka ? "kaget" : kedip(f, 92) ? "kedip" : "kesal", gepeng: 0.12 * takut * (1 - e) + (luka ? -0.06 * (1 - pegas(f, 74, 10, 2)) : 0), kiri: [campur(-0.34, -0.3, takut * (1 - e)), campur(0.64, 1.62, takut * (1 - e))], kanan: [campur(0.34, 0.4, takut), campur(0.64, luka ? 1.22 : 1.6, takut)], plester: luka, condong: 0.06 * Math.cos(f * 0.8) * takut * (1 - e) });
    ketel.rotation.z = Math.sin(f * 1.3) * 0.05 * takut; void uap; const g = f > 38 && f < 102 ? 0.018 * Math.sin(f * 2.7) : 0;
    kam.position.set(campur(0, 0.8, e) + g, campur(2, 1.7, e) + g, campur(9.6, 6.2, e) - f * 0.002); kam.lookAt(campur(0.02, 0.84, e), campur(1.4, 1.42, e), 0); return { fokus: kam.position.z, kuat: campur(7, 12, e) };
  };
});

// 7. Museum
export const adeganMuseum: Adegan = (s, kam) => {
  s.background = new THREE.Color("#d9c7a6"); cahaya(s, { atas: "#fff6e6", bawah: "#9a86b0", redup: 1.35, dari: [-3, 9, 7] });
  for (let i = 0; i < 12; i++) s.add(kotak(0.98, 0.1, 10, i % 2 ? "#a86f45" : "#b57b4e", [-5.5 + i, -0.05, 0])); s.add(kotak(13, 9, 0.2, "#4f8a8b", [0, 4.4, -3]), kotak(13, 0.5, 0.3, "#f3e6cf", [0, 0.25, -2.9]), kotak(13, 0.12, 0.26, "#f3e6cf", [0, 1.2, -2.9]));
  const lukis = (x: number, y: number, w: number, h: number, a: string, b: string, c: string) => { s.add(kotak(w + 0.3, h + 0.3, 0.14, "#f5c433", [x, y, -2.85]), kotak(w, h, 0.16, a, [x, y, -2.84]), benda(new THREE.CylinderGeometry(w * 0.26, w * 0.26, 0.05, 24), b, [x + w * 0.12, y + h * 0.12, -2.75], [Math.PI / 2, 0, 0]), kotak(w, h * 0.28, 0.05, c, [x, y - h * 0.36, -2.74])); }; lukis(-1.5, 4.1, 1.2, 1.5, "#8fd0e8", "#ffd75e", "#5aa94d"); lukis(1.55, 4.3, 1.1, 1.2, "#f3a26b", "#d8483a", "#7a4a7d");
  s.add(kotak(1.5, 0.9, 1.1, "#f3ead6", [-0.35, 0.45, 0]), kotak(1.7, 0.14, 1.3, "#ffffff", [-0.35, 0.95, 0])); const plakat = papanTulis(1.1, 0.4, (c) => { c.fillStyle = "#f5c433"; c.fillRect(0, 0, 1.1, 0.4); c.strokeStyle = "#1b1524"; c.lineWidth = 0.03; c.strokeRect(0.015, 0.015, 1.07, 0.37); c.fillStyle = "#1b1524"; c.font = "bold .17px sans-serif"; c.textAlign = "center"; c.fillText("KETEL, 1784", 0.55, 0.26); }, 400); plakat.position.set(-0.35, 0.28, 0.57); s.add(plakat);
  const profil = (n: number, r: number): THREE.BufferGeometry => { const g = new THREE.SphereGeometry(r, 24, 14, n, 6.2832, 0.85, 2.1); g.scale(1, 0.88, 1); return g; }, ketel = kumpul(benda(profil(0, 0.46), "#4a4757"), benda(new THREE.TorusGeometry(0.36, 0.055, 10, 32), "#4a4757", [0, 0.27, 0], [Math.PI / 2, 0, 0])); for (const [a, y] of [[0.35, 0.02], [-0.4, -0.08], [0.05, 0.12]]) { const p = kumpul(kotak(0.24, 0.075, 0.03, "#f7d9b5", undefined, [0, 0, 0.7]), kotak(0.24, 0.075, 0.032, "#f7d9b5", undefined, [0, 0, -0.7])); p.position.set(Math.sin(a) * 0.45, y, Math.cos(a) * 0.455); p.rotation.y = a; ketel.add(p); } ketel.position.set(-0.35, 1.42, 0); s.add(ketel);
  for (const x of [-1.2, 0.5]) for (const z of [-0.5, 0.5]) if (z > 0) s.add(tabung(0.05, 0.05, 1, "#f5c433", [x, 0.5, 1.1]), bola(0.09, "#f5c433", [x, 1.04, 1.1]), tabung(0.18, 0.2, 0.07, "#f5c433", [x, 0.04, 1.1])); const tali = benda(new THREE.TorusGeometry(0.95, 0.05, 8, 30, 1.9), "#c9324a", [-0.35, 1.62, 1.1], [0, 0, Math.PI + 0.62]); s.add(tali);
  const o = new Orang(KAPTEN, 560); o.position.set(0.98, 0, 0.4); s.add(o); const tamu = new Orang({ kulit: "#c98f66", baju: "#f28c38", celana: "", lebar: 0.95, alis: "#2a1f2b", topi: (g) => { g.halus("#2a1f2b", "M-0.33 0.06 C-0.4 0.4 -0.2 0.48 0 0.47 C0.2 0.48 0.4 0.4 0.33 0.06 C0.26 0.26 0.1 0.24 0 0.22 C-0.12 0.26 -0.26 0.24 -0.33 0.06Z"); } }, 480); s.add(tamu);
  const kilau = [0, 1, 2].map((i) => { const m = bentuk([0, 0.16, 0.035, 0.035, 0.16, 0, 0.035, -0.035, 0, -0.16, -0.035, -0.035, -0.16, 0, -0.035, 0.035], 0.02, "#fff3b0", [-0.35 + [-0.55, 0.5, 0.1][i], 1.6 + [0.2, 0.35, 0.6][i], 0.4]); m.castShadow = false; s.add(m); return m; });
  return (f) => {
    const x = campur(-2.8, -1.28, masuk(maju(f, 10, 34))); tamu.position.set(x, Math.abs(Math.sin(f * 0.4)) * 0.05 * (1 - maju(f, 28, 34)), 0.5); const kagum = f > 34; tamu.pasang({ muka: kagum ? "kaget" : "santai", lirik: 0.035, condong: kagum ? 0.12 : 0.04, kiri: kagum ? [-0.3, 1.1] : [-0.34, 0.66], kanan: kagum ? [0.46, 1.16] : [0.34, 0.66] });
    o.pasang({ muka: kedip(f, 24, 66) ? "kedip" : f < 50 ? "datar" : "kesal", lirik: f > 14 && f < 88 ? -0.032 : 0, kiri: [0.1, 0.76], kanan: [-0.1, 0.84], plester: true, condong: 0.05, gepeng: f > 50 ? 0.02 * Math.sin(f * 0.5) : 0 });
    ketel.rotation.y = Math.sin(f * 0.05) * 0.12; kilau.forEach((m, i) => { const q = ((f + i * 14) % 42) / 42; m.scale.setScalar(Math.max(0.001, Math.sin(jepit(q * 2) * Math.PI))); m.rotation.z = q * 2; });
    kam.position.set(campur(-0.25, 0.1, f / 110), 1.95, campur(11.2, 10.4, f / 110)); kam.lookAt(-0.08, 1.6, 0); return { fokus: kam.position.z, kuat: 8 };
  };
};

// 8. Koki nyodorin sup
export const adeganMangkuk = buatKetel(SEBELUM, ({ s, kam, koki, kapten, sendok }) => {
  const m = kumpul(benda(new THREE.LatheGeometry([[0, -0.22], [0.16, -0.22], [0.17, -0.17], [0.36, 0.02], [0.4, 0.12], [0.35, 0.12], [0, -0.1]].map(([a, b]) => new THREE.Vector2(a, b)), 30), "#f3ead6"), tabung(0.352, 0.34, 0.02, "#f0892b", [0, 0.09, 0]), tabung(0.06, 0.06, 0.04, "#ff6a2a", [0.1, 0.115, 0.08]), tabung(0.05, 0.05, 0.04, "#6fb04a", [-0.12, 0.115, 0.04]), tabung(0.05, 0.05, 0.04, "#ffcf4a", [0.02, 0.115, -0.1])); s.add(m); const uap = [0, 1, 2].map(() => { const b = bola(0.09, "#ffffff"); b.castShadow = false; s.add(b); return b; });
  return (f) => {
    sendok.visible = false; koki.position.set(-0.12, 0, 1.6); const p = pegas(f, 3, 18, 1.4), ay = Math.sin(f * 0.14) * 0.02, y = campur(0.6, 0.8, p) + ay; koki.pasang({ muka: kedip(f, 30, 58) ? "kedip" : "santai", kiri: [-0.3, y - 0.1], kanan: [0.3, y - 0.1], kepala: Math.sin(f * 0.14) * 0.06, condong: Math.sin(f * 0.14) * 0.02 });
    m.position.set(-0.12, y, campur(1.9, 2.5, p)); m.rotation.x = 0.32; m.scale.setScalar(0.88); uap.forEach((b, i) => { const h = (f / 36 + i / 3) % 1; b.position.set(-0.12 + (i - 1) * 0.34 + Math.sin(h * 6 + i * 2) * 0.05, y + 0.14 + h * 0.34, 2.45); b.scale.setScalar(Math.sin(h * Math.PI) * 0.6 + 0.001); });
    kapten.position.set(0.95, 0, -0.5); kapten.pasang({ muka: kedip(f, 44) ? "kedip" : "datar", plester: true, sup: 1.1, kiri: [0.1, 0.76], kanan: [-0.1, 0.84], lirik: -0.03 });
    kam.position.set(0, 1.95, 9 - f * 0.004); kam.lookAt(0.02, 1.5, 0); return { fokus: 7.2, kuat: 10 };
  };
});
void cat; void awan;
