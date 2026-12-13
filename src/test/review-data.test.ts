import { describe, expect, it } from "vitest";
import { cases, isFalseApproval, seedCounts } from "../lib/review-data";

describe("review data", () => {
  it("flags B's approval of the partial-distribution case as false", () => {
    const c = cases[3]!;
    expect(isFalseApproval(c.answers.b.verdict, c.reference)).toBe(true);
  });
  it("seed counts sum to the article totals for RL B and SFT", () => {
    const sum = (m: "SFT" | "RL B", i: 0 | 1) => [0, 1, 2].reduce((s, k) => s + seedCounts[k as 0][m][i], 0);
    expect(sum("RL B", 0)).toBe(355);
    expect(sum("SFT", 0)).toBe(329);
    expect(sum("RL B", 1)).toBe(208);
    expect(sum("SFT", 1)).toBe(115);
  });
});
