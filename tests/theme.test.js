import { describe, expect, it } from "vitest";
import { nextTheme, readStoredTheme } from "../src/theme.js";

describe("theme", () => {
  it("defaults to dark and toggles to light", () => {
    expect(readStoredTheme(null)).toBe("dark");
    expect(readStoredTheme("light")).toBe("light");
    expect(readStoredTheme("dark")).toBe("dark");
    expect(nextTheme("dark")).toBe("light");
    expect(nextTheme("light")).toBe("dark");
  });
});
