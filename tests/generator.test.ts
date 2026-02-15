import { describe, expect, it } from "vitest";
import { buildPatchTemplate } from "../src/generator";

describe("buildPatchTemplate", () => {
  it("creates unified diff template", () => {
    const patch = buildPatchTemplate([{ path: "src/auth.ts", line: 42, message: "assert failed" }]);
    expect(patch).toContain("diff --git a/src/auth.ts b/src/auth.ts");
    expect(patch).toContain("PATCHPILOT(1)");
  });
});
