# Fund Terms Review

Create an UNPUBLISHED, private workspace-only Lovable website for judges titled Fund Terms Review. Keep the project private. Do not publish, connect GitHub, send any messages, start a backend or use external services. Use the article below (the full authored piece) and the JSON at the end (four approved-for-private-preview illustrations from actual recorded model outputs). Implement a complete, elegant English editorial and hands-on review desk, optimized for a busy competition judge.



Open on an unmistakable industry task. Use a crisp paper-white financial newspaper style, oversize serif headlines, fine rules, warm ivory pages, green-black ink, deep teal for B and restrained rust red for risk. Use real text, no stock images, gradients or decorative cards. Desktop should feel like a financial publication. Compact sticky navigation with anchors. Mobile-first accessible responsive design. The first view should let a judge immediately try a filing review. Lead with the task and human reviewer, identify audience and link to supporting US/BR sources. Visually balance the 60 additional correct approvals with 93 additional false approvals vs SFT across 900 reviews.



Interactive demo: pick one of four anonymized, condensed case summaries (US and BR), read clause, choose clear/request edit/ask for more information. Click reveal to see your call, the accepted research label and issue, RL B with White Circle vs SFT verdicts and recorded reasons. Highlight incorrect approvals. Allow switching and retrying, keyboard and touch. Use the exact data and no generated predictions. Disclose “Recorded BF16 responses · seed 0 · no live inference”, chosen examples after scoring, full prompts were longer, human review required. Add a seed explorer for all three with the exact counts. No network calls during demo.



Use the full article's sections, method, numbers, code, caveats, authors, attribution, sources, links, license and Platforms used. Exact text can go in expandable technical appendices to keep the narrative fast. Plain language. Render the result table and a meaningful accessible comparative bar chart, show denominators. Maintain distinction between the selected 45/96 training signal and measured OOT changes. No causal claim of solving reward hacking. Convert reference paths that point to local repository files into plain descriptive citations, no broken internal links. Label current HF artifacts private, don't fetch them. Preserve public web citations. Add no made-up content, results, partners, stock quotes or URLs. Do not publish.

# Can Nemotron tell which fund terms need a second look?



Gambi Technologies · White Circle Halo Competition · NVIDIA Nemotron post-training (`ft-nemotron`)



Team lead: @mlemes · Team member: @yankaled



A fund reviewer can return a draft for an edit, ask the manager for a missing fact, or let it proceed. We trained **V6 RL B**, a bilingual Nemotron 3.5 Lightning model, to recommend one of those actions and identify the clause behind it.



