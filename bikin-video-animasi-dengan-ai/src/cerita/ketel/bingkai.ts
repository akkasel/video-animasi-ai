import * as THREE from "three";
import { awan, benda, bentuk, bola, cat, kincir, kotak, kumpul, pohon, tabung } from "../../engine/benda";
import { Orang, type Tokoh } from "../../engine/orang";
import { cahaya, langit, papanTulis } from "../../engine/suasana";
import { campur, dadu, halus, jepit, maju, masuk, pegas } from "../../engine/waktu";
import type { Adegan } from "../../engine/panggung";
import { SERDADU } from "./perang";
// Pembuka dan penutup short "Perang Ketel"
import { LAYAR } from "../../engine/layar";
const kedip = (f: number, ...n: number[]) => n.some((x) => f >= x && f < x + 4);
const GRENADIR: Tokoh = { kulit: "#f3c39c", baju: "#f7f1e4", celana: "", lebar: 1.05, alis: "#4a3024",
  badan: (g) => { g.poli("#c9324a", [-0.09, 1.2, 0.09, 1.2, 0.09, 0.35, -0.09, 0.35], { garis: 0.018, teduh: false }); g.poli("#f5c433", [-0.34, 1.0, -0.26, 1.08, 0.32, 0.62, 0.25, 0.53], { garis: 0.016, teduh: false }); },
  topi: (g) => { g.halus("#3b3350", "M-0.27 0.2 C-0.3 0.5 -0.2 0.84 0 0.86 C0.2 0.84 0.3 0.5 0.27 0.2 Q0 0.3 -0.27 0.2Z"); g.halus("#f5c433", "M-0.13 0.3 L-0.1 0.56 L0 0.64 L0.1 0.56 L0.13 0.3 Q0 0.35 -0.13 0.3Z", { garis: 0.018 }); g.elips("#c9324a", 0, 0.87, 0.06, 0.06, 0, { garis: 0.018 }); } };

/** Ketel yang bisa meledak di posisi mana pun */
const ketelMeledak = (s: THREE.Scene, p: THREE.Vector3, k: number) => {
  const r = dadu(44), besi = "#4a4757", badan = (a = 0, b = 6.2832) => { const g = new THREE.SphereGeometry(0.37, 24, 14, a, b, 0.85, 2.1); g.scale(k, 0.88 * k, k); return g; };
  const utuh = kumpul(benda(badan(), besi), benda(new THREE.TorusGeometry(0.29 * k, 0.045 * k, 10, 32), besi, [0, 0.22 * k, 0], [Math.PI / 2, 0, 0]), tabung(0.27 * k, 0.27 * k, 0.03, "#f0892b", [0, 0.245 * k, 0])); utuh.position.copy(p); s.add(utuh);
  const b = [...Array.from({ length: 7 }, (_, i) => { const A = (i / 7) * 6.2832, t = -A - 0.43 + Math.PI; return { m: benda(badan(A, 0.86), besi), v: [Math.cos(t) * 2.6, 3.6 + r() * 2, Math.abs(Math.sin(t)) * 0.8], l: 0.16 }; }), ...Array.from({ length: 56 }, (_, i) => { const A = r() * 6.2832, q = 0.5 + r() * 2.3, w = ["#f0892b", "#f59a3a", "#ffcf4a", "#6fb04a", "#ff6a2a"][i % 5]; return { m: i % 5 > 2 ? tabung(0.08, 0.08, 0.05, w) : bola(0.05 + r() * 0.07, w), v: [Math.cos(A) * q, 4 + r() * 4, Math.sin(A) * q * 0.5 + 0.3], l: 0.04 }; })].map((o) => ({ ...o, w: (r() - 0.5) * 16 })); b.forEach((o) => s.add(o.m));
  const kilat = bola(0.9, "#ffe27a", [p.x, p.y, p.z]); kilat.castShadow = false; s.add(kilat);
  return { utuh, perbarui: (dt: number) => { utuh.visible = dt < 0; kilat.visible = dt >= 0 && dt < 0.1; kilat.scale.setScalar(0.5 + Math.max(0, dt) * 9); b.forEach(({ m, v, l, w }) => { const g = 10, T = (v[1] + Math.sqrt(v[1] ** 2 + 2 * g * (p.y - l))) / g, q = jepit(dt, 0, T); m.visible = dt >= 0; m.position.set(p.x + v[0] * q, p.y + v[1] * q - (g * q * q) / 2, p.z + v[2] * q); m.rotation.set(w * q * 0.6, w * q * 0.3, w * q); }); } };
};

