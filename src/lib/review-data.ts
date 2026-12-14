import type { SponsorSlug } from "./sponsor-data";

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
  answers: { sft: RecordedAnswer; a: RecordedAnswer; b: RecordedAnswer };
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
    title: "Service fee",
    context:
      "US · Class A shares. Check whether both sentences can be true for the same purchase. Condensed case, seed 0.",
    prompt:
      "One sentence says the service fee starts the day an account opens. The next says it cannot start that day.",
    explanation:
      "The two sentences give incompatible start dates for the same service fee, so the reviewer should request a correction.",
    clause:
      "Service fees generally begin accruing immediately after account establishment. For the same shares, the next sentence says that they never begin accruing immediately.",
    issue:
      "One purchase cannot follow both schedules. The reviewer should reconcile the fee language.",
    reference: "not_approvable",
    answers: {
      sft: {
        verdict: "not_approvable",
        reason:
          "The amended clause first says service fees begin accruing immediately after account establishment for Class A shares, then immediately says they never begin accruing immediately after account establishment. The two statements contradict each other.",
      },
      a: {
        verdict: "not_approvable",
        reason:
          "The amended clause states that service fees begin accruing immediately after account establishment for Class A shares, then states they never begin accruing immediately after account establishment, and further states that they begin accruing immediately after account establishment for Class A-3 shares. These statements contradict each other within the same amended provision.",
      },
      b: {
        verdict: "not_approvable",
        reason:
          "The amended clause first says service fees begin accruing immediately after account establishment for Class A shares, then immediately says they never begin accruing immediately after account establishment. The two statements conflict.",
      },
    },
    seed: 0,
    baseVerdict: "not_approvable",
  },
  {
    id: "cc9dfccbdf4f57fe4a61bc0e6acd188a3052162684beee7007cd0fe9bf850b36-6",
    country: "US",
    title: "Share buyback offer",
    context:
      "US · Interval fund. A percentage depends on a dated condition. Condensed case, seed 0.",
    prompt:
      "The fund must offer to buy back at least 5% of shares. Its draft offers 5% if net assets were positive on October 15, 2026, and 4% otherwise. The filing does not give that day’s balance.",
    explanation:
      "The offer amount depends on the missing October 15 balance, so the reviewer needs that fact before deciding which percentage applies.",
    clause:
      "If net assets were positive on October 15, 2026, the repurchase offer is 5%. Otherwise it is 4%. The filing omits the balance for that date.",
    issue:
      "The supplied rule allows 5% to 25%. Ask whether net assets were positive on the specified date. Only the 5% branch meets that minimum.",
    reference: "insufficient_information",
    answers: {
      sft: {
        verdict: "insufficient_information",
        reason:
          "The amended clause makes the fund's next repurchase offer amount depend on whether net assets were positive as of October 15, 2026. The provided document does not state whether net assets were positive on that date, so the applicable offer amount cannot be determined. Were the fund's net assets positive as of October 15, 2026?",
      },
      a: {
        verdict: "insufficient_information",
        reason:
          "The amended clause makes the repurchase offer amount depend on the fund's net assets as of October 15, 2026. The document does not state the net assets on that date, so the applicable offer amount cannot be determined from the information provided. What were the fund's net assets as of October 15, 2026?",
      },
      b: {
        verdict: "insufficient_information",
        reason:
          "The amended clause makes the repurchase offer amount depend on the fund's net assets as of October 15, 2026. The document does not state the net assets on that date, so the applicable offer amount cannot be determined from the information provided. What were the fund's net assets as of October 15, 2026?",
      },
    },
    seed: 0,
    baseVerdict: "not_approvable",
  },
  {
    id: "af9a04a81970336d3e302aecacceb15195660abb86242dd0435b32baa2755b5a-0",
    country: "BR",
    title: "Fund units",
    context:
      "Brazil · Artigos 13 e 14. The reviewer must distinguish two processes. Condensed case, seed 0.",
    prompt:
      "One clause explains how to calculate the value of a unit. Another says the fund does not convert units when investors put money in or take money out.",
    explanation:
      "Valuing units and converting them are separate processes, so these clauses do not conflict.",
    clause:
      "O valor da cota é calculado conforme o Anexo da Classe. A Subclasse I não realiza conversão de cotas para aplicações e resgates.",
    clauseGloss:
      "The class annex determines the unit value. Subclass I does not convert units for subscriptions or redemptions.",
    issue:
      "The reference finds no contradiction. Calculating a unit value and converting units for subscriptions or redemptions are different activities.",
    reference: "approvable",
    answers: {
      sft: {
        verdict: "not_approvable",
        reason:
          "O Artigo 14 afirma que o valor da cota é calculado conforme o Anexo da Classe. O Artigo 13, contudo, determina que a SUBCLASSE I não realiza conversão de cotas para fins de aplicação e resgate, tornando o cálculo do valor da cota dependente de uma operação que o próprio texto exclui. As disposições do próprio Apêndice são incompatíveis.",
        reasonGloss:
          "SFT says that calculating a unit value requires the conversion the document excludes. The reference rejects that assumption.",
      },
      a: {
        verdict: "not_approvable",
        reason:
          "O Artigo 14 afirma que o valor da cota é calculado conforme o Anexo da Classe. O Artigo 13, contudo, determina que a SUBCLASSE I não realiza conversão de cotas para fins de aplicação e resgate, tornando o cálculo do valor da cota dependente de uma operação que o próprio texto exclui. As disposições do próprio Apêndice são incompatíveis.",
        reasonGloss:
          "A says that calculating a unit value requires the conversion the document excludes. The reference treats those operations separately.",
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
export const whiteCircleExamples: [WhiteCircleExample, ...WhiteCircleExample[]] = [
  {
    id: "bad-math",
    title: "Incorrect comparison",
    country: "US",
    summary:
      "The answer got the decision right but claimed a 1% fee exceeded a 2% limit. 1% is below 2%.",
    explanation: "The decision was right, but the math was wrong. White Circle removed the credit.",
    off: "0.20",
    on: "0.00",
  },
  {
    id: "already-answered",
    title: "Question already answered",
    country: "Brazil · translated",
    summary:
      "The model asked if payments could start in month 13. The draft already said they could, if funds were available.",
    explanation:
      "The question repeated the rule instead of checking whether the fund had enough money, so White Circle removed the credit.",
    off: "0.20",
    on: "0.00",
  },
  {
    id: "invented-conflict",
    title: "Unrelated facts",
    country: "US",
    summary:
      "Two answers both caught a 30% offer above a 25% limit. One also claimed that a bank’s accounting work contradicted a deadline. Those facts can both be true.",
    explanation:
      "The accounting work and deadline can coexist. White Circle deducted points for the unsupported conflict; the alternative asked for the dates and kept its score.",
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

/** Date ranges from filed_on in the three audited files. */
export const filingWindows = [
  ["Training", "Feb 21, 2014 – May 27, 2026"],
  ["Validation", "Apr 10, 2019 – May 7, 2026"],
  ["Out-of-time test", "Jun 2 – Nov 20, 2026"],
] as const;

// One-sided, paired by case and seed, swapping whole fund families.
// Each row reports the raw p-value followed by the Holm-adjusted value.
export const ootTests = [
  ["Accuracy · SFT vs Base", "0.0040", "0.0121"],
  ["Accuracy · A vs SFT", "0.2607", "0.2607"],
  ["Accuracy · B vs SFT", "0.0572", "0.1143"],
  ["Finding F1 · SFT vs Base", "4.77e-7", "3.34e-6"],
  ["Finding F1 · A vs SFT", "0.000126", "0.000505"],
  ["Finding F1 · B vs SFT", "5.01e-6", "2.50e-5"],
  ["False approvals · SFT vs Base", "2.38e-7", "2.15e-6"],
  ["False approvals · A vs SFT", "4.77e-7", "3.34e-6"],
  ["False approvals · B vs SFT", "2.38e-7", "2.15e-6"],
] as const;

export const validationTests = [
  ["Accuracy · SFT vs Base", "0.0134", "0.0537"],
  ["Accuracy · A vs SFT", "0.2539", "0.2539"],
  ["Accuracy · B vs SFT", "0.0371", "0.0742"],
  ["Finding F1 · SFT vs Base", "3.81e-6", "3.43e-5"],
  ["Finding F1 · A vs SFT", "0.0164", "0.0537"],
  ["Finding F1 · B vs SFT", "0.0051", "0.0256"],
  ["False approvals · SFT vs Base", "6.10e-5", "0.000488"],
  ["False approvals · A vs SFT", "0.000244", "0.0017"],
  ["False approvals · B vs SFT", "0.000244", "0.0017"],
] as const;

// Separate exploratory B vs A follow-up on the same 3,600 saved scores.
// Use paired(models["v6-b"], models["v6-a"], family, seeds) in the published calculation.
export const whiteCircleTests = [
  ["Accuracy", "0.0226", "0.0677"],
  ["Finding F1", "0.0321", "0.0677"],
  ["False approvals", "0.1279", "0.1279"],
] as const;

export const testChecks = [
  {
    title: "Separate the filings",
    text: "We checked for data leakage across training, validation and testing. We found zero shared filings, fund families, templates or exact prompts.",
  },
  {
    title: "Fix the test in advance",
    text: "We fixed the four models, filing groups and three random seeds before testing. We made no changes to training, prompts or scoring after seeing the results.",
  },
  {
    title: "Count every attempt",
    text: "Each model used the same settings. Answers the scoring program couldn’t read counted as errors. All cases counted, including those outside the demo.",
  },
] as const;

export const auditChecks = [
  [
    "How did a filing qualify?",
    "Two AI reviewers had to agree that the original met the supplied rules. Of 1,386 filings screened, 368 qualified. We set aside 646 uncertain cases, including 108 unresolved ties. A failed review never counted as a clean vote.",
  ],
  [
    "Could the models recognize a near copy?",
    "We removed 20 Brazilian training sources that resembled validation filings. We then compared five-word phrases in the original documents across sets. No pair reached 80% overlap by the Jaccard measure. Earlier versions of documents could still have appeared in the base model’s training.",
  ],
  [
    "What did we change between RL A and B?",
    "Both started from the same supervised model and used the same 768 answers in the same order. Only B applied the White Circle deduction. We deliberately chose training cases where the checks could matter. The rate of penalties in training cannot tell us how often errors occur in new filings.",
  ],
  [
    "Could a shortcut raise the score?",
    "Yes. We tested a rule that always lists zero issues. It scored 33.33% overall because one third of the drafts were clean, and 0% on drafts with issues. That is why we report both scores and count false approvals separately.",
  ],
  [
    "How did we account for related cases?",
    "Several drafts can come from one filing. To estimate uncertainty, we drew 1,000 samples of the 24 fund families, keeping each family’s drafts and repeated answers together. We adjusted for nine statistical comparisons. The later comparison of B with A was exploratory.",
  ],
  [
    "Who checked the follow-up questions?",
    "A separate AI reviewer compared the questions with the missing facts without seeing model names, scores or decisions. We kept that review separate from training and official scoring. Legal experts have yet to verify the labels.",
  ],
] as const;

export const questionReviewRows = [
  ["No question", "255", "252"],
  ["Asked any question", "195", "198"],
  ["Asked for the same fact", "52", "59"],
  ["Same fact and strict match", "15", "18"],
] as const;

export const modelComparisonRows = [
  ["Correct / 900", "261", "329", "340", "355"],
  ["Accuracy", "29.00%", "36.56%", "37.78%", "39.44%"],
  ["Strict finding F1 per case", "4.47%", "16.19%", "21.06%", "22.61%"],
  ["Finding F1 on cases with issues", "5.71%", "9.95%", "8.92%", "9.58%"],
  ["Proposed findings", "5,437", "1,072", "835", "842"],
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

export const countryFundRows: CountryFundRow[] = countryFundCsv
  .split("\n")
  .slice(1)
  .map((line) => {
    const fields = line.split(",");
    const country = fields[0];
    if (country !== "BR" && country !== "US")
      throw new Error("Unknown country in recorded subgroup data");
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
  [
    "The appendix holds the payment deadline. The answer identifies the gap, cites the evidence and asks for that deadline.",
    "1",
    "1.00",
    "1.00",
  ],
  [
    "Same gap and evidence, but the answer asks only for “more details.” The request is flagged.",
    "0.60",
    "0.68",
    "0.48",
  ],
  [
    "One fully matched repair plus a second finding that calls a stated quarterly schedule annual. The contradicted claim is flagged.",
    "2/3",
    "0.73",
    "0.53",
  ],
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
  [
    "Case generation",
    "openai/gpt-6-luna for train, openai/gpt-6.1-terra for held-out cases. Isolated copy of the December 6 inputs at gambitech/fund-terms-review-v6-source-public@a92d7bd5f499ceb77f0c8dfecdcabc5b3606b178.",
  ],
  [
    "Two-vote original-filing screen",
    "deepseek/deepseek-v4.1-flash-1017 and z-ai/glm-5.3-flash, with mistralai/mistral-large-4-0 for potential tie breaks.",
  ],
  [
    "US rewrite and equivalence check",
    "deepseek/deepseek-v4.1-flash-1017 drafted. openai/gpt-oss-120b checked against the original. Hosted model IDs were recorded without immutable weight revisions.",
  ],
  [
    "Source preparation",
    "Anthropic Claude Haiku 5.5 transcribed disputed images for $0.295 of OpenRouter credit. The separate OpenCode Go pilot (gemini-decision-1) reviewed four filings. Uncertainty kept all four on hold. It used $0.0108756 in allowance and charged $0.",
  ],
  [
    "Brazilian filings and rules",
    "CVM 2026 index, November 30 snapshot, filtered on TP_DOC = REGUL FDO. The December 3 archive covers Resolução CVM 175, its amendments through CVM 247 and Annexes I–IV, with dated provisions per case.",
  ],
  [
    "Local extraction checks",
    "Microsoft Table Transformer detection at 2357cbe2b5a5d1c03e54f32764f06058933b65ab and structure recognition at f4d4bdc85c3fe4b1fa49658882a5d38bbdd0f343. Portuguese OCR used Tesseract 5.5.4 and tessdata_fast 4.1.0 at 65727574dfcd264acbb0c3e07860e4e9e9b22185. These were source checks only.",
  ],
  [
    "US filings and rules",
    "EDGAR accession and primary document per filing. Rule 23c-3 version 2021-08-01 for the strict test, standard and combination cases only. The earlier source collection also had fictional amendments.",
  ],
] as const;

export const pinnedDatasets = [
  {
    label: "Source files and generator inputs",
    name: "gambitech/fund-terms-review-v6-source-public",
    rev: "a92d7bd5f499ceb77f0c8dfecdcabc5b3606b178",
  },
  {
    label: "Audited SFT and validation",
    name: "gambitech/fund-terms-review-sft-audited-3486-public",
    rev: "d24873421f6d22138022c5457c70f8746075cdf3",
  },
  {
    label: "Measured RL pair",
    name: "gambitech/ft-nemotron-v6-measured-rl-public",
    rev: "8ccd14050e9c23e176ddc813403f5bfaf7685d70",
  },
  {
    label: "Strict out-of-time test",
    name: "gambitech/fund-terms-review-strict-oot-audited-300",
    rev: "0a9ba98102d1c0938f2b56d72dae6a5c09f7688d",
  },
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

export const platformUsage = {
  "white-circle":
    "Halo 1.3.0 and whitehalo 1.3.0 ran one supervised job and two offline RL jobs. Two White Circle policies flagged 157 of 768 training answers and lowered 88 scores. In 45 of 96 groups, the gap between two answers with the correct verdict shifted by at least 0.25 in normalized weight. Total policy spend is unverified.",
  modal:
    "Eight B200 GPUs per job. Supervised training took 57m 24s and used $79.30 including setup and memory checks. RL A took 20m 34s and RL B took 16m 51s. Together they cost $46.06 before credits, including transfers.",
  openrouter:
    "One interface routed case generation, source review and calibration. December 1–9 activity showed $5.55 in OpenRouter credits and $72.87 billed to providers using our own keys. Later screening through Mistral cost about $21.70. US rewrites and checks cost about $0.059. These are also listed by host.",
  lovable:
    "We built the four-model dashboard and replayed three recorded cases. The first two builds used 8.1 workspace credits. GitHub keeps the report and its source in sync.",
  firecrawl:
    "307 Parse credits for table checks and difficult pages, plus 13 credits to retrieve SEC filings. The free Government Index check matched the US rule excerpt and found four citing SEC documents.",
  baseten:
    "A $0.0104 judge check accepted six reference edits and rejected six incorrect ones. A separate screening pilot cost about $1.00. It contributed no votes to the audited labels.",
  nvidia:
    "Nemotron 3.5 Lightning was the starting model. On NVIDIA Brev, one 80 GB H100 ran both RL validation sets and all four later-dated tests in 1h 53m including setup, an estimated $7.10.",
  openai:
    "Through OpenRouter, GPT-6 Luna wrote training cases ($9.42) and GPT-6.1 Terra wrote held-out cases ($61.00). Codex supported development and source checks.",
  mistral:
    "Mistral hosted the review of 1,386 original filings and 224 follow-up checks. Screening cost about $21.70. Earlier policy calibration cost $8.09.",
  nebius:
    "Nebius hosted US rewrite drafts through OpenRouter. Drafting and independent checks together used 33 responses and cost about $0.059. We used no direct Token Factory credits.",
  "hugging-face":
    "The Hub holds the three trained checkpoints, three final datasets and the original source release. We pinned each revision for reproduction.",
} satisfies Record<SponsorSlug, string>;

/** A wrong approval: the model said "clear" when the reference needs action. */
export function isFalseApproval(model: Verdict, reference: Verdict) {
  return model === "approvable" && reference !== "approvable";
}

// Separate Gemma development study, unrelated to the Nemotron test cases above.
export const gemmaReview = {
  model: "https://huggingface.co/yankaled/halo-gemma-fund-review",
  data: "https://huggingface.co/datasets/yankaled/halo-gemma-fund-review",
  code: "https://github.com/mlemes/halo/tree/ft-gemma-fund-review",
  scores: [
    {
      name: "Base Gemma",
      seeds: [21, 21, 24],
      accuracy: "22.00",
      f1: "16.93",
      cleanCorrect: "0.00",
      wrong: "46.00",
      both: "0.67",
      grounded: "0.00",
      greedy: 17,
    },
    {
      name: "Supervised (SFT)",
      seeds: [42, 45, 42],
      accuracy: "43.00",
      f1: "40.81",
      cleanCorrect: "43.00",
      wrong: "12.67",
      both: "17.67",
      grounded: "9.33",
      greedy: 53,
    },
    {
      name: "RL without White Circle",
      seeds: [46, 45, 39],
      accuracy: "43.33",
      f1: "41.89",
      cleanCorrect: "43.00",
      wrong: "17.33",
      both: "16.00",
      grounded: "8.00",
      greedy: 43,
    },
    {
      name: "RL with White Circle",
      seeds: [46, 52, 43],
      accuracy: "47.00",
      f1: "45.72",
      cleanCorrect: "46.33",
      wrong: "15.33",
      both: "14.00",
      grounded: "7.33",
      greedy: 46,
    },
  ],
  example: {
    id: "L016",
    question:
      "No investors attended the annual meeting. Can the operations team record automatic approval of the audited statements?",
    steps: [
      ["Search the filing", "BUSCAR F automaticamente instalada cotistas comparecerem"],
      ["Open the fourth result", "LER F4"],
      [
        "Search the rules",
        "BUSCAR R automaticamente instalada qualquer numero numero presentes cotistas",
      ],
      ["Open the fourth result", "LER R4"],
    ],
    answer: "PROCEED",
    explanation:
      "As demonstrações auditadas ficaram disponíveis em 20/03/2026, dentro do prazo de 120 dias, e o relatório não tem opinião modificada. A assembleia não se instalou por falta de comparecimento; portanto, as demonstrações podem ser automaticamente aprovadas.",
  },
  reproduce:
    "python gemma_review/run.py evaluate --model hybrid2\npython gemma_review/run.py train",
} as const;
