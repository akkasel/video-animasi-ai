import { Composition, registerRoot } from "remotion";
import { Cerita } from "./engine/Cerita";
import { Panggung } from "./engine/panggung";
import { KETEL } from "./cerita/ketel/konfig";
import { adeganNapoleon } from "./cerita/thumbnail/napoleon";
import { adeganBerlian } from "./cerita/thumbnail/berlian";
// Daftar video. ID harus sama dengan nama folder cerita (huruf kecil, tanpa spasi).
const CERITA = { ketel: KETEL };
// Konfig berisi fungsi, jadi dioper lewat komponen, bukan lewat props (props diubah jadi JSON saat render)
const KOMPONEN = Object.fromEntries(Object.entries(CERITA).map(([id, k]) => [id, () => <Cerita konfig={k} />]));
const Napoleon = () => <Panggung adegan={adeganNapoleon} />, Berlian = () => <Panggung adegan={adeganBerlian} />;
registerRoot(() => <>
  {Object.entries(CERITA).map(([id, k]) => <Composition key={id} id={id} component={KOMPONEN[id]} durationInFrames={k.lama} fps={30} width={1080} height={1920} />)}
  {([["napoleon", Napoleon], ["berlian", Berlian]] as const).flatMap(([n, C]) => [[1920, 1080, "lebar"], [1080, 1920, "tegak"]].map(([w, h, j]) => <Composition key={n + j} id={`gambar-${n}-${j}`} component={C} durationInFrames={1} fps={30} width={w as number} height={h as number} />))}
</>);
