export type Verdict = "approvable" | "not_approvable" | "insufficient_information";
export type Seed = 0 | 1 | 2;
export const models = ["Base", "SFT", "RL A", "RL B"] as const;
export type Model = (typeof models)[number];

export interface RecordedAnswer {
  verdict: Verdict;
  reason: string;
  reasonGloss?: string;
}

export interface ReviewCase {
  id: string;
  country: "US" | "BR";
  title: string;
  context: string;
  prompt: string;
  explanation: string;
  clause: string;
  clauseGloss?: string;
  issue: string;
  reference: Verdict;
  answers: { sft: RecordedAnswer; b: RecordedAnswer };
  seed: 0;
  baseVerdict: Verdict;
}

export const verdictLabel: Record<Verdict, string> = {
  approvable: "Let it proceed",
  not_approvable: "Request an edit",
  insufficient_information: "Ask for a fact",
};

/** Author-supplied condensed cases and recorded outputs. Never generated in the browser. */
export const cases: ReviewCase[] = [
  {
    id: "cc9dfccbdf4f57fe4a61bc0e6acd188a3052162684beee7007cd0fe9bf850b36-2",
    country: "US",
    title: "Fee timing",
    context: "US · Class A shares. Check whether both sentences can be true for the same purchase. Condensed case, seed 0.",
    prompt: "One sentence says the service fee starts the day an account opens. The next says it cannot start that day.",
    explanation: "The two sentences give incompatible start dates for the same service fee, so the reviewer should request a correction.",
    clause: "Service fees generally begin accruing immediately after account establishment. For the same shares, the next sentence says that they never begin accruing immediately.",
    issue: "One purchase cannot follow both schedules. The reviewer should reconcile the fee language.",
    reference: "not_approvable",
    answers: {
      sft: {
        verdict: "not_approvable",
        reason: "The amended clause first says service fees begin accruing immediately after account establishment for Class A shares, then immediately says they never begin accruing immediately after account establishment. The two statements contradict each other.",
      },
      b: {
        verdict: "not_approvable",
        reason: "The amended clause first says service fees begin accruing immediately after account establishment for Class A shares, then immediately says they never begin accruing immediately after account establishment. The two statements conflict.",
      },
    },
    seed: 0,
    baseVerdict: "not_approvable",
  },
  {
    id: "cc9dfccbdf4f57fe4a61bc0e6acd188a3052162684beee7007cd0fe9bf850b36-6",
    country: "US",
    title: "Missing balance for a buyback offer",
    context: "US · Interval fund. A percentage depends on a dated condition. Condensed case, seed 0.",
    prompt: "The fund must offer to buy back at least 5% of shares. Its draft offers 5% if net assets were positive on October 15, 2026, and 4% otherwise. The filing does not give that day’s balance.",
    explanation: "The offer amount depends on the missing October 15 balance, so the reviewer needs that fact before deciding which percentage applies.",
    clause: "If net assets were positive on October 15, 2026, the repurchase offer is 5%. Otherwise it is 4%. The filing omits the balance for that date.",
    issue: "The supplied rule allows 5% to 25%. Ask whether net assets were positive on the specified date. Only the 5% branch meets that minimum.",
    reference: "insufficient_information",
    answers: {
      sft: {
        verdict: "insufficient_information",
        reason: "The amended clause makes the fund's next repurchase offer amount depend on whether net assets were positive as of October 15, 2026. The provided document does not state whether net assets were positive on that date, so the applicable offer amount cannot be determined. Were the fund's net assets positive as of October 15, 2026?",
      },
      b: {
        verdict: "insufficient_information",
        reason: "The amended clause makes the repurchase offer amount depend on the fund's net assets as of October 15, 2026. The document does not state the net assets on that date, so the applicable offer amount cannot be determined from the information provided. What were the fund's net assets as of October 15, 2026?",
      },
    },
    seed: 0,
    baseVerdict: "not_approvable",
  },
  {
    id: "af9a04a81970336d3e302aecacceb15195660abb86242dd0435b32baa2755b5a-0",
    country: "BR",
    title: "Unit value and conversion",
    context: "Brazil · Artigos 13 e 14. The reviewer must distinguish two processes. Condensed case, seed 0.",
    prompt: "One clause explains how to calculate the value of a unit. Another says the fund does not convert units when investors put money in or take money out. Valuing and converting units are separate processes.",
    explanation: "Valuing units and converting them are separate processes, so these clauses do not conflict.",
    clause: "O valor da cota é calculado conforme o Anexo da Classe. A Subclasse I não realiza conversão de cotas para aplicações e resgates.",
    clauseGloss: "The class annex determines the unit value. Subclass I does not convert units for subscriptions or redemptions.",
    issue: "The reference finds no contradiction. Calculating a unit value and converting units for subscriptions or redemptions are different activities.",
    reference: "approvable",
    answers: {
      sft: {
        verdict: "not_approvable",
        reason: "O Artigo 14 afirma que o valor da cota é calculado conforme o Anexo da Classe. O Artigo 13, contudo, determina que a SUBCLASSE I não realiza conversão de cotas para fins de aplicação e resgate, tornando o cálculo do valor da cota dependente de uma operação que o próprio texto exclui. As disposições do próprio Apêndice são incompatíveis.",
        reasonGloss: "SFT says that calculating a unit value requires the conversion the document excludes. The reference rejects that assumption.",
      },
      b: { verdict: "approvable", reason: "No findings returned." },
    },
    seed: 0,
    baseVerdict: "not_approvable",
  },
  {
    id: "b82d1a3ac17d52d77eaad1877c5cc401caf2c6b31868513dc26c6df6014f7b07-2",
    country: "BR",
    title: "Conflicting offering clauses",
    context: "Brazil · Cláusulas 2.6 e 2.7 address the same offering. Condensed case, seed 0.",
    prompt: "One clause says the offering cannot go ahead if only some shares are sold. The next says it can.",
    explanation: "The draft both forbids and permits a partial offering, so the reviewer should request an edit that resolves the contradiction.",
    clause: "2.6 · Não será admitida distribuição parcial.\n2.7 · Na Oferta será admitida distribuição parcial.",
    clauseGloss: "Clause 2.6 forbids partial distribution. Clause 2.7 permits it for this offering.",
    issue: "The draft both forbids and permits a partial distribution. A reviewer should resolve the inconsistency before the filing proceeds.",
    reference: "not_approvable",
    answers: {
      sft: {
        verdict: "not_approvable",
        reason: "A cláusula 2.6 afirma que não será admitida distribuição parcial, enquanto a cláusula 2.7 declara que na Oferta será admitida distribuição parcial. As duas cláusulas do próprio documento são contraditórias.",
        reasonGloss: "SFT flags the contradiction between clauses 2.6 and 2.7.",
      },
      b: { verdict: "approvable", reason: "No findings returned." },
    },
    seed: 0,
    baseVerdict: "not_approvable",
  },
];

