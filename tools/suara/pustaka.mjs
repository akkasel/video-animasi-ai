// Efek suara dan musik yang dibuat dari rumus. Tidak memakai sampel milik orang lain.
// Waktu dalam frame (30 fps). Pakai: const t = trek(30); t.dor(98); t.simpan("public/x/efek.wav");
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
export const SR = 48000, FPS = 30, T = 2 * Math.PI;

export const trek = (detik) => {
  const N = Math.round(SR * detik), d = new Float32Array(N); let b = 9;
  const acak = () => ((b = (b * 16807) % 2147483647) / 1073741823.5) - 1, lp = (k) => { let y = 0; return (x) => (y += k * (x - y)); };
  const taruh = (fr, lama, fn) => { const a = Math.round((fr / FPS) * SR); for (let i = 0; i < lama * SR && a + i < N; i++) if (a + i >= 0) d[a + i] += fn(i / SR); };
  return {
    data: d, acak, lp, taruh,
    /** tembakan meriam */ dor: (fr, g = 1) => { const f = lp(0.06); taruh(fr, 1, (t) => (f(acak()) * 1.6 + Math.sin(T * (70 - 20 * t) * t) * 0.5) * g * Math.exp(-t * 6)); },
    /** panci atau logam kena pukul. k = tinggi nada */ logam: (fr, g = 1, k = 1) => [[523, .3, 4], [1187, .2, 6], [1811, .13, 8], [2740, .07, 11]].forEach(([h, a, dd]) => taruh(fr, 1.1, (t) => Math.sin(T * h * k * t) * a * g * Math.exp(-t * dd))),
    /** cairan muncrat */ ciprat: (fr, g = 1) => { const f = lp(0.1); taruh(fr, 0.6, (t) => f(acak()) * 1.1 * g * Math.min(1, t * 30) * Math.exp(-t * 8)); },
    /** langkah, ketukan kayu */ kayu: (fr, g = 1) => { const f = lp(0.2); taruh(fr, 0.2, (t) => (f(acak()) * 0.6 + Math.sin(T * 170 * t) * 0.4) * g * Math.exp(-t * 26)); },
    /** angin, gerakan cepat */ wus: (fr, lama, g = 0.4) => { const f = lp(0.14); taruh(fr, lama, (t) => f(acak()) * g * Math.sin((t / lama) * Math.PI)); },
    /** peluru lewat */ siul: (fr, lama, g = 0.08) => taruh(fr, lama, (t) => Math.sin(T * (1500 * t - (380 / lama) * t * t)) * g * Math.min(1, t * 6)),
    /** letupan kecil, muncul, kedip */ pop: (fr, h = 500, g = 0.16) => taruh(fr, 0.1, (t) => Math.sin(T * (h + 4000 * t) * t) * g * Math.exp(-t * 26)),
    /** denting tiga nada */ ting: (fr, g = 0.05) => taruh(fr, 1.4, (t) => [880, 1109, 1319].reduce((s, h, i) => s + Math.sin(T * h * t) * g * (t > i * .07 ? Math.exp(-(t - i * .07) * 4) : 0), 0)),
    /** suara pita diputar balik */ mundur: (fr, lama) => { taruh(fr, lama, (t) => Math.sin(T * (300 + 900 * t) * t + Math.sin(T * 13 * t) * 3) * 0.06); const f = lp(0.14); taruh(fr, lama, (t) => f(acak()) * 0.3 * Math.sin((t / lama) * Math.PI)); },
    simpan: (jalur, gain = 1) => {
      const w = Buffer.alloc(44 + N * 2); w.write("RIFF", 0); w.writeUInt32LE(36 + N * 2, 4); w.write("WAVEfmt ", 8); w.writeUInt32LE(16, 16); w.writeUInt16LE(1, 20); w.writeUInt16LE(1, 22); w.writeUInt32LE(SR, 24); w.writeUInt32LE(SR * 2, 28); w.writeUInt16LE(2, 32); w.writeUInt16LE(16, 34); w.write("data", 36); w.writeUInt32LE(N * 2, 40);
      for (let i = 0; i < N; i++) w.writeInt16LE(Math.round(Math.tanh(d[i] * gain * Math.min(1, (N - i) / (SR * 0.6))) * 30000), 44 + i * 2);
      mkdirSync(dirname(jalur), { recursive: true }); writeFileSync(jalur, w); console.log("tersimpan:", jalur);
    },
  };
};

/** Musik mars pendek (melodi sendiri, 112 ketuk per menit) */
export const mars = (detik) => {
  const m = trek(detik), K = 60 / 112, nada = (n) => 440 * 2 ** ((n - 69) / 12);
  const akor = [[43, 55, 59, 62], [43, 55, 59, 62], [48, 55, 60, 64], [43, 55, 59, 62], [50, 54, 57, 60], [43, 55, 59, 62], [50, 54, 57, 60], [43, 55, 59, 62]];
  const lagu = [[67, 1], [71, .5], [74, .5], [72, 1], [71, 1], [69, .5], [71, .5], [72, 1], [71, 1.5], [67, .5], [76, 1], [74, .5], [72, .5], [71, 1], [67, 1], [69, 1], [66, 1], [67, 2], [0, 2]];
  const tiup = (s, lama, n, g, terang) => m.taruh(s * FPS, lama, (t) => { let y = 0; for (let h = 1; h <= terang; h++) y += Math.sin(T * nada(n) * h * t) / h ** 1.5; return y * g * Math.min(1, t * 45) * Math.min(1, (lama - t) * 25) * Math.exp(-t * 1.6); });
  for (let i = 0; i * K < detik; i++) { const a = akor[Math.floor(i / 2) % 8], s = i * K; tiup(s, K * .42, i % 2 ? a[0] - 5 : a[0], .17, 4); for (const n of a.slice(1)) tiup(s + K / 2, K * .28, n, .035, 5); const f = m.lp(.5); m.taruh((s + K / 2) * FPS, .09, (t) => f(m.acak()) * .07 * Math.exp(-t * 45)); if (i % 4 === 3) m.taruh((s + K * .75) * FPS, .06, (t) => m.acak() * .04 * Math.exp(-t * 60)); }
  for (let s = 0, i = 0; s < detik; i++) { const [n, l] = lagu[i % lagu.length]; if (n) tiup(s, l * K * .85, n, .06, 6); s += l * K; }
  return m;
};
