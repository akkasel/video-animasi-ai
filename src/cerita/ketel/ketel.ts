import * as THREE from "three";
import { awan, benda, bentuk, bola, cat, kincir, kotak, kumpul, pohon, tabung } from "../../engine/benda";
import { Orang, type Muka, type Tokoh } from "../../engine/orang";
import { campur, dadu, halus, jepit, maju, masuk, pegas } from "../../engine/waktu";
import type { Adegan, Lensa } from "../../engine/panggung";
export const DOR = 46, KENA = 72, NYERAH = 142, LAMA = 225;
const KY = 0.74, KZ = 0.3;

export const KAPTEN: Tokoh = { kulit: "#ffe0c4", baju: "#8e2f52", celana: "#f1e6cf", lebar: 1, alis: "#8a8794",
    belakang: (g) => { g.halus("#e6e3ee", "M0.12 1.4 Q0.4 1.3 0.36 0.98 Q0.3 0.92 0.25 1 Q0.28 1.2 0.06 1.24Z", { garis: 0.026 }); g.elips("#2b2230", 0.34, 1.14, 0.06, 0.03, 0.2, { garis: 0.018 }); },
    badan: (g) => { g.poli("#fff3dc", [-0.05, 1.2, 0.05, 1.2, 0.1, 0.35, -0.1, 0.35], { garis: 0.022 }); for (const y of [0.92, 0.77, 0.62]) { g.titik("#f5c433", -0.135, y, 0.02); g.titik("#f5c433", 0.135, y, 0.02); } g.halus("#ffffff", "M-0.07 1.13 L0.07 1.13 L0.05 0.98 L0 1.03 L-0.05 0.98Z", { garis: 0.02 }); },
    topi: (g) => { for (const x of [-0.31, 0.31]) { g.elips("#efecf5", x, 0.06, 0.075, 0.055, 0, { garis: 0.024 }); g.elips("#efecf5", x, -0.04, 0.07, 0.05, 0, { garis: 0.024 }); } g.halus("#efecf5", "M-0.32 0.14 C-0.34 0.32 -0.18 0.43 0 0.43 C0.18 0.43 0.34 0.32 0.32 0.14 C0.2 0.25 -0.2 0.25 -0.32 0.14Z", { garis: 0.026 }); g.halus("#3b3350", "M-0.27 0.31 C-0.25 0.6 -0.08 0.66 0.06 0.62 C0.2 0.6 0.27 0.46 0.28 0.31 Q0 0.4 -0.27 0.31Z"); g.halus("#f5c433", "M-0.29 0.3 Q0 0.4 0.3 0.3 L0.29 0.36 Q0 0.46 -0.28 0.36Z", { garis: 0.018, teduh: false }); g.halus("#fff3dc", "M0.17 0.42 C0.2 0.62 0.34 0.72 0.44 0.66 C0.42 0.6 0.46 0.56 0.4 0.53 C0.36 0.46 0.28 0.42 0.17 0.42Z", { garis: 0.022 }); } };