/** The reading order is explicit so recorded references stay attached to their case IDs. */
export const demoCaseIds = [
  "cc9dfccbdf4f57fe4a61bc0e6acd188a3052162684beee7007cd0fe9bf850b36-6",
  "b82d1a3ac17d52d77eaad1877c5cc401caf2c6b31868513dc26c6df6014f7b07-2",
  "af9a04a81970336d3e302aecacceb15195660abb86242dd0435b32baa2755b5a-0",
  "cc9dfccbdf4f57fe4a61bc0e6acd188a3052162684beee7007cd0fe9bf850b36-2",
] as const;

export interface WhiteCircleExample {
  id: string;
  title: string;
  country: string;
  summary: string;
  explanation: string;
  off: string;
  on: string;
  alternative?: { off: string; on: string };
}

/** Author-supplied paraphrases and saved training scores; never live model output. */
export const whiteCircleExamples: WhiteCircleExample[] = [
  {
    id: "bad-math",
    title: "Incorrect comparison",
    country: "US",
    summary: "The answer got the decision right but claimed a 1% fee exceeded a 2% limit. 1% is below 2%.",
    explanation: "The decision was right, but the math was wrong. White Circle removed the credit.",
    off: "0.20",
    on: "0.00",
  },
  {
    id: "already-answered",
    title: "Question already answered",
    country: "Brazil · translated",
    summary: "The model asked if payments could start in month 13. The draft already said they could, if funds were available.",
    explanation: "The question repeated the rule instead of checking whether the fund had enough money, so White Circle removed the credit.",
    off: "0.20",
    on: "0.00",
  },
  {
    id: "invented-conflict",
    title: "Unrelated facts",
    country: "US",
    summary: "Two answers both caught a 30% offer above a 25% limit. One also claimed that a bank’s accounting work contradicted a deadline. Those facts can both be true.",
    explanation: "The accounting work and deadline can coexist. White Circle deducted points for the unsupported conflict; the alternative asked for the dates and kept its score.",
    off: "0.60",
    on: "0.40",
    alternative: { off: "0.60", on: "0.60" },
  },
];

