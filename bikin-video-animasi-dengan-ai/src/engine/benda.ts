import * as THREE from "three";
// Benda 3D dengan bayangan dua nada.
const nada = new THREE.DataTexture(new Uint8Array([120, 255]), 2, 1, THREE.RedFormat); nada.minFilter = nada.magFilter = THREE.NearestFilter; nada.needsUpdate = true;
export const cat = (color: string, map?: THREE.Texture) => new THREE.MeshToonMaterial({ color, map: map ?? null, gradientMap: nada, side: THREE.DoubleSide });
type P = [number, number, number];
export const benda = (g: THREE.BufferGeometry, warna: string, p: P = [0, 0, 0], putar: P = [0, 0, 0]) => { const m = new THREE.Mesh(g, cat(warna)); m.position.set(...p); m.rotation.set(...putar); m.castShadow = m.receiveShadow = true; return m; };
export const kotak = (w: number, h: number, d: number, warna: string, p?: P, r?: P) => benda(new THREE.BoxGeometry(w, h, d), warna, p, r);
export const tabung = (a: number, b: number, h: number, warna: string, p?: P, r?: P, n = 20) => benda(new THREE.CylinderGeometry(a, b, h, n), warna, p, r);
export const bola = (r: number, warna: string, p?: P) => benda(new THREE.SphereGeometry(r, 24, 16), warna, p);
export const bentuk = (titik: number[], tebal: number, warna: string, p?: P, r?: P) => { const s = new THREE.Shape(); for (let i = 0; i < titik.length; i += 2) i ? s.lineTo(titik[i], titik[i + 1]) : s.moveTo(titik[0], titik[1]); const g = new THREE.ExtrudeGeometry(s, { depth: tebal, bevelEnabled: false }); g.translate(0, 0, -tebal / 2); return benda(g, warna, p, r); };
export const kumpul = (...o: THREE.Object3D[]) => { const g = new THREE.Group(); if (o.length) g.add(...o); return g; };
export const pohon = (k = 1, w = "#4f9d45") => { const g = kumpul(tabung(0.12, 0.17, 1, "#7a4a2b", [0, 0.5, 0]), bola(0.75, w, [0, 1.5, 0]), bola(0.55, w, [0.6, 1.2, 0.1]), bola(0.58, w, [-0.58, 1.25, 0.05])); g.scale.setScalar(k); return g; };
export const awan = (k = 1) => { const g = kumpul(bola(0.7, "#ffffff"), bola(0.5, "#ffffff", [0.8, -0.12, 0]), bola(0.46, "#ffffff", [-0.78, -0.14, 0])); g.scale.set(k, k * 0.75, k * 0.5); g.traverse((o) => (o.castShadow = o.receiveShadow = false)); return g; };
export const kincir = () => { const b = kumpul(); for (let i = 0; i < 4; i++) { const l = kumpul(kotak(0.09, 2.3, 0.06, "#6b4327", [0, 1.15, 0]), kotak(0.5, 1.6, 0.04, "#f3ead6", [0.27, 1.4, 0])); l.rotation.z = (i * Math.PI) / 2; b.add(l); } b.position.set(0, 3.1, 0.85); const g = kumpul(tabung(0.62, 1.05, 2.9, "#d9b48a", [0, 1.45, 0], undefined, 8), tabung(0.06, 0.78, 0.8, "#a8402f", [0, 3.3, 0], undefined, 8), kotak(0.4, 0.7, 0.1, "#5f3a22", [0, 0.4, 1]), b); return { g, b }; };
