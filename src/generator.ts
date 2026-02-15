import type { FailureLocation } from "./types";

export function buildPatchTemplate(locations: FailureLocation[]): string {
  if (locations.length === 0) {
    return "# No actionable failure locations found.";
  }

  const sections = locations.map((location, index) => {
    const targetLine = location.line ?? 1;
    return [
      `diff --git a/${location.path} b/${location.path}`,
      `--- a/${location.path}`,
      `+++ b/${location.path}`,
      `@@ -${targetLine},1 +${targetLine},2 @@`,
      `+// PATCHPILOT(${index + 1}): adjust failing logic near this line`,
      `+// Failure: ${sanitize(location.message)}`
    ].join("\n");
  });

  return sections.join("\n\n");
}

function sanitize(input: string): string {
  return input.replace(/\s+/g, " ").trim();
}
