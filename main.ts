// HomeLedger entry program (Node 22, standard library only).
//
// Copies app/ and screenshots/ from this repository into the output directory
// (MAKEFUN_OUTPUT_DIR, or /output) and writes dossier.json there with
// buildDossier from vendor/makefun-frontend.ts. The copy is deterministic:
// entries are walked in code-unit order and file bytes are copied verbatim,
// so two runs write the same bytes.

import { cpSync, lstatSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

/** Copy a directory tree in sorted order, files byte for byte. Returns file count. */
function copyTreeSorted(from: string, to: string): number {
  mkdirSync(to, { recursive: true });
  let count = 0;
  for (const name of readdirSync(from).sort()) {
    const src = join(from, name);
    const dst = join(to, name);
    if (lstatSync(src).isDirectory()) count += copyTreeSorted(src, dst);
    else {
      cpSync(src, dst);
      count++;
    }
  }
  return count;
}

// Start from a clean output directory so stale files can never leak in.
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const appFiles = copyTreeSorted(join(repoRoot, 'app'), join(outDir, 'app'));
const shotFiles = copyTreeSorted(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'));

const dossier = buildDossier(outDir, caps);
writeFileSync(join(outDir, 'dossier.json'), dossier);
console.log(`copied ${appFiles} app files and ${shotFiles} screenshots`);
console.log(`wrote ${join(outDir, 'dossier.json')} (${dossier.length} bytes)`);
