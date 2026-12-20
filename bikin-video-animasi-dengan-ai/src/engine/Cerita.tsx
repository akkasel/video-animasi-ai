import "@fontsource/lilita-one";
import { useEffect, useState } from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { LAYAR } from "./layar";
import { Panggung, type Adegan } from "./panggung";
import { jepit, pegas } from "./waktu";

/** Semua yang membentuk satu short. Satu cerita = satu Konfig. */
export type Konfig = {
  folder: string;                         // nama folder di public/ (narasi, efek, musik, layar)
  lama: number;                           // total frame (30 fps). 900 = 30 detik
  adegan: [number, Adegan][];             // [frame mulai, adegan], urut
  teks: [number, number, string, string?][]; // [mulai, selesai, isi, warna]. "\n" = baris baru
  mundur?: [number, number][];            // [mulai, selesai] efek "diputar balik"
  narasi?: string; laju?: number;         // file narasi di public/<folder>/, dan kecepatannya (1 = asli)
  bicara?: [number, number][];            // frame saat narator bicara. Musik turun di sini
  musikDiam?: [number, number][];         // frame musik berhenti (momen kaget)
  layar?: number;                         // jumlah gambar di public/<folder>/layar/ (0.jpg, 1.jpg, ...)
};

const naikTurun = (f: number, rentang: [number, number][] = [], lembut = 6) => Math.max(0, ...rentang.map(([a, b]) => Math.min(jepit((f - a + lembut) / lembut), jepit((b + lembut - f) / lembut))));

const Teks: React.FC<{ isi: string; warna?: string; lama: number; langsung: boolean }> = ({ isi, warna = "#fff", lama, langsung }) => {
  const f = useCurrentFrame() + (langsung ? 30 : 0), p = pegas(f, 0, 12, 1.5), o = interpolate(f - (langsung ? 30 : 0), [lama - 5, lama], [1, 0], { extrapolateLeft: "clamp" });
  const panjang = Math.max(...isi.split("\n").map((b) => b.length)), besar = panjang <= 5 ? 230 : panjang <= 11 ? 158 : 130;
  return <AbsoluteFill style={{ alignItems: "center", paddingTop: 210 }}><div style={{ fontFamily: "Lilita One", fontSize: besar, lineHeight: 0.98, textAlign: "center", whiteSpace: "pre", color: warna, WebkitTextStroke: "26px #1b1524", paintOrder: "stroke fill", transform: `scale(${0.6 + 0.4 * p}) rotate(${-2.5 + 1.5 * p}deg)`, opacity: Math.min(o, f < 1 ? 0.6 : 1) }}>{isi}</div></AbsoluteFill>;
};
const Mundur = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(255,255,255,.07) 0 5px, transparent 5px 15px)", backgroundPositionY: f * 23 }}><div style={{ position: "absolute", left: 70, top: 90, fontFamily: "Lilita One", fontSize: 110, color: "#fff", WebkitTextStroke: "18px #1b1524", paintOrder: "stroke fill", opacity: f % 14 < 9 ? 1 : 0.25, letterSpacing: -14 }}>◀◀</div></AbsoluteFill>; };
const Musik: React.FC<{ src: string; bicara?: [number, number][]; diam?: [number, number][] }> = ({ src, bicara, diam }) => { const f = useCurrentFrame(); return <Audio src={src} volume={0.5 * (1 - 0.6 * naikTurun(f, bicara)) * (1 - naikTurun(f, diam, 10))} />; };

export const Cerita: React.FC<{ konfig: Konfig }> = ({ konfig: k }) => {
  const [h] = useState(() => delayRender("font dan gambar")), [siap, setSiap] = useState(false), file = (n: string) => staticFile(`${k.folder}/${n}`);
  useEffect(() => {
    const muat = (i: number) => new Promise<void>((ok, gagal) => { const g = new Image(); g.onload = () => { LAYAR[i] = g; ok(); }; g.onerror = () => gagal(new Error(`Gambar layar ${i}.jpg tidak ada. Jalankan: npm run layar -- ${k.folder}`)); g.src = file(`layar/${i}.jpg`); });
    Promise.all([document.fonts.load('100px "Lilita One"'), ...Array.from({ length: k.layar ?? 0 }, (_, i) => muat(i))]).then(() => { setSiap(true); continueRender(h); });
  }, [h]);
  if (!siap) return null;
  return <AbsoluteFill style={{ background: "#1b1524" }}>
    {k.adegan.map(([a, g], i) => <Sequence key={a} from={a} durationInFrames={(k.adegan[i + 1]?.[0] ?? k.lama) - a}><Panggung adegan={g} /></Sequence>)}
    {k.mundur?.map(([a, b]) => <Sequence key={a} from={a} durationInFrames={b - a}><Mundur /></Sequence>)}
    {k.teks.map(([a, b, t, w]) => <Sequence key={a} from={a} durationInFrames={b - a}><Teks isi={t} warna={w} lama={b - a} langsung={a === 0} /></Sequence>)}
    <Audio src={file("efek.wav")} volume={0.65} /><Musik src={file("musik.wav")} bicara={k.bicara} diam={k.musikDiam} />
    {k.narasi ? <Audio src={file(k.narasi)} playbackRate={k.laju ?? 1} /> : null}
  </AbsoluteFill>;
};
