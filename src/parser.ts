import type { FailureLocation } from "./types";

const PATH_LINE = /([a-zA-Z0-9_./-]+\.(ts|tsx|js|jsx|go|py|cs|java|rb|sql)):(\d+)/g;

export function parseFailures(testOutput: string): FailureLocation[] {
  const locations: FailureLocation[] = [];
  const lines = testOutput.split("\n");

  for (const line of lines) {
    const matches = [...line.matchAll(PATH_LINE)];
    if (matches.length === 0) continue;

    for (const match of matches) {
      locations.push({
        path: match[1],
        line: Number(match[3]),
        message: line.trim()
      });
    }
  }

  return dedupe(locations);
}

function dedupe(locations: FailureLocation[]): FailureLocation[] {
  const map = new Map<string, FailureLocation>();
  for (const location of locations) {
    const key = `${location.path}:${location.line}`;
    if (!map.has(key)) map.set(key, location);
  }
  return Array.from(map.values());
}