export const LEDAK = 98;
export const adeganSerbu: Adegan = (s, kam) => {
  s.background = langit([[0, "#3f97e0"], [0.5, "#a9dbf5"], [1, "#e6f4ef"]]); s.fog = new THREE.Fog("#cfe8f0", 22, 70); cahaya(s, { luas: 8 });
  const tanah = new THREE.Mesh(new THREE.PlaneGeometry(120, 90), cat("#84c65a")); tanah.rotation.x = -Math.PI / 2; tanah.position.z = -34; tanah.receiveShadow = true; s.add(tanah);
  for (const [x, z, a, w] of [[-9, -26, 11, "#6fb34e"], [10, -30, 13, "#7cc055"]] as [number, number, number, string][]) { const b = benda(new THREE.SphereGeometry(1, 40, 14), w, [x, -0.4, z]); b.scale.set(a, 3, 5); s.add(b); }
  const k = kincir(); k.g.position.set(-0.6, 0, -15); k.g.scale.setScalar(1.15); s.add(k.g); for (const [x, z, q] of [[-4.6, -14, 1.5], [4.4, -13, 1.4], [2.6, -19, 1.7], [-3, -20, 1.7]]) { const p = pohon(q); p.position.set(x, 0, z); s.add(p); } for (const [x, y, z, q] of [[-3.6, 9.5, -30, 1.9], [4, 12, -32, 2.3]]) { const a = awan(q); a.position.set(x, y, z); s.add(a); }
  const r = dadu(17), bendera = (d: number) => { const g = kumpul(tabung(0.03, 0.03, 2.3, "#8c5a30", [0, 0.5, 0])), kain = d < 0 ? kumpul(kotak(0.95, 0.2, 0.03, "#d8382f", [0.48, 0.4, 0]), kotak(0.95, 0.2, 0.03, "#ffffff", [0.48, 0.2, 0]), kotak(0.95, 0.2, 0.03, "#2c5fb3", [0.48, 0, 0])) : kumpul(kotak(0.95, 0.6, 0.03, "#f5c433", [-0.48, 0.2, 0]), bentuk([0.000, 0.112, -0.062, 0.074, -0.211, 0.174, -0.248, 0.012, -0.192, 0.031, -0.186, -0.056, -0.136, -0.019, -0.118, -0.099, -0.050, -0.050, -0.074, -0.198, 0.000, -0.149, 0.074, -0.198, 0.050, -0.050, 0.118, -0.099, 0.136, -0.019, 0.186, -0.056, 0.192, 0.031, 0.248, 0.012, 0.211, 0.174, 0.062, 0.074], 0.06, "#2b2230", [-0.48, 0.2, 0]), bentuk([-0.025, 0.074, -0.062, 0.174, -0.161, 0.143, -0.081, 0.211, -0.031, 0.192, -0.006, 0.087], 0.06, "#2b2230", [-0.48, 0.2, 0]), bentuk([0.025, 0.074, 0.062, 0.174, 0.161, 0.143, 0.081, 0.211, 0.031, 0.192, 0.006, 0.087], 0.06, "#2b2230", [-0.48, 0.2, 0])); kain.position.y = 1.15; g.add(kain); return { g, kain }; };
  const PASUKAN = [-1, 1].flatMap((d) => [[0.86, 0.35, 0], [1.02, -0.75, 4], [0.62, -1.6, 2], [1.5, -1.9, 7], [1.05, -2.8, 5]].map(([x, z, t], i) => { const o = new Orang(d < 0 ? SERDADU : GRENADIR, 500); o.position.z = z; s.add(o); const b = i === 1 || i === 3 ? bendera(d) : null, t0 = !b ? tabung(0.028, 0.028, 1.7, "#a9713e") : null, ujung = t0 ? kumpul(t0, benda(new THREE.ConeGeometry(0.06, 0.22, 8), "#c9ccdb", [0, 0.95, 0])) : b!.g; s.add(ujung); return { o, b, ujung, d, x, z, t, fase: r() * 6 }; }));
  const debu = Array.from({ length: 22 }, (_, i) => { const m = bola(0.2 + r() * 0.2, i % 2 ? "#efe3c8" : "#fffaf0"); m.castShadow = false; s.add(m); return { m, x: (r() - 0.5) * 2.2, z: 0.6 + r() * 0.9, t: r() * 16 }; });
  const P = new THREE.Vector3(0, 0.36, 0.95), ketel = ketelMeledak(s, P, 1.05), uap = [0, 1, 2].map(() => { const b = bola(0.07, "#ffffff"); b.castShadow = false; s.add(b); return b; }), peluru = bola(0.15, "#33303d"); s.add(peluru);
  return (f) => {
    const dt = (f - LEDAK) / 30, kena = f >= LEDAK; k.b.rotation.z = -f * 0.04;
    PASUKAN.forEach(({ o, b, ujung, d, x, t, fase, z }, i) => {
      const q = maju(f, -46 + t, 50 + t), lari = f < 50 + t, rem = pegas(f, 48 + t, 16, 1.6), px = d * campur(x + 3.1, x, 1 - (1 - q) ** 1.6), lompat = lari ? Math.abs(Math.sin(f * 0.62 + fase)) * 0.16 : 0, lihat = halus(maju(f, 66 + t * 0.6, 76 + t * 0.6)), kaget = kena ? Math.exp(-(f - LEDAK) / 10) : 0;
      o.position.set(px + d * kaget * 0.25, lompat, z); const condong = lari ? -d * 0.24 : d * 0.2 * (1 - rem) - d * 0.1 * lihat, tangan: [number, number] = [d < 0 ? 0.42 : -0.42, 0.98 + (lari ? Math.sin(f * 0.62 + fase) * 0.06 : 0)], lain: [number, number] = [d < 0 ? -0.36 : 0.36, kena ? 1.3 : lari ? 1.36 + Math.sin(f * 0.9) * 0.08 : 0.66];
      o.pasang({ muka: kena ? (f < LEDAK + 17 ? "kaget" : "datar") : lihat > 0.5 ? (kedip(f, 84 + (i % 3) * 2) ? "kedip" : "santai") : lari ? "kesal" : "kaget", condong, kepala: -d * 0.16 * lihat * (kena ? 0.3 : 1), kiri: d < 0 ? lain : tangan, kanan: d < 0 ? tangan : lain, lirik: -d * 0.032 * lihat, sup: kena ? pegas(f, LEDAK + 5 + (i % 4), 10) : 0, gepeng: -0.05 * (kaget * Math.cos(dt * 14)) });
      ujung.position.set(o.position.x + tangan[0], o.position.y + tangan[1] + (b ? 0.1 : 0.2), z + 0.06); ujung.rotation.z = lari ? d * (b ? 0.12 : 1.0) : campur(d * (b ? 0.12 : 1.0), 0, rem); if (b) b.kain.rotation.y = Math.sin(f * 0.5 + fase) * 0.35;
    });
    debu.forEach(({ m, x, z, t }) => { const h = ((f + t) % 18) / 18, a = 1 - halus(maju(f, 50, 68)); m.visible = a > 0.02; m.position.set(x * (1 + h * 0.6), 0.1 + h * 0.5, z); m.scale.setScalar(Math.sin(h * Math.PI) * a * 0.72 + 0.001); });
    uap.forEach((b, i) => { const h = (f / 34 + i / 3) % 1; b.visible = !kena && f > 58; b.position.set(Math.sin(h * 6 + i) * 0.07, 0.72 + h * 0.6, 0.95); b.scale.setScalar(Math.sin(h * Math.PI) + 0.001); });
    const p = maju(f, LEDAK - 12, LEDAK); peluru.visible = p > 0 && !kena; peluru.position.set(campur(-2.4, 0, p), campur(5.6, 0.5, p * p), campur(-3, 0.95, p)); ketel.utuh.rotation.z = f > 58 ? Math.sin(f * 0.45) * 0.02 : 0; ketel.perbarui(dt); if (f < 46) ketel.utuh.visible = false;
    const d1 = halus(maju(f, 60, 80)), d2 = halus(maju(f, LEDAK, LEDAK + 14)), g = kena ? Math.exp(-(f - LEDAK) / 5) * 0.16 * (f % 2 ? 1 : -1) : f < 50 ? 0.018 * Math.sin(f * 2.3) : 0;
    kam.position.set(g, campur(campur(1.5, 1.35, d1), 1.75, d2) + g * 0.6, campur(campur(campur(9.6, 8.6, f / 60), 6.5, d1), 8.8, d2)); kam.lookAt(g * 0.5, campur(campur(1.75, 0.98, d1), 1.45, d2), 0.2); kam.rotation.z += f < 50 ? Math.sin(f * 0.2) * 0.02 : 0;
    return { fokus: kam.position.z - campur(0.2, 0.7, d1), kuat: campur(6, 11, d1) };
  };
};

