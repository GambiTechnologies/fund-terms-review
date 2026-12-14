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
  clause: string;
  clauseGloss?: string;
  issue: string;
  reference: Verdict;
  answers: { sft: RecordedAnswer; b: RecordedAnswer };
  seed: 0;
  baseVerdict: Verdict;
}

export const verdictLabel: Record<Verdict, string> = {
  approvable: "No issue flagged",
  not_approvable: "Request edit",
  insufficient_information: "Ask for more information",
};

/** Author-supplied condensed cases and recorded outputs. Never generated in the browser. */
export const cases: ReviewCase[] = [
  {
    id: "cc9dfccbdf4f57fe4a61bc0e6acd188a3052162684beee7007cd0fe9bf850b36-2",
    country: "US",
    title: "When does the service fee start?",
    context: "US · Class A shares. Check whether both sentences can be true for the same purchase. Condensed case, seed 0.",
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
    title: "Which offer amount applies?",
    context: "US · Interval fund. A percentage depends on a dated condition. Condensed case, seed 0.",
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
    title: "Does valuation imply conversion?",
    context: "Brazil · Artigos 13 e 14. The reviewer must distinguish two processes. Condensed case, seed 0.",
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
    title: "Can this offering close partially?",
    context: "Brazil · Cláusulas 2.6 e 2.7 address the same offering. Condensed case, seed 0.",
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
