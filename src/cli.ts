#!/usr/bin/env node
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { parseFailures } from "./parser";
import { buildPatchTemplate } from "./generator";

function usage() {
  console.log(`patchpilot\n\nUsage:\n  patchpilot suggest --input <test-output.txt> [--out patchpilot.diff]`);
}

function parseOption(flag: string, args: string[]): string | null {
  const index = args.indexOf(flag);
  if (index === -1) return null;
  return args[index + 1] ?? null;
}

function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  if (!command || command === "-h" || command === "--help") {
    usage();
    return;
  }

  if (command !== "suggest") {
    throw new Error(`Unknown command: ${command}`);
  }

  const inputFile = parseOption("--input", args);
  if (!inputFile) throw new Error("--input is required.");

  const outputFile = resolve(parseOption("--out", args) ?? "patchpilot.diff");
  const raw = readFileSync(resolve(inputFile), "utf8");
  const failures = parseFailures(raw);
  const patch = buildPatchTemplate(failures);
  writeFileSync(outputFile, patch, "utf8");

  console.log(`Generated ${failures.length} patch targets -> ${outputFile}`);
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
