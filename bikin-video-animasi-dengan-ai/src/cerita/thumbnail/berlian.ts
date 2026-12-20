import * as THREE from "three";
import { benda, bentuk, bola, kotak, kumpul, tabung } from "../../engine/benda";
import { Orang, type Tokoh } from "../../engine/orang";
import { dadu } from "../../engine/waktu";
import type { Adegan } from "../../engine/panggung";
// Pencurian berlian Antwerpen, 2003
const permata = (k: number, warna: string) => { const g = new THREE.LatheGeometry([[0, -0.62], [0.5, 0], [0.32, 0.22], [0, 0.22]].map(([a, b]) => new THREE.Vector2(a, b)), 8).toNonIndexed(); g.computeVertexNormals(); const m = benda(g, warna); m.scale.setScalar(k); return m; };
export const adeganBerlian: Adegan = (s, kam) => {
  const tegak = kam.aspect < 1, r = dadu(33), BIRU = ["#8fe9ff", "#c8f6ff", "#6fd3f5"];
  s.background = new THREE.Color("#1f2340");
  s.add(new THREE.HemisphereLight("#b9c6ff", "#4a3f78", 1.15)); const m = new THREE.DirectionalLight("#ffe9c4", 2.5); m.position.set(-3, 5.5, 8); m.castShadow = true; m.shadow.mapSize.set(2048, 2048); m.shadow.bias = -0.0006; m.shadow.normalBias = 0.02; Object.assign(m.shadow.camera, { left: -7, right: 7, top: 6, bottom: -4, near: 1, far: 24 }); s.add(m);
  // Ruang brankas: dinding laci
  s.add(kotak(16, 0.2, 14, "#5b5f86", [0, -0.1, -2]), kotak(16, 8, 0.2, "#41466e", [0, 3.9, -4.6]));
  for (let x = -8; x <= 8; x += 1.6) s.add(kotak(0.03, 0.01, 12, "#41466e", [x, 0.01, -2]));
  const kolom = tegak ? 5 : 9;
  for (let i = -kolom; i <= kolom; i++) for (let j = 0; j < 11; j++) { const x = i * 0.72, y = 0.32 + j * 0.5, dk = tegak ? Math.hypot(x, y - 3.1) < 2 : Math.hypot(x + 2.55, y - 1.95) < 2.15; if (dk) continue; const buka = r() > 0.84;
    if (buka) { s.add(kotak(0.6, 0.38, 0.1, "#1d2038", [x, y, -4.46]), kotak(0.56, 0.06, 0.7, "#b9c0dd", [x, y - 0.14, -4.1]), kotak(0.56, 0.32, 0.06, "#e2b23e", [x, y, -3.76])); if (r() > 0.4) { const p = permata(0.2, BIRU[0]); p.position.set(x, y + 0.02, -4); s.add(p); } }
    else s.add(kotak(0.64, 0.42, 0.12, (i + j) % 2 ? "#9aa3c9" : "#8b94bd", [x, y, -4.44]), bola(0.045, "#e2b23e", [x + 0.18, y, -4.36]), kotak(0.22, 0.09, 0.03, "#e9ecf8", [x - 0.1, y + 0.06, -4.37])); }
  // Pintu brankas bundar yang terbuka
  const pintu = kumpul(tabung(1.75, 1.75, 0.4, "#8f98bd", [0, 0, 0], [Math.PI / 2, 0, 0], 48), tabung(1.45, 1.45, 0.1, "#b9c0dd", [0, 0, 0.24], [Math.PI / 2, 0, 0], 48), tabung(0.4, 0.4, 0.18, "#e2b23e", [0, 0, 0.36], [Math.PI / 2, 0, 0], 28), benda(new THREE.TorusGeometry(0.78, 0.06, 10, 48), "#e2b23e", [0, 0, 0.46]));
  for (let i = 0; i < 5; i++) { const a = (i * 2 * Math.PI) / 5 + 0.3; pintu.add(kotak(0.08, 0.8, 0.08, "#e2b23e", [Math.sin(-a) * 0.4, Math.cos(a) * 0.4, 0.46], [0, 0, a])); } for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; pintu.add(tabung(0.1, 0.1, 0.12, "#e9ecf8", [Math.cos(a) * 1.18, Math.sin(a) * 1.18, 0.32], [Math.PI / 2, 0, 0], 12)); }
  pintu.position.set(tegak ? 0 : -2.55, tegak ? 3.1 : 1.95, -3.9); s.add(pintu);
  // Laser alarm
  for (const [x, y, z, a] of (tegak ? [[0, 2.6, -2.2, 0.28], [0, 3.6, -2.4, -0.2], [0, 0.9, -2, -0.3]] : [[0, 2.75, -2.2, 0.1], [0, 1.5, -2.4, -0.16], [0, 0.75, -2, 0.07]])) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 18, 8), new THREE.MeshBasicMaterial({ color: "#ff3b4e" })); l.userData.tanpaTinta = true; l.position.set(x, y, z); l.rotation.z = Math.PI / 2 + a; s.add(l); }
  // Dua maling (desain sendiri)
  const maling = (baju: string, strip: string, kupluk: string, lebar: number, kulit: string): Tokoh => ({ kulit, baju, celana: "", lebar, alis: "#2a1f2b",
    badan: (g) => { for (const y of [1.02, 0.84, 0.66, 0.48]) g.poli(strip, [-0.5, y, 0.5, y, 0.5, y - 0.085, -0.5, y - 0.085], { garis: 0.014, teduh: false }); },
    topi: (g) => { g.halus(kupluk, "M-0.325 0.13 C-0.35 0.36 -0.18 0.47 0 0.47 C0.18 0.47 0.35 0.36 0.325 0.13 Q0 0.27 -0.325 0.13Z"); g.halus(kupluk, "M-0.335 0.1 Q0 0.24 0.335 0.1 L0.335 0.2 Q0 0.34 -0.335 0.2Z", { garis: 0.024 }); g.elips(strip, 0, 0.49, 0.075, 0.07, 0, { garis: 0.024 }); } });
  const topeng = (o: Tokoh): Tokoh => ({ ...o, muka: (g) => g.halus("#2b2740", "M-0.315 0.13 Q0 0.2 0.315 0.13 Q0.34 0.02 0.29 -0.04 Q0.16 -0.1 0.05 -0.02 Q0 0.01 -0.05 -0.02 Q-0.16 -0.1 -0.29 -0.04 Q-0.34 0.02 -0.315 0.13Z", { garis: 0.02, teduh: false }) });
  const A = new Orang(topeng(maling("#f3f0e6", "#4a4a78", "#d8643a", 1.12, "#f3c39c")), 900), ax = tegak ? 0.05 : 0.95;
  A.position.set(ax, 0, 0.4); A.pasang({ muka: "kaget", condong: -0.04, kepala: 0.05, kiri: [-0.56, 1.2], kanan: [0.56, 0.74] }); s.add(A);
  const B = new Orang(topeng(maling("#5aa08e", "#e9e2c8", "#4a3f78", 0.95, "#c98f66")), 500); B.position.set(tegak ? -1.15 : 2.7, 0, -1.7); B.pasang({ muka: "kaget", condong: 0.12, kepala: 0.08, kiri: [-0.34, 1.5], kanan: [0.34, 1.5] }); s.add(B);
  const karung = (x: number, y: number, z: number, k: number) => { const g = kumpul(benda(new THREE.LatheGeometry([[0, 0], [0.34, 0.02], [0.44, 0.25], [0.36, 0.55], [0.12, 0.74], [0.2, 0.9], [0.13, 0.88], [0, 0.8]].map(([a, b]) => new THREE.Vector2(a, b)), 26), "#c79a5f"), benda(new THREE.TorusGeometry(0.125, 0.03, 8, 20), "#7a4a2b", [0, 0.74, 0], [Math.PI / 2, 0, 0])); const p = permata(0.26, BIRU[0]); p.position.set(0, 0.34, 0.45); g.add(p); g.position.set(x, y, z); g.scale.setScalar(k); s.add(g); };
  karung(ax + 0.6, 0, 0.5, 0.85); karung(B.position.x, 1.5, -1.66, 0.8);
  // Sandwich: barang bukti paling terkenal
  const roti = [-0.24, -0.15, 0.24, -0.15, 0, 0.25], sw = kumpul(bentuk(roti, 0.075, "#f0c987", [0, 0, -0.13]), bentuk(roti, 0.075, "#f0c987", [0, 0, 0.13]), bentuk([-0.28, -0.19, -0.14, -0.15, 0, -0.2, 0.14, -0.15, 0.28, -0.19, 0, 0.27], 0.04, "#6fb04a", [0, 0, 0.065]), bentuk([-0.26, -0.17, 0.26, -0.17, 0, 0.24], 0.04, "#ffcf4a", [0, 0, 0.015])); for (const x of [-0.13, 0, 0.13]) sw.add(tabung(0.1, 0.1, 0.05, "#d8483a", [x, -0.09, -0.045], [Math.PI / 2, 0, 0], 18));
  sw.position.set(ax - 0.62, 1.4, 0.56); sw.rotation.set(0.1, 0.75, 0.12); sw.scale.setScalar(1.15); s.add(sw);
  // Berlian berceceran
  for (let i = 0; i < (tegak ? 34 : 52); i++) { const k = 0.1 + r() * 0.13, p = permata(k, BIRU[i % 3]), x = (r() - 0.5) * (tegak ? 3 : 6), z = -1.2 + r() * 2.9; if (Math.abs(x - ax) < 0.28 && z < 0.5) continue; p.position.set(x, k * 0.5, z); p.rotation.set(0.9 + r() * 0.4, r() * 6, 0); s.add(p); }
  for (const [x, y, k] of [[0.36, 1.18, 0.1], [0.95, 1.05, 0.13], [1.05, 1.5, 0.09]]) { const p = permata(k, BIRU[0]); p.position.set(ax + x, y, 0.75); p.rotation.set(r(), r(), r() * 2); s.add(p); }
  return () => { kam.fov = 30; if (tegak) { kam.position.set(0, 1.55, 7.4); kam.lookAt(0, 1.6, 0); } else { kam.position.set(0, 1.3, 5.2); kam.lookAt(0, 1.16, 0); } kam.updateProjectionMatrix(); return { fokus: kam.position.z - 0.45, kuat: 7 }; };
};
