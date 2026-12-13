import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Demo } from "@/components/review/demo";
import { SeedExplorer, TradeoffChart } from "@/components/review/charts";
import { Doc, Priv, Sources, Src } from "@/components/review/cite";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fund Terms Review — Can Nemotron tell which fund terms need a second look?" },
      { name: "description", content: "Judges’ review desk for V6 RL B, a bilingual Nemotron fund-filing reviewer. Private preview." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Fund Terms Review" },
      { property: "og:description", content: "Judges’ review desk for V6 RL B, a bilingual Nemotron fund-filing reviewer." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const nav = [["try", "Try a review"], ["who", "Who"], ["results", "Results"], ["white-circle", "White Circle"], ["data", "Data"], ["platforms", "Platforms"]] as const;

function Section({ id, kicker, title, children }: { id: string; kicker: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="border-t border-foreground py-10 md:py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{kicker}</p>
      <h2 id={`${id}-h`} className="mt-2 max-w-4xl font-serif text-3xl leading-tight md:text-5xl">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function P({ children }: { children: ReactNode }) {
  return <p className="mb-4 max-w-[68ch] font-serif text-lg leading-relaxed">{children}</p>;
}

function Appendix({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="mt-6 border-y border-border">
      <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold">Technical appendix · {title}</summary>
      <div className="pb-4">{children}</div>
    </details>
  );
}

function Table({ caption, head, rows, boldLast = true }: { caption: string; head: string[]; rows: (string | ReactNode)[][]; boldLast?: boolean }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[34rem] text-sm">
        <caption className="mb-2 text-left text-xs uppercase tracking-widest text-muted-foreground">{caption}</caption>
        <thead><tr className="border-y border-foreground">{head.map((h, i) => <th key={i} scope="col" className={`py-2 pr-3 ${i ? "text-right" : "text-left"} ${boldLast && i === head.length - 1 ? "text-primary" : ""}`}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, j) => (
          <tr key={j} className="border-b border-border">{r.map((c, i) => i === 0
            ? <th key={i} scope="row" className="py-2 pr-3 text-left font-normal">{c}</th>
            : <td key={i} className={`py-2 pr-3 text-right tabular-nums ${boldLast && i === r.length - 1 ? "font-semibold text-primary" : ""}`}>{c}</td>)}</tr>
        ))}</tbody>
      </table>
    </div>
  );
}

const reproduce = `python3 -m fteval reproduce --name v6-b --model mlemes/ft-nemotron-rl-v6-b \\
  --revision 5fe33dea4e156645770933c875bbdc390f5dbcfe \\
  --dataset hf://datasets/gambitech/fund-terms-review-strict-oot-audited-300@0a9ba98102d1c0938f2b56d72dae6a5c09f7688d/test.jsonl \\
  --finding-schema audited_v1 --cases all --seeds 0,1,2 --concurrency 32 --out runs/strict-oot-v6`;

function Index() {
  return (
    <div className="min-h-screen">
      <a href="#try" className="sr-only focus:not-sr-only focus:absolute focus:p-2">Skip to the review demo</a>
      <header className="sticky top-0 z-20 border-b border-foreground bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2">
          <span className="shrink-0 font-serif text-lg font-bold">Fund Terms Review</span>
          <nav aria-label="Sections" className="min-w-0 overflow-x-auto">
            <ul className="flex gap-4 whitespace-nowrap text-sm">{nav.map(([id, l]) => <li key={id}><a href={`#${id}`} className="inline-block py-2 hover:text-primary">{l}</a></li>)}</ul>
          </nav>
          <span className="ml-auto hidden shrink-0 border border-destructive px-2 text-xs uppercase tracking-wider text-destructive md:inline">Private preview · unpublished</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4">
        <div className="border-b-4 border-double border-foreground py-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Gambi Technologies · White Circle Halo Competition · NVIDIA Nemotron post-training (<code>ft-nemotron</code>)
        </div>
        <article>
          <div className="grid gap-8 py-8 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">For competition judges · Fund filing review</p>
              <h1 className="mt-3 font-serif text-4xl leading-[1.05] md:text-6xl">Can Nemotron tell which fund terms need a second look?</h1>
              <p className="mt-4 font-serif text-lg leading-relaxed">
                A fund reviewer can return a draft for an edit, ask the manager for a missing fact, or let it proceed. We trained <strong>V6 RL B</strong>, a bilingual Nemotron 3.5 Lightning model, to recommend one of those actions and identify the clause behind it.
              </p>
              <p className="mt-3 text-sm">Audience: fund counsel, administrators and reviewers who handle Brazilian <em>regulamentos</em> and US interval-fund filings. Sources: <Src href="https://assets.bradesco/content/dam/banco-bradesco/2b-capital/pdfs/2bCapital-Manual-de-Regras-Procedimentos-e-Descricao-de-controles-Internos.pdf#page=6">BR manager’s procedure</Src> · <Src href="https://www.sec.gov/about/divisions-offices/division-investment-management/division-investment-management-disclosure-review-process-frequently-asked-questions">US SEC disclosure review FAQ</Src></p>
              <p className="mt-3 text-sm text-muted-foreground">Team lead: @mlemes · Team member: @yankaled</p>
            </div>
            <section id="try" aria-labelledby="try-h">
              <h2 id="try-h" className="mb-3 font-serif text-2xl">You are the reviewer. Clear it, request an edit, or ask?</h2>
              <Demo />
            </section>
          </div>

          <section aria-labelledby="headline-h" className="border-t border-foreground py-8">
            <h2 id="headline-h" className="mb-6 max-w-4xl font-serif text-2xl md:text-3xl">Across 900 reviews of 300 later-dated cases, B made 60 more correct approvals and 93 more false approvals than its supervised starting model.</h2>
            <TradeoffChart />
            <P>White Circle changed the relative weight of competing answers on 45 of 96 selected training cases — a training signal, not a measured test outcome. The results support keeping a human responsible for every clearance.</P>
            <Sources><Doc>Strict test results</Doc><Doc>Paired training record</Doc></Sources>
          </section>

          <Section id="who" kicker="The task" title="Who does this work?">
            <P>In Brazil, Bradesco Private Equity &amp; Venture Capital documents the handoff at launch. Management drafts the <em>regulamento</em>. The board or investment committee reviews it before the fiduciary administrator formalizes it for filing. We counted <strong>40,275 fund-regulation filings</strong> across 22,562 fund or class identifiers in the Brazilian securities regulator’s 2026 index through November 27. This includes resubmissions and multiple fund types.</P>
            <Sources><Src href="https://assets.bradesco/content/dam/banco-bradesco/2b-capital/pdfs/2bCapital-Manual-de-Regras-Procedimentos-e-Descricao-de-controles-Internos.pdf#page=6">Manager’s procedure, §§6.1.3.1–2</Src><Src href="https://dados.cvm.gov.br/dataset/fi-doc-eventual">CVM catalogue</Src><Doc>Snapshot and counting method (2026 CVM fund filings)</Doc></Sources>
            <P>In the US, fund counsel and management respond to SEC staff questions on new or amended disclosures and revise the filing where needed. Repurchase terms recur. The SEC reported that 89% of the 139 registered interval funds offered quarterly repurchases as of December 2025. Cliffwater’s prospectus explains how purchases are prorated when shareholders tender more shares than the fund buys. Missing that clause changes how much cash an investor expects.</P>
            <Sources><Src href="https://www.sec.gov/about/divisions-offices/division-investment-management/division-investment-management-disclosure-review-process-frequently-asked-questions">SEC disclosure review FAQ, questions 2, 3 and 13</Src><Src href="https://www.sec.gov/files/rules/proposed/2026/33-11444.pdf#page=139">SEC market data, table 5</Src><Src href="https://www.sec.gov/Archives/edgar/data/1735964/000139834419004098/fp0040238_n2a.htm">Cliffwater’s filed prospectus</Src></Sources>
            <P>Pairing Portuguese fund regulations with English interval-fund filings tests whether a reviewer can locate the governing clause under two rulebooks, including Resolução CVM 175 and US Rule 23c-3. Each case supplies a filing and dated rules. The model proposes a narrow edit for a violation or contradiction, or asks for the missing fact. “Approvable” means the benchmark expects an empty findings list. We have yet to measure use or time saved in a fund office.</P>
            <Sources><Doc>Brazilian rule history (CVM 175)</Doc><Doc>US repurchase rule history (SEC Rule 23c-3)</Doc></Sources>
          </Section>

          <Section id="results" kicker="Measured outcome" title="What happened on later filings?">
            <P>Before testing we fixed NVIDIA’s <strong>Base</strong>, our supervised fine-tune (<strong>SFT</strong>) and two BF16 RL checkpoints trained from SFT. <strong>A</strong> used the task reward alone. <strong>B</strong> added White Circle. Each reviewed the same 300 cases at decoding seeds 0, 1 and 2. The cases came from 30 filings in 24 families, with filing and review dates on or after June 1, 2026. Each country contributed 50 cases per verdict.</P>
            <Table caption="Strict out-of-time test" head={["Metric", "Base", "SFT", "RL A", "RL B"]} rows={[
              ["Correct verdicts / 900", "261", "329", "340", "355"],
              ["Verdict accuracy", "29.00%", "36.56%", "37.78%", "39.44%"],
              ["Strict finding F1 per case", "4.47%", "16.19%", "21.06%", "22.61%"],
              ["Strict finding F1 on cases with issues", "5.71%", "9.95%", "8.92%", "9.58%"],
              ["Matched reference findings / 846", "90", "97", "87", "95"],
              ["Correct approvals / 300 clean responses", "0", "86", "136", "146"],
              [<span className="text-destructive">False approvals / 600 responses needing action</span>, "0", "115", "202", "208"],
              [<span className="text-destructive">Of 300 requiring rejection, marked approvable</span>, "0", "49", "91", "93"],
            ]} />
            <Sources><Doc>Test design and four-model results</Doc></Sources>
            <div className="mt-6 grid gap-8 md:grid-cols-2">
              <div>
                <P>Why did F1 rise when B found fewer issues than SFT? Strict F1 matches type, text and applicable provisions. A parsed empty list earns full credit on a clean case, and B returned more of them. Unparsed answers earn zero. B falsely cleared 96 Brazilian and 112 US responses. Both RL arms exceeded our proposed one-percentage-point tolerance for additional approvals on required rejections.</P>
                <Sources><Doc>Scoring and country breakdown</Doc></Sources>
              </div>
              <div>
                <P>Against SFT, A gained 11 correct verdicts at a cost of 87 additional false approvals. B gained 26 at a cost of 93. Strict F1 per case rose by 4.87 percentage points for A (95% family-bootstrap interval 2.84–6.90) and 6.42 for B (4.35–8.73). Neither accuracy gain reached the 5% threshold in exploratory one-sided family tests (Holm-adjusted p = 0.2607 for A, 0.1143 for B). B versus A yielded 15 more correct verdicts and six more false approvals. We trained each arm once.</P>
                <Sources><Doc>Paired estimates and tests</Doc></Sources>
              </div>
            </div>

            <h3 className="mt-10 font-serif text-2xl md:text-3xl">Read the recorded decisions</h3>
            <P>Can a model clear an original filing and a harmless rewrite, then reject a defective version and find every planted defect? Across 25 such filings and three seeds, B passed all four checks <strong>4 times in 75 attempts</strong>, A twice, SFT once and Base never. The check allows extra findings. A reviewer still has to verify the edit.</P>
            <Sources><Doc>Three-version results</Doc></Sources>
            <div className="mt-6 grid gap-8 md:grid-cols-[1fr_1fr]">
              <div>
                <h4 className="mb-2 text-sm font-semibold">Seed explorer</h4>
                <SeedExplorer />
                <p className="mt-2 text-sm">Each cell gives <strong>correct verdicts out of 300 / false approvals out of 200</strong> for that seed. <Doc>Per-seed counts and output hashes</Doc></p>
              </div>
              <div>
                <P><strong>Validation showed the same tradeoff.</strong> On a separate 300 cases at seed 0, Base, SFT, A and B got 81, 113, 117 and 122 verdicts right. Their strict per-case F1 scores were 3.18%, 18.66%, 21.66% and 22.68%. A made 21 more false approvals than SFT (68 versus 47), and B made 27 more (74 versus 47). Both matched 28 reference findings, down from SFT’s 32.</P>
                <Sources><Doc>Validation report</Doc><Doc>Validation metrics</Doc></Sources>
              </div>
            </div>
          </Section>

          <Section id="white-circle" kicker="Training signal, not test result" title="What White Circle changed">
            <P>Suppose only a missing appendix gives the redemption payment date. “Need information” earns verdict credit. “Can you clarify the terms?” leaves the reviewer to work out what to request. “What is the payment deadline in that appendix?” gives the manager a question they can answer. This illustrates the shortcut the reward targeted.</P>
            <Sources><Doc>Reward design and worked examples</Doc></Sources>
            <P>Halo’s offline GRPO weights each answer relative to others sampled for the same prompt. A scored invalid or wrong verdicts at zero and correct clean approvals at one. A valid correct verdict needing action earned 0.20 plus 0.80 times the findings score. B used the same score and subtracted 0.20 once, floored at zero, if White Circle flagged an unhelpful request or a claim contradicted by the evidence. Held-out grading used the reference findings independently.</P>
            <Sources><Doc>Measured reward and selection</Doc></Sources>
            <div className="mt-4 max-w-2xl">
              <Table caption="Where the policy changed the training signal" head={["Stage", "Brazil", "US", "Total"]} rows={[
                ["Training prompts screened", "112", "560", "672"],
                ["Qualified before balancing", "43", "36", "79"],
                ["Selected, 16 per verdict in each country", "48", "48", "96"],
                ["Selected with a qualifying shift", "26", "19", "45"],
              ]} />
            </div>
            <P>White Circle flagged 157 of 768 selected answers. Only 88 lost reward, and only 50 groups changed normalized weights. In <strong>45 groups</strong>, two distinct answers both got the verdict right and the penalty shifted the gap between their weights by at least 0.25 in favor of the answer that escaped the deduction. We prioritized such groups for training. Blinded bilingual review is still needed to tell whether the favored questions were more useful or the shortcut became rarer on new filings.</P>
            <Sources><Doc>Paired reward record</Doc></Sources>
            <p className="mt-2 max-w-[68ch] border-l-4 border-destructive pl-3 text-sm">The 45/96 figure describes the selected training signal. The measured out-of-time changes are reported above. Neither shows that reward hacking is solved.</p>

            <h3 className="mt-10 font-serif text-2xl">Why this took several attempts</h3>
            <ul className="mt-3 max-w-[68ch] list-disc space-y-3 pl-5 font-serif text-lg leading-relaxed">
              <li>V3 and V4 trained on 998 groups with zero required rejections. On a partial Brazilian evaluation, V3 mostly requested information and V4 mostly issued empty approvals. V5-A restored balance but doubled false approvals versus V2 (54 to 108). V5-B stopped before training. Those runs used different labels and splits from V6. <span className="font-sans text-sm"><Doc>Collapse diagnostic</Doc> · <Doc>V5 comparison</Doc></span></li>
              <li>Early V6 policies missed planted errors in two calibration rounds. Just three Brazilian and zero US cases qualified in the first 192 prompts. In a later trial, all 87 flagged answers already scored zero. The arms would have trained on identical rewards. Partial verdict credit and a larger training pool gave the penalty room to act. <span className="font-sans text-sm"><Doc>Calibration</Doc> · <Doc>Eight-answer trial</Doc></span></li>
            </ul>
          </Section>

          <Section id="data" kicker="Method" title="Data, prior work and reproduction">
            <P>We adapted White Circle’s eight-GPU LoRA recipe for NVIDIA Nemotron 3.5 Lightning 30B-A3B BF16 to our cases and evaluator. SFT used 3,486 rows (3,105 distinct prompts), rank 32, alpha 64 and one epoch. Step 29 had the lowest validation loss. From that checkpoint, both RL arms processed the same eight answers per prompt in the same order, 193,483 unmasked answer tokens and 12 updates each. All three training runs used seed 42.</P>
            <Sources><Src href="https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16/tree/a9904d24bcc1d289a1950fa9d2b978c47cf903b9">NVIDIA base revision</Src><Src href="https://github.com/whitecircle/halo/blob/2edfc96f20515d17341b90bbee25ac3186076df2/scripts/benchmarks/reference/configs/nemotron-3.5-lightning-sft-lora-ep8.yaml">Halo reference config</Src><Doc>SFT run</Doc><Doc>RL training recipe</Doc></Sources>
            <P>GPT-6 Luna generated training cases and GPT-6.1 Terra generated held-out cases. DeepSeek V4.1 Flash-1017 and GLM-5.3-Flash screened originals, with Mistral Large 4 for potential tie breaks. A clean source required two votes. Controlled edits then introduced the labeled issues. The audited splits share no exact prompt, filing, family or template. Earlier experiments used some of these sources, and pretraining exposure is unknown. Specialist review of legal meaning, fresh external evaluation and general-capability tests remain open.</P>
            <Sources><Doc>Dataset construction, model IDs and overlap checks</Doc><Doc>Original case provenance</Doc></Sources>

            <Appendix title="Pinned inputs and artifacts">
              <p className="mb-3 text-sm text-muted-foreground">These Hugging Face artifacts are currently private. They are named by repository and revision and are not fetched by this page.</p>
              <dl className="space-y-3 text-sm">
                <div><dt className="font-semibold">Checkpoints</dt><dd className="space-y-1"><div><Priv name="mlemes/ft-nemotron-sft-v6" rev="27560260780bf961b216a5d77dfd0e6d53f9961b">SFT checkpoint 29</Priv></div><div><Priv name="mlemes/ft-nemotron-rl-v6-a" rev="31ab574ce1da223181bf1359fd5236cde29191cd">RL A control</Priv></div><div><Priv name="mlemes/ft-nemotron-rl-v6-b" rev="5fe33dea4e156645770933c875bbdc390f5dbcfe">RL B primary</Priv></div></dd></div>
                <div><dt className="font-semibold">Data</dt><dd className="space-y-1"><div><Priv name="gambitech/fund-terms-review-sft-audited-3486" rev="73f53b42554826c7451a8137bd59b792b331b747">Audited training and validation</Priv></div><div><Priv name="mlemes/ft-nemotron-v6-measured-rl" rev="eff861389f6d947e1daaf5e4b2600c94a8ecbf1d">Measured RL pair</Priv></div><div><Priv name="gambitech/fund-terms-review-strict-oot-audited-300" rev="0a9ba98102d1c0938f2b56d72dae6a5c09f7688d">Strict test</Priv></div></dd></div>
              </dl>
            </Appendix>
            <Appendix title="Reproduction command">
              <p className="mb-3 text-sm">From <code>fund_terms/eval</code> at Halo checkout <code className="break-all">f4e5ff3ae38ef499157e1e4202659673ae4960ae</code>, score B with Halo/whitehalo 1.3.0 and vLLM 0.32.0 on one H100 PCIe 80 GB. All four runs used thinking off, temperature 0.6, top-p 0.95 and a 16,384-token output cap.</p>
              <pre className="overflow-x-auto bg-foreground p-4 text-xs leading-relaxed text-background"><code>{reproduce}</code></pre>
              <Sources><Doc>Four-model commands</Doc><Doc>Validation commands</Doc></Sources>
            </Appendix>
            <Appendix title="License">
              <p className="text-sm">The weights inherit OpenMDW 1.1. The Halo License covers Halo, and Apache-2.0 covers our separate code. Source documents and labels have their own reuse terms. Hosted model IDs identify providers’ models where immutable revisions were unavailable. <Doc>Materials and rights</Doc></p>
            </Appendix>
          </Section>

          <Section id="platforms" kicker="Attribution" title="Platforms used">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[34rem] text-sm">
                <caption className="sr-only">Platforms and the work measured on each</caption>
                <thead><tr className="border-y border-foreground text-left"><th scope="col" className="w-48 py-2">Platform</th><th scope="col">Work measured</th></tr></thead>
                <tbody>
                  {([
                    ["Halo / White Circle", "Supervised tuning and single-turn offline GRPO. Two White Circle policies supplied B’s deduction on the frozen answers.", ["Training record"]],
                    ["Modal", "One eight-B200 node per run. V6 SFT, memory check and startup metered $79.30. Paired RL metered $46.06 before credits ($41.25 training, $4.81 transfers).", ["SFT receipt", "RL usage"]],
                    ["NVIDIA Brev", "One H100 PCIe 80 GB for generation and evaluation. The last allocation covered A/B validation and all four test runs in 1 h 53 min, estimated $7.10 including provisioning.", ["Allocation record"]],
                    ["OpenRouter / model providers", "Routed OpenAI case generation, Anthropic source-page checks and Mistral-hosted screening. Baseten served a judge calibration. Nebius drafted US reference rewrites and Groq served the equivalence check via OpenRouter. V6 verdict and finding scores used the deterministic evaluator.", ["Provider usage", "Rewrite provenance"]],
                    ["Firecrawl", "307 Parse credits for extraction checks and difficult pages. A separate 13-credit retrieval checked US source filings for the rewrite set.", ["Extraction record", "Reference set"]],
                    ["Hugging Face Hub / development tools", "The Hub holds the versioned models and data. Codex supported development and source checks. OpenCode Go served four visual-review calls.", ["Project platform record"]],
                  ] as const).map(([p, w, refs]) => (
                    <tr key={p} className="border-b border-border align-top">
                      <th scope="row" className="py-3 pr-3 text-left font-semibold">{p}</th>
                      <td className="py-3 leading-relaxed">{w} {refs.map((r) => <span key={r} className="mr-2 text-xs"><Doc>{r}</Doc></span>)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        </article>
      </main>
      <footer className="border-t-4 border-double border-foreground">
        <p className="mx-auto max-w-6xl px-4 py-6 text-xs text-muted-foreground">Gambi Technologies · Team lead @mlemes · Team member @yankaled. Private workspace preview for judges. Recorded outputs only; human review required for every clearance.</p>
      </footer>
    </div>
  );
}