const KREATOR: Tokoh = { kulit: "#e8b58c", baju: "#ff7f5c", celana: "", lebar: 1.05, alis: "#3a2418",
  badan: (g) => { g.halus("#e5664a", "M-0.16 0.72 L0.16 0.72 L0.2 0.52 L-0.2 0.52Z", { garis: 0.02, teduh: false }); g.coret([-0.06, 1.1, -0.06, 0.92], 0.02, "#fff3dc"); g.coret([0.06, 1.1, 0.06, 0.92], 0.02, "#fff3dc"); },
  belakang: (g) => g.elips("#e5664a", 0, 1.16, 0.27, 0.12, 0),
  topi: (g) => { g.halus("#3a2418", "M-0.33 0.1 C-0.4 0.3 -0.3 0.5 -0.08 0.45 C0.02 0.56 0.22 0.5 0.28 0.38 C0.4 0.34 0.38 0.18 0.32 0.1 C0.24 0.24 0.1 0.16 0.02 0.24 C-0.1 0.16 -0.24 0.26 -0.33 0.1Z"); g.coret([-0.36, 0.04, -0.44, 0.62, 0, 0.6], 0.05, "#3f8f94"); g.coret([0.36, 0.04, 0.44, 0.62, 0, 0.6], 0.05, "#3f8f94"); for (const x of [-0.34, 0.34]) g.elips("#4fb3b5", x, 0.02, 0.065, 0.11, 0, { garis: 0.026 }); } };

