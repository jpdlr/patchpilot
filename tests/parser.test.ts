import { describe, expect, it } from "vitest";
import { parseFailures } from "../src/parser";

describe("parseFailures", () => {
  it("extracts file and line entries", () => {
    const input = "FAIL src/auth.ts:42 expected true\nerror at src/auth.ts:42";
    const locations = parseFailures(input);
    expect(locations).toHaveLength(1);
    expect(locations[0].path).toBe("src/auth.ts");
    expect(locations[0].line).toBe(42);
  });
});
