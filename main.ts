// Twin Lanterns — hand-in program for the make.fun spot-the-difference
// bounty. It copies this repository's game/ and screenshots/ folders
// into the output directory (/output in the grader, or wherever
// MAKEFUN_OUTPUT_DIR points locally) and writes dossier.json there
// using the vendored make.fun library, so the dossier bytes match
// what the gate rebuilds from the same files.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyIntoOutput(folderName: string): void {
  const source = join(repoRoot, folderName);
  const destination = join(outputDir, folderName);
  mkdirSync(destination, { recursive: true });
  if (existsSync(source)) {
    cpSync(source, destination, { recursive: true });
  }
}

mkdirSync(outputDir, { recursive: true });
copyIntoOutput('game');
copyIntoOutput('screenshots');

const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outputDir, dossierCaps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(`Twin Lanterns: dossier.json written to ${outputDir}`);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Twin Lanterns: buildDossier refused this entry: ${message}`);
  process.exitCode = 1;
}