export const adeganKreator: Adegan = (s, kam) => {
  s.background = new THREE.Color("#3d4a7a"); cahaya(s, { atas: "#eef0ff", bawah: "#8a6f9f", redup: 1.25, dari: [4, 8, 8] });
  for (let i = 0; i < 12; i++) s.add(kotak(0.98, 0.1, 10, i % 2 ? "#b57b4e" : "#a86f45", [-5.5 + i, -0.05, 0])); s.add(kotak(14, 9, 0.2, "#4d5c94", [0, 4.4, -2.4]), kotak(14, 0.3, 0.3, "#f3e6cf", [0, 0.15, -2.3]));
  // Rak: ketel bekas perang jadi pajangan
  s.add(kotak(2.2, 0.12, 0.7, "#c98a4e", [1.55, 3.55, -2])); const pot = new THREE.SphereGeometry(0.3, 24, 14, 0, 6.2832, 0.85, 2.1); s.add(benda(pot, "#4a4757", [1.2, 3.84, -1.95]), benda(new THREE.TorusGeometry(0.235, 0.036, 10, 28), "#4a4757", [1.2, 4.04, -1.95], [Math.PI / 2, 0, 0]), kotak(0.2, 0.06, 0.03, "#f7d9b5", [1.2, 3.86, -1.64], [0, 0, 0.7]), kotak(0.2, 0.06, 0.032, "#f7d9b5", [1.2, 3.86, -1.64], [0, 0, -0.7])); for (const [x, h, w] of [[1.75, 0.62, "#ff7f5c"], [1.92, 0.52, "#f5c433"], [2.08, 0.66, "#4fb3b5"], [2.25, 0.56, "#f3e6cf"]] as [number, number, string][]) s.add(kotak(0.14, h, 0.4, w, [x, 3.61 + h / 2, -1.95]));
  // Meja + monitor tegak
  const MX = -0.5, MY = 2.28, MW = 1.62, MH = 2.88; s.add(kotak(4.2, 0.14, 1.5, "#d69a5c", [-0.5, 0.72, 0]), kotak(0.14, 0.7, 1.2, "#a9623a", [-2.4, 0.35, 0]), kotak(0.14, 0.7, 1.2, "#a9623a", [1.4, 0.35, 0]), kotak(MW + 0.16, MH + 0.16, 0.14, "#2b2740", [MX, MY, -0.1]), kotak(0.9, 0.06, 0.6, "#2b2740", [MX, 0.82, 0]));
  const tek = LAYAR.map((g) => { const t = new THREE.Texture(g); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; return t; }), layar = new THREE.Mesh(new THREE.PlaneGeometry(MW, MH), new THREE.MeshBasicMaterial({ map: tek[0] ?? null })); layar.position.set(MX, MY, 0); s.add(layar);
  s.add(kotak(1.1, 0.06, 0.36, "#f3ead6", [MX, 0.83, 0.5])); for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) s.add(kotak(0.1, 0.04, 0.1, i % 3 ? "#ffffff" : "#ff7f5c", [MX - 0.45 + i * 0.128, 0.88, 0.43 + j * 0.14])); s.add(tabung(0.12, 0.1, 0.26, "#4fb3b5", [0.62, 0.92, 0.35]), benda(new THREE.TorusGeometry(0.075, 0.022, 8, 18), "#4fb3b5", [0.75, 0.92, 0.35]));
  const o = new Orang(KREATOR, 560); o.position.set(0.93, 0, 0.9); s.add(o);
  const kartu = papanTulis(1.5, 0.62, (c) => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, 1.5, 0.62); c.fillStyle = "#ff7f5c"; c.beginPath(); c.arc(0.28, 0.31, 0.17, 0, 7); c.fill(); c.fillStyle = "#1b1524"; c.beginPath(); c.arc(0.28, 0.26, 0.06, 0, 7); c.fill(); c.beginPath(); c.arc(0.28, 0.42, 0.1, Math.PI, 0); c.fill(); c.font = '.3px "Lilita One"'; c.textBaseline = "middle"; c.fillText("KETEL", 0.56, 0.33); }, 420), gelembung = kumpul(kotak(1.62, 0.74, 0.08, "#1b1524"), kartu); kartu.position.z = 0.05; s.add(gelembung);
  return (f) => {
    const keluar = halus(maju(f, 3, 26)), i = f < 14 ? 0 : 1 + Math.floor((f - 14) / 11) % Math.max(1, tek.length - 1); if (tek.length) (layar.material as THREE.MeshBasicMaterial).map = tek[i]; const z = f < 14 ? 1 : 1 + (((f - 14) % 11) / 11) * 0.05; tek.forEach((t) => { t.repeat.set(1 / z, 1 / z); t.offset.set((1 - 1 / z) / 2, (1 - 1 / z) / 2); });
    const tunjuk = pegas(f, 20, 14, 1.5), komen = pegas(f, 66, 14, 1.6); o.pasang({ muka: kedip(f, 34, 62, 92) ? "kedip" : "senang", condong: -0.07 * tunjuk * (1 - komen) + 0.03 * komen, kepala: Math.sin(f * 0.16) * 0.05, kiri: [campur(-0.36, -0.62, tunjuk) * (1 - komen) + -0.46 * komen, campur(campur(0.66, 1.3, tunjuk), 1.28, komen) + Math.sin(f * 0.3) * 0.03], kanan: [campur(0.36, 0.42, komen), campur(0.68, 1.24, komen)], gepeng: f >= 66 ? -0.05 * (1 - komen) : 0 });
    gelembung.visible = komen > 0.01; gelembung.position.set(-0.17, 2.12 + Math.sin(f * 0.14) * 0.03, 1.35); gelembung.scale.setScalar(Math.max(0.001, komen)); gelembung.rotation.z = -0.05 + 0.03 * Math.sin(f * 0.14);
    kam.position.set(campur(MX, 0.12, keluar), campur(MY, 2.1, keluar), campur(5.25, 9.6, keluar) - maju(f, 26, 110) * 0.35); kam.lookAt(campur(MX, 0.12, keluar), campur(MY, 1.95, keluar), 0); return { fokus: kam.position.z - 0.4, kuat: campur(0, 7, keluar) };
  };
};
void masuk;