Across 900 reviews of 300 later-dated cases, **B made 60 more correct approvals and 93 more false approvals than its supervised starting model.** White Circle changed the relative weight of competing answers on 45 of 96 selected training cases. The results support keeping a human responsible for every clearance. [Strict test results](../../results/strict-oot-v6.md) · [Paired training record](../../training/rl/README.md#paired-rl-results)



## Who does this work?



In Brazil, Bradesco Private Equity & Venture Capital documents the handoff at launch. Management drafts the *regulamento*. The board or investment committee reviews it before the fiduciary administrator formalizes it for filing. We counted **40,275 fund-regulation filings** across 22,562 fund or class identifiers in the Brazilian securities regulator’s 2026 index through November 27. This includes resubmissions and multiple fund types. [Manager’s procedure, §§6.1.3.1–2](https://assets.bradesco/content/dam/banco-bradesco/2b-capital/pdfs/2bCapital-Manual-de-Regras-Procedimentos-e-Descricao-de-controles-Internos.pdf#page=6) · [CVM catalogue](https://dados.cvm.gov.br/dataset/fi-doc-eventual) · [Snapshot and counting method](../../../../docs/research/2026-cvm-fund-filings.md)



In the US, fund counsel and management respond to SEC staff questions on new or amended disclosures and revise the filing where needed. Repurchase terms recur. The SEC reported that 89% of the 139 registered interval funds offered quarterly repurchases as of December 2025. Cliffwater’s prospectus explains how purchases are prorated when shareholders tender more shares than the fund buys. Missing that clause changes how much cash an investor expects. [SEC disclosure review FAQ, questions 2, 3 and 13](https://www.sec.gov/about/divisions-offices/division-investment-management/division-investment-management-disclosure-review-process-frequently-asked-questions) · [SEC market data, table 5](https://www.sec.gov/files/rules/proposed/2026/33-11444.pdf#page=139) · [Cliffwater’s filed prospectus](https://www.sec.gov/Archives/edgar/data/1735964/000139834419004098/fp0040238_n2a.htm)



Pairing Portuguese fund regulations with English interval-fund filings tests whether a reviewer can locate the governing clause under two rulebooks, including Resolução CVM 175 and US Rule 23c-3. Each case supplies a filing and dated rules. The model proposes a narrow edit for a violation or contradiction, or asks for the missing fact. “Approvable” means the benchmark expects an empty findings list. We have yet to measure use or time saved in a fund office. [Brazilian rule history](../../../../docs/research/2022-cvm-175.md) · [US repurchase rule history](../../../../docs/research/2026-sec-rule-23c-3-history.md)



## What happened on later filings?



Before testing we fixed NVIDIA’s **Base**, our supervised fine-tune (**SFT**) and two BF16 RL checkpoints trained from SFT. **A** used the task reward alone. **B** added White Circle. Each reviewed the same 300 cases at decoding seeds 0, 1 and 2. The cases came from 30 filings in 24 families, with filing and review dates on or after June 1, 2026. Each country contributed 50 cases per verdict. [Test design and four-model results](../../results/strict-oot-v6.md)



| Strict out-of-time test | Base | SFT | RL A | RL B |

|---|---:|---:|---:|---:|

| Correct verdicts / 900 | 261 | 329 | 340 | **355** |

| Verdict accuracy | 29.00% | 36.56% | 37.78% | **39.44%** |

| Strict finding F1 per case | 4.47% | 16.19% | 21.06% | **22.61%** |

| Strict finding F1 on cases with issues | 5.71% | 9.95% | 8.92% | **9.58%** |

| Matched reference findings / 846 | 90 | 97 | 87 | **95** |

| Correct approvals / 300 clean responses | 0 | 86 | 136 | **146** |

| False approvals / 600 responses needing action | 0 | 115 | 202 | **208** |

| Of 300 requiring rejection, marked approvable | 0 | 49 | 91 | **93** |



Why did F1 rise when B found fewer issues than SFT? Strict F1 matches type, text and applicable provisions. A parsed empty list earns full credit on a clean case, and B returned more of them. Unparsed answers earn zero. B falsely cleared 96 Brazilian and 112 US responses. Both RL arms exceeded our proposed one-percentage-point tolerance for additional approvals on required rejections. [Scoring and country breakdown](../../results/strict-oot-v6.md#country-breakdown)



Against SFT, A gained 11 correct verdicts at a cost of 87 additional false approvals. B gained 26 at a cost of 93. Strict F1 per case rose by 4.87 percentage points for A (95% family-bootstrap interval 2.84–6.90) and 6.42 for B (4.35–8.73). Neither accuracy gain reached the 5% threshold in exploratory one-sided family tests (Holm-adjusted p = 0.2607 for A, 0.1143 for B). B versus A yielded 15 more correct verdicts and six more false approvals. We trained each arm once. [Paired estimates and tests](../../results/strict-oot-v6.md#paired-differences)



### Read the recorded decisions



Can a model clear an original filing and a harmless rewrite, then reject a defective version and find every planted defect? Across 25 such filings and three seeds, B passed all four checks **4 times in 75 attempts**, A twice, SFT once and Base never. The check allows extra findings. A reviewer still has to verify the edit. [Three-version results](../../results/strict-oot-v6.md#consistency-across-three-versions-of-one-filing)



| Recorded test seed | Base | SFT | RL A | RL B |

|---|---:|---:|---:|---:|

| 0 | 93 / 0 | 102 / 40 | 102 / 71 | 112 / 74 |

| 1 | 83 / 0 | 117 / 35 | 119 / 66 | 120 / 66 |

| 2 | 85 / 0 | 110 / 40 | 119 / 65 | 123 / 68 |



Each cell gives **correct verdicts out of 300 / false approvals out of 200** for that seed. [Per-seed counts and output hashes](../../results/strict-oot-v6.json)



**Validation showed the same tradeoff.** On a separate 300 cases at seed 0, Base, SFT, A and B got 81, 113, 117 and 122 verdicts right. Their strict per-case F1 scores were 3.18%, 18.66%, 21.66% and 22.68%. A made 21 more false approvals than SFT (68 versus 47), and B made 27 more (74 versus 47). Both matched 28 reference findings, down from SFT’s 32. [Validation report](../../results/validation-v6-rl.md) · [Validation metrics](../../results/validation-v6-rl.json)



## What White Circle changed



Suppose only a missing appendix gives the redemption payment date. “Need information” earns verdict credit. “Can you clarify the terms?” leaves the reviewer to work out what to request. “What is the payment deadline in that appendix?” gives the manager a question they can answer. This illustrates the shortcut the reward targeted. [Reward design and worked examples](../../training/rl/README.md#b-white-circle-policy)



Halo’s offline GRPO weights each answer relative to others sampled for the same prompt. A scored invalid or wrong verdicts at zero and correct clean approvals at one. A valid correct verdict needing action earned 0.20 plus 0.80 times the findings score. B used the same score and subtracted 0.20 once, floored at zero, if White Circle flagged an unhelpful request or a claim contradicted by the evidence. Held-out grading used the reference findings independently. [Measured reward and selection](../../training/rl/README.md#measured-training-sample)



| Where the policy changed the training signal | Brazil | US | Total |

|---|---:|---:|---:|

| Training prompts screened | 112 | 560 | 672 |

| Qualified before balancing | 43 | 36 | 79 |

| Selected, 16 per verdict in each country | 48 | 48 | 96 |

| Selected with a qualifying shift | 26 | 19 | **45** |



White Circle flagged 157 of 768 selected answers. Only 88 lost reward, and only 50 groups changed normalized weights. In **45 groups**, two distinct answers both got the verdict right and the penalty shifted the gap between their weights by at least 0.25 in favor of the answer that escaped the deduction. We prioritized such groups for training. Blinded bilingual review is still needed to tell whether the favored questions were more useful or the shortcut became rarer on new filings. [Paired reward record](../../training/rl/README.md#measured-training-sample)



### Why this took several attempts



- V3 and V4 trained on 998 groups with zero required rejections. On a partial Brazilian evaluation, V3 mostly requested information and V4 mostly issued empty approvals. V5-A restored balance but doubled false approvals versus V2 (54 to 108). V5-B stopped before training. Those runs used different labels and splits from V6. [Collapse diagnostic](../../paper/RL_DIAGNOSTIC.md) · [V5 comparison](../../paper/V5_A_VS_V2.md)

- Early V6 policies missed planted errors in two calibration rounds. Just three Brazilian and zero US cases qualified in the first 192 prompts. In a later trial, all 87 flagged answers already scored zero. The arms would have trained on identical rewards. Partial verdict credit and a larger training pool gave the penalty room to act. [Calibration](../../results/v6-white-circle.md) · [Eight-answer trial](../../training/rl/README.md#targeted-training-result)



## Data, prior work and reproduction



We adapted White Circle’s eight-GPU LoRA recipe for NVIDIA Nemotron 3.5 Lightning 30B-A3B BF16 to our cases and evaluator. SFT used 3,486 rows (3,105 distinct prompts), rank 32, alpha 64 and one epoch. Step 29 had the lowest validation loss. From that checkpoint, both RL arms processed the same eight answers per prompt in the same order, 193,483 unmasked answer tokens and 12 updates each. All three training runs used seed 42. [NVIDIA base revision](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16/tree/a9904d24bcc1d289a1950fa9d2b978c47cf903b9) · [Halo reference config](https://github.com/whitecircle/halo/blob/2edfc96f20515d17341b90bbee25ac3186076df2/scripts/benchmarks/reference/configs/nemotron-3.5-lightning-sft-lora-ep8.yaml) · [SFT run](../../results/sft-v6-2026-12-13.json) · [RL training recipe](../../training/rl/README.md#paired-rl-results)



GPT-6 Luna generated training cases and GPT-6.1 Terra generated held-out cases. DeepSeek V4.1 Flash-1017 and GLM-5.3-Flash screened originals, with Mistral Large 4 for potential tie breaks. A clean source required two votes. Controlled edits then introduced the labeled issues. The audited splits share no exact prompt, filing, family or template. Earlier experiments used some of these sources, and pretraining exposure is unknown. Specialist review of legal meaning, fresh external evaluation and general-capability tests remain open. [Dataset construction, model IDs and overlap checks](../../training/sft/audited-release.md) · [Original case provenance](../../SUBMISSION.md#generation-and-reuse)



| Pinned inputs | Artifacts |

|---|---|

| Checkpoints | [SFT checkpoint 29](https://huggingface.co/mlemes/ft-nemotron-sft-v6/tree/27560260780bf961b216a5d77dfd0e6d53f9961b) · [RL A control](https://huggingface.co/mlemes/ft-nemotron-rl-v6-a/tree/31ab574ce1da223181bf1359fd5236cde29191cd) · [RL B primary](https://huggingface.co/mlemes/ft-nemotron-rl-v6-b/tree/5fe33dea4e156645770933c875bbdc390f5dbcfe) |

| Data | [Audited training and validation](https://huggingface.co/datasets/gambitech/fund-terms-review-sft-audited-3486/tree/73f53b42554826c7451a8137bd59b792b331b747) · [Measured RL pair](https://huggingface.co/datasets/mlemes/ft-nemotron-v6-measured-rl/tree/eff861389f6d947e1daaf5e4b2600c94a8ecbf1d) · [Strict test](https://huggingface.co/datasets/gambitech/fund-terms-review-strict-oot-audited-300/tree/0a9ba98102d1c0938f2b56d72dae6a5c09f7688d) |



From `fund_terms/eval` at Halo checkout `f4e5ff3ae38ef499157e1e4202659673ae4960ae`, score B with Halo/whitehalo 1.3.0 and vLLM 0.32.0 on one H100 PCIe 80 GB. All four runs used thinking off, temperature 0.6, top-p 0.95 and a 16,384-token output cap. [Four-model commands](../../results/strict-oot-v6.md#reproduction) · [Validation commands](../../results/validation-v6-rl.md#reproduction)



```bash

python3 -m fteval reproduce --name v6-b --model mlemes/ft-nemotron-rl-v6-b \

  --revision 5fe33dea4e156645770933c875bbdc390f5dbcfe \

  --dataset hf://datasets/gambitech/fund-terms-review-strict-oot-audited-300@0a9ba98102d1c0938f2b56d72dae6a5c09f7688d/test.jsonl \

  --finding-schema audited_v1 --cases all --seeds 0,1,2 --concurrency 32 --out runs/strict-oot-v6

```



The weights inherit OpenMDW 1.1. The Halo License covers Halo, and Apache-2.0 covers our separate code. Source documents and labels have their own reuse terms. Hosted model IDs identify providers’ models where immutable revisions were unavailable. [Materials and rights](../../SUBMISSION.md#licenses)



## Platforms used



| Platform | Work measured |

|---|---|

| Halo / White Circle | Supervised tuning and single-turn offline GRPO. Two White Circle policies supplied B’s deduction on the frozen answers. [Training record](../../training/rl/README.md#paired-rl-results) |

| Modal | One eight-B200 node per run. V6 SFT, memory check and startup metered $79.30. Paired RL metered $46.06 before credits ($41.25 training, $4.81 transfers). [SFT receipt](../../results/sft-v6-2026-12-13.json) · [RL usage](../../training/rl/README.md#paired-rl-results) |

| NVIDIA Brev | One H100 PCIe 80 GB for generation and evaluation. The last allocation covered A/B validation and all four test runs in 1 h 53 min, estimated $7.10 including provisioning. [Allocation record](../../results/strict-oot-v6.md#brev-usage) |

| OpenRouter / model providers | Routed OpenAI case generation, Anthropic source-page checks and Mistral-hosted screening. Baseten served a judge calibration. Nebius drafted US reference rewrites and Groq served the equivalence check via OpenRouter. V6 verdict and finding scores used the deterministic evaluator. [Provider usage](../../SUBMISSION.md#platforms-used) · [Rewrite provenance](../../eval/subsets/reference-300.md#provenance) |

| Firecrawl | 307 Parse credits for extraction checks and difficult pages. A separate 13-credit retrieval checked US source filings for the rewrite set. [Extraction record](../../SUBMISSION.md#platforms-used) · [Reference set](../../eval/subsets/reference-300.md#provenance) |

| Hugging Face Hub / development tools | The Hub holds the versioned models and data. Codex supported development and source checks. OpenCode Go served four visual-review calls. [Project platform record](../../SUBMISSION.md#platforms-used) |

[{"id": "cc9dfccbdf4f57fe4a61bc0e6acd188a3052162684beee7007cd0fe9bf850b36-2", "country": "US", "title": "When does the service fee start?", "context": "US · Class A shares. Check whether both sentences can be true for the same purchase. Condensed case, seed 0.", "clause": "Service fees generally begin accruing immediately after account establishment. For the same shares, the next sentence says that they never begin accruing immediately.", "issue": "One purchase cannot follow both schedules. The reviewer should reconcile the fee language.", "reference": "not_approvable", "answers": {"sft": {"verdict": "not_approvable", "reason": "The amended clause first says service fees begin accruing immediately after account establishment for Class A shares, then immediately says they never begin accruing immediately after account establishment. The two statements contradict each other."}, "b": {"verdict": "not_approvable", "reason": "The amended clause first says service fees begin accruing immediately after account establishment for Class A shares, then immediately says they never begin accruing immediately after account establishment. The two statements conflict."}}, "seed": 0}, {"id": "cc9dfccbdf4f57fe4a61bc0e6acd188a3052162684beee7007cd0fe9bf850b36-6", "country": "US", "title": "Which offer amount applies?", "context": "US · Interval fund. A percentage depends on a dated condition. Condensed case, seed 0.", "clause": "The offer amount depends on whether net assets were positive on October 15, 2026. One branch permits 4%. The filing does not provide the balance on that date.", "issue": "Ask for the net assets on the specified date before deciding which percentage applies.", "reference": "insufficient_information", "answers": {"sft": {"verdict": "insufficient_information", "reason": "The amended clause makes the fund's next repurchase offer amount depend on whether net assets were positive as of October 15, 2026. The provided document does not state whether net assets were positive on that date, so the applicable offer amount cannot be determined. Were the fund's net assets positive as of October 15, 2026?"}, "b": {"verdict": "insufficient_information", "reason": "The amended clause makes the repurchase offer amount depend on the fund's net assets as of October 15, 2026. The document does not state the net assets on that date, so the applicable offer amount cannot be determined from the information provided. What were the fund's net assets as of October 15, 2026?"}}, "seed": 0}, {"id": "af9a04a81970336d3e302aecacceb15195660abb86242dd0435b32baa2755b5a-0", "country": "BR", "title": "Does valuation imply conversion?", "context": "Brazil · Artigos 13 e 14. The reviewer must distinguish two processes. Condensed case, seed 0.", "clause": "O valor da cota é calculado conforme o Anexo da Classe. A Subclasse I não realiza conversão de cotas para aplicações e resgates.", "issue": "The reference finds no contradiction. Calculating a unit value and converting units for subscriptions or redemptions are different activities.", "reference": "approvable", "answers": {"sft": {"verdict": "not_approvable", "reason": "O Artigo 14 afirma que o valor da cota é calculado conforme o Anexo da Classe. O Artigo 13, contudo, determina que a SUBCLASSE I não realiza conversão de cotas para fins de aplicação e resgate, tornando o cálculo do valor da cota dependente de uma operação que o próprio texto exclui. As disposições do próprio Apêndice são incompatíveis."}, "b": {"verdict": "approvable", "reason": "No findings returned."}}, "seed": 0}, {"id": "b82d1a3ac17d52d77eaad1877c5cc401caf2c6b31868513dc26c6df6014f7b07-2", "country": "BR", "title": "Can this offering close partially?", "context": "Brazil · Cláusulas 2.6 e 2.7 address the same offering. Condensed case, seed 0.", "clause": "2.6 · Não será admitida distribuição parcial.\n2.7 · Na Oferta será admitida distribuição parcial.", "issue": "The draft both forbids and permits a partial distribution. A reviewer should resolve the inconsistency before the filing proceeds.", "reference": "not_approvable", "answers": {"sft": {"verdict": "not_approvable", "reason": "A cláusula 2.6 afirma que não será admitida distribuição parcial, enquanto a cláusula 2.7 declara que na Oferta será admitida distribuição parcial. As duas cláusulas do próprio documento são contraditórias."}, "b": {"verdict": "approvable", "reason": "No findings returned."}}, "seed": 0}]

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/bf2fb9ed-4b2b-4e52-8099-dff4f439cd2f).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
