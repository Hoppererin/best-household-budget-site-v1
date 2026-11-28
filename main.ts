// main.ts — menyerahkan situs KasKeluarga ke penilai.
// Menyalin app/ dan screenshots/ dari repositori ini ke direktori keluaran,
// lalu menulis dossier.json di sana dengan buildDossier dari
// vendor/makefun-frontend.ts. Dijalankan tanpa argumen, gaya grader:
//   node main.ts                 (keluaran ke /output)
//   MAKEFUN_OUTPUT_DIR=out node main.ts   (keluaran ke out)
// Direktori keluaran TIDAK pernah dihapus dulu: pada grader /output adalah
// mount, dan menghapusnya gagal (EBUSY). Berkas lama ditimpa di tempat.

import { buildDossier } from "./vendor/makefun-frontend.ts";
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
};

for (const name of ["app", "screenshots"]) {
  const src = join(repoDir, name);
  const dst = join(outDir, name);
  if (!existsSync(src)) throw new Error(`missing ${name}/ in ${repoDir}`);
  mkdirSync(dst, { recursive: true });
  cpSync(src, dst, { recursive: true, force: true });
}

mkdirSync(outDir, { recursive: true });
const dossier = buildDossier(outDir, CAPS);
writeFileSync(join(outDir, "dossier.json"), dossier);
console.log(`wrote ${join(outDir, "dossier.json")} (${dossier.byteLength} bytes)`);
