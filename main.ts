// Entry point for the Neon Catch post-x bounty submission.
//
// The job is deliberately tiny: the entry's evidence lives in POST.json, and
// this script's only responsibility is to place a copy of that file into the
// directory the grader reads from. Everything else about the entry — the game
// itself and the X post it points at — is already on disk beside this file.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const FILENAME = "POST.json";

function fail(message: string, cause: unknown): never {
  const detail = cause instanceof Error ? `: ${cause.message}` : "";
  console.error(`[neon-catch] ${message}${detail}`);
  process.exit(1);
}

function run(): void {
  const source = join(BOT_DIR, FILENAME);
  const destination = join(OUTPUT_DIR, FILENAME);

  try {
    mkdirSync(OUTPUT_DIR, { recursive: true });
  } catch (error) {
    fail(`could not create output directory ${OUTPUT_DIR}`, error);
  }

  try {
    copyFileSync(source, destination);
  } catch (error) {
    fail(`could not copy ${source} to ${destination}`, error);
  }

  console.log(`[neon-catch] copied ${source} to ${destination}`);
}

run();
