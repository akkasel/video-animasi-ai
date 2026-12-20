import type { Konfig } from "../../engine/Cerita";
import { adeganKreator, adeganSerbu } from "./bingkai";
import { adeganDor, adeganHujan, adeganJangkar, adeganKaisar, adeganKapten, adeganMundur, adeganMuseum, adeganSungai } from "./perang";
import jeda from "./jeda.json";
// Perang Ketel, 1784. Narasi: naskah.txt, dipercepat 1,14x supaya muat 30 detik.
export const KETEL: Konfig = {
  folder: "ketel", lama: 900, narasi: "narasi.mp3", laju: jeda.laju, layar: 5,
  bicara: jeda.kalimat.map((k) => [k.mulai, k.selesai] as [number, number]),
  adegan: [[0, adeganSerbu], [129, adeganSungai], [188, adeganKaisar], [299, adeganKapten], [423, adeganDor], [486, adeganJangkar], [526, adeganMundur], [579, adeganHujan], [682, adeganMuseum], [791, adeganKreator]],
  teks: [[0, 68, "PERANG\nPALING ANEH\nDI SEJARAH"], [73, 96, "KORBANNYA?", "#ffd23e"], [98, 127, "SEPANCI SUP", "#ff7a2a"], [133, 186, "1784", "#ffd23e"], [304, 360, "KAPTEN:\n22 TAHUN"], [427, 456, "DOR!", "#ff7a2a"], [530, 577, "SATU\nTEMBAKAN?"], [760, 789, "PERANG\nKETEL", "#ffd23e"], [806, 854, "MAU BIKIN\nKAYAK GINI?"], [857, 900, "KOMEN\n\"KETEL\"", "#ffd23e"]],
  mundur: [[526, 579]], musikDiam: [[56, 127], [420, 458], [522, 582], [648, 684]],
};
