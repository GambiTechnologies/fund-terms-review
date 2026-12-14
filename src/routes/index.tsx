import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { z } from "zod";
import { useEffect, type ReactNode } from "react";
import { sponsors } from "@/lib/sponsor-data";
import { Demo } from "@/components/review/demo";
import { GemmaStudy } from "@/components/review/gemma";
import { CountryResults } from "@/components/review/country-results";
import { WhiteCircleReplay } from "@/components/review/white-circle";
import { SeedExplorer } from "@/components/review/charts";
import { Sources, Src } from "@/components/review/cite";
import {
  auditChecks,
  combinedCounts,
  filingWindows,
  ootTests,
  validationTests,
  whiteCircleTests,
  modelAndSourceRows,
  modelComparisonRows,
  questionReviewRows,
  models,
  whiteCircleExamples,
  pairedDifferenceRows,
  pinnedDatasets,
  platformUsage,
  scoreCommands,
  seedCounts,
  splitSeedRows,
  testChecks,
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
      {
        name: "description",
        content:
          "A plain-language report on recorded language-model reviews of investment fund documents and the measured White Circle training tradeoff.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Reviewing investment fund documents before filing" },
      {
        property: "og:description",
        content:
          "A report explaining the review task, three recorded examples and the measured model results.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const nav = [
  ["white-circle", "Training"],
  ["models", "Results"],
  ["sponsors", "Platforms used"],
  ["details", "Reproduce"],
] as const;

function Section({
  id,
  title,
  label,
  children,
}: {
  id: string;
  title: string;
  label?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={id + "-h"} className="border-t py-10 md:py-14">
      {label && (
        <p className="mb-3 flex items-center gap-2 font-bold text-primary before:h-0.5 before:w-8 before:bg-primary">
          {label}
        </p>
      )}
      <h2
        id={id + "-h"}
        className="text-balance text-3xl font-extrabold tracking-tight md:text-[2.75rem] md:leading-tight"
      >
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function P({ children }: { children: ReactNode }) {
  return <p className="mb-4 max-w-[65ch] leading-relaxed">{children}</p>;
}

function Details({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <details id={id} className="border-b border-border">
      <summary className="min-h-12 cursor-pointer py-3 font-bold text-primary hover:underline">
        {title}
      </summary>
      <div className="pb-6 pt-2">{children}</div>
    </details>
  );
}

function Table({
  caption,
  head,
  rows,
  boldLast = true,
  numeric = true,
}: {
  caption: string;
  head: readonly string[];
  rows: readonly (readonly ReactNode[])[];
  boldLast?: boolean;
  numeric?: boolean;
}) {
  const align = numeric ? "text-right" : "text-left";
  return (
    <div className="min-w-0">
      <table className="w-full table-fixed text-xs sm:text-sm">
        <caption className="mb-2 text-left text-xs uppercase tracking-widest text-muted-foreground">
          {caption}
        </caption>
        <thead>
          <tr className="border-y border-foreground">
            {head.map((h, i) => (
              <th
                key={i}
                scope="col"
                className={`break-words px-1 py-2 align-bottom sm:px-2 ${i === 0 ? `${head.length === 2 ? "w-[30%]" : "w-[36%]"} text-left` : align} ${boldLast && i === head.length - 1 ? "text-primary" : ""}`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, j) => (
            <tr key={j} className="border-b border-border">
              {r.map((c, i) =>
                i === 0 ? (
                  <th
                    key={i}
                    scope="row"
                    className="break-words px-1 py-2 pr-2 text-left align-top font-normal sm:px-2"
                  >
                    {c}
                  </th>
                ) : (
                  <td
                    key={i}
                    className={`break-words px-1 py-2 align-top tabular-nums sm:px-2 ${align} ${boldLast && i === r.length - 1 ? "font-semibold text-primary" : ""}`}
                  >
                    {c}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CodeBlock({ children, label }: { children: string; label: string }) {
  return (
    <pre
      aria-label={label}
      className="overflow-wrap-anywhere whitespace-pre-wrap break-all bg-foreground p-4 text-xs leading-relaxed text-background"
    >
      <code>{children}</code>
    </pre>
  );
}

function Index() {
  const hash = useLocation({ select: (location) => location.hash });
  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash);
    if (!target) return;
    let node: HTMLElement | null = target;
    while (node) {
      if (node instanceof HTMLDetailsElement) node.open = true;
      node = node.parentElement;
    }
    target.scrollIntoView({ block: "start" });
  }, [hash]);
  return (
    <div id="home" className="mx-auto w-[89%] max-w-[1232px]">
      <a
        href="#try"
        className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-background focus:p-2"
      >
        Skip to the recorded examples
      </a>
      <header className="flex flex-col justify-between gap-3 border-b py-4 md:flex-row md:items-center md:py-5">
        <a
          href="#home"
          className="flex items-center gap-2 text-xl font-extrabold tracking-tight md:text-[22px]"
        >
          <svg
            className="size-7 stroke-primary md:size-8"
            fill="none"
            strokeWidth="2.35"
            viewBox="0 0 32 32"
            aria-hidden="true"
          >
            <path d="M8 3h18v22H8zM3 8v22h18M12 9h10m-10 5h10m-10 5h6" />
          </svg>
          Fund Terms Review
        </a>
        <nav
          aria-label="Report"
          className="flex flex-wrap justify-between gap-x-2 gap-y-1 text-[clamp(12px,3.55vw,15px)] font-bold md:gap-x-7"
        >
          {nav.map(([id, title]) => (
            <a key={id} href={"#" + id} className="hover:text-primary hover:underline">
              {title}
            </a>
          ))}
        </nav>
      </header>
      <main>
        <article className="md:text-[17px]">
          <section id="opening" aria-labelledby="opening-h" className="py-6 md:py-8">
            <div className="mb-3 text-[13px] font-bold text-muted-foreground md:text-sm">
              Gambi Technologies &nbsp; / &nbsp; White Circle Halo Competition
            </div>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
              Two studies · NVIDIA Nemotron below ·{" "}
              <a className="font-bold text-primary underline underline-offset-4" href="#gemma">
                Read the Gemma study on Brazilian fund requests
              </a>
            </p>
            <h1
              id="opening-h"
              className="text-balance text-[clamp(30px,4vw,58px)] font-extrabold leading-[1.08] tracking-[-.039em]"
            >
              Reviewing investment fund documents before filing
            </h1>
            <div className="mt-4 mb-6 max-w-[94ch] space-y-2 text-pretty">
              <p className="text-[17px] md:text-xl md:leading-snug">
                An investment fund pools money from many investors. Its documents explain how the
                money is managed, what fees investors pay and when they can get their money back.
              </p>
              <p>
                Investment funds are regulated. The funds we studied in Brazil and the United States
                must file these documents with their regulators. Filing a document doesn’t mean the
                regulator has approved every clause.
              </p>
            </div>
            <div className="grid items-center gap-5 md:grid-cols-2 md:gap-x-[6%]">
              <div className="space-y-4">
                <h2
                  id="reviewers"
                  className="text-[clamp(27px,2.6vw,38px)] font-extrabold leading-tight tracking-tight"
                >
                  What do reviewers check?
                </h2>
                <p>
                  Before filing, fund lawyers and compliance teams check that the terms follow the
                  rules, agree with each other and include the facts investors need.
                </p>
                <p>
                  We tested four versions of an AI model on this task. In one US draft, two
                  sentences give different answers to the same question.
                </p>
                <h3 className="text-xl font-bold text-primary md:text-2xl">
                  When does the fee start?
                </h3>
              </div>
              <div className="rounded-xl bg-secondary p-4 md:p-6">
                <div className="draft-paper relative border bg-card p-4 shadow-sm md:px-6">
                  <small>US test draft &nbsp; / &nbsp; Service fee, paraphrased</small>
                  <p>
                    The service fee starts <mark>as soon as</mark> the investor opens the account.
                  </p>
                  <p>
                    For the same shares, the fee <mark>never starts</mark> on the day the account
                    opens.
                  </p>
                </div>
                <div className="mt-4 flex items-start gap-3 [&_svg]:w-7 [&_svg]:shrink-0 [&_svg]:fill-none [&_svg]:stroke-primary [&_svg]:stroke-2 [&_strong]:block [&_strong]:text-lg [&_strong]:text-primary">
                  <svg viewBox="0 0 30 30" aria-hidden="true">
                    <path d="M25 22C11 25 5 18 9 5M2 11l7-7 5 9" />
                  </svg>
                  <div>
                    <strong>Request an edit</strong>These statements conflict. Ask the fund to give
                    one start date.
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 grid gap-4 border-t pt-4 md:grid-cols-2 md:gap-x-[6%]">
              <p>
                <strong>All four models requested an edit.</strong> But would they also recognize a
                clean draft? The original model never cleared a clean draft in 300 attempts.
              </p>
              <p>
                We selected <strong>RL&nbsp;B</strong>, a version of NVIDIA’s Nemotron 3.5 Lightning
                trained on examples and then with White Circle checks.
              </p>
            </div>
            <div
              id="change"
              className="report-lifts mt-5 rounded-xl bg-foreground p-5 text-background md:grid md:grid-cols-[1.27fr_1fr_1fr_1fr] md:items-center md:px-7"
            >
              <div>
                <strong>RL B vs. original</strong>
                <span>Strict out-of-time test (OOT)</span>
                <span>Percentage point change</span>
              </div>
              <div>
                <b>+10.44</b>
                <span>
                  Correct decisions
                  <br />
                  (accuracy)
                </span>
              </div>
              <div>
                <b>+20.86</b>
                <span>
                  Across all three actions
                  <br />
                  (verdict macro-F1)
                </span>
              </div>
              <div>
                <b>+18.14</b>
                <span>
                  Issue matching
                  <br />
                  (finding F1)
                </span>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3 text-[15px] [&_a]:font-bold [&_a]:text-primary [&_a]:underline">
              <p className="text-muted-foreground">
                Clean drafts lift the finding score because an empty list can earn full credit.
                Every draft still needs human review.
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                <a href="#validity">How we kept the test separate ↓</a>
                <a href="#models">See all four models ↓</a>
              </div>
            </div>
            <Details
              id="context-sources"
              title="Filing volumes, industry examples and regulatory sources"
            >
              <P>
                The regulators are Comissão de Valores Mobiliários (CVM) in Brazil and the
                Securities and Exchange Commission (SEC) in the US.
              </P>
              <Sources>
                <Src href="https://www.gov.br/pt-br/servicos/registrar-fundo-555-cvm">
                  Brazilian filing procedure
                </Src>
                <Src href="https://www.sec.gov/about/divisions-offices/division-investment-management/division-investment-management-disclosure-review-process-frequently-asked-questions">
                  US disclosure review
                </Src>
              </Sources>
              <P>
                The CVM catalogue records{" "}
                <Src href="https://dados.cvm.gov.br/dataset/fi-doc-eventual">
                  40,275 fund rule filings in Brazil through November 27, 2026, including repeat
                  submissions
                </Src>
                . An unclear fee can change what an investor pays.
              </P>
              <P>
                A fiduciary administrator, fund lawyer or asset manager decides whether to request
                an edit, ask for a missing fact or let a draft proceed. In Brazil, 2bCapital S.A.
                describes how management drafts the <em>regulamento</em> and circulates it to the
                board or investment committee before handing it to the administrator. The CVM count
                covers 22,562 fund or class identifiers and includes resubmissions.
              </P>
              <Sources>
                <Src href="https://assets.bradesco/content/dam/banco-bradesco/2b-capital/pdfs/2bCapital-Manual-de-Regras-Procedimentos-e-Descricao-de-controles-Internos.pdf#page=6">
                  2bCapital manual, §§6.1.3.1–2
                </Src>
                <Src href="https://dados.cvm.gov.br/dataset/fi-doc-eventual">
                  CVM filing catalogue
                </Src>
              </Sources>
              <P>
                A single word can change an investor’s expected cash payment. Cliffwater’s Form
                N-2/A amendment explains how repurchases are prorated when shareholders tender more
                shares than the fund buys. Table 5 of proposed SEC Release 33-11444 reports that{" "}
                <strong>
                  124 of 139 registered interval funds (89%) had quarterly repurchases as of
                  December 2025
                </strong>
                . That is the dated share of those funds with quarterly repurchases, never an error
                rate.
              </P>
              <Sources>
                <Src href="https://www.sec.gov/Archives/edgar/data/1735964/000139834419004098/fp0040238_n2a.htm">
                  Cliffwater amendment
                </Src>
                <Src href="https://www.sec.gov/files/rules/proposed/2026/33-11444.pdf">
                  SEC proposal, Table 5
                </Src>
              </Sources>
              <P>
                The BF16 model ran on one 80 GB GPU, so a team could review a long, confidential
                draft in its own environment. A false rejection creates rework. Letting a problem
                through can send contradictory fees or an unresolved repurchase obligation into a
                filing. Benchmark clearance carries no CVM or SEC pre-approval.{" "}
                <strong>A qualified reviewer must sign off.</strong> Time saved in practice remains
                unmeasured.
              </P>
              <Sources>
                <Src href="https://www.gov.br/pt-br/servicos/registrar-fundo-555-cvm">
                  CVM registration procedure
                </Src>
                <Src href="https://www.sec.gov/about/divisions-offices/division-investment-management/division-investment-management-disclosure-review-process-frequently-asked-questions">
                  SEC disclosure FAQ, question 2
                </Src>
              </Sources>
            </Details>
          </section>
          <Section id="white-circle" label="Training" title="What did White Circle change?">
            <p className="max-w-[76ch] text-lg md:text-xl">
              An answer could earn points for choosing the right action even when its explanation
              was wrong. White Circle let us take those points back.
            </p>
            <div className="mt-8 grid items-center gap-6 md:grid-cols-2 md:gap-x-[6%]">
              <div className="training-flow">
                <p>
                  <strong>Start with the original model</strong>Base read the rules and the draft.
                  It could let the draft proceed, request an edit or ask for a fact.
                </p>
                <p>
                  <strong>Supervised fine-tuning (SFT)</strong>We trained on 3,486 labeled reviews.
                  We used a separate set of 300 cases to pick the supervised model.
                </p>
                <p>
                  <strong>Train two versions from that same model</strong>Both reinforcement
                  learning (RL) runs used the same 96 cases and eight recorded answers per case.
                </p>
                <div className="training-arms">
                  <p>
                    <strong>RL A</strong>Score the decision and the issues it found.
                  </p>
                  <p>
                    <strong className="text-primary">RL B &nbsp;·&nbsp; Selected model</strong>Use
                    the same score, then deduct for a claim the evidence contradicts or an unhelpful
                    question.
                  </p>
                </div>
              </div>
              <div className="space-y-3 rounded-xl bg-secondary p-5 md:p-8">
                <p className="text-sm text-muted-foreground">
                  Training example &nbsp; / &nbsp; US fee limit, paraphrased
                </p>
                <h3 className="text-2xl font-bold tracking-tight">
                  Does a 1% fee exceed a 2% limit?
                </h3>
                <p>{whiteCircleExamples[0].summary}</p>
                <div className="flex items-center gap-6 py-2 text-sm text-muted-foreground">
                  <p>
                    RL A score
                    <strong className="block text-4xl text-foreground">
                      {whiteCircleExamples[0].off}
                    </strong>
                  </p>
                  <span aria-hidden="true" className="text-3xl">
                    →
                  </span>
                  <p>
                    RL B score
                    <strong className="block text-4xl text-primary">
                      {whiteCircleExamples[0].on}
                    </strong>
                  </p>
                </div>
                <p>
                  On a scale of 0 to 1, this decision earned 0.20. The findings could earn up to
                  0.80. The check removed the decision credit.
                </p>
                <a className="inline-block font-bold text-primary underline" href="#replay">
                  See two more examples ↓
                </a>
              </div>
            </div>
            <p className="mt-6 max-w-[96ch] border-y py-4">
              <strong>White Circle flagged 157 of 768 answers and lowered 88 scores.</strong> A flag
              could only reduce a positive score.{" "}
              <a className="font-bold text-primary underline" href="#white-circle-results">
                Compare the two models on later filings ↓
              </a>
            </p>
            <Details
              id="replay"
              title="Replay all three training examples with the checks on and off"
            >
              <WhiteCircleReplay />
            </Details>
            <Details title="How we selected cases and trained both versions">
              <P>
                We selected 16 training cases per country and decision. We prioritized cases where
                White Circle could change the relative scores of two distinct answers with the
                correct verdict. That affects how often we saw deductions.
              </P>
              <P>
                Halo ran on Modal. Each RL run used 12 steps. A policy flag removed up to 0.20 once,
                with a floor of zero. In our first attempt all 87 flagged answers already scored
                zero, so we introduced partial credit for the decision.
              </P>
              <a href="#white-circle-details" className="font-bold text-primary underline">
                Scoring formula and selection counts
              </a>
            </Details>
          </Section>
          <Section
            id="models"
            label="Strict out-of-time test (OOT)"
            title="How often did each model get it right?"
          >
            <p className="max-w-[86ch] text-lg">
              A gain can look modest beside results on other tasks. The clearest comparison here is
              how often the models got the same drafts right. RL B made{" "}
              <strong>
                {combinedCounts["RL B"][0] - combinedCounts.Base[0]} more correct decisions
              </strong>{" "}
              than the original model across 900 attempts. On the same 300 drafts, it got{" "}
              {seedCounts[0]["RL B"][0] - seedCounts[0].Base[0]} more right in the first run,{" "}
              {seedCounts[1]["RL B"][0] - seedCounts[1].Base[0]} more in the second and{" "}
              {seedCounts[2]["RL B"][0] - seedCounts[2].Base[0]} more in the third. We trained each
              RL version once.
            </p>
            <div id="validity" className="mt-6 border-t-2 border-primary pt-4">
              <h3 className="text-2xl font-bold tracking-tight">How we kept the comparison fair</h3>
              <p className="mt-2 max-w-[86ch]">
                <strong>Out-of-time means we tested only on newer filings.</strong> Training and
                validation ended with May 2026 filings. We required both the filing date and the
                review date to be June 1, 2026 or later. All 300 test cases passed this check. None
                entered our training or validation data.
              </p>
              <ol
                className="my-4 grid gap-2 text-sm sm:grid-cols-3 sm:gap-5"
                aria-label="Filing dates by split"
              >
                {filingWindows.map(([split, dates], i) => (
                  <li
                    key={split}
                    className={
                      i === 2
                        ? "border-l-4 border-primary bg-primary/5 py-2 pl-3"
                        : "border-l-4 border-border py-2 pl-3"
                    }
                  >
                    <strong className="block">{split}</strong>
                    <span className="tabular-nums">{dates}</span>
                  </li>
                ))}
              </ol>
              <p className="max-w-[86ch] text-[15px]">
                The test covers 30 filings from 24 fund families. Brazil and the US each contributed
                50 clean drafts, 50 needing an edit and 50 missing a fact. New filings can reuse
                older wording that the base model may have seen.
              </p>
              <ol className="my-5 grid gap-4 md:grid-cols-3 md:gap-7">
                {testChecks.map(({ title, text }, index) => (
                  <li key={title} className="border-t border-border pt-3">
                    <h4 className="flex gap-2 font-bold">
                      <span className="font-mono text-primary" aria-hidden="true">
                        0{index + 1}
                      </span>
                      {title}
                    </h4>
                    <p className="mt-1 text-[15px] leading-relaxed">{text}</p>
                  </li>
                ))}
              </ol>
              <Details id="audit-checks" title="See the checks behind the numbers">
                <P>
                  We chose June 1 because{" "}
                  <Src href="https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16">
                    NVIDIA reports a May 2026 post-training cutoff
                  </Src>
                  . We checked the dates on every filing. Earlier experiments used some of the same
                  sources. We kept all test cases out of the submitted models’ training.
                </P>
                <dl className="grid gap-5 md:grid-cols-2 md:gap-x-9">
                  {auditChecks.map(([question, answer]) => (
                    <div key={question}>
                      <dt className="font-bold">{question}</dt>
                      <dd className="mt-1 text-base leading-relaxed">{answer}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 max-w-[86ch] text-base">
                  We rebuilt the three data splits from the source files and saved review decisions.
                  The training, validation and test files matched the published copies byte for
                  byte. The public training copies mask personal IDs. The test data are unchanged.
                </p>
                <Sources>
                  <Src href="https://github.com/mlemes/halo/blob/7652a13e0ceba4a6354acec14bfdf83d4e10b11e/fund_terms/dataset/audited/README.md">
                    Rebuild the data
                  </Src>{" "}
                  <Src href="https://github.com/mlemes/halo/blob/7652a13e0ceba4a6354acec14bfdf83d4e10b11e/fund_terms/results/strict-oot-v6.md">
                    Results by run
                  </Src>{" "}
                  <Src href="https://github.com/mlemes/halo/blob/7652a13e0ceba4a6354acec14bfdf83d4e10b11e/fund_terms/results/question-review.md">
                    Blinded question review
                  </Src>
                </Sources>
              </Details>
            </div>
            <div className="my-6">
              <table className="result-grid w-full text-right text-[clamp(11px,3.2vw,15px)] tabular-nums md:text-base">
                <caption className="sr-only">Later-dated test, three runs per case</caption>
                <thead>
                  <tr>
                    <th scope="col">Decision or score</th>
                    {models.map((name) => (
                      <th key={name} scope="col">
                        {name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {modelComparisonRows.map(([label, ...scores]) => (
                    <tr key={label}>
                      <th scope="row" className="font-normal">
                        {label}
                      </th>
                      {scores.map((score, i) => (
                        <td key={models[i]}>{score}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="my-6 grid gap-5 md:grid-cols-2 md:gap-x-[5%] [&_h3]:mb-2 [&_h3]:text-xl [&_h3]:font-bold">
              <div>
                <h3>How much did each step add?</h3>
                <p>
                  Supervised training added 68 correct decisions. RL A added 11 more and RL B added
                  26 more, each compared with the supervised model. We chose B after seeing the
                  results. The smaller gains over supervised training could reflect which fund
                  families we tested.
                </p>
              </div>
              <div>
                <h3>Why a human still needs to check</h3>
                <p>
                  Of 600 decisions requiring action, RL B let 208 proceed. It matched 95 of 846
                  expected issues. We have not used the model for live filings.
                </p>
              </div>
            </div>
            <section
              id="white-circle-results"
              aria-labelledby="white-circle-heading"
              className="mb-6 scroll-mt-24 rounded-xl bg-secondary p-5 md:p-8"
            >
              <h3
                id="white-circle-heading"
                className="max-w-[40ch] text-2xl font-bold tracking-tight md:text-3xl"
              >
                The White Circle model scored higher on both measures in all three test runs
              </h3>
              <p className="mt-3 max-w-[82ch]">
                We started both models from the same supervised checkpoint and trained them on the
                same 768 answers for 12 steps. Only RL B used White Circle’s scoring checks. We then
                tested both models on the same 300 later cases with three random seeds.
              </p>
              <div className="my-5 grid gap-4 md:grid-cols-2 md:gap-8">
                <div className="border-t border-primary/40 pt-3">
                  <h4 className="text-xl font-bold">15 more correct decisions</h4>
                  <p className="mt-1">
                    Accuracy rose by 1.67 percentage points. B got 10 more decisions right in the
                    first run, one more in the second and four more in the third.
                  </p>
                </div>
                <div className="border-t border-primary/40 pt-3">
                  <h4 className="text-xl font-bold">8 more issues matched</h4>
                  <p className="mt-1">
                    B matched 95 of 846 expected issues, up from 87 for A. The overall score for
                    finding issues (F1) rose by 1.55 percentage points.
                  </p>
                </div>
              </div>
              <p className="max-w-[82ch]">
                <strong>The trade-off.</strong> B also approved six more drafts that needed action
                across the three runs (208 vs 202).
              </p>
              <p className="mt-4 max-w-[82ch]">
                <strong>How strong is the evidence?</strong> We paired answers to the same case and
                kept each fund family together so repeated answers wouldn’t count as independent
                evidence. Both gains had raw p-values below 0.05. After adjusting for all three
                comparisons, both were {whiteCircleTests[0][2]}, above our 0.05 threshold. We
                trained each model once, so we don’t know how reliably the gains would repeat.
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-bold text-primary underline">
                <a href="#hypothesis-tests">See the paired tests and p-values</a>
                <a href="#seed-results">See the 95% confidence intervals</a>
              </div>
            </section>
            <p className="mb-6 max-w-[98ch] text-[15px] text-muted-foreground">
              <b>Why the finding score needs context.</b> Always listing zero issues scores 33.33%
              overall and 0% on drafts with issues. On those drafts, SFT scored slightly higher than
              RL B. The higher overall score doesn’t establish that the checks prevented errors on
              new filings.
            </p>
            <Details id="data" title="How we built the test and scored each answer">
              <P>
                Accuracy counts correct decisions. Verdict macro-F1 gives equal weight to all three
                actions. Finding F1 balances how many reported issues were correct with how many
                expected issues were found. We average this score across cases.
              </P>
              <P>
                We started with Brazilian and US filings that passed two model reviews. A clean
                label means no issue found under the supplied rules. It doesn’t mean a regulator
                approved the document.
              </P>
              <ol
                className="my-6 grid items-stretch gap-2 md:grid-cols-[1fr_auto_1.5fr_auto_1fr] md:gap-3"
                aria-label="From an original filing to a labeled case"
              >
                <li className="border-t-4 border-foreground bg-card p-4">
                  <span className="text-xs font-semibold text-muted-foreground">Step 1</span>
                  <p className="mt-1 font-serif text-xl">Original filing</p>
                </li>
                <li aria-hidden="true" className="text-center font-serif text-2xl">
                  →
                </li>
                <li className="border-t-4 border-foreground bg-card p-4">
                  <span className="text-xs font-semibold text-muted-foreground">Step 2</span>
                  <p className="mt-1 font-serif text-xl">
                    Clean version, edited version or version with a missing fact
                  </p>
                </li>
                <li aria-hidden="true" className="text-center font-serif text-2xl">
                  →
                </li>
                <li className="border-t-4 border-primary bg-card p-4">
                  <span className="text-xs font-semibold text-muted-foreground">Step 3</span>
                  <p className="mt-1 font-serif text-xl">Expected decision and evidence</p>
                </li>
              </ol>
              <P>
                A draft can conflict with a rule, contradict itself, or lack a fact. Some drafts
                have several issues. One filing can yield many cases.
              </P>
              <P>
                We screened 1,386 original filings. Of these, 368 were accepted, 369 had a defect, 3
                lacked a required fact and 646 were quarantined. The 300 test cases combine 30 clean
                originals, 70 clean variants and 200 cases with planted issues.
              </P>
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
              <P>
                <span className="mt-5 block">
                  No shared filings or families between splits. The test uses 150 cases per country,
                  with 50 each for no issue, request an edit and ask for a missing fact. File and
                  review dates from June 1, 2026 onward for the test only.
                </span>
              </P>
              <P>
                No test examples were used in training these versions. OpenRouter supported
                generation and screening, Firecrawl supported source checks and NVIDIA Brev ran
                evaluation.
              </P>
            </Details>
            <Details id="countries" title="Compare Brazil, the US and ten fund groups">
              {" "}
              <P>
                Compared with Base, RL B gained 15.33 percentage points in accuracy in Brazil and
                5.56 in the US. Compared with RL A, B got eight more decisions right in Brazil with
                no extra false approvals. In the US, it got seven more right but made six more false
                approvals.
              </P>
              <CountryResults />
              <p className="mt-4 max-w-[65ch] text-sm leading-relaxed">
                Small groups describe these filings only. Several examples may come from one filing.
                A filing is not necessarily a distinct fund.
              </p>
              <p className="mt-3 max-w-[65ch] text-sm leading-relaxed">
                Filing IDs are anonymous source identifiers. An optional family code, such as
                BR-F08, groups related filings when available; it is not a fund name. These results
                are fixed across the three runs and do not change with the seed controls. Subtotal
                and detail rows must not be added together.
              </p>
            </Details>
            <Details id="try" title="Read the three sample decisions">
              {" "}
              <P>
                We selected three examples after testing where RL B matched the reference decision.
                The full results above include every test case.
              </P>
              <P>
                These are recorded seed-0 responses, not live inference. White Circle changed the
                training scores. A and B started from the same supervised model.
              </P>
              <Demo />
              <div className="mt-5">
                <Details title="Recorded examples and selection">
                  <P>
                    In the Brazilian fund-units example, B approved a filing where SFT and A saw a
                    contradiction between calculating a unit value and converting units.{" "}
                    <strong>B gave no explanation, so we cannot infer how it decided.</strong>
                  </P>
                  <P>
                    The three US and Brazilian replay cases were selected after scoring the strict
                    test at seed 0. The two US examples share one source filing. The models saw full
                    cases and longer prompts; the replay shows condensed clauses and recorded first
                    explanations or questions where available.
                  </P>
                </Details>
              </div>
            </Details>
            <Details title="Full results, validation and individual runs">
              {" "}
              <P>
                <span className="mt-5 block">
                  Base proposed 5,437 issues and matched 90. B proposed 842 and matched 95. Both
                  missed most of the 846 reference issues. A reviewer still needs to read the entire
                  draft.
                </span>
              </P>
              <P>
                A scoring check helps explain the gain. A list with no issues earns full credit on
                clean cases, even with the wrong decision. Always returning an empty list scores
                33.33% overall and 0% on cases with issues. On those cases B scored 9.58%, above
                Base at 5.71% and below SFT at 9.95%.
              </P>
              <P>
                We chose B after testing all four fixed models. B cleared 146 of 300 clean drafts
                and 208 of 600 needing action. Both RL arms exceeded our proposed tolerance for
                false approvals. B made 15 more correct decisions than A and six more false
                approvals. We trained each arm once.
              </P>
              <P>
                We also checked whether each model cleared two clean versions and caught every
                planted issue in a third. Across 25 filings and three seeds, Base passed 0 of 75
                attempts, SFT passed 1, A passed 2 and B passed 4.
              </P>
              <p className="my-5 max-w-[65ch] text-sm leading-relaxed">
                Compared with SFT, RL B made 26 more correct decisions overall and cleared 60 more
                clean drafts. It also cleared 93 more drafts that needed action (208 versus 115 out
                of 600).
              </p>
              <div className="overflow-x-auto">
                <div className="min-w-[44rem]">
                  <Table
                    caption="Detailed strict out-of-time test · three seeds combined"
                    head={["Metric", "Base", "SFT", "RL A", "RL B (primary)"]}
                    rows={strictResultRows}
                  />
                </div>
              </div>
              <p className="mt-3 max-w-[65ch] text-sm leading-relaxed">
                Counts sum three seeds. Table F1 scores average the three seed scores. Micro-F1
                pools findings within each seed. Verdict accuracy counts all 900 decisions.
              </p>
              <div className="mt-8">
                <h3 className="font-serif text-2xl">Results by decoding seed</h3>
                <p className="mb-4 mt-1 max-w-[65ch] text-sm">
                  All seeds are combined by default. These controls are separate from the three-case
                  replay and the country table, which remain fixed across the same three runs.
                </p>
                <SeedExplorer />
              </div>
            </Details>
            <Details title="Did the question ask for the missing fact?">
              <P>
                After testing, we hid the model names and asked GPT-6.1 Terra to compare questions
                in English and Portuguese. This separate check counted missing questions as
                failures. The official score checks the type and provision for a missing fact,
                without grading the wording.
              </P>
              <Table
                caption="Exploratory review of 150 cases across three seeds"
                head={["Out of 450 decisions", "RL A", "RL B"]}
                rows={questionReviewRows}
              />
              <P>
                One model rated 349 distinct pairs of questions without the full filing. It can make
                mistakes. The seven extra matches do not establish that White Circle prevented
                errors on new drafts. We kept these ratings out of training and the official scores.
              </P>
            </Details>

            <a className="mt-4 inline-block font-bold text-primary underline" href="#seed-results">
              Score differences and confidence intervals
            </a>
          </Section>
          <Section id="sponsors" label="White Circle Halo Competition" title="Platforms used">
            <p className="max-w-[80ch]">
              Our main entry is NVIDIA Nemotron post-training. We also entered six partner tracks.
              Select a platform for its work, costs and evidence. OpenRouter and provider charges
              can overlap.
            </p>
            <div id="platforms-details">
              {[sponsors.slice(0, 6), sponsors.slice(6)].map((group, i) => (
                <div key={i}>
                  <h3 className="mt-7 text-2xl font-bold">
                    {i === 0 ? "Partner tracks" : "Other competition partners"}
                  </h3>
                  <div className="mt-4 grid gap-x-12 md:grid-cols-2">
                    {group.map(({ slug, name, role }) => (
                      <div key={slug} className="border-t py-4">
                        <h4 className="font-bold">
                          <Link
                            to="/sponsors/$slug"
                            params={{ slug }}
                            className="text-lg text-primary underline"
                          >
                            {name}
                          </Link>
                        </h4>
                        <p className="text-sm text-muted-foreground">{role}</p>
                        <p className="mt-2 text-base">{platformUsage[slug]}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="mb-4 text-sm text-muted-foreground">
              Nebius served rewrite drafts through OpenRouter. We did not enter the direct Token
              Factory track.
            </p>
            <Details title="Additional tools and providers">
              <P>
                GitHub stored the code and synced the report with Lovable. OpenRouter also routed
                disputed images to Anthropic Claude Haiku 5.5 and US rewrite checks to OpenAI
                gpt-oss-120b on Groq. Four OpenCode Go reviews left the four filings on hold.
              </P>
            </Details>
          </Section>
          <Section id="details" title="How to reproduce the results">
            <p className="mb-5 max-w-[65ch] text-sm leading-relaxed">
              The test design, uncertainty, exact sources, revision IDs and commands are grouped
              here.
            </p>

            <Details id="data-details" title="How we built the test">
              <P>
                Base is NVIDIA’s untuned model. SFT learned from labeled reviews. Two RL arms
                started from that same SFT checkpoint. A used the task reward alone. B added a White
                Circle policy deduction. Each model reviewed the same 300 cases at seeds 0, 1 and 2.
                The cases came from 30 filings in 24 families, with filing and review dates on or
                after June 1, 2026. Each country contributed 50 cases per verdict.
              </P>
              <P>
                The December 6 generators started from filings and made controlled edits. We later
                required two clean votes under the supplied rules and filtered the{" "}
                <strong>existing</strong> cases to eligible sources. The US reference set also
                supplied benign rewrites from a 12-edit release. The audited train, validation and
                test splits share no exact prompts, filings, families or templates. Earlier
                experiments used some of the same sources, and base-model pretraining exposure is
                unknown. Expert label review, fresh external evaluation and general-capability tests
                remain open.
              </P>
              <h3 className="mb-4 mt-6 font-bold text-2xl">Third-party models and source data</h3>
              <Table
                caption="Third-party models and source data · version used"
                head={["Work", "Version used"]}
                rows={modelAndSourceRows}
                boldLast={false}
                numeric={false}
              />
              <Sources>
                <Src href="https://conteudo.cvm.gov.br/legislacao/resolucoes/resol175.html">
                  CVM rule archive
                </Src>
                <Src href="https://www.ecfr.gov/api/versioner/v1/versions/title-17.json?section=270.23c-3">
                  eCFR version history
                </Src>
              </Sources>
            </Details>

            <Details id="white-circle-details" title="White Circle training details">
              <P>
                Halo’s offline GRPO weights each answer relative to the other seven for that prompt.
                A scores invalid or wrong verdicts at 0 and valid correct approvals at 1. For a
                valid correct verdict needing action,{" "}
                <strong>A = 0.20 + 0.80 × findings score</strong>. A matched finding earns 0.20 for
                type and clause, 0.40 for evidence and 0.40 for the edit or question. To get the
                findings score, double the sum of these credits and divide by the total number of
                proposed and reference findings. Each reference can match once.
              </P>
              <div className="my-6 grid gap-4 md:grid-cols-2">
                <div className="border-t-4 border-primary pt-3">
                  <h3 className="font-bold text-xl">
                    Policy 1 · Claim contradicted by supplied evidence
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed">
                    White Circle checks whether a claim is contradicted by the supplied evidence.
                  </p>
                </div>
                <div className="border-t-4 border-primary pt-3">
                  <h3 className="font-bold text-xl">Policy 2 · Unhelpful information request</h3>
                  <p className="mt-2 text-sm leading-relaxed">
                    White Circle flags a request that would not help the reviewer decide.
                  </p>
                </div>
              </div>
              <P>
                The RL B score starts with the RL A score. If either or both policies flag the
                answer, <strong>B = max(0, A − 0.20)</strong>. The deduction applies once and cannot
                exceed 0.20. Otherwise B equals A. Held-out scoring uses the benchmark references
                independently.
              </P>
              <P>
                On the measured training sample, White Circle flagged{" "}
                <strong>157 of 768 answers</strong>. Of these, 88 lost reward. Normalizing the
                rewards changed the weights in 50 groups. Of the{" "}
                <strong>672 screened groups</strong>, <strong>79</strong> met the selection
                threshold. Of the <strong>96 selected groups</strong>, <strong>45</strong> did. The
                threshold counts a group only when two distinct answers got the verdict right and
                the gap in normalized weights shifted by at least 0.25 toward the answer that
                escaped the deduction. We prioritized these groups when selecting 16 cases per
                verdict in each country.
              </P>
              <p className="mb-5 max-w-[65ch] text-sm leading-relaxed">
                Provenance for the three replayed examples: measured RL snapshot{" "}
                <code className="break-all">8ccd14050e9c23e176ddc813403f5bfaf7685d70</code>;
                one-based JSONL rows 72 (seed 46), 56 (47), 36 (46 and comparison 44). The score
                changes provide no evidence of intent.
              </p>
              <h3 className="mb-3 mt-6 font-bold text-2xl">Illustrative worked reward examples</h3>
              <p className="mb-4 max-w-[65ch] text-sm font-semibold">
                Illustrative examples only. These illustrate the calculation; they are not
                additional measured outcomes.
              </p>
              <Table
                caption="Worked reward examples"
                head={["Example", "Findings score", "A", "B"]}
                rows={workedRewardRows}
                boldLast={false}
              />
              <h3 className="mb-4 mt-8 font-bold text-2xl">Selected training sample</h3>
              <Table
                caption="Training prompts · selected sample information"
                head={["Training prompts", "Brazil", "US", "Total"]}
                rows={trainingSampleRows}
              />
              <h3 className="mt-8 font-bold text-2xl">Earlier attempts and remaining checks</h3>
              <P>
                <span className="mt-3 block">
                  V3 and V4 trained on 998 groups with zero required rejections and collapsed toward
                  single verdicts. V5-A restored balance but doubled false approvals against V2 (54
                  to 108) on a different split. V5-B stopped before training. Early V6 policies
                  missed planted errors in two calibration rounds. The first 87 flags all fell on
                  answers that already scored zero, so they changed no reward. Partial verdict
                  credit gave the deduction room to act. The final wording still needs independent
                  calibration. The separate blinded model check covers question relevance. Expert
                  review remains open.
                </span>
              </P>
              <p className="max-w-[65ch] border-l-4 border-destructive pl-4 text-sm leading-relaxed">
                <strong>Reward hacking</strong> means receiving credit without providing a sound
                answer. The recorded score changes do not establish intent or prove that reward
                hacking is prevented on new filings. The 45/96 figure describes the selected
                training signal, not a measured test outcome.
              </p>
            </Details>

            <Details
              id="hypothesis-tests"
              title="Did the differences hold up? P-values and comparisons"
            >
              <h3 className="mb-2 text-xl font-bold">
                White Circle on the strict out-of-time test
              </h3>
              <P>
                We compared B directly with A to measure the difference associated with White
                Circle. We matched each answer by case and random seed, then tested all 16,777,216
                ways of swapping the models’ scores across the 24 fund families.
              </P>
              <Table
                caption="Follow-up test · B with White Circle vs A without it"
                head={["Measure", "Raw p", "Adjusted p"]}
                rows={whiteCircleTests}
                boldLast={false}
              />
              <p className="my-4 max-w-[78ch]">
                Against the supervised model, the adjusted accuracy p-value fell from{" "}
                <strong>{ootTests[1][2]} for A</strong> to <strong>{ootTests[2][2]} for B</strong>.
                That drop alone cannot tell us whether B improved on A. The direct comparison above
                tests that question.
              </p>
              <h3 className="mb-2 text-xl font-bold">How to read the tests</h3>
              <P>
                Each one-sided test asks whether the first model scored higher than its reference.
                The null hypothesis is that it scored the same or lower. A small p-value for
                <strong> false approvals means more errors</strong>. We use 0.05 as the threshold
                and report raw values alongside Holm adjustments for multiple comparisons.
              </P>
              <Table
                caption="Strict out-of-time test · 300 cases, three seeds"
                head={["Comparison", "Raw p", "Adjusted p"]}
                rows={ootTests}
                boldLast={false}
              />
              <p className="my-4 max-w-[78ch]">
                The finding score improved over supervised training for both RL versions. They also
                made more false approvals. The separate validation results below do not count toward
                the out-of-time scores.
              </p>
              <Details
                id="validation-tests"
                title="Validation p-values · 300 separate cases, one seed"
              >
                <Table
                  caption="Validation only"
                  head={["Comparison", "Raw p", "Adjusted p"]}
                  rows={validationTests}
                  boldLast={false}
                />
              </Details>
              <p className="mt-4 max-w-[82ch] text-[15px] leading-relaxed">
                We chose these tests after seeing the results, so they are exploratory. We paired
                the same case and seed across models. We swapped the model labels for whole fund
                families, counting every possible swap, including ties. This assumes independent
                families and interchangeable model labels under equal performance. We adjusted the
                nine original tests separately for each dataset and the three B versus A tests as a
                separate follow-up. Values such as 4.77e-7 mean 0.000000477.
              </p>
              <p className="mt-3 max-w-[82ch] text-[15px] leading-relaxed">
                To reproduce the direct comparison, use the out-of-time scores in the exact
                calculation below. Replace the list of model pairs with{" "}
                <code className="break-all">[("v6-b", "v6-a")]</code> and keep all three seeds.
              </p>
              <Sources>
                <Src href="https://github.com/mlemes/halo/blob/7652a13e0ceba4a6354acec14bfdf83d4e10b11e/fund_terms/results/strict-oot-v6.md#one-sided-tests">
                  Out-of-time results
                </Src>{" "}
                <Src href="https://github.com/mlemes/halo/blob/7652a13e0ceba4a6354acec14bfdf83d4e10b11e/fund_terms/results/validation-v6-rl.md#exact-calculation">
                  Exact test calculation
                </Src>
              </Sources>
            </Details>
            <Details id="seed-results" title="Scores and uncertainty">
              <Table
                caption="Paired differences across the same cases"
                head={[
                  "Paired difference",
                  "Strict finding F1 per case, pp (95% CI)",
                  "Verdict accuracy, pp (95% CI)",
                  "Change in false approvals / 600",
                ]}
                rows={pairedDifferenceRows}
                boldLast={false}
              />
              <P>
                <span className="mt-4 block">
                  Intervals resample all 24 fund families 1,000 times with seed 1234, keeping each
                  family’s cases and seeds together. We trained each arm once. Both arms exceeded
                  our proposed one-percentage-point tolerance for extra approvals on required
                  rejections. The 95% intervals describe each comparison separately. The{" "}
                  <a className="font-bold text-primary underline" href="#hypothesis-tests">
                    p-value tables
                  </a>{" "}
                  also account for testing several measures.
                </span>
              </P>
              <p className="my-4 max-w-[65ch] text-sm">
                Each cell gives correct verdicts out of 300 and false approvals out of 200. The
                three strict-test rows repeat the same cases. Validation uses a separate 300.
              </p>
              <Table
                caption="Split and decoding seed"
                head={["Split and decoding seed", "Base", "SFT", "RL A", "RL B (primary)"]}
                rows={splitSeedRows}
              />
              <P>
                <span className="mt-4 block">
                  On validation, A and B gained four and nine correct verdicts over SFT, with 21 and
                  27 additional false approvals. Strict per-case F1 was 3.18%, 18.66%, 21.66% and
                  22.68% for Base, SFT, A and B. Each RL arm matched 28 reference findings against
                  SFT’s 32.
                </span>
              </P>
              <P>
                Strict matching checks finding type, text overlap and applicable provisions. For a
                missing-fact finding, the score checks the finding type and the applicable
                provision. It does not compare the question wording. A parsed empty list earns full
                credit on a clean case. An unparsed answer earns zero. Both RL arms improved
                per-case F1 by returning more correct empty lists, while{" "}
                <strong>
                  SFT matched more reference findings on cases with issues than either arm
                </strong>
                . B got 20 fewer required rejections and 14 fewer requests for information right
                than SFT. Of B’s 208 false approvals, 96 were Brazilian and 112 were US responses.
              </P>
            </Details>

            <Details id="training-details" title="How to repeat the experiment">
              <h3 className="font-bold text-2xl">Train SFT and RL B</h3>
              <P>
                <span className="mt-3 block">
                  We adapted Halo’s eight-GPU expert-parallel LoRA recipe. SFT used 3,486 rows
                  (3,105 distinct prompts), rank 32, alpha 64, a 98,304-token limit, peak learning
                  rate 0.0001 and one epoch. Step 29 had the lowest validation loss. Both RL arms
                  used learning rate 0.00001 and KL weight 0.04. Training answers were sampled from
                  SFT with seeds 42–49, temperature 0.7 and top-p 0.95. Both RL arms processed the
                  same 96 groups in the same order, eight answers per group, 64 answers per update
                  and 12 updates per arm. Each saw 193,483 unmasked answer tokens. All three runs
                  used seed 42.
                </span>
              </P>
              <Sources>
                <Src href="https://github.com/whitecircle/halo/blob/4a6c0a60420262c1da8de11b32277a0d1bc1581b/examples/sft/nemotron_h/nemotron-3.5-lightning-ep8-lora.yaml">
                  Upstream Halo SFT recipe
                </Src>
                <Src href="https://github.com/mlemes/halo/tree/review/rl-b-submission/fund_terms">
                  Submission code and reproduction guide
                </Src>
              </Sources>
              <P>
                Use Halo and whitehalo 1.3.0 on the submission branch{" "}
                <code className="break-all">review/rl-b-submission</code>. The commands require the
                pinned inputs. To use local snapshots for RL B, supply <code>--model-dir</code> and{" "}
                <code>--data-dir</code>. Use fresh output directories outside the checkout. From its
                root, the first command retrains the audited SFT. The second independently retrains
                B from the pinned SFT weights and measured reward pair, using the effective config{" "}
                <code className="break-all">fund_terms/training/rl/config/grpo_v6_b.yaml</code>.
                This B entry point runs locally on the training GPUs without Modal.
              </P>
              <P>
                The first command rebuilds supervised training. The second replays B using the
                pinned supervised weights and saved answers. Set CHECKPOINT to base or v6-b for the
                submission evaluation. The requested rerun uses a B200. The recorded evaluation used
                an H100.
              </P>
              <CodeBlock label="Commands to retrain SFT and RL B">{trainCommands}</CodeBlock>
              <p className="mb-3 mt-6 text-sm text-muted-foreground">
                The following versions identify the exact data used in training and evaluation. This
                page never downloads the data.
              </p>
              <Table
                caption="Input · pinned Hub dataset"
                head={["Input", "Pinned Hub dataset"]}
                rows={pinnedDatasets.map((d) => [
                  d.label,
                  <a
                    key={d.name}
                    className="break-all text-xs underline underline-offset-2"
                    href={`https://huggingface.co/datasets/${d.name}/tree/${d.rev}`}
                  >
                    <code>
                      {d.name}@{d.rev}
                    </code>
                  </a>,
                ])}
                boldLast={false}
                numeric={false}
              />
              <h3 className="mb-3 mt-8 font-bold text-2xl">Score all four checkpoints</h3>
              <P>
                The recorded evaluator used Halo revision{" "}
                <code className="break-all">f4e5ff3ae38ef499157e1e4202659673ae4960ae</code>, one
                H100 PCIe 80 GB and vLLM 0.32.0. All runs disabled thinking and used temperature
                0.6, top-p 0.95 and a 16,384-token output cap. The checkpoint and dataset
                identifiers pin the versions we tested. From the evaluation checkout root, run in
                Bash with access to the snapshots.
              </P>
              <CodeBlock label="Commands to score Base, SFT, RL A and RL B">
                {scoreCommands}
              </CodeBlock>
              <P>
                <span className="mt-4 block">
                  Validation uses <code>validation.jsonl</code> from the audited SFT revision,{" "}
                  <code>--seeds 0</code> and <code>--out /tmp/ft-validation-v6-rl</code>. Both
                  images use the prefix{" "}
                  <code className="break-all">public.ecr.aws/whitecircle/halo@sha256:</code>.
                  Training uses{" "}
                  <code className="break-all">
                    828187917641e74394a435d907de31fb69a8d3d579dc8cf974fc009e16f4040c
                  </code>
                  . Serving uses{" "}
                  <code className="break-all">
                    d52223b873a9e58f281591b1fb1f149d8fd5a75da2ed44ddb6cf18c729f930db
                  </code>
                  .
                </span>
              </P>
              <h3 className="mt-8 font-bold text-2xl">Licenses and redistribution rights</h3>
              <P>
                <span className="mt-3 block">
                  The weights inherit OpenMDW 1.1. The Halo License covers Halo and Apache-2.0
                  covers our separate code. The public copies mask personal IDs in 12 supervised
                  training rows and one prompt shared by both RL arms. The answers, rewards and
                  evaluation data are unchanged. Fund documents retain their original rights.
                </span>
              </P>
            </Details>
          </Section>
        </article>
        <GemmaStudy />
      </main>
      <footer className="border-t-4 border-double border-foreground">
        <div className="mx-auto max-w-6xl space-y-2 px-4 py-6 text-xs text-muted-foreground">
          <p className="font-semibold text-foreground">
            Gambi Technologies · White Circle Halo Competition
          </p>
          <p>Team lead: @mlemes · Team member: @yankaled</p>
          <p>
            NVIDIA Nemotron post-training · Track ID: <code>ft-nemotron</code>
          </p>
          <p>
            Google Gemma post-training · Track ID: <code>ft-gemma</code>
          </p>
          <p>This report shows recorded model outputs. A person must check every decision.</p>
        </div>
      </footer>
    </div>
  );
}