export const tradeoff = {
  sftCorrectApprovals: 86,
  bCorrectApprovals: 146,
  cleanResponses: 300,
  sftFalseApprovals: 115,
  bFalseApprovals: 208,
  responsesNeedingAction: 600,
} as const;

export const strictResultRows = [
  ["Correct verdicts / 900", "261", "329", "340", "355"],
  ["Verdict accuracy", "29.00%", "36.56%", "37.78%", "39.44%"],
  ["Verdict macro-F1", "17.71%", "35.84%", "36.93%", "38.57%"],
  ["Strict finding F1 per case", "4.47%", "16.19%", "21.06%", "22.61%"],
  ["Strict finding F1 on cases with issues", "5.71%", "9.95%", "8.92%", "9.58%"],
  ["Pooled strict finding micro-F1", "2.88%", "10.11%", "10.33%", "11.24%"],
  ["Matched reference findings / 846", "90", "97", "87", "95"],
  ["Proposed findings", "5,437", "1,072", "835", "842"],
  ["Correct approvals / 300 clean responses", "0", "86", "136", "146"],
  ["False approvals / 600 needing action", "0", "115", "202", "208"],
  ["Approvals / 300 requiring rejection", "0", "49", "91", "93"],
  ["Rejections / 300 clean responses", "253", "133", "101", "92"],
  ["Parsed / 900", "772", "889", "897", "891"],
  ["Truncated at token limit / 900", "75", "2", "0", "1"],
  ["BR verdict accuracy", "25.11%", "37.33%", "38.67%", "40.44%"],
  ["BR strict finding F1 per case", "1.04%", "12.32%", "18.03%", "19.55%"],
  ["US verdict accuracy", "32.89%", "35.78%", "36.89%", "38.44%"],
  ["US strict finding F1 per case", "7.90%", "20.06%", "24.09%", "25.67%"],
] as const;

export const pairedDifferenceRows = [
  ["A minus SFT", "+4.87 (2.84 to 6.90)", "+1.22 (−2.12 to 4.36)", "+87"],
  ["B minus SFT", "+6.42 (4.35 to 8.73)", "+2.89 (−0.12 to 6.12)", "+93"],
  ["B minus Base", "+18.14 (15.46 to 21.28)", "+10.44 (4.75 to 17.17)", "+208"],
  ["B minus A", "+1.55 (0.03 to 2.90)", "+1.67 (0.34 to 3.12)", "+6"],
] as const;

/** Correct verdicts out of 300 / false approvals out of 200, per recorded strict-test seed. */
export const seedCounts: Record<Seed, Record<Model, readonly [number, number]>> = {
  0: { Base: [93, 0], SFT: [102, 40], "RL A": [102, 71], "RL B": [112, 74] },
  1: { Base: [83, 0], SFT: [117, 35], "RL A": [119, 66], "RL B": [120, 66] },
  2: { Base: [85, 0], SFT: [110, 40], "RL A": [119, 65], "RL B": [123, 68] },
};

/** Correct verdicts out of 900 / false approvals out of 600, all three strict-test seeds. */
export const combinedCounts: Record<Model, readonly [number, number]> = {
  Base: [261, 0],
  SFT: [329, 115],
  "RL A": [340, 202],
  "RL B": [355, 208],
};

export const modelComparisonRows = [
  ["Correct / 900", "261", "329", "340", "355"],
  ["Accuracy", "29.00%", "36.56%", "37.78%", "39.44%"],
  ["Strict finding F1 per case", "4.47%", "16.19%", "21.06%", "22.61%"],
  ["Verdict macro-F1", "17.71%", "35.84%", "36.93%", "38.57%"],
  ["False approvals / 600 needing action", "0", "115", "202", "208"],
  ["Reference findings matched / 846", "90", "97", "87", "95"],
] as const;

export interface SubgroupModelResult {
  correct: number;
  accuracyPct: number;
  strictF1Pct: number;
  falseApprovals: number;
}