export type Geladak = { s: THREE.Scene; kam: THREE.PerspectiveCamera; koki: Orang; kapten: Orang; ketel: THREE.Object3D; sendok: THREE.Object3D; uap: THREE.Object3D[]; api: THREE.Object3D[]; kapal: THREE.Object3D };
/** peta: frame video -> frame cerita. tambah: aksi di atas adegan dasar */
export const buatKetel = (peta: (f: number) => number = (f) => f, tambah?: (g: Geladak) => (f: number) => Lensa | void): Adegan => (s, kam) => {
  const k = document.createElement("canvas"); k.width = 4; k.height = 512; const kc = k.getContext("2d")!, gr = kc.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#3f97e0"); gr.addColorStop(0.5, "#a9dbf5"); gr.addColorStop(1, "#d8f0f7"); kc.fillStyle = gr; kc.fillRect(0, 0, 4, 512);
  const langit = new THREE.CanvasTexture(k); langit.colorSpace = THREE.SRGBColorSpace; s.background = langit; s.fog = new THREE.Fog("#bfe2f2", 26, 95);
  s.add(new THREE.HemisphereLight("#e4efff", "#8f7fb5", 1.25));
  const mth = new THREE.DirectionalLight("#fff0d2", 2.5); mth.position.set(-5, 9, 7); mth.castShadow = true; mth.shadow.mapSize.set(2048, 2048); mth.shadow.bias = -0.0006; mth.shadow.normalBias = 0.02; Object.assign(mth.shadow.camera, { left: -5, right: 5, top: 6, bottom: -4, near: 1, far: 26 }); s.add(mth);

  // Sungai Schelde: air, tepian, kincir, pohon, awan
  const r = dadu(5), a = document.createElement("canvas"); a.width = a.height = 1024; const ac = a.getContext("2d")!; ac.fillStyle = "#3fa3c9"; ac.fillRect(0, 0, 1024, 1024); ac.lineCap = "round"; for (let i = 0; i < 46; i++) { ac.strokeStyle = i % 3 ? "#6cc3df" : "#e9fbff"; ac.lineWidth = 7; const x = r() * 900, y = r() * 1010, l = 40 + r() * 70; ac.beginPath(); ac.moveTo(x, y); ac.quadraticCurveTo(x + l / 2, y - 13, x + l, y); ac.stroke(); }
  const riak = new THREE.CanvasTexture(a); riak.colorSpace = THREE.SRGBColorSpace; riak.wrapS = riak.wrapT = THREE.RepeatWrapping; riak.repeat.set(12, 9); riak.anisotropy = 8;
  const air = new THREE.Mesh(new THREE.PlaneGeometry(120, 90), cat("#ffffff", riak)); air.rotation.x = -Math.PI / 2; air.position.set(0, -1.3, -38); s.add(air);
  const tepi = benda(new THREE.SphereGeometry(1, 48, 16), "#7cc055", [-7, -1.6, -37]); tepi.scale.set(19, 2.1, 5); const tepi2 = benda(new THREE.SphereGeometry(1, 48, 16), "#69ad49", [13, -1.6, -40]); tepi2.scale.set(17, 2.8, 5); s.add(tepi, tepi2);
  const kc1 = kincir(); kc1.g.position.set(4.1, 0.2, -35.4); kc1.g.scale.setScalar(1.5); s.add(kc1.g);
  for (const [x, z, q, w] of [[-4.6, -34, 1.5, "#4f9d45"], [-2.6, -34.6, 1.9, "#458f3e"], [-6.4, -35, 2, "#5aa94d"], [7.4, -35.5, 2, "#4f9d45"], [0.4, -34.6, 1.2, "#5aa94d"]] as [number, number, number, string][]) { const p = pohon(q, w); p.position.set(x, 0.1, z); s.add(p); }
  const awans = [[-4.2, 13.2, -44, 2.6], [5, 15.8, -46, 2.9], [1.2, 10, -46, 1.6]].map(([x, y, z, q]) => { const g = awan(q); g.position.set(x, y, z); s.add(g); return { g, x }; });

  // Kapal Belanda
  const kapal = new THREE.Group(), kayu = "#8c4f2b";
  kapal.add(bentuk([-2.5, 1.15, -2.3, 0.1, -1.7, -0.5, 1.8, -0.5, 2.6, 0.75, 2.75, 1.05, 1.6, 0.85, -1.2, 0.85, -1.4, 1.2], 1.5, kayu), bentuk([-2.42, 0.82, -2.4, 0.62, 2.5, 0.62, 2.62, 0.82], 1.58, "#f0b93a"), tabung(0.08, 0.11, 5.4, "#6b4327", [0.1, 3.2, 0]), tabung(0.05, 0.05, 3.1, "#6b4327", [0.1, 4.9, 0.1], [0, 0, Math.PI / 2]), tabung(0.05, 0.07, 2, "#6b4327", [3.2, 1.6, 0], [0, 0, -1.1]));
  for (let i = 0; i < 4; i++) kapal.add(kotak(0.34, 0.3, 0.1, "#2b2230", [-1.5 + i * 0.95, 0.28, 0.75]));
  const layar = new THREE.CylinderGeometry(2.4, 2.4, 2.7, 24, 1, true, -0.62, 1.24); kapal.add(benda(layar, "#fff6e0", [0.1, 3.5, -2.05]), bentuk([0.35, 5.2, 0.4, 1.6, 3.9, 1.9], 0.04, "#f4e3bd"));
  const bl = kumpul(kotak(1.1, 0.23, 0.04, "#d8382f", [0.55, 0.46, 0]), kotak(1.1, 0.23, 0.04, "#ffffff", [0.55, 0.23, 0]), kotak(1.1, 0.23, 0.04, "#2c5fb3", [0.55, 0, 0])); bl.position.set(0.12, 5.4, 0); kapal.add(bl); kapal.position.set(-0.5, -0.9, -15); kapal.scale.setScalar(1.05); s.add(kapal);
  const asap = Array.from({ length: 7 }, (_, i) => { const b = bola(0.5 + (i % 3) * 0.12, "#ffffff"); b.castShadow = false; s.add(b); return b; });

  // Geladak Le Louis
  for (let i = 0; i < 10; i++) s.add(kotak(10, 0.14, 0.385, i % 2 ? "#c98a4e" : "#d69a5c", [0, -0.07 - (i % 2) * 0.022, -1.35 + i * 0.41]));
  s.add(kotak(10, 0.7, 0.12, "#8c4f2b", [0, -0.45, 2.6]), kotak(10, 0.12, 0.26, "#a9623a", [0, 0.86, -1.5]), kotak(10, 0.1, 0.2, "#8c4f2b", [0, 0.04, -1.5]));
  for (let x = -4.6; x < 4.7; x += 0.46) s.add(tabung(0.05, 0.07, 0.78, "#a9623a", [x, 0.45, -1.5], undefined, 10));
  s.add(tabung(0.17, 0.2, 9, "#9a5a33", [1.5, 4.4, -0.95]), benda(new THREE.TorusGeometry(0.2, 0.05, 8, 24), "#e8cf9a", [1.5, 1.5, -0.95], [Math.PI / 2, 0, 0]), benda(new THREE.TorusGeometry(0.2, 0.05, 8, 24), "#e8cf9a", [1.5, 1.6, -0.95], [Math.PI / 2, 0, 0]));
  const tong = kumpul(tabung(0.34, 0.34, 0.9, "#b06a38", [0, 0.45, 0]), tabung(0.36, 0.36, 0.07, "#6d6a78", [0, 0.22, 0]), tabung(0.36, 0.36, 0.07, "#6d6a78", [0, 0.68, 0])); tong.position.set(-1.62, 0, -0.95); s.add(tong);
  const panji = kumpul(kotak(1.15, 0.75, 0.04, "#f5c433", [-0.6, 0, 0]), bentuk([0.000, 0.153, -0.085, 0.102, -0.289, 0.238, -0.340, 0.017, -0.264, 0.042, -0.255, -0.076, -0.187, -0.026, -0.162, -0.136, -0.068, -0.068, -0.102, -0.272, 0.000, -0.204, 0.102, -0.272, 0.068, -0.068, 0.162, -0.136, 0.187, -0.026, 0.255, -0.076, 0.264, 0.042, 0.340, 0.017, 0.289, 0.238, 0.085, 0.102], 0.08, "#2b2230", [-0.6, 0, 0]), bentuk([-0.034, 0.102, -0.085, 0.238, -0.221, 0.195, -0.111, 0.289, -0.042, 0.263, -0.009, 0.119], 0.08, "#2b2230", [-0.6, 0, 0]), bentuk([0.034, 0.102, 0.085, 0.238, 0.221, 0.195, 0.111, 0.289, 0.043, 0.263, 0.009, 0.119], 0.08, "#2b2230", [-0.6, 0, 0])); panji.scale.setScalar(0.86); panji.position.set(1.33, 3.68, -0.95); s.add(panji);

  // Pemain (desain sendiri)
  const koki = new Orang({ kulit: "#f3c39c", baju: "#f7f1e4", celana: "#4c6a86", lebar: 1.3, alis: "#6b3a1e",
    badan: (g) => { g.poli("#5fae9b", [-0.5, 0.9, 0.5, 0.9, 0.5, 0.3, -0.5, 0.3], { garis: 0.024 }); g.titik("#f0892b", 0.1, 0.62, 0.03); g.titik("#f0892b", -0.12, 0.72, 0.022); },
    topi: (g) => { g.halus("#d8483a", "M-0.31 0.15 C-0.34 0.36 -0.16 0.45 0 0.45 C0.16 0.45 0.34 0.36 0.31 0.15 Q0 0.27 -0.31 0.15Z"); for (const [x, y] of [[-0.17, 0.3], [0.02, 0.36], [0.18, 0.29]]) g.titik("#fff3dc", x, y, 0.024); g.halus("#d8483a", "M0.29 0.2 Q0.42 0.26 0.46 0.14 Q0.38 0.14 0.43 0.03 Q0.33 0.06 0.29 0.15Z", { garis: 0.024 }); g.halus("#6b3a1e", "M0 -0.06 C-0.07 -0.03 -0.15 -0.05 -0.23 -0.12 C-0.14 -0.14 -0.06 -0.15 0 -0.11 C0.06 -0.15 0.14 -0.14 0.23 -0.12 C0.15 -0.05 0.07 -0.03 0 -0.06Z", { garis: 0.02 }); } });
  koki.position.set(-0.83, 0, 0.1); s.add(koki);
  const kapten = new Orang(KAPTEN);
  kapten.position.set(0.86, 0, 0.02); s.add(kapten);

  // Tungku + ketel + api
  for (let b = 0; b < 2; b++) for (let i = 0; i < 4 - b; i++) if (b || i % 3 === 0) s.add(kotak(0.25, 0.15, 0.5, (i + b) % 2 ? "#c0583d" : "#a94a33", [0.02 + (i - (3 - b) / 2) * 0.26, 0.075 + b * 0.155, KZ]));
  const api = [0, 1, 2].map((i) => { const m = benda(new THREE.ConeGeometry(0.09, 0.24, 10), i === 1 ? "#ffd23e" : "#ff8a2a", [(i - 1) * 0.11 + 0.02, 0.1, KZ + 0.2]); s.add(m); return m; });
  const besi = "#4a4757", badanKetel = (a0 = 0, a1 = 6.2832) => { const g = new THREE.SphereGeometry(0.37, 24, 14, a0, a1, 0.85, 2.1); g.scale(1, 0.88, 1); return g; };
  const sup3 = tabung(0.27, 0.27, 0.03, "#f0892b", [0, 0.245, 0]), wortel = [0, 1, 2].map((i) => tabung(0.05, 0.05, 0.03, i % 2 ? "#ffcf4a" : "#ff6a2a", [Math.cos(i * 2.1) * 0.14, 0.27, Math.sin(i * 2.1) * 0.14 + 0.05]));
  const sendok = kumpul(tabung(0.025, 0.025, 0.75, "#a9713e", [0, 0.2, 0])), ketel = kumpul(benda(badanKetel(), besi), benda(new THREE.TorusGeometry(0.29, 0.045, 10, 32), besi, [0, 0.22, 0], [Math.PI / 2, 0, 0]), sup3, ...wortel); ketel.position.set(0.02, KY, KZ); s.add(ketel, sendok);
  const uap = [0, 1, 2].map(() => { const b = bola(0.1, "#ffffff"); b.castShadow = false; s.add(b); return b; });
  const r2 = dadu(21);
  type J = { m: THREE.Object3D; v: [number, number, number]; w: number; y0: number; lantai: number };
  const serpih: J[] = Array.from({ length: 7 }, (_, i) => { const A = (i / 7) * 6.2832, m = benda(badanKetel(A, 0.86), besi); s.add(m); const t = -A - 0.43 + Math.PI; return { m, v: [Math.cos(t) * 2.1, 2.6 + r2() * 1.8, Math.abs(Math.sin(t)) * 0.9 + 0.2], w: (r2() - 0.5) * 14, y0: KY, lantai: 0.16 }; });
  const muncrat: J[] = Array.from({ length: 40 }, (_, i) => { const w = ["#f0892b", "#f59a3a", "#ffcf4a", "#6fb04a", "#ff6a2a"][i % 5], m = i % 5 > 2 ? tabung(0.06, 0.06, 0.04, w) : bola(0.045 + r2() * 0.05, w); s.add(m); const A = r2() * 6.2832, q = 0.5 + r2() * 1.7; return { m, v: [Math.cos(A) * q, 3 + r2() * 3.2, Math.sin(A) * q * 0.6 + 0.5], w: (r2() - 0.5) * 18, y0: KY + 0.2, lantai: 0.03 }; });
  const genang = tabung(0.75, 0.75, 0.02, "#f0892b", [0.02, 0.012, 0.95]); s.add(genang);
  const peluru = bola(0.15, "#33303d"); s.add(peluru); const jejak = Array.from({ length: 6 }, () => { const b = bola(0.1, "#f4f4f8"); b.castShadow = false; s.add(b); return b; });
  const lintas = (p: number) => new THREE.Vector3(campur(0.4, 0.02, p), campur(-0.4, KY + 0.15, p) + Math.sin(p * Math.PI) * 3, campur(-14, KZ, p));
  const jatuh = (o: J, t: number) => { const g = 9.5, T = (o.v[1] + Math.sqrt(o.v[1] ** 2 + 2 * g * (o.y0 - o.lantai))) / g, q = Math.min(Math.max(t, 0), T); o.m.visible = t >= 0; o.m.position.set(0.02 + o.v[0] * q, o.y0 + o.v[1] * q - (g * q * q) / 2, KZ + o.v[2] * q); o.m.rotation.set(o.w * q * 0.6, o.w * q * 0.3, o.w * q); };

  const dasar = (f: number): Lensa => {
    const t = f / 30, kena = f >= KENA, dt = (f - KENA) / 30, getar = kena ? Math.exp(-(f - KENA) / 9) * Math.cos((f - KENA) / 4.2) : 0;
    riak.offset.set(Math.sin(t * 0.8) * 0.02, t * 0.03); awans.forEach(({ g, x }) => (g.position.x = x + t * 0.14)); kc1.b.rotation.z = -t * 0.7;
    kapal.rotation.z = Math.sin(t * 1.4) * 0.025 + (f >= DOR ? -0.07 * Math.exp(-(f - DOR) / 12) * Math.cos((f - DOR) / 4) : 0); kapal.position.y = -0.9 + Math.sin(t * 1.4 + 1) * 0.06; bl.rotation.y = Math.sin(t * 5) * 0.25; panji.rotation.y = Math.sin(t * 4) * 0.22;
    asap.forEach((b, i) => { const p = pegas(f, DOR + i * 1.5, 12) * (1 - halus(maju(f, DOR + 24 + i * 3, DOR + 58 + i * 5))); b.visible = p > 0.01; b.position.set(0.1 + (i - 3) * 0.5, -0.5 + (i % 2) * 0.5 + maju(f, DOR, DOR + 80) * 1.1, -13.6 + (i % 3) * 0.2); b.scale.setScalar(Math.max(0.001, p * 1.15)); });
    const p = maju(f, DOR + 2, KENA); peluru.visible = f >= DOR + 2 && !kena; peluru.position.copy(lintas(p));
    jejak.forEach((b, i) => { const pi = p - (i + 1) * 0.055; b.visible = peluru.visible && pi > 0; b.position.copy(lintas(Math.max(0, pi))); b.scale.setScalar(1 - i * 0.13); });
    ketel.visible = !kena; ketel.rotation.z = Math.sin(t * 14) * 0.02; api.forEach((m, i) => { m.scale.y = 1 + Math.sin(t * 17 + i * 2) * 0.22; m.visible = f < KENA + 4; });
    uap.forEach((b, i) => { const h = (t * 0.75 + i / 3) % 1; b.visible = !kena; b.position.set(0.02 + Math.sin(h * 6 + i) * 0.08, KY + 0.36 + h * 0.8, KZ); b.scale.setScalar(Math.sin(h * Math.PI) + 0.001); });
    serpih.forEach((o) => jatuh(o, dt)); muncrat.forEach((o) => jatuh(o, dt)); genang.visible = kena; genang.scale.set(masuk(maju(f, KENA + 8, KENA + 30)) * 1.25 + 0.001, 1, masuk(maju(f, KENA + 8, KENA + 30)) * 0.5 + 0.001);

    // Akting
    const henti = kena ? (f < KENA + 24 ? 1 : 1 - halus(maju(f, KENA + 24, KENA + 30)) + halus(maju(f, KENA + 44, KENA + 56))) : 0, ad = f * 0.3, ax = Math.cos(ad) * 0.08 * (1 - henti), ay = Math.sin(ad) * 0.03 * (1 - henti);
    const loncat = kena ? Math.exp(-(f - KENA) / 10) : 0, kedip = (...n: number[]) => n.some((x) => f >= x && f < x + 4), sup = pegas(f, KENA + 7, 12) * (0.75 + 0.5 * maju(f, KENA + 14, KENA + 90));
    const tk: [number, number] = [0.66 + ax, 1.16 + ay + 0.12 * Math.abs(getar)];
    const mk: Muka = !kena ? (kedip(18) ? "kedip" : "santai") : f < KENA + 30 ? "kaget" : kedip(114, 160, 206) ? "kedip" : "datar";
    const mp: Muka = !kena ? (kedip(30) ? "kedip" : "sombong") : f < KENA + 30 ? "kaget" : kedip(119, 206) ? "kedip" : "datar";
    const lirik = 0.03 * halus(maju(f, 124, 130)) * (1 - halus(maju(f, NYERAH - 4, NYERAH + 2)));
    koki.pasang({ muka: mk, condong: -0.2 * loncat * getar + Math.sin(ad) * 0.015 * (1 - henti), gepeng: -0.05 * getar + (kena ? 0 : Math.sin(t * 5) * 0.006), kepala: -0.14 * getar + Math.sin(ad + 1) * 0.03 * (1 - henti), kiri: [-0.46 - 0.22 * loncat, 0.62 + 0.85 * loncat], kanan: tk, sup: kena ? sup : 0, lirik: kena ? lirik : 0.02 });
    sendok.position.set(koki.position.x + tk[0] - 0.02, tk[1] - 0.36, KZ - 0.02); sendok.rotation.z = 0.1 + ax;
    const n = pegas(f, NYERAH, 22, 1.4), siap = halus(maju(f, NYERAH - 6, NYERAH)) * (1 - jepit(n * 3));
    const tangan = (d: number): [number, number] => [d * (campur(campur(0.33, 0.5, loncat), 0.42, n)), campur(campur(0.62, 1.45, loncat), 1.78, n) - 0.06 * siap + (n > 0.9 ? Math.sin(f * 0.22 + d) * 0.02 : 0)];
    kapten.pasang({ muka: mp, condong: 0.22 * getar, gepeng: -0.05 * getar + 0.03 * siap + (kena ? 0 : Math.sin(t * 4 + 1) * 0.006), kepala: kena ? 0.16 * getar : 0.05, kiri: tangan(-1), kanan: tangan(1), sup: kena ? sup * 0.95 : 0, lirik: kena ? -lirik : 0 });

    // Kamera
    const d1 = halus(maju(f, KENA + 8, KENA + 38)), d2 = halus(maju(f, NYERAH - 4, NYERAH + 24)), g = kena ? Math.exp(-(f - KENA) / 5) * 0.12 * (f % 2 ? 1 : -1) : 0;
    const jauh = campur(campur(campur(9.5, 8.7, maju(f, 0, KENA)), 8.2, d1), 9.3, d2) - maju(f, KENA + 38, LAMA) * 0.2;
    kam.position.set(campur(-0.25, 0.22, f / LAMA) + g, campur(campur(1.95, 1.75, d1), 1.85, d2) + g * 0.7, jauh); kam.lookAt(0.02 + g * 0.6, campur(campur(1.42, 1.25, d1), 1.4, d2), 0); kam.rotation.z += g * 0.12;
    for (const o of [koki, kapten]) o.rotation.y = Math.atan2(kam.position.x - o.position.x, kam.position.z - o.position.z) * 0.6;
    return { fokus: jauh, kuat: campur(7, 12, d1) };
  };
  const aksi = tambah?.({ s, kam, koki, kapten, ketel, sendok, uap, api, kapal });
  return (f) => { const l = dasar(peta(f)); return aksi?.(f) ?? l; };
};
export const adeganKetel = buatKetel();
