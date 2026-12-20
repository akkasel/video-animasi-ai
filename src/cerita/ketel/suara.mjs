// Efek suara Perang Ketel. Jalankan: npm run suara -- ketel
import { mars, trek } from "../../../tools/suara/pustaka.mjs";
const e = trek(30);
for (let f = 0; f < 54; f += 2.6) e.kayu(f + (f * 7) % 2, .28 + (f % 3) * .06); { const f1 = e.lp(.05); e.taruh(0, 1.9, (t) => f1(e.acak()) * .5 * Math.min(1, t * 6) * Math.min(1, (1.9 - t) * 3)); } e.wus(46, .5, .5); e.kayu(52, .9); // pasukan menyerbu
for (let i = 0; i < 4; i++) e.pop(72 + i * 5, 300, .05); e.siul(86, .4, .1); e.logam(98, 1.1); e.dor(98, .9); e.ciprat(102, 1.2); e.kayu(120, .5); // ketel meledak
e.wus(140, .4); e.logam(156, .9, .55); e.kayu(156); // gembok
for (let f = 226; f < 247; f += 6.3) e.kayu(f, .7); e.wus(248, .3); for (let i = 0; i < 8; i++) e.pop(254 + i * 6, 260, .05); // kaisar mengentak
e.wus(361, .35); e.pop(366); e.wus(392, .8, .3); // serdadu dan rambu
e.logam(427, 1.1); e.dor(427, .7); e.ciprat(431); // dor
for (let i = 0; i < 9; i++) e.logam(504 + i * 1.3, .13, 1.6); e.ciprat(514, 1.5); e.dor(514, .5); // jangkar
e.mundur(526, 1.75); // diputar balik
for (let i = 0; i < 10; i++) { const m = 579 + 26 + i * 6; e.dor(m, .38); e.siul(m, .4, .03); e.kayu(m + 13, .8); } e.pop(653, 700); // hujan peluru
e.wus(690, .3, .2); for (const f of [716, 719]) e.pop(f, 800, .1); e.ting(762); // museum
e.wus(794, .7, .35); for (let f = 806; f < 852; f += 3.7) e.pop(f, 1500, .03); e.pop(857, 420, .22); e.taruh(859, 1, (t) => Math.sin(6.2832 * 1760 * t) * .06 * Math.exp(-t * 5)); // penutup
e.simpan("public/ketel/efek.wav"); mars(30).simpan("public/ketel/musik.wav");
