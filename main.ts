#!/usr/bin/env node
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { SENTENCE } from "./sentence.ts";

export function validateEntry(text: string): string {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${text.length}`);
  }
  if (/\s$/.test(text)) {
    throw new Error("entry must not end in whitespace");
  }
  return text;
}

const outPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
const entry = validateEntry(SENTENCE);
if (/\s$/.test(entry) || entry.length < 1 || entry.length > 199) {
  throw new Error("entry must be 1-199 characters with no trailing whitespace");
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, `${entry}\n`, "utf8");
console.log(entry.length);