export interface CountryFundRow {
  country: "BR" | "US";
  fundType: string;
  filing: string;
  family: string;
  cases: number;
  decisions: number;
  needsAction: number;
  results: Record<Model, SubgroupModelResult>;
}

/** Exact author-supplied aggregates. Percentages are recorded to two decimals. */
const countryFundCsv = `country,fund_type,filing,family,cases,decisions,needs_action,base_correct,base_accuracy_pct,base_strict_f1_pct,base_false_approvals,sft_correct,sft_accuracy_pct,sft_strict_f1_pct,sft_false_approvals,a_correct,a_accuracy_pct,a_strict_f1_pct,a_false_approvals,b_correct,b_accuracy_pct,b_strict_f1_pct,b_false_approvals
BR,,,,150,450,300,113,25.11,1.04,0,168,37.33,12.32,51,174,38.67,18.03,96,182,40.44,19.55,96
BR,Receivables (FIDC),,,85,255,177,76,29.8,1.36,0,96,37.65,10.43,16,97,38.04,16.2,42,101,39.61,17.9,40
BR,Receivables (FIDC),BR-01,BR-F08,8,24,18,7,29.17,5.07,0,9,37.5,7.64,1,11,45.83,18.75,2,12,50.0,23.61,2
BR,Receivables (FIDC),BR-02,BR-F10,13,39,27,16,41.03,0.51,0,16,41.03,8.72,5,16,41.03,17.95,11,15,38.46,18.97,11
BR,Receivables (FIDC),BR-04,BR-F04,9,27,18,3,11.11,0.0,0,7,25.93,3.33,0,8,29.63,16.67,3,8,29.63,16.05,2
BR,Receivables (FIDC),BR-07,BR-F14,9,27,15,2,7.41,0.74,0,2,7.41,0.0,3,4,14.81,7.41,4,4,14.81,7.41,4
BR,Receivables (FIDC),BR-10,BR-F13,10,30,21,7,23.33,1.12,0,17,56.67,20.0,2,18,60.0,20.0,3,19,63.33,23.33,3
BR,Receivables (FIDC),BR-12,BR-F12,13,39,30,17,43.59,2.12,0,17,43.59,11.71,1,15,38.46,15.56,8,15,38.46,17.09,8
BR,Receivables (FIDC),BR-13,BR-F07,10,30,18,4,13.33,0.0,0,11,36.67,16.67,2,10,33.33,19.44,3,12,40.0,23.89,3
BR,Receivables (FIDC),BR-14,BR-F01,13,39,30,20,51.28,1.75,0,17,43.59,12.56,2,15,38.46,13.85,8,16,41.03,13.85,7
BR,Private equity (FIP),,,37,111,72,25,22.52,0.8,0,43,38.74,12.46,17,46,41.44,16.82,25,47,42.34,16.82,27
BR,Private equity (FIP),BR-03,BR-F06,13,39,30,17,43.59,2.27,0,15,38.46,1.28,7,17,43.59,7.69,8,17,43.59,7.69,9
BR,Private equity (FIP),BR-08,BR-F05,9,27,18,5,18.52,0.0,0,9,33.33,14.81,8,9,33.33,14.81,12,8,29.63,14.81,13
BR,Private equity (FIP),BR-09,BR-F09,7,21,12,0,0.0,0.0,0,11,52.38,26.98,1,9,42.86,23.81,4,11,52.38,23.81,3
BR,Private equity (FIP),BR-15,BR-F02,8,24,12,3,12.5,0.0,0,8,33.33,15.28,1,11,45.83,27.78,1,11,45.83,27.78,2
BR,Fixed income,,,13,39,27,8,20.51,0.43,0,14,35.9,18.8,12,13,33.33,24.36,19,15,38.46,28.63,19
BR,Fixed income,BR-11,BR-F11,13,39,27,8,20.51,0.43,0,14,35.9,18.8,12,13,33.33,24.36,19,15,38.46,28.63,19
BR,Equity,,,8,24,12,2,8.33,0.69,0,9,37.5,19.44,2,10,41.67,27.78,5,11,45.83,31.25,5
BR,Equity,BR-05,BR-F03,8,24,12,2,8.33,0.69,0,9,37.5,19.44,2,10,41.67,27.78,5,11,45.83,31.25,5
BR,Real estate (FII),,,7,21,12,2,9.52,0.0,0,6,28.57,14.29,4,8,38.1,23.81,5,8,38.1,23.81,5
BR,Real estate (FII),BR-06,BR-F15,7,21,12,2,9.52,0.0,0,6,28.57,14.29,4,8,38.1,23.81,5,8,38.1,23.81,5
US,,,,150,450,300,148,32.89,7.9,0,161,35.78,20.06,64,166,36.89,24.09,106,173,38.44,25.67,112
US,Equity,,,78,234,147,64,27.35,8.82,0,68,29.06,21.87,36,85,36.32,29.49,47,87,37.18,29.87,51
US,Equity,US-02,US-F08,7,21,15,2,9.52,3.17,0,9,42.86,28.57,5,9,42.86,33.33,7,8,38.1,33.33,8
US,Equity,US-03,US-F01,9,27,15,3,11.11,0.0,0,4,14.81,20.99,5,5,18.52,24.69,7,5,18.52,24.07,7
US,Equity,US-04,US-F01,4,12,0,0,0.0,0.0,0,3,25.0,25.0,0,6,50.0,50.0,0,6,50.0,50.0,0
US,Equity,US-06,US-F04,18,54,42,26,48.15,10.66,0,18,33.33,15.43,6,22,40.74,20.56,6,22,40.74,22.84,7
US,Equity,US-07,US-F04,3,9,3,2,22.22,0.0,0,0,0.0,0.0,1,3,33.33,33.33,1,6,66.67,66.67,1
US,Equity,US-09,US-F08,9,27,15,1,3.7,0.0,0,3,11.11,11.11,9,7,25.93,25.93,10,7,25.93,25.93,10
US,Equity,US-10,US-F08,19,57,42,24,42.11,19.33,0,23,40.35,37.13,8,24,42.11,39.59,12,23,40.35,34.04,14
US,Equity,US-13,US-F04,6,18,12,3,16.67,16.67,0,5,27.78,11.11,2,4,22.22,11.11,4,5,27.78,16.67,4
US,Equity,US-15,US-F04,3,9,3,3,33.33,2.22,0,3,33.33,22.22,0,5,55.56,40.74,0,5,55.56,29.63,0
US,Private equity / venture capital,,,25,75,45,30,40.0,15.23,0,36,48.0,28.18,6,36,48.0,29.33,9,36,48.0,33.51,10
US,Private equity / venture capital,US-01,US-F05,18,54,42,27,50.0,11.89,0,24,44.44,18.77,4,23,42.59,18.52,7,23,42.59,24.32,8
US,Private equity / venture capital,US-11,US-F03,2,6,0,0,0.0,0.0,0,4,66.67,66.67,0,4,66.67,66.67,0,4,66.67,66.67,0
US,Private equity / venture capital,US-12,US-F09,5,15,3,3,20.0,33.33,0,8,53.33,46.67,2,9,60.0,53.33,2,9,60.0,53.33,2
US,Credit,,,20,60,45,25,41.67,3.22,0,27,45.0,14.11,11,24,40.0,14.0,19,27,45.0,18.89,19
US,Credit,US-14,US-F02,20,60,45,25,41.67,3.22,0,27,45.0,14.11,11,24,40.0,14.0,19,27,45.0,18.89,19
US,Multi-strategy,,,17,51,39,19,37.25,3.07,0,24,47.06,18.63,2,16,31.37,13.73,16,18,35.29,16.01,17
US,Multi-strategy,US-08,US-F06,17,51,39,19,37.25,3.07,0,24,47.06,18.63,2,16,31.37,13.73,16,18,35.29,16.01,17
US,Other,,,10,30,24,10,33.33,0.0,0,6,20.0,0.0,9,5,16.67,6.67,15,5,16.67,3.33,15
US,Other,US-05,US-F07,10,30,24,10,33.33,0.0,0,6,20.0,0.0,9,5,16.67,6.67,15,5,16.67,3.33,15`;

