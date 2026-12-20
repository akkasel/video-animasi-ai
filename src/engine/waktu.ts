// Fungsi waktu. Semua gerak dihitung dari nomor frame, jadi hasil render selalu sama.
export const jepit = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
/** 0..1 di antara frame a dan b */
export const maju = (f: number, a: number, b: number) => jepit((f - a) / (b - a));
export const masuk = (t: number) => 1 - (1 - t) ** 3;                 // ease-out
export const halus = (t: number) => t * t * (3 - 2 * t);              // ease-in-out
export const campur = (a: number, b: number, t: number) => a + (b - a) * t;
/** pegas teredam: 0 -> 1 dengan sedikit overshoot */
export const pegas = (f: number, mulai: number, lama = 18, liar = 1.6) => {
  const t = (f - mulai) / lama;
  return t <= 0 ? 0 : 1 - Math.exp(-5 * t) * Math.cos(liar * Math.PI * t);
};
/** acak yang bisa diulang */
export const dadu = (benih: number) => () => {
  benih = (benih + 0x6d2b79f5) | 0;
  let t = Math.imul(benih ^ (benih >>> 15), 1 | benih);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
