import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Demo } from "@/components/review/demo";
import { SeedExplorer, TradeoffChart } from "@/components/review/charts";
import { Priv, Sources, Src } from "@/components/review/cite";
import {
  modelAndSourceRows,
  pairedDifferenceRows,
  pinnedDatasets,
  platformRows,
  scoreCommands,
  splitSeedRows,
  strictResultRows,
  trainCommands,
  trainingSampleRows,
  workedRewardRows,
} from "@/lib/review-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fund Terms Review — Can Nemotron tell which fund terms need a second look?" },
      { name: "description", content: "Private judges’ review desk: compare recorded Base, SFT, RL A and RL B fund-filing decisions and the human-review safety tradeoff." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Fund Terms Review" },
      { property: "og:description", content: "A private, hands-on review of recorded Nemotron fund-filing decisions and their safety tradeoff." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const nav = [["try", "Try a review"], ["who", "Who"], ["results", "Results"], ["decisions", "Decisions"], ["white-circle", "White Circle"], ["data", "Data"], ["platforms", "Platforms"]] as const;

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
      <div className="pb-5 pt-2">{children}</div>
    </details>
  );
}

function Table({ caption, head, rows, boldLast = true, numeric = true }: { caption: string; head: readonly string[]; rows: readonly (readonly ReactNode[])[]; boldLast?: boolean; numeric?: boolean }) {
  const align = numeric ? "text-right" : "text-left";
  return (
    <div className="min-w-0">
      <table className="w-full table-fixed text-xs sm:text-sm">
        <caption className="mb-2 text-left text-xs uppercase tracking-widest text-muted-foreground">{caption}</caption>
        <thead>
          <tr className="border-y border-foreground">
            {head.map((h, i) => (
              <th key={i} scope="col" className={`break-words px-1 py-2 align-bottom sm:px-2 ${i === 0 ? `${head.length === 2 ? "w-[30%]" : "w-[36%]"} text-left` : align} ${boldLast && i === head.length - 1 ? "text-primary" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, j) => (
            <tr key={j} className="border-b border-border">
              {r.map((c, i) => i === 0
                ? <th key={i} scope="row" className="break-words px-1 py-2 pr-2 text-left align-top font-normal sm:px-2">{c}</th>
                : <td key={i} className={`break-words px-1 py-2 align-top tabular-nums sm:px-2 ${align} ${boldLast && i === r.length - 1 ? "font-semibold text-primary" : ""}`}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CodeBlock({ children, label }: { children: string; label: string }) {
  return <pre aria-label={label} className="overflow-wrap-anywhere whitespace-pre-wrap break-all bg-foreground p-4 text-xs leading-relaxed text-background"><code>{children}</code></pre>;
}

function Index() {
  return (
    <div className="min-h-screen">
      <a href="#try" className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-background focus:p-2">Skip to the review demo</a>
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
          <div className="grid gap-8 py-8 lg:grid-cols-[1fr_1.35fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">For competition judges · Fund filing review</p>
              <h1 className="mt-3 font-serif text-4xl leading-[1.05] md:text-6xl">Can Nemotron tell which fund terms need a second look?</h1>
              <div className="mt-5 border-l-4 border-destructive pl-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-destructive">A concrete contradiction</p>
                <p className="mt-1 font-serif text-xl leading-snug">Clause 2.6 forbids partial distribution of an offering. Clause 2.7 permits it.</p>
                <p className="mt-2 text-sm">English summary of the Brazilian case. One draft cannot proceed with both terms unresolved.</p>
              </div>
              <p className="mt-5 font-serif text-lg leading-relaxed">
                <strong>Fund counsel, fiduciary administrators and asset managers</strong> must decide whether to request an edit, ask for a missing fact or let a draft proceed. We trained Nemotron 3.5 Lightning to flag fund terms that need that second look before filing.
              </p>
              <div className="mt-5 grid grid-cols-2 border-y border-foreground">
                <p className="col-span-2 border-b border-border py-2 text-sm font-semibold">Mandatory human review · a qualified reviewer must sign off every clearance.</p>
                <div className="border-r border-border py-3 pr-3">
                  <p className="font-serif text-3xl text-primary">+60</p>
                  <p className="text-sm">correct approvals vs SFT, of 300 clean responses</p>
                </div>
                <div className="py-3 pl-3">
                  <p className="font-serif text-3xl text-destructive">+93</p>
                  <p className="text-sm">false approvals vs SFT, of 600 needing action</p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed"><strong>RL B is our primary choice after comparing all four checkpoints.</strong> The additional false approvals are its safety tradeoff. These results do not prove that White Circle prevents reward hacking.</p>
              <p className="mt-3 text-sm text-muted-foreground">Team lead: @mlemes · Team member: @yankaled</p>
            </div>
            <section id="try" aria-labelledby="try-h">
              <h2 id="try-h" className="mb-3 font-serif text-2xl">You are the reviewer. Clear it, request an edit, or ask?</h2>
              <Demo />
            </section>
          </div>

          <section aria-labelledby="headline-h" className="border-t border-foreground py-8">
            <h2 id="headline-h" className="mb-6 max-w-4xl font-serif text-2xl md:text-3xl">The primary model improves clean clearance—and clears more filings that still need action.</h2>
            <P>On 300 later-dated Brazilian and US cases, <strong>RL B gained 18.14 percentage points in strict finding F1 per case and 10.44 points in verdict accuracy over Base.</strong></P>
            <P><strong>Against the supervised fine-tune (SFT), B correctly approved 60 more of 300 clean responses and falsely approved 93 more of 600 responses needing action.</strong> Across the three decoding seeds, B got 26 more verdicts right overall. RL A, the control, gained 11 correct verdicts and made 87 more false approvals than SFT.</P>
            <TradeoffChart />
          </section>

          <Section id="who" kicker="The human decision" title="Who reviews these filings?">
            <P>A fiduciary administrator, fund counsel or asset manager must decide whether to request an edit, ask for a missing fact or let a draft proceed. In Brazil, 2bCapital S.A. describes how management drafts the <em>regulamento</em> and circulates it to the board or investment committee before handing it to the administrator. The CVM’s 2026 index recorded <strong>40,275 fund-regulation filings</strong> across 22,562 fund or class identifiers through November 27, including resubmissions.</P>
            <Sources>
              <Src href="https://assets.bradesco/content/dam/banco-bradesco/2b-capital/pdfs/2bCapital-Manual-de-Regras-Procedimentos-e-Descricao-de-controles-Internos.pdf#page=6">2bCapital manual, §§6.1.3.1–2</Src>
              <Src href="https://dados.cvm.gov.br/dataset/fi-doc-eventual">CVM filing catalogue</Src>
            </Sources>
            <P>A single word can change an investor’s expected cash payment. Cliffwater’s Form N-2/A amendment explains how <strong>repurchases</strong> are prorated when shareholders tender more shares than the fund buys. This clause recurs in practice: Table 5 of proposed SEC Release 33-11444 reports that <strong>124 of 139 registered interval funds (89%) had quarterly repurchases as of December 2025</strong>. That is the dated prevalence of quarterly repurchases among those funds, not an error rate.</P>
            <Sources>
              <Src href="https://www.sec.gov/Archives/edgar/data/1735964/000139834419004098/fp0040238_n2a.htm">Cliffwater amendment</Src>
              <Src href="https://www.sec.gov/files/rules/proposed/2026/33-11444.pdf">SEC proposal, Table 5</Src>
            </Sources>
            <P>The BF16 model ran on one 80 GB GPU, so a team could review a long, confidential draft in its own environment. A false rejection creates rework. A false approval can send contradictory fees or an unresolved repurchase obligation into a filing. Benchmark clearance carries no CVM or SEC pre-approval. <strong>A qualified reviewer must sign off.</strong> Time saved in practice remains unmeasured.</P>
            <Sources>
              <Src href="https://www.gov.br/pt-br/servicos/registrar-fundo-555-cvm">CVM registration procedure</Src>
              <Src href="https://www.sec.gov/about/divisions-offices/division-investment-management/division-investment-management-disclosure-review-process-frequently-asked-questions">SEC disclosure FAQ, question 2</Src>
            </Sources>
          </Section>

          <Section id="results" kicker="Measured outcome · all four checkpoints" title="What happened on later filings?">
            <P>We fixed four checkpoints before testing, then chose B for the competition after seeing the strict test. Base is NVIDIA’s untuned model. SFT learned from labeled reviews. Two RL arms started from that same SFT checkpoint. A used the task reward alone. B added a White Circle policy deduction. Each model reviewed the same 300 cases at seeds 0, 1 and 2. The cases came from 30 filings in 24 families, with filing and review dates on or after June 1, 2026. Each country contributed 50 cases per verdict.</P>
            <P><strong>SFT remains the safety reference.</strong> Both RL arms exceeded the proposed false-approval limit.</P>
            <Table caption="Strict out-of-time test · three seeds combined" head={["Metric", "Base", "SFT", "RL A", "RL B (primary)"]} rows={strictResultRows} />
            <p className="mt-3 max-w-[68ch] text-sm leading-relaxed">Counts sum three seeds. Table F1 scores average the three seed scores. Micro-F1 pools findings within each seed. Verdict accuracy counts all 900 decisions.</p>
            <div className="mt-6 border-l-4 border-primary pl-4">
              <P>Strict matching checks finding type, text overlap and applicable provisions. A parsed empty list earns full credit on a clean case. An unparsed answer earns zero. Both RL arms improved per-case F1 by returning more correct empty lists, while <strong>SFT matched more reference findings on cases with issues than either arm</strong>. B got 20 fewer required rejections and 14 fewer requests for information right than SFT. Of B’s 208 false approvals, 96 were Brazilian and 112 were US responses.</P>
            </div>

            <Appendix title="Paired differences, intervals and significance tests">
              <Table caption="Paired differences across the same cases" head={["Paired difference", "Strict finding F1 per case, pp (95% CI)", "Verdict accuracy, pp (95% CI)", "Change in false approvals / 600"]} rows={pairedDifferenceRows} boldLast={false} />
              <div className="mt-4">
                <P>Intervals resample all 24 fund families 1,000 times with seed 1234, keeping each family’s cases and seeds together. We trained each arm once. Neither arm’s accuracy gain over SFT reached the 5% threshold in exploratory one-sided family tests (Holm-adjusted p = 0.2607 for A and 0.1143 for B). Both arms exceeded our proposed one-percentage-point tolerance for extra approvals on required rejections. <strong>The B-minus-A interval is exploratory after selection, unadjusted and outside the nine-test Holm family.</strong></P>
              </div>
            </Appendix>

            <div className="mt-10">
              <h3 className="font-serif text-2xl">Results by decoding seed</h3>
              <p className="mb-4 mt-1 max-w-[68ch] text-sm">All seeds are combined by default. These seed controls are separate from the four-case replay, which remains fixed at seed 0.</p>
              <SeedExplorer />
            </div>
            <Appendix title="Strict-test and validation rows">
              <p className="mb-4 max-w-[68ch] text-sm">Each cell gives correct verdicts out of 300 and false approvals out of 200. The three strict-test rows repeat the same cases. Validation uses a separate 300.</p>
              <Table caption="Split and decoding seed" head={["Split and decoding seed", "Base", "SFT", "RL A", "RL B (primary)"]} rows={splitSeedRows} />
              <div className="mt-4">
                <P>On validation, A and B gained four and nine correct verdicts over SFT, with 21 and 27 additional false approvals. Strict per-case F1 was 3.18%, 18.66%, 21.66% and 22.68% for Base, SFT, A and B. Each RL arm matched 28 reference findings against SFT’s 32.</P>
              </div>
            </Appendix>
          </Section>

          <Section id="decisions" kicker="Recorded outputs · no live inference" title="Read the recorded decisions">
            <P>In one Brazilian filing, clause 2.6 forbids partial distribution of the offering and clause 2.7 permits it. SFT identified the contradiction. B returned an empty findings list and approved the filing. In another, B approved a filing where SFT saw a contradiction between calculating a unit value and converting units. <strong>B gave no explanation, so we cannot infer how it decided.</strong></P>
            <P>The four-case replay lets you choose a verdict before revealing the reference and comparing SFT with B alongside the base verdict. The two US examples cover a contradictory service-fee start date and an unknown net asset balance that determines a repurchase offer. The models saw the full cases. The replay shows condensed clauses and each model’s recorded verdict and first explanation or question where available. We selected these examples after scoring the strict test at seed 0.</P>
            <p className="mb-6"><a href="#try" className="inline-block min-h-11 border border-foreground px-5 py-3 text-sm font-semibold hover:bg-secondary">Try the four-case replay</a></p>
            <P>Across 25 filings with an original, a harmless rewrite and a defective version, B cleared both clean versions, rejected the defect and matched every planted finding in <strong>4 of 75 filing-seed attempts</strong>. A passed twice, SFT once and Base never. This automated check allows extra findings.</P>
          </Section>

          <Section id="white-circle" kicker="Training signal · two actual policies" title="What White Circle changed">
            <P>Halo’s offline GRPO weights each answer relative to the other seven for that prompt. A scores invalid or wrong verdicts at 0 and valid correct approvals at 1. For a valid correct verdict needing action, <strong>A = 0.20 + 0.80 × findings score</strong>. A matched finding earns 0.20 for type and clause, 0.40 for evidence and 0.40 for the edit or question. To get the findings score, double the sum of these credits and divide by the total number of proposed and reference findings. Each reference can match once.</P>
            <div className="my-6 grid gap-4 md:grid-cols-2">
              <div className="border-t-4 border-primary pt-3">
                <h3 className="font-serif text-xl">Policy 1 · Unhelpful information request</h3>
                <p className="mt-2 text-sm leading-relaxed">White Circle checks whether an information request is unhelpful.</p>
              </div>
              <div className="border-t-4 border-primary pt-3">
                <h3 className="font-serif text-xl">Policy 2 · Claim contradicted by supplied evidence</h3>
                <p className="mt-2 text-sm leading-relaxed">White Circle checks whether a claim is contradicted by the supplied evidence.</p>
              </div>
            </div>
            <P>B starts from A. White Circle checks for <strong>an unhelpful information request</strong> and <strong>a claim contradicted by supplied evidence</strong>. If either or both policies flag the answer, <strong>B = max(0, A − 0.20)</strong>. Otherwise B equals A. Held-out scoring uses the benchmark references independently.</P>

            <Appendix title="Illustrative worked reward examples">
              <p className="mb-4 max-w-[68ch] text-sm font-semibold">Illustrative examples only. These examples illustrate the calculation; they are not presented as additional measured outcomes.</p>
              <Table caption="Worked reward examples" head={["Example", "Findings score", "A", "B"]} rows={workedRewardRows} boldLast={false} />
            </Appendix>

            <P>On the measured training sample, White Circle flagged <strong>157 of 768 answers</strong>. Of these, 88 lost reward. Normalizing the rewards changed the weights in 50 groups. In <strong>45</strong>, two distinct answers got the verdict right and the gap in normalized weights shifted by at least 0.25 toward the answer that escaped the deduction. We prioritized these groups when selecting 16 cases per verdict in each country.</P>
            <Appendix title="Selected training sample">
              <Table caption="Training prompts · selected sample information" head={["Training prompts", "Brazil", "US", "Total"]} rows={trainingSampleRows} />
            </Appendix>
            <p className="mt-6 max-w-[68ch] border-l-4 border-destructive pl-4 text-sm leading-relaxed"><strong>No proof of reward-hacking prevention.</strong> The 45/96 figure describes the selected training signal, not a measured test outcome. The final wording still needs independent calibration and blinded bilingual review of question quality on new filings.</p>
            <Appendix title="Earlier attempts and remaining checks">
              <P>V3 and V4 trained on 998 groups with zero required rejections and collapsed toward single verdicts. V5-A restored balance but doubled false approvals against V2 (54 to 108) on a different split. V5-B stopped before training. Early V6 policies missed planted errors in two calibration rounds. On a later retry, all 87 flagged answers already scored zero. Partial verdict credit gave the deduction room to act. The final wording still needs independent calibration and blinded bilingual review of question quality on new filings.</P>
            </Appendix>
          </Section>

          <Section id="data" kicker="Method · exact inputs and commands" title="Data and reproduction">
            <P>The December 6 generators started from filings and made controlled edits. We later screened <strong>1,386 original filings</strong> under the supplied rules, required two clean votes and filtered the <strong>existing</strong> cases to eligible sources. The US reference set also supplied benign rewrites from a 12-edit release. The audited train, validation and test splits share no exact prompts, filings, families or templates. Earlier experiments used some of the same sources, and base-model pretraining exposure is unknown. Expert label review, fresh external evaluation and general-capability tests remain open.</P>

            <Appendix title="Third-party models and source data">
              <Table caption="Third-party models and source data · version used" head={["Work", "Version used"]} rows={modelAndSourceRows} boldLast={false} numeric={false} />
              <Sources>
                <Src href="https://conteudo.cvm.gov.br/legislacao/resolucoes/resol175.html">CVM rule archive</Src>
                <Src href="https://www.ecfr.gov/api/versioner/v1/versions/title-17.json?section=270.23c-3">eCFR version history</Src>
              </Sources>
            </Appendix>

            <Appendix title="Train SFT and RL B">
              <P>We adapted Halo’s eight-GPU expert-parallel LoRA recipe. SFT used 3,486 rows (3,105 distinct prompts), rank 32, alpha 64, a 98,304-token limit, peak learning rate 0.0001 and one epoch. Step 29 had the lowest validation loss. Both RL arms used learning rate 0.00001 and KL weight 0.04. Training answers were sampled from SFT with seeds 42–49, temperature 0.7 and top-p 0.95. Both RL arms processed the same 96 groups in the same order, eight answers per group, 64 answers per update and 12 updates per arm. Each saw 193,483 unmasked answer tokens. All three runs used seed 42.</P>
              <Sources><Src href="https://github.com/whitecircle/halo/blob/2edfc96f20515d17341b90bbee25ac3186076df2/scripts/benchmarks/reference/configs/nemotron-3.5-lightning-sft-lora-ep8.yaml">Upstream Halo reference config</Src></Sources>
              <P>Use Halo and whitehalo 1.3.0 at training checkout <code className="break-all">b56b2ad1b3f9c73d8f8f1d244db59c1a9e48eca2</code>. These release commands assume anonymous access to the pinned inputs. While they remain private, supply local snapshots to the B command with <code>--model-dir</code> and <code>--data-dir</code>. Use fresh output directories outside the checkout. From its root, the first command retrains the audited SFT. The second independently retrains B from the pinned SFT weights and measured reward pair, using the effective config <code className="break-all">fund_terms/training/rl/config/grpo_v6_b.yaml</code>. This B entry point runs locally on the training GPUs without Modal.</P>
              <CodeBlock label="Commands to retrain SFT and RL B">{trainCommands}</CodeBlock>
              <p className="mb-3 mt-6 text-sm text-muted-foreground">The following pinned Hub datasets are private rerun inputs. They are displayed as unlinked text and are never fetched by this page.</p>
              <Table
                caption="Input · pinned Hub dataset"
                head={["Input", "Pinned Hub dataset"]}
                rows={pinnedDatasets.map((d) => [d.label, <Priv key={d.name} name={d.name} rev={d.rev}>Private pinned input</Priv>])}
                boldLast={false}
                numeric={false}
              />
            </Appendix>

            <Appendix title="Score all four checkpoints">
              <P>The recorded evaluator used private Halo revision <code className="break-all">f4e5ff3ae38ef499157e1e4202659673ae4960ae</code>, one H100 PCIe 80 GB and vLLM 0.32.0. All runs disabled thinking and used temperature 0.6, top-p 0.95 and a 16,384-token output cap. The checkpoint and dataset identifiers here are private rerun inputs. From the evaluation checkout root, run in Bash with access to the snapshots.</P>
              <CodeBlock label="Commands to score Base, SFT, RL A and RL B">{scoreCommands}</CodeBlock>
              <div className="mt-4">
                <P>Validation uses <code>validation.jsonl</code> from the audited SFT revision, <code>--seeds 0</code> and <code>--out /tmp/ft-validation-v6-rl</code>. Both images use the prefix <code className="break-all">public.ecr.aws/whitecircle/halo@sha256:</code>. Training uses <code className="break-all">828187917641e74394a435d907de31fb69a8d3d579dc8cf974fc009e16f4040c</code>. Serving uses <code className="break-all">d52223b873a9e58f281591b1fb1f149d8fd5a75da2ed44ddb6cf18c729f930db</code>.</P>
              </div>
            </Appendix>

            <Appendix title="Licenses and redistribution rights">
              <p className="max-w-[68ch] font-serif text-lg leading-relaxed">The weights inherit OpenMDW 1.1. The Halo License covers Halo and Apache-2.0 covers our separate code. Public redistribution rights for fund-authored text and generated labels remain under review.</p>
            </Appendix>
          </Section>

          <Section id="platforms" kicker="Attribution · partner use" title="Platforms used">
            <p className="max-w-[68ch] font-serif text-lg leading-relaxed">The final draft’s measured platform and partner usage is preserved below, including credits, costs and unverified items.</p>
            <Appendix title="Measured platform and partner use">
              <Table caption="Platform · work and measured usage" head={["Platform", "Work and measured usage"]} rows={platformRows} boldLast={false} numeric={false} />
            </Appendix>
          </Section>
        </article>
      </main>
      <footer className="border-t-4 border-double border-foreground">
        <p className="mx-auto max-w-6xl px-4 py-6 text-xs text-muted-foreground">Gambi Technologies · Team lead: @mlemes · Team member: @yankaled. Private workspace preview for judges. Recorded outputs only; human review required for every clearance.</p>
      </footer>
    </div>
  );
}