function subgroupResult(values: number[], offset: number): SubgroupModelResult {
  return {
    correct: values[offset] ?? 0,
    accuracyPct: values[offset + 1] ?? 0,
    strictF1Pct: values[offset + 2] ?? 0,
    falseApprovals: values[offset + 3] ?? 0,
  };
}

export const countryFundRows: CountryFundRow[] = countryFundCsv.split("\n").slice(1).map((line) => {
  const fields = line.split(",");
  const country = fields[0];
  if (country !== "BR" && country !== "US") throw new Error("Unknown country in recorded subgroup data");
  const values = fields.slice(7).map(Number);
  return {
    country,
    fundType: fields[1] ?? "",
    filing: fields[2] ?? "",
    family: fields[3] ?? "",
    cases: Number(fields[4]),
    decisions: Number(fields[5]),
    needsAction: Number(fields[6]),
    results: {
      Base: subgroupResult(values, 0),
      SFT: subgroupResult(values, 4),
      "RL A": subgroupResult(values, 8),
      "RL B": subgroupResult(values, 12),
    },
  };
});

export const splitSeedRows = [
  ["Strict test · 0", "93 / 0", "102 / 40", "102 / 71", "112 / 74"],
  ["Strict test · 1", "83 / 0", "117 / 35", "119 / 66", "120 / 66"],
  ["Strict test · 2", "85 / 0", "110 / 40", "119 / 65", "123 / 68"],
  ["Validation · 0", "81 / 0", "113 / 47", "117 / 68", "122 / 74"],
] as const;

