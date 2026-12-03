// One-Line Office Joke Laugh-Off — v2 entry.
//
// A single open-plan-office joke, written to $MAKEFUN_OUTPUT_DIR/entry.txt
// as exactly one line of UTF-8 text. No dependencies, Node only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// contrast between knowing a coworker's divorce details and not knowing
// his last name — intimate and anonymous at the same time.
const JOKE =
  "The open-plan office is why I know my coworker's divorce details but not his last name.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function checkJoke(line: string): string[] {
  const problems: string[] = [];
  if (line.trim().length === 0) problems.push("joke is blank");
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    problems.push(`joke is ${line.length} chars, must be ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (/\r|\n/.test(line)) problems.push("joke spans more than one line");
  if (line !== line.trim()) problems.push("joke has leading or trailing whitespace");
  return problems;
}

function outputDir(): string {
  const envDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
  if (envDir.length > 0) return envDir;
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function main(): void {
  const problems = checkJoke(JOKE);
  if (problems.length > 0) {
    throw new Error(`invalid joke: ${problems.join("; ")}`);
  }

  const dir = outputDir();
  const target = join(dir, "entry.txt");
  mkdirSync(dir, { recursive: true });
  writeFileSync(target, JOKE, "utf8");

  // Read back and confirm the file holds exactly the joke, nothing else.
  const written = readFileSync(target, "utf8");
  if (written !== JOKE) {
    throw new Error("entry.txt does not match the joke exactly");
  }
  console.log(`entry.txt written: ${JOKE.length} characters, 1 line`);
}

main();
