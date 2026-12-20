// npm run suara -- <nama>  ->  menjalankan src/cerita/<nama>/suara.mjs
import { pathToFileURL } from "node:url"; import path from "node:path";
const nama = process.argv[2]; if (!nama) { console.error("Contoh: npm run suara -- ketel"); process.exit(1); }
await import(pathToFileURL(path.resolve(`src/cerita/${nama}/suara.mjs`)).href);
