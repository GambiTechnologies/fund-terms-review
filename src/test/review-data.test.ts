import { describe, expect, it } from "vitest";
import {
  cases,
  combinedCounts,
  countryFundRows,
  demoCaseIds,
  isFalseApproval,
  modelComparisonRows,
  models,
  seedCounts,
  whiteCircleExamples,
  type CountryFundRow,
  type Seed,
} from "../lib/review-data";

function additiveValues(row: CountryFundRow) {
  return [
    row.cases,
    row.decisions,
    row.needsAction,
    ...models.flatMap((model) => [row.results[model].correct, row.results[model].falseApprovals]),
  ];
}

function expectAdditiveSum(children: CountryFundRow[], total: CountryFundRow) {
  const expected = additiveValues(total);
  const actual = additiveValues(children[0]!).map((_, index) =>
    children.reduce((sum, row) => sum + additiveValues(row)[index]!, 0),
  );
  expect(actual).toEqual(expected);
}

describe("review data", () => {
  it("keeps exactly three recorded examples in which RL B matched the reference", () => {
    expect(cases).toHaveLength(3);
    expect(demoCaseIds).toHaveLength(3);
    for (const id of demoCaseIds) {
      const reviewCase = cases.find((item) => item.id === id)!;
      expect(reviewCase.answers.b.verdict).toBe(reviewCase.reference);
      expect(isFalseApproval(reviewCase.answers.b.verdict, reviewCase.reference)).toBe(false);
    }
  });

  it("shows the matched control from the same seed on all three drafts", () => {
    expect(cases.map((item) => item.answers.a.verdict)).toEqual([
      "not_approvable",
      "insufficient_information",
      "not_approvable",
    ]);
    expect(cases[2]!.answers.a.reasonGloss).toBeTruthy();
  });

  it("keeps all three demo cases at seed 0 and the US pair on one source", () => {
    expect(cases.every((c) => c.seed === 0)).toBe(true);
    const usCases = cases.filter((item) => item.country === "US");
    expect(usCases).toHaveLength(2);
    expect(usCases[0]!.id.split("-")[0]).toBe(usCases[1]!.id.split("-")[0]);
  });

  it("orders the sample by case ID and keeps each recorded reference attached", () => {
    expect(demoCaseIds).toEqual([
      "cc9dfccbdf4f57fe4a61bc0e6acd188a3052162684beee7007cd0fe9bf850b36-6",
      "af9a04a81970336d3e302aecacceb15195660abb86242dd0435b32baa2755b5a-0",
      "cc9dfccbdf4f57fe4a61bc0e6acd188a3052162684beee7007cd0fe9bf850b36-2",
    ]);
    const ordered = demoCaseIds.map((id) => cases.find((item) => item.id === id));
    expect(ordered.map((item) => item?.reference)).toEqual([
      "insufficient_information",
      "approvable",
      "not_approvable",
    ]);
  });

  it("sums each strict-test seed to the combined article totals", () => {
    for (const model of models) {
      for (const metric of [0, 1] as const) {
        const sum = ([0, 1, 2] as Seed[]).reduce<number>(
          (total, seed) => total + seedCounts[seed][model][metric],
          0,
        );
        expect(combinedCounts[model][metric]).toBe(sum);
      }
    }
  });

  it("keeps the requested default four-model comparison", () => {
    expect(modelComparisonRows).toEqual([
      ["Correct / 900", "261", "329", "340", "355"],
      ["Accuracy", "29.00%", "36.56%", "37.78%", "39.44%"],
      ["Strict finding F1 per case", "4.47%", "16.19%", "21.06%", "22.61%"],
      ["Finding F1 on cases with issues", "5.71%", "9.95%", "8.92%", "9.58%"],
      ["Proposed findings", "5,437", "1,072", "835", "842"],
      ["Verdict macro-F1", "17.71%", "35.84%", "36.93%", "38.57%"],
      ["False approvals / 600 needing action", "0", "115", "202", "208"],
      ["Reference findings matched / 846", "90", "97", "87", "95"],
    ]);
  });

  it("sums filings to categories and categories to each country without mixing subtotals", () => {
    for (const country of ["BR", "US"] as const) {
      const total = countryFundRows.find((row) => row.country === country && !row.fundType)!;
      const categories = countryFundRows.filter(
        (row) => row.country === country && row.fundType && !row.filing,
      );
      expect(categories).toHaveLength(5);
      expectAdditiveSum(categories, total);
      for (const category of categories) {
        const filings = countryFundRows.filter(
          (row) => row.country === country && row.fundType === category.fundType && row.filing,
        );
        expectAdditiveSum(filings, category);
      }
    }
  });

  it("reconciles both country totals with the 900 decisions and 600 cases needing action", () => {
    const totals = countryFundRows.filter((row) => !row.fundType);
    expectAdditiveSum(totals, {
      country: "BR",
      fundType: "",
      filing: "",
      family: "",
      cases: 300,
      decisions: 900,
      needsAction: 600,
      results: {
        Base: { correct: 261, accuracyPct: 29, strictF1Pct: 0, falseApprovals: 0 },
        SFT: { correct: 329, accuracyPct: 0, strictF1Pct: 0, falseApprovals: 115 },
        "RL A": { correct: 340, accuracyPct: 0, strictF1Pct: 0, falseApprovals: 202 },
        "RL B": { correct: 355, accuracyPct: 0, strictF1Pct: 0, falseApprovals: 208 },
      },
    });
  });

  it("keeps recorded accuracy rounded to two decimals and preserves zero-action denominators", () => {
    for (const row of countryFundRows) {
      for (const model of models) {
        const result = row.results[model];
        const expected =
          row.decisions === 0 ? 0 : Math.round((result.correct / row.decisions) * 10_000) / 100;
        expect(result.accuracyPct).toBe(expected);
      }
    }
    expect(countryFundRows.filter((row) => row.needsAction === 0).map((row) => row.filing)).toEqual(
      ["US-04", "US-11"],
    );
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
