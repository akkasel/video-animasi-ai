import * as THREE from "three";
// Tokoh 2D: digambar ulang tiap frame di kanvas, lalu berdiri sebagai kartu di dunia 3D. Satuan meter, telapak di y = 0.
export type Muka = "santai" | "sombong" | "kaget" | "datar" | "kedip" | "kesal" | "senang";
export type Pose = { muka: Muka; condong?: number; gepeng?: number; kepala?: number; kiri: [number, number]; kanan: [number, number]; sup?: number; lirik?: number; plester?: boolean };
type C = CanvasRenderingContext2D;
export type Tokoh = { kulit: string; baju: string; celana: string; lebar: number; alis: string; badan?: (g: Pena) => void; belakang?: (g: Pena) => void; topi?: (g: Pena) => void; muka?: (g: Pena) => void };
const TINTA = "#1b1524", LW = 2.1, LH = 2.75, DASAR = 0.1, TEBAL = 0.062;
export class Pena {
  constructor(public c: C) {}
  jalur(p: Path2D, isi: string, o: { garis?: number; teduh?: boolean } = {}) {
    const c = this.c; c.fillStyle = isi; c.fill(p);
    if (o.teduh !== false) { c.save(); c.clip(p); const t = new Path2D(); t.rect(-3, -3, 6, 8); t.addPath(p, new DOMMatrix([1, 0, 0, 1, -0.065, 0.045])); c.fillStyle = "rgba(52,24,84,.22)"; c.fill(t, "evenodd"); c.restore(); }
    c.strokeStyle = TINTA; c.lineWidth = o.garis ?? 0.03; c.stroke(p);
  }
  elips(isi: string, x: number, y: number, a: number, b = a, r = 0, o = {}) { const p = new Path2D(); p.ellipse(x, y, a, b, r, 0, 7); this.jalur(p, isi, o); }
  poli(isi: string, t: number[], o = {}) { const p = new Path2D(); for (let i = 0; i < t.length; i += 2) p.lineTo(t[i], t[i + 1]); p.closePath(); this.jalur(p, isi, o); }
  halus(isi: string, d: string, o = {}) { this.jalur(new Path2D(d), isi, o); }
  coret(t: number[], w = 0.022, warna = TINTA) { const c = this.c; c.strokeStyle = warna; c.lineWidth = w; c.beginPath(); t.length === 6 ? (c.moveTo(t[0], t[1]), c.quadraticCurveTo(t[2], t[3], t[4], t[5])) : (c.moveTo(t[0], t[1]), c.lineTo(t[2], t[3])); c.stroke(); }
  titik(warna: string, x: number, y: number, a: number, b = a) { this.c.fillStyle = warna; this.c.beginPath(); this.c.ellipse(x, y, a, b, 0, 0, 7); this.c.fill(); }
  anggota(warna: string, x0: number, y0: number, x1: number, y1: number, tekuk: number, w = 0.075) { const mx = (x0 + x1) / 2 - (y1 - y0) * tekuk, my = (y0 + y1) / 2 + (x1 - x0) * tekuk; this.coret([x0, y0, mx, my, x1, y1], w + 0.056); this.coret([x0, y0, mx, my, x1, y1], w, warna); }
}
export class Orang extends THREE.Mesh {
  private c: C; private t: THREE.CanvasTexture;
  constructor(private k: Tokoh, private PX = 460) {
    const v = document.createElement("canvas"); v.width = LW * PX; v.height = LH * PX;
    const t = new THREE.CanvasTexture(v); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    const g = new THREE.PlaneGeometry(LW, LH); g.translate(0, LH / 2 - DASAR, 0);
    super(g, new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.04 }));
    this.c = v.getContext("2d")!; this.t = t; this.castShadow = true; this.userData.kartu = true;
    this.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t, alphaTest: 0.5 });
  }
  pasang(p: Pose) {
    const c = this.c, k = this.k, g = new Pena(c), q = p.gepeng ?? 0, L = k.lebar;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, c.canvas.width, c.canvas.height); c.lineCap = c.lineJoin = "round";
    const PX = this.PX; c.setTransform(PX, 0, 0, -PX, (LW / 2) * PX, (LH - DASAR) * PX); c.scale(1 + q * 0.6, 1 - q);
    // Stickman: kaki dan tangan cuma garis tinta
    for (const s of [-1, 1]) { const x = s * 0.1 * L; g.coret([x, 0.5, x, 0.04], TEBAL); g.coret([x, 0.035, x + s * 0.1, 0.035], TEBAL); }
    c.translate(0, 0.45); c.rotate(-(p.condong ?? 0)); c.translate(0, -0.45);
    k.belakang?.(g);
    const w = 0.245 * L, badan = new Path2D(); badan.ellipse(0, 0.77, w, 0.385, 0, 0, 7);
    g.jalur(badan, k.baju); c.save(); c.clip(badan); k.badan?.(g); c.restore(); c.strokeStyle = TINTA; c.lineWidth = 0.034; c.stroke(badan);
    const lengan = (s: number, [x, y]: [number, number]) => { const sx = s * w * 0.82, sy = 0.98, t = s * (y > sy ? -0.22 : 0.14); g.coret([sx, sy, (sx + x) / 2 - (y - sy) * t, (sy + y) / 2 + (x - sx) * t, x, y], TEBAL); g.titik(TINTA, x, y, 0.044); };
    lengan(-1, p.kiri); lengan(1, p.kanan);
    c.save(); c.translate(0, 1.14); c.rotate(-(p.kepala ?? 0)); c.translate(0, 0.27);
    g.elips(k.kulit, 0, 0.02, 0.325);
    k.muka?.(g); this.wajah(g, p); k.topi?.(g); if (p.sup) this.sup(g, p.sup); if (p.plester) { c.save(); c.translate(0.2, 0.16); c.rotate(-0.5); c.scale(0.8, 0.8); for (const s of [1, -1]) { const b = new Path2D(); b.roundRect(-0.1, -0.034, 0.2, 0.068, 0.03); c.save(); c.rotate(s * 0.6); g.jalur(b, "#f7d9b5", { garis: 0.018, teduh: false }); c.restore(); } c.restore(); } c.restore(); this.t.needsUpdate = true;
  }
  private wajah(g: Pena, p: Pose) {
    const m = p.muka, l = p.lirik ?? 0, besar = m === "kaget" ? 1.3 : 1, naik = m === "kaget" ? 0.07 : 0;
    for (const s of [-1, 1]) { const x = s * 0.115 + l * 0.35, y = 0.05;
      if (m === "kedip") g.coret([x - 0.06, y, x, y - 0.025, x + 0.06, y], 0.026);
      else { g.elips("#ffffff", x, y, 0.068 * besar, 0.082 * besar, 0, { garis: 0.022, teduh: false }); g.titik(TINTA, x + l, y, m === "kaget" ? 0.02 : 0.03);
        if (m !== "kaget" && m !== "santai" && m !== "senang") { const c = g.c; c.save(); const z = new Path2D(); z.ellipse(x, y, 0.068, 0.082, 0, 0, 7); c.clip(z); c.fillStyle = this.k.kulit; c.fillRect(x - 0.1, y + (m === "datar" ? 0.018 : 0.03), 0.2, 0.1); c.restore(); const h = m === "datar" ? 0.018 : 0.03; g.coret([x - 0.066, y + h, x + 0.066, y + h], 0.022); const e = new Path2D(); e.ellipse(x, y, 0.068, 0.082, 0, 0, 7); c.strokeStyle = TINTA; c.lineWidth = 0.022; c.stroke(e); } }
      const t = m === "sombong" ? 0.03 : m === "kaget" ? -0.02 : m === "kesal" ? -0.04 : 0; g.coret([x - s * 0.055, y + 0.13 + naik - (m === "kesal" ? 0.055 : 0), x + s * 0.07, y + 0.13 + naik - t * (m === "kesal" ? -0.5 : 0.4) + (m === "kesal" ? 0.045 : 0)], 0.034, this.k.alis); }
    const mx = l * 0.6;
    if (m === "kaget") { g.elips("#6b1f2a", mx, -0.16, 0.052, 0.075, 0, { garis: 0.024, teduh: false }); }
    else if (m === "kesal") g.coret([mx - 0.085, -0.2, mx, -0.1, mx + 0.085, -0.2], 0.026);
    else if (m === "senang") g.halus("#6b1f2a", `M${mx - 0.11} -0.11 Q${mx} -0.14 ${mx + 0.11} -0.11 Q${mx + 0.07} -0.23 ${mx} -0.23 Q${mx - 0.07} -0.23 ${mx - 0.11} -0.11Z`, { garis: 0.024, teduh: false });
    else if (m === "sombong") g.coret([mx - 0.06, -0.14, mx + 0.03, -0.2, mx + 0.1, -0.115], 0.024);
    else g.coret([mx - 0.06, -0.155, mx + 0.06, -0.155], 0.024);
  }
  private sup(g: Pena, n: number) {
    const w = "#f0892b", t = Math.min(1, n);
    g.halus(w, `M-0.25 ${0.34} C-0.2 ${0.34 + 0.16 * t} 0.12 ${0.36 + 0.16 * t} 0.2 0.35 C0.26 0.3 0.25 0.23 0.19 0.24 C0.14 0.25 0.15 0.2 0.09 0.22 C0.03 0.25 0.02 ${0.25 - 0.06 * n} -0.02 ${0.25 - 0.05 * n} C-0.06 0.24 -0.1 0.28 -0.14 0.25 C-0.19 0.2 -0.17 ${0.2 - 0.17 * n} -0.22 ${0.2 - 0.17 * n} C-0.28 ${0.2 - 0.17 * n} -0.24 0.2 -0.27 0.25 C-0.3 0.29 -0.29 0.33 -0.25 0.34Z`, { garis: 0.024 });
    g.elips("#ff6a2a", -0.05, 0.36, 0.05, 0.035, 0.3, { garis: 0.018 }); g.elips("#6fb04a", 0.09, 0.33, 0.032, 0.024, 0, { garis: 0.016 });
  }
}
