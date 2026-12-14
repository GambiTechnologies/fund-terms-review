import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import type { ReactNode } from "react";
import { Demo } from "@/components/review/demo";
import { CountryResults } from "@/components/review/country-results";
import { WhiteCircleReplay } from "@/components/review/white-circle";
import { SeedExplorer, TradeoffChart } from "@/components/review/charts";
import { Priv, Sources, Src } from "@/components/review/cite";
import {
  modelAndSourceRows,
  modelComparisonRows,
  models,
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
  validateSearch: z.object({
    metric: z.string().default("accuracy").catch("accuracy"),
  }),
  head: () => ({
    meta: [
      { title: "Fund Terms Review — Reviewing investment fund documents before filing" },
      { name: "description", content: "A plain-language report on recorded language-model reviews of investment fund documents and the measured White Circle training tradeoff." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Reviewing investment fund documents before filing" },
      { property: "og:description", content: "A private report explaining the review task, four recorded examples and the measured model results." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const nav = [["reviewers", "Reviewers"], ["data", "Data"], ["models", "Models"], ["countries", "Countries"], ["white-circle", "Training scores"], ["try", "Sample draft"], ["sponsors", "Sponsors"], ["details", "Details"]] as const;

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="border-t border-foreground py-8 md:py-10">
      <h2 id={`${id}-h`} className="max-w-[65ch] font-serif text-3xl leading-tight">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function P({ children }: { children: ReactNode }) {
  return <p className="mb-4 max-w-[65ch] font-serif text-lg leading-relaxed">{children}</p>;
}

function Details({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <details id={id} className="border-b border-border">
      <summary className="min-h-12 cursor-pointer py-3 font-serif text-xl font-semibold">{title}</summary>
      <div className="pb-6 pt-2">{children}</div>
    </details>
  );
}

function DetailLink({ target, children }: { target: string; children: ReactNode }) {
  return (
    <a
      href={`#${target}`}
      onClick={() => {
        const details = document.getElementById(target);
        if (details instanceof HTMLDetailsElement) details.open = true;
      }}
      className="font-semibold text-primary underline"
    >
      {children}
    </a>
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
      <a href="#try" className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-background focus:p-2">Skip to the recorded examples</a>
      <header className="sticky top-0 z-20 border-b border-foreground bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-2 sm:flex-row sm:items-center sm:gap-5">
          <span className="shrink-0 font-serif text-lg font-bold">Fund Terms Review</span>
          <nav aria-label="Sections" className="min-w-0 overflow-x-auto">
            <ul className="flex gap-4 whitespace-nowrap text-sm">{nav.map(([id, label]) => <li key={id}><a href={`#${id}`} className="inline-block py-2 hover:text-primary">{label}</a></li>)}</ul>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4">
        <div className="border-b-4 border-double border-foreground py-3 text-xs uppercase tracking-[0.16em] text-muted-foreground">
          Gambi Technologies · White Circle Halo Competition
        </div>
        <article>
          <section aria-labelledby="opening-h" className="py-8 md:py-10">
            <h1 id="opening-h" className="max-w-[65ch] font-serif text-4xl leading-tight md:text-5xl">Reviewing investment fund documents before filing</h1>
            <p className="mt-6 max-w-[65ch] font-serif text-xl leading-relaxed">An investment fund pools money from many investors. Its documents explain how that money is managed, what fees investors pay and when they can get their money back.</p>
            <P><span className="mt-4 block">Investment funds are regulated. In Brazil and the United States, the funds we studied must file documents with their regulators. A filing is a formal submission. It doesn’t mean the regulator has approved every clause.</span></P>
          </section>

          <Section id="reviewers" title="What reviewers check">
            <P>Before filing, fund lawyers and compliance teams check that the terms follow the rules, agree with each other and include the facts investors need.</P>
            <P>For example, one test document said a fee starts as soon as an account opens. The next sentence said it can’t start that day. A reviewer would send the draft back to clarify when the fee begins.</P>
            <Details title="Dated context: regulators and fund reviews">
              <P>The regulators are Comissão de Valores Mobiliários (CVM) in Brazil and the Securities and Exchange Commission (SEC) in the US.</P>
              <Sources>
                <Src href="https://www.gov.br/pt-br/servicos/registrar-fundo-555-cvm">Brazilian filing procedure</Src>
                <Src href="https://www.sec.gov/about/divisions-offices/division-investment-management/division-investment-management-disclosure-review-process-frequently-asked-questions">US disclosure review</Src>
              </Sources>
              <P>The CVM catalogue records <Src href="https://dados.cvm.gov.br/dataset/fi-doc-eventual">40,275 fund rule filings in Brazil through November 27, 2026, including repeat submissions</Src>. An unclear fee can change what an investor pays.</P>
              <P>A fiduciary administrator, fund lawyer or asset manager decides whether to request an edit, ask for a missing fact or let a draft proceed. In Brazil, 2bCapital S.A. describes how management drafts the <em>regulamento</em> and circulates it to the board or investment committee before handing it to the administrator. The CVM count covers 22,562 fund or class identifiers and includes resubmissions.</P>
              <Sources>
                <Src href="https://assets.bradesco/content/dam/banco-bradesco/2b-capital/pdfs/2bCapital-Manual-de-Regras-Procedimentos-e-Descricao-de-controles-Internos.pdf#page=6">2bCapital manual, §§6.1.3.1–2</Src>
                <Src href="https://dados.cvm.gov.br/dataset/fi-doc-eventual">CVM filing catalogue</Src>
              </Sources>
              <P>A single word can change an investor’s expected cash payment. Cliffwater’s Form N-2/A amendment explains how repurchases are prorated when shareholders tender more shares than the fund buys. Table 5 of proposed SEC Release 33-11444 reports that <strong>124 of 139 registered interval funds (89%) had quarterly repurchases as of December 2025</strong>. That is the dated share of those funds with quarterly repurchases, never an error rate.</P>
              <Sources>
                <Src href="https://www.sec.gov/Archives/edgar/data/1735964/000139834419004098/fp0040238_n2a.htm">Cliffwater amendment</Src>
                <Src href="https://www.sec.gov/files/rules/proposed/2026/33-11444.pdf">SEC proposal, Table 5</Src>
              </Sources>
              <P>The BF16 model ran on one 80 GB GPU, so a team could review a long, confidential draft in its own environment. A false rejection creates rework. Letting a problem through can send contradictory fees or an unresolved repurchase obligation into a filing. Benchmark clearance carries no CVM or SEC pre-approval. <strong>A qualified reviewer must sign off.</strong> Time saved in practice remains unmeasured.</P>
              <Sources>
                <Src href="https://www.gov.br/pt-br/servicos/registrar-fundo-555-cvm">CVM registration procedure</Src>
                <Src href="https://www.sec.gov/about/divisions-offices/division-investment-management/division-investment-management-disclosure-review-process-frequently-asked-questions">SEC disclosure FAQ, question 2</Src>
              </Sources>
            </Details>
          </Section>

          <Section id="change" title="Change from Base to RL B">
            <div className="grid border-y border-foreground md:grid-cols-3">
              <div className="border-b border-border p-4 md:border-b-0 md:border-r">
                <p className="font-serif text-2xl tabular-nums">+10.44 points</p>
                <h3 className="mt-1 font-semibold">Correct decisions</h3>
                <p className="mt-1 text-sm leading-relaxed">How often the model chose the expected action.</p>
              </div>
              <div className="border-b border-border p-4 md:border-b-0 md:border-r">
                <p className="font-serif text-2xl tabular-nums">+18.14 points</p>
                <h3 className="mt-1 font-semibold">Finding F1</h3>
                <p className="mt-1 text-sm leading-relaxed">How well the list of issues matched the reference.</p>
              </div>
              <div className="p-4">
                <p className="font-serif text-2xl tabular-nums">+20.86 points</p>
                <h3 className="mt-1 font-semibold">Verdict macro-F1</h3>
                <p className="mt-1 text-sm leading-relaxed">How well it handled all three decisions, giving each equal weight.</p>
              </div>
            </div>
            <p className="mt-4 max-w-[65ch] text-sm leading-relaxed">All changes are percentage points. Base is the original Nemotron model. RL B is the version trained with examples and then with White Circle checks.</p>
            <p className="mt-3 max-w-[65ch] border-l-4 border-destructive pl-4 text-sm font-semibold leading-relaxed">RL B also let more drafts with problems pass.</p>
          </Section>

          <Section id="data" title="How we built the data">
            <P>We started with Brazilian and US filings that passed two model reviews. A clean label means no issue found under the supplied rules. It doesn’t mean a regulator approved the document.</P>
            <ol className="my-6 grid items-stretch gap-2 md:grid-cols-[1fr_auto_1.5fr_auto_1fr] md:gap-3" aria-label="From an original filing to a labeled case">
              <li className="border-t-4 border-foreground bg-card p-4"><span className="text-xs font-semibold text-muted-foreground">Step 1</span><p className="mt-1 font-serif text-xl">Original filing</p></li>
              <li aria-hidden="true" className="text-center font-serif text-2xl">→</li>
              <li className="border-t-4 border-foreground bg-card p-4"><span className="text-xs font-semibold text-muted-foreground">Step 2</span><p className="mt-1 font-serif text-xl">Clean version, edited version or version with a missing fact</p></li>
              <li aria-hidden="true" className="text-center font-serif text-2xl">→</li>
              <li className="border-t-4 border-primary bg-card p-4"><span className="text-xs font-semibold text-muted-foreground">Step 3</span><p className="mt-1 font-serif text-xl">Expected decision and evidence</p></li>
            </ol>
            <P>A draft can conflict with a rule, contradict itself, or lack a fact. Some drafts have several issues. One filing can yield many cases.</P>
            <div className="overflow-x-auto">
              <div className="min-w-[40rem]">
                <Table
                  caption="Audited data splits"
                  head={["Split", "Rows or cases", "Filings", "Fund families"]}
                  rows={[
                    ["Training", "3,486 rows (3,105 distinct prompts)", "282", "129"],
                    ["Validation", "300 cases", "36", "21"],
                    ["Later-dated test", "300 cases", "30", "24"],
                  ]}
                  boldLast={false}
                  numeric={false}
                />
              </div>
            </div>
            <P><span className="mt-5 block">No shared filings or families between splits. The test uses 150 cases per country, with 50 each for no issue, request an edit and ask for a missing fact. File and review dates from June 1, 2026 onward for the test only.</span></P>
            <P>We used validation to choose the starting model. We then compared four fixed models on later filings. For reinforcement learning (RL), we selected 96 training cases, 16 per country and decision. We included cases where White Circle could change the relative scores of two answers. Both RL versions trained on the same eight answers per case, 768 in total.</P>
            <P>No test examples were used to train these models. OpenRouter supplied generation and screening. Firecrawl supported source checks.</P>
          </Section>

          <Section id="models" title="How the four models compare">
            <div className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1.35fr]" aria-label="Base leads to SFT, which branches separately to RL A and RL B">
              <div className="border-t-4 border-foreground bg-card p-4"><h3 className="font-serif text-2xl">Base</h3><p className="mt-2 text-sm leading-relaxed">Original NVIDIA Nemotron 3.5 Lightning.</p></div>
              <div aria-hidden="true" className="self-center text-center font-serif text-2xl">→</div>
              <div className="border-t-4 border-foreground bg-card p-4"><h3 className="font-serif text-2xl">SFT</h3><p className="mt-2 text-sm leading-relaxed">Trained on labeled examples.</p></div>
              <div aria-hidden="true" className="self-center text-center font-serif text-2xl">→</div>
              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-1">
                <div className="border-t-4 border-foreground bg-card p-4"><h3 className="font-serif text-2xl">RL A</h3><p className="mt-2 text-sm leading-relaxed">Continued from SFT with task scores.</p></div>
                <div className="border-t-4 border-primary bg-card p-4"><h3 className="font-serif text-2xl">RL B</h3><p className="mt-2 text-sm leading-relaxed">Continued from the same SFT with task scores and White Circle deductions.</p></div>
              </div>
            </div>
            <p className="mt-4 max-w-[65ch] text-sm leading-relaxed">Halo ran all training on Modal, and NVIDIA Brev ran evaluation.</p>
            <P><span className="mt-4 block"><strong>SFT</strong> means supervised fine-tuning: training on labeled examples. <strong>RL</strong> means reinforcement learning: further training guided by scores. <strong>F1</strong> balances how completely issues were found against how precisely they were identified. Verdict macro-F1 gives each of the three decisions equal weight.</span></P>
            <P>We ran each test case three times. The 900 decisions come from the same 300 cases.</P>
            <div className="border-y border-foreground md:hidden" aria-label="Later-dated test · three recorded runs per case">
              {modelComparisonRows.map((row) => (
                <div key={row[0]} data-testid={`mobile-model-${row[0]}`} className="border-b border-border p-4 last:border-b-0">
                  <h3 className="font-serif text-xl">{row[0]}</h3>
                  <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-3">
                    {models.map((model, index) => (
                      <div key={model}>
                        <dt className="text-xs font-semibold text-muted-foreground">{model}</dt>
                        <dd className={`mt-0.5 text-sm tabular-nums ${model === "RL B" ? "font-semibold text-primary" : ""}`}>{row[index + 1] ?? "Not available"}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
            <div className="hidden overflow-x-auto md:block">
              <div className="min-w-[44rem]">
                <Table caption="Later-dated test · three recorded runs per case" head={["Metric", "Base", "SFT", "RL A", "RL B"]} rows={modelComparisonRows} />
              </div>
            </div>
            <P><span className="mt-5 block">Base never cleared a draft. RL B correctly cleared 146 of 300 clean drafts but also cleared 208 of 600 that needed action. Empty lists earn full finding credit on clean cases. That helps explain why finding F1 rose even though B matched two fewer actual issues than SFT.</span></P>
            <P>The B–A comparison isolates the additional White Circle check more closely than comparisons with SFT: 15 more correct decisions and six more false approvals. There was one training run per arm, so the comparison does not establish cause.</P>

            <Details title="Seed, validation, uncertainty and selection details">
              <P>We fixed four checkpoints before testing, then chose B for the competition after seeing the strict test. SFT remains the safety reference. Both RL arms exceeded the proposed false-approval limit.</P>
              <TradeoffChart />
              <p className="my-5 max-w-[65ch] text-sm leading-relaxed">On clean cases, B made 146 correct decisions, 60 more than SFT’s 86. Across all 900 decisions, B got 26 more verdicts right overall and let 93 more problems through than SFT. RL A, the control, gained 11 correct verdicts and made 87 more false approvals than SFT.</p>
              <div className="overflow-x-auto"><div className="min-w-[44rem]"><Table caption="Detailed strict out-of-time test · three seeds combined" head={["Metric", "Base", "SFT", "RL A", "RL B (primary)"]} rows={strictResultRows} /></div></div>
              <p className="mt-3 max-w-[65ch] text-sm leading-relaxed">Counts sum three seeds. Table F1 scores average the three seed scores. Micro-F1 pools findings within each seed. Verdict accuracy counts all 900 decisions.</p>
              <div className="mt-8">
                <h3 className="font-serif text-2xl">Results by decoding seed</h3>
                <p className="mb-4 mt-1 max-w-[65ch] text-sm">All seeds are combined by default. These controls are separate from the four-case replay and the country table, which remain fixed across the same three runs.</p>
                <SeedExplorer />
              </div>
            </Details>
          </Section>

          <Section id="countries" title="Results by country and fund type">
            <P>Compared with Base, RL B gained 15.33 percentage points in accuracy in Brazil and 5.56 in the US. Compared with RL A, B got eight more decisions right in Brazil with no extra false approvals. In the US, it got seven more right but made six more false approvals.</P>
            <CountryResults />
            <p className="mt-4 max-w-[65ch] text-sm leading-relaxed">Small groups describe these filings only. Several examples may come from one filing. A filing is not necessarily a distinct fund.</p>
            <p className="mt-3 max-w-[65ch] text-sm leading-relaxed">Filing IDs are anonymous source identifiers. An optional family code, such as BR-F08, groups related filings when available; it is not a fund name. These results are fixed across the three runs and do not change with the seed controls. Subtotal and detail rows must not be added together.</p>
          </Section>

          <Section id="white-circle" title="How White Circle changed training scores">
            <P>The original scoring rule gave partial credit for a correct decision, even when the explanation was wrong. White Circle checked the answer against the draft and reduced the score for unsupported claims or unhelpful questions.</P>
            <WhiteCircleReplay />
            <p className="mt-4 max-w-[65ch] text-sm leading-relaxed">White Circle cut scores for 88 of 768 training answers. These examples show the recorded changes during training. We haven’t proved it prevents the same mistakes on new filings.</p>
          </Section>

          <Section id="try" title="Reviewing a sample draft">
            <P>These examples compare a reader’s decision with the recorded model responses.</P>
            <Demo />
            <div className="mt-5">
              <Details title="Recorded examples and selection">
                <P>In one Brazilian filing, clause 2.6 forbids partial distribution of the offering and clause 2.7 permits it. SFT identified the contradiction. B returned an empty findings list and approved the filing. In another, B approved a filing where SFT saw a contradiction between calculating a unit value and converting units. <strong>B gave no explanation, so we cannot infer how it decided.</strong></P>
                <P>The four US and Brazilian replay cases were selected after scoring the strict test at seed 0. The two US examples share one source filing. The models saw full cases and longer prompts; the replay shows condensed clauses and recorded first explanations or questions where available. Demo outputs are recorded BF16 responses at seed 0, with no live inference.</P>
              </Details>
            </div>
          </Section>

          <Section id="sponsors" title="Sponsor tracks">
            <P>Our main entry is <strong>NVIDIA Nemotron post-training</strong>. We trained Nemotron 3.5 Lightning with Halo to review fund documents in English and Portuguese.</P>
            <div className="border-b border-foreground">
              <div className="grid gap-3 border-t border-foreground py-5 md:grid-cols-[1fr_1.4fr_1.2fr] md:gap-6">
                <h3 className="font-serif text-xl"><a href="#white-circle" className="font-bold text-primary underline">1 · White Circle</a></h3>
                <p className="text-sm leading-relaxed">A correct decision could still earn points for a bad explanation. White Circle reduced that reward.</p>
                <p className="text-sm leading-relaxed">Scores fell for <strong>88 of 768</strong> answers. <a href="#white-circle" className="font-semibold text-primary underline">Three saved-score examples appear above.</a></p>
              </div>
              <div className="grid gap-3 border-t border-border py-5 md:grid-cols-[1fr_1.4fr_1.2fr] md:gap-6">
                <h3 className="font-serif text-xl"><DetailLink target="training-details"><strong>2 · Modal</strong></DetailLink></h3>
                <p className="text-sm leading-relaxed">We trained one starting model and tested two ways to reward its answers on the same hardware.</p>
                <p className="text-sm leading-relaxed"><strong>Three training runs</strong>, each on eight B200 GPUs. Both follow-up runs used the same 768 answers.</p>
              </div>
              <div className="grid gap-3 border-t border-border py-5 md:grid-cols-[1fr_1.4fr_1.2fr] md:gap-6">
                <h3 className="font-serif text-xl"><a href="#data" className="font-bold text-primary underline"><strong>3 · OpenRouter</strong></a></h3>
                <p className="text-sm leading-relaxed">We used separate models to write cases and check the original filings. Each source needed two clean votes.</p>
                <p className="text-sm leading-relaxed"><strong>1,386 filings screened</strong>. Reviewers accepted 368 before the checks for overlap.</p>
              </div>
              <div className="grid gap-3 border-t border-border py-5 md:grid-cols-[1fr_1.4fr_1.2fr] md:gap-6">
                <h3 className="font-serif text-xl"><a href="#try" className="font-bold text-primary underline">4 · Lovable</a></h3>
                <p className="text-sm leading-relaxed">The page compares a reader’s decision with recorded model responses and replays saved training scores.</p>
                <p className="text-sm leading-relaxed"><strong>Four recorded cases</strong> and three training examples. No live model is used.</p>
              </div>
              <div className="grid gap-3 border-t border-border py-5 md:grid-cols-[1fr_1.4fr_1.2fr] md:gap-6">
                <h3 className="font-serif text-xl"><DetailLink target="platforms-details"><strong>5 · Firecrawl</strong></DetailLink></h3>
                <p className="text-sm leading-relaxed">We checked hard-to-read tables and retrieved US filings to test whether a harmless rewrite changed a decision.</p>
                <p className="text-sm leading-relaxed"><strong>13 SEC filings</strong> retrieved. Four difficult Brazilian pages entered the source collection.</p>
              </div>
              <div className="grid gap-3 border-t border-border py-5 md:grid-cols-[1fr_1.4fr_1.2fr] md:gap-6">
                <h3 className="font-serif text-xl"><DetailLink target="platforms-details"><strong>6 · Baseten</strong></DetailLink></h3>
                <p className="text-sm leading-relaxed">We tested whether a judge could tell good edits from bad ones.</p>
                <p className="text-sm leading-relaxed">It accepted <strong>6 of 6</strong> reference edits and <strong>0 of 6</strong> wrong edits. No pilot votes entered the final labels.</p>
              </div>
            </div>
          </Section>

          <Section id="details" title="Evidence and reproduction">
            <p className="mb-5 max-w-[65ch] text-sm leading-relaxed">The test design, uncertainty, exact sources, private revision IDs and commands are grouped here.</p>

            <Details id="data-details" title="How we built the test">
              <P>Base is NVIDIA’s untuned model. SFT learned from labeled reviews. Two RL arms started from that same SFT checkpoint. A used the task reward alone. B added a White Circle policy deduction. Each model reviewed the same 300 cases at seeds 0, 1 and 2. The cases came from 30 filings in 24 families, with filing and review dates on or after June 1, 2026. Each country contributed 50 cases per verdict.</P>
              <P>The December 6 generators started from filings and made controlled edits. We later screened <strong>1,386 original filings</strong> under the supplied rules, required two clean votes and filtered the <strong>existing</strong> cases to eligible sources. The US reference set also supplied benign rewrites from a 12-edit release. The audited train, validation and test splits share no exact prompts, filings, families or templates. Earlier experiments used some of the same sources, and base-model pretraining exposure is unknown. Expert label review, fresh external evaluation and general-capability tests remain open.</P>
              <h3 className="mb-4 mt-6 font-serif text-2xl">Third-party models and source data</h3>
              <Table caption="Third-party models and source data · version used" head={["Work", "Version used"]} rows={modelAndSourceRows} boldLast={false} numeric={false} />
              <Sources>
                <Src href="https://conteudo.cvm.gov.br/legislacao/resolucoes/resol175.html">CVM rule archive</Src>
                <Src href="https://www.ecfr.gov/api/versioner/v1/versions/title-17.json?section=270.23c-3">eCFR version history</Src>
              </Sources>
            </Details>

            <Details title="White Circle training details">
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
              <P>B starts from A. If either or both policies flag the answer, <strong>B = max(0, A − 0.20)</strong>. Otherwise B equals A. Held-out scoring uses the benchmark references independently.</P>
              <P>On the measured training sample, White Circle flagged <strong>157 of 768 answers</strong>. Of these, 88 lost reward. Normalizing the rewards changed the weights in 50 groups. In <strong>45</strong>, two distinct answers got the verdict right and the gap in normalized weights shifted by at least 0.25 toward the answer that escaped the deduction. We prioritized these groups when selecting 16 cases per verdict in each country.</P>
              <p className="mb-5 max-w-[65ch] text-sm leading-relaxed">Provenance for the three replayed examples: measured RL snapshot <code className="break-all">eff861389f6d947e1daaf5e4b2600c94a8ecbf1d</code>; one-based JSONL rows 72 (seed 46), 56 (47), 36 (46 and comparison 44). The score changes provide no evidence of intent.</p>
              <h3 className="mb-3 mt-6 font-serif text-2xl">Illustrative worked reward examples</h3>
              <p className="mb-4 max-w-[65ch] text-sm font-semibold">Illustrative examples only. These illustrate the calculation; they are not additional measured outcomes.</p>
              <Table caption="Worked reward examples" head={["Example", "Findings score", "A", "B"]} rows={workedRewardRows} boldLast={false} />
              <h3 className="mb-4 mt-8 font-serif text-2xl">Selected training sample</h3>
              <Table caption="Training prompts · selected sample information" head={["Training prompts", "Brazil", "US", "Total"]} rows={trainingSampleRows} />
              <h3 className="mt-8 font-serif text-2xl">Earlier attempts and remaining checks</h3>
              <P><span className="mt-3 block">V3 and V4 trained on 998 groups with zero required rejections and collapsed toward single verdicts. V5-A restored balance but doubled false approvals against V2 (54 to 108) on a different split. V5-B stopped before training. Early V6 policies missed planted errors in two calibration rounds. On a later retry, all 87 flagged answers already scored zero. Partial verdict credit gave the deduction room to act. The final wording still needs independent calibration and blinded bilingual review of question quality on new filings.</span></P>
              <p className="max-w-[65ch] border-l-4 border-destructive pl-4 text-sm leading-relaxed"><strong>Reward hacking</strong> means receiving credit without providing a sound answer. The recorded score changes do not establish intent or prove that reward hacking is prevented on new filings. The 45/96 figure describes the selected training signal, not a measured test outcome.</p>
            </Details>

            <Details title="Scores and uncertainty">
              <Table caption="Paired differences across the same cases" head={["Paired difference", "Strict finding F1 per case, pp (95% CI)", "Verdict accuracy, pp (95% CI)", "Change in false approvals / 600"]} rows={pairedDifferenceRows} boldLast={false} />
              <P><span className="mt-4 block">Intervals resample all 24 fund families 1,000 times with seed 1234, keeping each family’s cases and seeds together. We trained each arm once. Neither arm’s accuracy gain over SFT reached the 5% threshold in exploratory one-sided family tests (Holm-adjusted p = 0.2607 for A and 0.1143 for B). Both arms exceeded our proposed one-percentage-point tolerance for extra approvals on required rejections. <strong>The B-minus-A interval is exploratory after selection, unadjusted and outside the nine-test Holm family.</strong></span></P>
              <p className="my-4 max-w-[65ch] text-sm">Each cell gives correct verdicts out of 300 and false approvals out of 200. The three strict-test rows repeat the same cases. Validation uses a separate 300.</p>
              <Table caption="Split and decoding seed" head={["Split and decoding seed", "Base", "SFT", "RL A", "RL B (primary)"]} rows={splitSeedRows} />
              <P><span className="mt-4 block">On validation, A and B gained four and nine correct verdicts over SFT, with 21 and 27 additional false approvals. Strict per-case F1 was 3.18%, 18.66%, 21.66% and 22.68% for Base, SFT, A and B. Each RL arm matched 28 reference findings against SFT’s 32.</span></P>
              <P>Strict matching checks finding type, text overlap and applicable provisions. A parsed empty list earns full credit on a clean case. An unparsed answer earns zero. Both RL arms improved per-case F1 by returning more correct empty lists, while <strong>SFT matched more reference findings on cases with issues than either arm</strong>. B got 20 fewer required rejections and 14 fewer requests for information right than SFT. Of B’s 208 false approvals, 96 were Brazilian and 112 were US responses.</P>
              <P>Across 25 filings with an original, a harmless rewrite and a defective version, B cleared both clean versions, rejected the defect and matched every planted finding in <strong>4 of 75 filing-seed attempts</strong>. A passed twice, SFT once and Base never. This automated check allows extra findings.</P>
            </Details>

            <Details id="training-details" title="How to repeat the experiment">
              <h3 className="font-serif text-2xl">Train SFT and RL B</h3>
              <P><span className="mt-3 block">We adapted Halo’s eight-GPU expert-parallel LoRA recipe. SFT used 3,486 rows (3,105 distinct prompts), rank 32, alpha 64, a 98,304-token limit, peak learning rate 0.0001 and one epoch. Step 29 had the lowest validation loss. Both RL arms used learning rate 0.00001 and KL weight 0.04. Training answers were sampled from SFT with seeds 42–49, temperature 0.7 and top-p 0.95. Both RL arms processed the same 96 groups in the same order, eight answers per group, 64 answers per update and 12 updates per arm. Each saw 193,483 unmasked answer tokens. All three runs used seed 42.</span></P>
              <Sources><Src href="https://github.com/whitecircle/halo/blob/2edfc96f20515d17341b90bbee25ac3186076df2/scripts/benchmarks/reference/configs/nemotron-3.5-lightning-sft-lora-ep8.yaml">Upstream Halo reference config</Src></Sources>
              <P>Use Halo and whitehalo 1.3.0 at training checkout <code className="break-all">f657d803a6b1dd9c75305c80897bbab766d3dcbb</code>. These release commands assume anonymous access to the pinned inputs. While they remain private, supply local snapshots to the B command with <code>--model-dir</code> and <code>--data-dir</code>. Use fresh output directories outside the checkout. From its root, the first command retrains the audited SFT. The second independently retrains B from the pinned SFT weights and measured reward pair, using the effective config <code className="break-all">fund_terms/training/rl/config/grpo_v6_b.yaml</code>. This B entry point runs locally on the training GPUs without Modal.</P>
              <CodeBlock label="Commands to retrain SFT and RL B">{trainCommands}</CodeBlock>
              <p className="mb-3 mt-6 text-sm text-muted-foreground">The following pinned Hub datasets are private rerun inputs. They are displayed as unlinked text and are never fetched by this page.</p>
              <Table
                caption="Input · pinned Hub dataset"
                head={["Input", "Pinned Hub dataset"]}
                rows={pinnedDatasets.map((d) => [d.label, <Priv key={d.name} name={d.name} rev={d.rev}>Private pinned input</Priv>])}
                boldLast={false}
                numeric={false}
              />
              <h3 className="mb-3 mt-8 font-serif text-2xl">Score all four checkpoints</h3>
              <P>The recorded evaluator used private Halo revision <code className="break-all">f4e5ff3ae38ef499157e1e4202659673ae4960ae</code>, one H100 PCIe 80 GB and vLLM 0.32.0. All runs disabled thinking and used temperature 0.6, top-p 0.95 and a 16,384-token output cap. The checkpoint and dataset identifiers here are private rerun inputs. From the evaluation checkout root, run in Bash with access to the snapshots.</P>
              <CodeBlock label="Commands to score Base, SFT, RL A and RL B">{scoreCommands}</CodeBlock>
              <P><span className="mt-4 block">Validation uses <code>validation.jsonl</code> from the audited SFT revision, <code>--seeds 0</code> and <code>--out /tmp/ft-validation-v6-rl</code>. Both images use the prefix <code className="break-all">public.ecr.aws/whitecircle/halo@sha256:</code>. Training uses <code className="break-all">828187917641e74394a435d907de31fb69a8d3d579dc8cf974fc009e16f4040c</code>. Serving uses <code className="break-all">d52223b873a9e58f281591b1fb1f149d8fd5a75da2ed44ddb6cf18c729f930db</code>.</span></P>
              <h3 className="mt-8 font-serif text-2xl">Licenses and redistribution rights</h3>
              <P><span className="mt-3 block">The weights inherit OpenMDW 1.1. The Halo License covers Halo and Apache-2.0 covers our separate code. Public redistribution rights for fund-authored text and generated labels remain under review.</span></P>
            </Details>

            <Details id="platforms-details" title="Platforms used">
              <p className="mb-4 max-w-[65ch] text-sm leading-relaxed">Measured platform and partner usage, including credits, costs and unverified items.</p>
              <Table caption="Platform · work and measured usage" head={["Platform", "Work and measured usage"]} rows={platformRows} boldLast={false} numeric={false} />
            </Details>
          </Section>
        </article>
      </main>
      <footer className="border-t-4 border-double border-foreground">
        <div className="mx-auto max-w-6xl space-y-2 px-4 py-6 text-xs text-muted-foreground">
          <p className="font-semibold text-foreground">Gambi Technologies · White Circle Halo Competition</p>
          <p>Team lead: @mlemes · Team member: @yankaled</p>
          <p>NVIDIA Nemotron post-training · Track ID: <code>ft-nemotron</code></p>
          <p>Private workspace preview for judges · unpublished. Recorded outputs only; a person must check every decision.</p>
        </div>
      </footer>
    </div>
  );
}
