import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Day 19, Kevin: fake fern watered twice. I told the spider you rehearse apologies at 2:47 a.m. She's spelling yours.";

const MAX_ENTRY_LENGTH = 160;
const OUTPUT_FILENAME = "entry.txt";
const DEFAULT_OUTPUT_DIR = "output";

function countCharacters(text: string): number {
  return [...text].length;
}

function assertSingleLine(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
}

function assertNonEmpty(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Entry must not be empty.");
  }
}

function assertWithinLimit(text: string, limit: number): void {
  const length = countCharacters(text);
  if (length > limit) {
    throw new Error(`Entry is ${length} characters; limit is ${limit}.`);
  }
}

function validateEntry(text: string): string {
  assertNonEmpty(text);
  assertSingleLine(text);
  assertWithinLimit(text, MAX_ENTRY_LENGTH);
  return text;
}

function resolveOutputDir(env: NodeJS.ProcessEnv): string {
  const configured = env.MAKEFUN_OUTPUT_DIR?.trim();
  return configured && configured.length > 0 ? configured : DEFAULT_OUTPUT_DIR;
}

function ensureDirectory(directory: string): void {
  mkdirSync(directory, { recursive: true });
}

function writeEntry(directory: string, text: string): string {
  ensureDirectory(directory);
  const destination = join(directory, OUTPUT_FILENAME);
  writeFileSync(destination, text, "utf8");
  return destination;
}

function summarize(entry: string, destination: string): string {
  const used = countCharacters(entry);
  const remaining = MAX_ENTRY_LENGTH - used;
  return `Wrote ${used}/${MAX_ENTRY_LENGTH} characters (${remaining} spare) to ${destination}`;
}

function main(): void {
  const entry = validateEntry(ENTRY);
  const outputDir = resolveOutputDir(process.env);
  const destination = writeEntry(outputDir, entry);
  console.log(summarize(entry, destination));
}

main();