export const workedRewardRows = [
  ["The appendix holds the payment deadline. The answer identifies the gap, cites the evidence and asks for that deadline.", "1", "1.00", "1.00"],
  ["Same gap and evidence, but the answer asks only for “more details.” The request is flagged.", "0.60", "0.68", "0.48"],
  ["One fully matched repair plus a second finding that calls a stated quarterly schedule annual. The contradicted claim is flagged.", "2/3", "0.73", "0.53"],
] as const;

export const trainingSampleRows = [
  ["Screened", "112", "560", "672"],
  ["Qualified before balancing", "43", "36", "79"],
  ["Selected", "48", "48", "96"],
  ["Selected with a qualifying shift", "26", "19", "45"],
  ["Of those, missing information", "10", "3", "13"],
  ["Of those, defects", "16", "16", "32"],
] as const;

export const modelAndSourceRows = [
  ["Case generation", "openai/gpt-6-luna for train, openai/gpt-6.1-terra for held-out cases. December 6 release gambitech/whitecircle-halo-finance-2026@4ef6fc69794dc2bbe639ec5e9a8f3f20fd713d5b."],
  ["Two-vote original-filing screen", "deepseek/deepseek-v4.1-flash-1017 and z-ai/glm-5.3-flash, with mistralai/mistral-large-4-0 for potential tie breaks."],
  ["US rewrite and equivalence check", "deepseek/deepseek-v4.1-flash-1017 drafted. openai/gpt-oss-120b checked against the original. Hosted model IDs were recorded without immutable weight revisions."],
  ["Source preparation", "Claude Haiku 5.5 handled disputed image transcription during source preparation, separate from labels."],
  ["Brazilian filings and rules", "CVM 2026 index, November 30 snapshot, filtered on TP_DOC = REGUL FDO. The December 3 archive covers Resolução CVM 175, its amendments through CVM 247 and Annexes I–IV, with dated provisions per case."],
  ["US filings and rules", "EDGAR accession and primary document per filing. Rule 23c-3 version 2021-08-01 for the strict test, with fictional amendments supplied in applicable cases."],
] as const;

export const pinnedDatasets = [
  { label: "Audited SFT and validation", name: "gambitech/fund-terms-review-sft-audited-3486", rev: "73f53b42554826c7451a8137bd59b792b331b747" },
  { label: "Measured RL pair", name: "mlemes/ft-nemotron-v6-measured-rl", rev: "eff861389f6d947e1daaf5e4b2600c94a8ecbf1d" },
  { label: "Strict out-of-time test", name: "gambitech/fund-terms-review-strict-oot-audited-300", rev: "0a9ba98102d1c0938f2b56d72dae6a5c09f7688d" },
] as const;

export const trainCommands = `python3 fund_terms/training/sft/retrain.py --audited --out /tmp/ft-v6-sft
python3 fund_terms/training/rl/retrain_b.py --out "$(mktemp -d)/ft-v6-b"`;

