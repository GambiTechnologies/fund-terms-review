import { describe, expect, it } from "vitest";
import { cases, combinedCounts, isFalseApproval, models, seedCounts, whiteCircleExamples, type Seed } from "../lib/review-data";

describe("review data", () => {
  it("flags B's approval of the partial-distribution case as false", () => {
    const c = cases[3]!;
    expect(isFalseApproval(c.answers.b.verdict, c.reference)).toBe(true);
    expect(c.baseVerdict).toBe("not_approvable");
  });

  it("keeps all four demo cases at seed 0 and the US pair on one source", () => {
    expect(cases).toHaveLength(4);
    expect(cases.every((c) => c.seed === 0)).toBe(true);
    const [first, second] = cases;
    expect(first!.id.split("-")[0]).toBe(second!.id.split("-")[0]);
  });

  it("sums each strict-test seed to the combined article totals", () => {
    for (const model of models) {
      for (const metric of [0, 1] as const) {
        const sum = ([0, 1, 2] as Seed[]).reduce<number>((total, seed) => total + seedCounts[seed][model][metric], 0);
        expect(combinedCounts[model][metric]).toBe(sum);
      }
    }
  });

  it("keeps the three saved White Circle examples and their before/after scores", () => {
    expect(whiteCircleExamples.map((example) => [example.off, example.on])).toEqual([
      ["0.20", "0.00"],
      ["0.20", "0.00"],
      ["0.60", "0.40"],
    ]);
    expect(whiteCircleExamples[2]?.alternative).toEqual({ off: "0.60", on: "0.60" });
  });
});
