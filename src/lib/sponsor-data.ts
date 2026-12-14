/** Author-supplied platform evidence. Local text only; no service calls. */
export const sponsorSlugs = [
  "white-circle",
  "modal",
  "openrouter",
  "lovable",
  "firecrawl",
  "baseten",
  "nvidia",
  "openai",
  "mistral",
  "nebius",
  "hugging-face",
] as const;
export type SponsorSlug = (typeof sponsorSlugs)[number];
export interface EvidenceTable {
  caption: string;
  headers: string[];
  rows: string[][];
}
export interface ArticleEvidence {
  label: string;
  hash: string;
}
export interface Sponsor {
  slug: SponsorSlug;
  name: string;
  title: string;
  role: string;
  summary: string;
  result: string;
  paragraphs: string[];
  tables?: EvidenceTable[];
  limits: string[];
  paths: string[];
  evidence: ArticleEvidence[];
  related: SponsorSlug[];
}
export const lossPoints = [
  { step: 8, loss: 0.706729 },
  { step: 16, loss: 0.576024 },
  { step: 24, loss: 0.557748 },
  { step: 29, loss: 0.555984 },
] as const;
export const sponsors: Sponsor[] = [
  {
    slug: "white-circle",
    name: "White Circle",
    title: "White Circle — checking training rewards",
    role: "Training reward · Best use of White Circle",
    summary:
      "A correct decision could earn credit even when the model gave the wrong reason. One answer said a 1% fee exceeded a 2% limit. It received 0.20 for its decision. A White Circle check reduced the score to zero.",
    result: "Scores fell for 88 of 768 saved answers.",
    paragraphs: [
      "Halo 1.3.0 ran both training jobs from the same model with the same answers. RL A scored the task. RL B applied two additional checks: did the answer contradict the supplied evidence, and did it ask for information that would not help the reviewer decide? Any flag subtracted 0.20 once, with a floor of zero. For correct decisions requiring action, the decision earned 20% and findings earned up to 80%. A valid correct approval earned 1. A wrong or invalid decision earned zero.",
      "The evidence check flagged 143 of 768 answers (18.6%). The information request check flagged 42 (5.5%). Both fired on 28 answers, which explains the total of 157. We applied the flags to the same saved answers for comparison. Only B used the deduction.",
      "We screened 672 training groups using 5,816 distinct evidence packets. We favored groups where the gap between two answers with correct verdicts changed by at least 0.25 in normalized training weight. The final sample used 930 packets and 16 cases per country per decision. An earlier attempt flagged 87 answers that already had zero scores. Before the final screen, we tested policies on 320 calibration answers and 101 answers that had earned points. A separate 96-case retry used 901 packets. Its API window showed $0, which covers only that window.",
      "The three saved examples show which shortcuts lost credit. In one, a supported question kept 0.60 while an unrelated accusation fell from 0.60 to 0.40. This was single-turn offline scoring. The independent test gave B 15 more correct decisions and six more false approvals than A.",
    ],
    tables: [
      {
        caption: "Changes in saved training scores",
        headers: ["What changed in training", "Measured result"],
        rows: [
          ["Answer flagged by either check", "157 of 768"],
          ["Score actually fell", "88 of 768"],
          ["Relative training weights changed", "50 of 96 groups"],
          [
            "Meaningful separation between two distinct answers with correct verdicts",
            "45 of 96 groups, 26 in Brazil and 19 in the US",
          ],
        ],
      },
    ],
    limits: [
      "That selection affects how often the checks appear useful. One training run per arm cannot establish that the policy prevented similar errors on new drafts. The final wording still needs independent review. Total service spend was not verified.",
    ],
    paths: [
      "fund_terms/training/rl/redesign_wc.py",
      "fund_terms/training/rl/config/redesign_policies.json",
      "fund_terms/results/measured-v6.md",
      "fund_terms/results/question-review.md",
    ],
    evidence: [
      { label: "Replay the three training scores", hash: "white-circle" },
      { label: "Training policy details", hash: "white-circle-details" },
    ],
    related: ["modal", "nvidia"],
  },
  {
    slug: "modal",
    name: "Modal",
    title: "Modal — comparing training runs on the same hardware",
    role: "Training compute · Best use of Modal",
    summary:
      "We used eight B200 GPUs per job so both reinforcement learning runs had the same hardware and workload. We staged the data once, checked memory on a short run and trained with Halo 1.3.0.",
    result: "Three training runs, each on eight B200 GPUs.",
    paragraphs: [
      "The validation loss at supervised steps 8, 16, 24 and 29 was 0.706729, 0.576024, 0.557748 and 0.555984. We selected step 29.",
      "A memory check cost $18.26 and a failed setup cost $0.27, bringing supervised usage to $79.30. The two RL jobs cost $41.25 together plus $4.81 for transfers, or $46.06. The paired jobs took 70m 17s including queues and final checks. Earlier V2 SFT work used $198.17 through December 8 and is separate from the V6 comparison.",
      "Both RL jobs used the same 768 answers and seed 42. Each changed 5,958 of 6,243 tensors from SFT. No tensors were missing, non-finite or the wrong shape. This verified the updates before comparison.",
    ],
    tables: [
      {
        caption: "Training runs · cost before credits",
        headers: ["Run", "Updates", "Time measured", "Cost before credits"],
        rows: [
          ["Supervised fine-tuning", "29", "57m 24s in the trainer", "$60.77 training"],
          ["RL A, task scores", "12", "20m 34s including setup and saving", "In the paired bill"],
          [
            "RL B, same scores plus White Circle",
            "12",
            "16m 51s including setup and saving",
            "In the paired bill",
          ],
        ],
      },
    ],
    limits: [
      "Trainer time and elapsed time including setup and saving describe different windows. Earlier V2 usage is not part of the V6 comparison.",
    ],
    paths: [
      "fund_terms/training/sft/modal_app.py",
      "fund_terms/training/rl/modal_app.py",
      "fund_terms/results/rl-v6-runs.md",
      "fund_terms/training/rl/retrain_b.py",
    ],
    evidence: [
      { label: "Four-model comparison", hash: "models" },
      { label: "Reproduction instructions", hash: "training-details" },
    ],
    related: ["white-circle", "nvidia", "hugging-face"],
  },
  {
    slug: "openrouter",
    name: "OpenRouter",
    title: "OpenRouter — how we routed each task",
    role: "Data generation and independent checks · Best use of OpenRouter",
    summary:
      "We used one interface to send each job to the intended model and host. Generating a draft, checking a table and deciding whether a rewrite preserves its meaning call for different checks. The routing records let us separate who built the model, who served it and whose account paid.",
    result: "1,386 originals screened; 368 accepted sources.",
    tables: [
      {
        caption: "Model, host, billing and output by task",
        headers: ["Task", "Model", "Host or route through OpenRouter", "Output"],
        rows: [
          [
            "Original case generation",
            "OpenAI GPT-6 Luna for training and GPT-6.1 Terra for held-out cases",
            "OpenAI, team key",
            "14,976 cases in the source release before audit and filtering",
          ],
          [
            "Brazilian page review",
            "GPT-6 Luna and Anthropic Claude Haiku 5.5",
            "OpenRouter credits",
            "Luna reviewed 5,008 held pages. Haiku read disputed images for $0.295 of OpenRouter credit.",
          ],
          [
            "Source screening",
            "DeepSeek V4.1 Flash and Z.ai GLM-5.3 Flash, then Mistral Large 4",
            "Mistral, team key",
            "1,386 originals, 224 further reviews and 368 accepted sources",
          ],
          [
            "US rewrites",
            "DeepSeek V4.1 Flash, then OpenAI gpt-oss-120b",
            "Nebius drafted, Groq checked",
            "12 accepted edits after 33 responses including retries and pilot",
          ],
          [
            "Judge calibration",
            "DeepSeek V4.1 Flash",
            "Baseten",
            "Accepted 6 of 6 reference edits and 0 of 6 wrong edits or unrelated questions",
          ],
          [
            "Early policy calibration",
            "GPT-6.2 Sol, then Mistral Large 4 and Medium 3.5",
            "OpenAI and Mistral, team keys",
            "80 labeled answers from 20 training cases",
          ],
        ],
      },
    ],
    paragraphs: [
      "For routes with a fixed provider, fallback was disabled. When screening ran out of credit, unresolved cases stayed out of the accepted data. Separate generators reduced dependence on one model’s writing style. A separate deterministic scorer compared all four checkpoints against held-out references.",
      "From December 1–9, the activity record showed $72.87 billed to provider accounts through bring-your-own-key routing and $5.55 in OpenRouter credits. The later Mistral screening estimate was $21.70. The rewrite and check cost about $0.059 combined.",
    ],
    limits: [
      "Amounts on provider pages overlap this ledger and should not be added again. Routing, model provision, hosting and billing are separate roles.",
    ],
    paths: [
      "fund_terms/dataset/casegen-pipeline/casegen/run_generation.py",
      "fund_terms/dataset/audited/audit_requests.py",
      "fund_terms/dataset/read_scanned_pages.py",
    ],
    evidence: [
      { label: "Data splits", hash: "data" },
      { label: "Source-model list", hash: "data-details" },
    ],
    related: ["openai", "mistral", "nebius", "baseten", "firecrawl"],
  },
  {
    slug: "lovable",
    name: "Lovable",
    title: "Lovable — inspecting recorded evidence",
    role: "Interactive report · Best use of Lovable",
    summary:
      "We used Lovable to let reviewers inspect the evidence behind the headline changes. A reader can compare Base, SFT, RL A and RL B, switch between the three decoding seeds, then examine 10 country and fund type groups and 30 anonymous filings. The 900 decisions per model come from 300 cases. We edited the report in Lovable and then connected the GitHub repository for code review and local testing.",
    result: "Three recorded cases and three training-score examples; no live model.",
    paragraphs: [
      "Read a draft alongside the recorded decisions from all four models. The three cases illustrate one correct RL B decision of each kind. We chose these after scoring. The full comparison includes every case. The separate training replay shows how the reward for the same answer changes with the policy.",
      "The site reads recorded data locally. It displays saved outputs without running a model. The three guided examples show four decisions each. The country explorer covers four metrics across 42 country, type and filing rows.",
      "The first two builds used 8.1 workspace credits. That is a partial reading, not the total cost. The project is synchronized with GitHub.",
    ],
    limits: [
      "The sample was selected after scoring and is not an accuracy estimate. Workspace-credit usage covers only the first two builds.",
    ],
    paths: ["src/lib/review-data.ts", "src/components/review/demo.tsx"],
    evidence: [
      { label: "Read the recorded examples", hash: "try" },
      { label: "Training-score replay", hash: "white-circle" },
      { label: "Country results", hash: "countries" },
      { label: "Recorded seed results", hash: "seed-results" },
    ],
    related: ["white-circle", "hugging-face"],
  },
  {
    slug: "firecrawl",
    name: "Firecrawl",
    title: "Firecrawl — checking source documents",
    role: "Checking source documents · Best use of Firecrawl",
    summary:
      "When a fee or redemption term moves to the wrong column during PDF extraction, a reviewer can see a problem that the filing never contained. We compared our extraction with an independent tool on difficult Brazilian tables. Firecrawl passed 7 of 7 table checks and Poppler passed 0 of 7. Both matched 21 of 21 text passages.",
    result:
      "13 SEC filings retrieved. Four difficult Brazilian pages entered the source collection.",
    tables: [
      {
        caption: "Source checks",
        headers: ["Check", "Evidence"],
        rows: [
          [
            "Table checks",
            "Seven preselected tables. Firecrawl passed 7 of 7 and Poppler passed 0 of 7.",
          ],
          ["Text passages", "21 checked passages. Firecrawl and Poppler each matched 21 of 21."],
          [
            "Initial comparison",
            "Six PDFs totaling 190 pages plus a scanned control page. 191 Parse credits.",
          ],
          [
            "Difficult pages",
            "116 further pages and 116 Parse credits. Four of those pages entered the consolidated Markdown.",
          ],
          ["US source retrieval", "13 SEC filings for 13 credits, used in the rewrite workflow."],
          [
            "Rule text",
            "The free Government Index matched one excerpt of 17 CFR 270.23c-3 and found four citing SEC documents.",
          ],
        ],
      },
    ],
    paragraphs: ["The 307 Parse credits and 13 retrieval credits cover different work."],
    limits: ["Seven targeted checks do not establish the accuracy of every extracted page."],
    paths: [
      "fund_terms/dataset/casegen-pipeline/casegen/govcheck.py",
      "fund_terms/dataset/markdown_pdf.py",
      "fund_terms/dataset/DATASET_PLAN.md",
    ],
    evidence: [
      { label: "Source notes and models", hash: "data-details" },
      { label: "SEC proposal and context sources", hash: "context-sources" },
      { label: "Rule history", hash: "data-details" },
    ],
    related: ["openrouter", "nebius"],
  },
  {
    slug: "baseten",
    name: "Baseten",
    title: "Baseten — correcting the judge prompt",
    role: "A small judge calibration · Best use of Baseten",
    summary:
      "Before relying on a model to review suggested fixes, we tested whether it could tell a reference edit from a deliberately wrong one. We routed DeepSeek V4.1 Flash through OpenRouter to Baseten. The first prompt accepted 0 of 3 reference edits. We corrected the prompt. It then accepted 6 of 6 reference edits and 0 of 6 wrong edits or unrelated questions.",
    result:
      "First prompt accepted 0 of 3 reference edits. The corrected prompt accepted 6 of 6 and 0 of 6 wrong edits or unrelated questions.",
    tables: [
      {
        caption: "Judge calibration",
        headers: ["Input", "Accepted by the judge"],
        rows: [
          ["Reference fixes, first prompt", "0 of 3"],
          ["Reference fixes, corrected prompt", "6 of 6"],
          ["Deliberately wrong fixes", "0 of 6"],
        ],
      },
    ],
    paragraphs: [
      "The first prompt rejected every reference edit, so we corrected the prompt and reran the check. The calibration used $0.0104 of Baseten credit, included in the earlier provider ledger. A separate screening pilot cost an estimated $1.00. No pilot votes entered the audited labels.",
    ],
    limits: [
      "This was a small check on the judge. The held-out model scores came from the deterministic evaluator.",
    ],
    paths: ["fund_terms/eval/configs/eval.example.yaml", "fund_terms/eval/fteval/__main__.py"],
    evidence: [{ label: "Evaluation results", hash: "models" }],
    related: ["openrouter"],
  },
  {
    slug: "nvidia",
    name: "NVIDIA and Brev",
    title: "NVIDIA and Brev — Nemotron post-training and evaluation",
    role: "Main track · NVIDIA Nemotron post-training",
    summary:
      "We trained NVIDIA Nemotron 3.5 Lightning 30B-A3B in BF16 with Halo. A fund reviewer needs a decision and a reason tied to the draft. This is why we report decision accuracy and finding quality separately.",
    result: "Primary entry: NVIDIA Nemotron post-training.",
    paragraphs: [
      "On the later test, accuracy moved from 29.00% for Base to 39.44% for RL B. Strict finding F1 per case moved from 4.47% to 22.61%. A correct empty list earns full finding credit on a clean case. The report also shows matches on real issues and false approvals.",
      "NVIDIA Brev provided one 80 GB H100 PCIe per allocation for answer generation and evaluation. We reused the final GPU for RL A and B validation and then tested B, A, SFT and Base in that order. Four checkpoints, 300 cases and three decoding seeds produced 3,600 test decisions.",
      "The final allocation took about 1h 53m including setup, an estimated $7.10. Collecting another 576 groups took 40m 29s, an estimated $2.67. The balance fell $3.30 that window, possibly including earlier usage. An earlier generation and validation series cost an estimated $7.19 ($3.49, $1.16 and $2.54 for Base validation). The initial SFT validation and answer collection showed a separate provisional balance drop of $1.51. Separate historical evaluations were estimated at $28.40 for V1 and $5.85 for V2 including provisioning. Those used a different test.",
      "The evaluation used vLLM 0.32.0 and a 16,384-token output limit.",
    ],
    limits: [
      "Elapsed-time costs are estimates. Historical evaluations used a different test and are separate from the final comparison.",
    ],
    paths: [
      "fund_terms/training/sft/configs/nemotron-3.5-lightning-ep8-lora-fund-terms.yaml",
      "fund_terms/results/strict-oot-v6.md",
    ],
    evidence: [
      { label: "Main comparison", hash: "models" },
      { label: "Seed results", hash: "seed-results" },
      { label: "Country breakdown", hash: "countries" },
    ],
    related: ["modal", "hugging-face", "white-circle"],
  },
  {
    slug: "openai",
    name: "OpenAI and Codex",
    title: "OpenAI and Codex — case generation and development",
    role: "Generating cases and testing policy wording · Development support",
    summary:
      "Through OpenRouter, OpenAI GPT-6 Luna wrote training cases and GPT-6.1 Terra wrote held-out cases. The source release contained 14,976 cases before auditing. Only 3,486 training rows entered supervised fine-tuning.",
    result: "Case generation, policy checks and Codex development.",
    paragraphs: [
      "Different writers gave us a check against reliance on one writer’s patterns. They do not rule out contamination.",
      "OpenRouter activity reported $9.42 for Luna and $61.00 for Terra on the team’s OpenAI key. A distinct Luna review of 5,008 Brazilian pages used about $5.26 of OpenRouter credit. Early policy checks used 20 Sol calls to generate 80 labeled answers for $3.52. These are task records, not a new total.",
      "OpenAI’s open-weight gpt-oss-120b ran on Groq through OpenRouter to check US rewrites. Codex supported implementation, source review, tests and direct work with the Lovable project. No separate dollar amount was attributed to Codex. Final benchmark scoring used fixed rules.",
    ],
    limits: [
      "Separate writers do not rule out contamination. Task records overlap the routing ledger and are not a new total.",
    ],
    paths: ["fund_terms/dataset/casegen-pipeline/casegen/run_generation.py"],
    evidence: [{ label: "Source release and model list", hash: "data-details" }],
    related: ["openrouter", "lovable"],
  },
  {
    slug: "mistral",
    name: "Mistral",
    title: "Mistral — screening original filings",
    role: "Screening the original filings",
    summary:
      "We required two clean votes before treating a filing as a reference. The model checks used the rules included with each filing. A clean vote does not mean a regulator approved the document.",
    result: "Audited source screening and earlier policy checks.",
    paragraphs: [
      "OpenRouter pinned the host to Mistral for the audited screen. DeepSeek V4.1 Flash and GLM-5.3 Flash reviewed 1,386 sources. Mistral Large 4 handled 224 further reviews for potential ties. Of the originals, 368 passed, 369 had defects, three lacked information and 646 were set aside. The latter group included 108 ties that remained unresolved when credits ran out. They did not become approvals.",
      "Screening cost an estimated $21.70 including its pilot. Earlier checks on policy wording cost $8.09 on Mistral keys for Large 4 and Medium 3.5 together. Those checks predated the final policy wording.",
    ],
    limits: [
      "Unresolved ties stayed out of the accepted data. Earlier policy checks predated the final wording.",
    ],
    paths: [
      "fund_terms/dataset/audited/audit_requests.py",
      "fund_terms/dataset/audited/audit_consensus.py",
    ],
    evidence: [
      { label: "Data splits", hash: "data" },
      { label: "Review model identifiers", hash: "data-details" },
    ],
    related: ["openrouter"],
  },
  {
    slug: "nebius",
    name: "Nebius",
    title: "Nebius — US rewrites through OpenRouter",
    role: "US reference rewrites through OpenRouter · Supporting host",
    summary:
      "We needed examples where wording changed while the financial meaning stayed the same. Firecrawl retrieved 13 filings. We used DeepSeek V4.1 Flash served by Nebius through OpenRouter to draft edits. A separate request to OpenAI gpt-oss-120b on Groq checked each proposed passage against the original.",
    result: "Hosted rewrite drafting through OpenRouter only.",
    paragraphs: [
      "The workflow accepted 12 edits. The combined draft and check routes returned 33 responses including the pilot and retries, costing about $0.059 in total. This was routed usage. We did not enter the Nebius best-use track. We claim no direct Token Factory credits or Tavily work. The receipts here give a combined amount for both routes.",
    ],
    limits: [
      "The checks confirm model agreement, not a legal determination. No direct Token Factory usage or per-host cost is claimed.",
    ],
    paths: ["fund_terms/dataset/audited/build_reference_test.py"],
    evidence: [{ label: "Original source notes", hash: "data-details" }],
    related: ["openrouter", "firecrawl"],
  },
  {
    slug: "hugging-face",
    name: "Hugging Face",
    title: "Hugging Face — frozen datasets and checkpoints",
    role: "Versioned datasets and checkpoints",
    summary:
      "We pinned the supervised data, measured reinforcement learning answers and later-dated test to exact Hub revisions. The data records let both training runs reuse identical answers and let all four models face the same test.",
    result: "Versioned private data and checkpoint pins.",
    paragraphs: [
      "We used the Hub for three trained checkpoints, three final datasets and one upstream source release. No Hugging Face compute charge is claimed for these runs. Brev ran the evaluations.",
      "The SFT split contains 3,486 training rows and 300 validation cases. The RL dataset contains 96 cases with eight answers each. The separate test contains 300 cases. Both RL A and B started from the same supervised model. The final RL data moved to gambitech with all 15 files and the revision unchanged.",
    ],
    limits: [
      "Private identifiers below are plain text, not links. This page does not fetch artifacts. No Hugging Face compute charge is claimed.",
    ],
    paths: ["fund_terms/REPRODUCE.md", "fund_terms/training/rl/retrain_b.py"],
    evidence: [{ label: "Pinned reproduction inputs", hash: "training-details" }],
    related: ["modal", "nvidia"],
  },
];
export function getSponsor(slug: string): Sponsor | undefined {
  return sponsors.find((sponsor) => sponsor.slug === slug);
}