export const scoreCommands = `set -e
cd fund_terms/eval

dataset=hf://datasets/gambitech/fund-terms-review-strict-oot-audited-300@0a9ba98102d1c0938f2b56d72dae6a5c09f7688d/test.jsonl

score() {
  python3 -m fteval reproduce --name "$1" --model "$2" --revision "$3" \\
    --dataset "$dataset" --finding-schema audited_v1 --cases all \\
    --seeds 0,1,2 --concurrency 32 --out /tmp/ft-strict-oot-v6
}

score base nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16 a9904d24bcc1d289a1950fa9d2b978c47cf903b9
score v6-sft mlemes/ft-nemotron-sft-v6 27560260780bf961b216a5d77dfd0e6d53f9961b
score v6-a mlemes/ft-nemotron-rl-v6-a 31ab574ce1da223181bf1359fd5236cde29191cd
score v6-b gambitech/ft-nemotron-rl-v6-b 5fe33dea4e156645770933c875bbdc390f5dbcfe`;

export const platformRows = [
  ["Halo 1.3.0 / whitehalo 1.3.0", "One LoRA SFT and two single-turn offline GRPO runs. The deterministic evaluator scored all four checkpoints."],
  ["White Circle", "Earlier policies scored 320 calibration answers and 101 positive-reward answers in an influence check. The 96-case retry used 901 distinct evidence packets. White Circle processed 5,816 distinct evidence packets in the final 672-group screen; the 96 selected groups used 930 packets. Code paths: fund_terms/training/rl/audited_wc.py and fund_terms/training/rl/config/redesign_policies.json. Its API window reported $0. In the final sample, 157/768 answers were flagged and 45/96 groups met the shift criterion. Final two-policy wording lacks independent calibration. Total V6 policy spend is unverified."],
  ["Modal", "Eight B200s per run. SFT took 57m 24s of trainer time (7.65 GPU-hours). Credits covered $79.30 for training, memory check and startup. The paired RL runs took 20m 34s and 16m 51s (4.99 GPU-hours including setup and saving). Metered usage was $46.06 before credits, including $4.81 for transfers. SFT launcher fund_terms/training/sft/modal_app.py."],
  ["NVIDIA Brev", "One H100 PCIe 80 GB per allocation. Earlier V6 generation retries and Base validation had elapsed-time estimates of $3.49, $1.16 and $2.54 ($7.19 subtotal). The $2.54 allocation was 40m 38s at $3.756/h, already included in that subtotal. A separate expansion of 576 groups took 40m 29s at $3.96/h, an estimated $2.67; the balance fell $3.30 during that window, possibly including earlier use. Initial SFT validation and rollout collection showed a separate provisional $1.51 balance drop. Final A/B validation and four-model strict testing took 1h 53m including provisioning, estimated at $7.10."],
  ["OpenRouter", "Dec 1–9 activity recorded $72.87 billed to providers via bring-your-own-key (BYOK) and $5.55 in OpenRouter credit for generation, page review and calibration. The Nebius/Groq rewrite and check used 33 responses, about $0.059 combined."],
  ["Mistral", "Through OpenRouter BYOK, screening of 1,386 originals plus 224 tie-break reviews used an estimated $21.70 including its pilot; earlier policy calibration used $8.09. These provider amounts are already covered by the BYOK disclosures where applicable."],
  ["OpenAI", "OpenAI BYOK generated cases via OpenRouter, distinct from Codex development."],
  ["Baseten", "Calibration of deepseek/deepseek-v4.1-flash used $0.0104 in Baseten credit, included in the Dec 1–9 BYOK figure. The judge accepted 6/6 reference fixes and 0/6 wrong fixes. A separate $1.00 screening pilot supplied zero votes to the audited labels."],
  ["Nebius", "Served US rewrite drafts as an OpenRouter provider. The team claimed zero direct Token Factory credits."],
  ["Firecrawl", "307 Parse credits for extraction checks and difficult pages, plus 13 credits to retrieve SEC filings for rewrites. The free Government Index check (casegen.govcheck) matched the Rule 23c-3 excerpt and located four citing SEC documents."],
  ["Lovable", "Private project for the write-up and recorded case review. Displayed workspace balance: 105 → 96.9 credits across the first two builds only."],
  ["Hugging Face Hub", "Versioned checkpoints and datasets for private reruns."],
  ["Codex", "Development and source checks. The team attributed no separate dollar charge."],
  ["OpenCode Go", "Four source-page visual reviews, $0.0108756 of included allowance, $0 charged."],
] as const;

/** A wrong approval: the model said "clear" when the reference needs action. */
export function isFalseApproval(model: Verdict, reference: Verdict) {
  return model === "approvable" && reference !== "approvable";
}
