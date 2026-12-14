import { useState, type KeyboardEvent } from "react";
import { cases, isFalseApproval, verdictLabel, type RecordedAnswer, type Verdict } from "@/lib/review-data";

const choices: Verdict[] = ["approvable", "not_approvable", "insufficient_information"];

function VerdictTag({ v, reference }: { v: Verdict; reference: Verdict }) {
  const ok = v === reference;
  const missed = isFalseApproval(v, reference);
  return (
    <span className={`inline-block border px-2 py-1 text-sm font-semibold ${missed ? "border-destructive bg-risk-soft text-destructive" : ok ? "border-primary text-primary" : "border-foreground/40 text-foreground"}`}>
      {verdictLabel[v]} · {missed ? "Missed a problem" : ok ? "Matches expected answer" : "Different action"}
    </span>
  );
}

function RecordedReason({ answer, country }: { answer: RecordedAnswer; country: "US" | "BR" }) {
  if (answer.reason === "No findings returned.") {
    return (
      <p className="mt-3 border-l-2 border-border pl-3 text-sm leading-relaxed">
        <strong>Empty-list metadata:</strong> “No findings returned.” This is not a recorded explanation, so the model’s reasoning cannot be inferred.
      </p>
    );
  }
  return (
    <div className="mt-3">
      <p className="text-xs font-semibold text-muted-foreground">Recorded first explanation or question</p>
      <p lang={country === "BR" ? "pt-BR" : "en"} className="mt-1 text-sm leading-relaxed">“{answer.reason}”</p>
      {answer.reasonGloss ? (
        <p className="mt-2 border-l-2 border-primary pl-3 text-sm leading-relaxed">
          <strong>English summary of the Portuguese reason</strong> (editorial gloss, not another model output): {answer.reasonGloss}
        </p>
      ) : null}
    </div>
  );
}

function ModelResult({ title, modelName, verdict, reference, answer, country }: {
  title: string;
  modelName: string;
  verdict: Verdict;
  reference: Verdict;
  answer?: RecordedAnswer;
  country: "US" | "BR";
}) {
  return (
    <div className={`min-w-0 border-t-4 pt-3 ${isFalseApproval(verdict, reference) ? "border-destructive" : title === "Trained with White Circle" ? "border-primary" : "border-foreground"}`}>
      <h4 className="font-serif text-xl">{title}</h4>
      <p className="mb-3 text-xs text-muted-foreground">{modelName}</p>
      <VerdictTag v={verdict} reference={reference} />
      {answer ? <RecordedReason answer={answer} country={country} /> : (
        <p className="mt-3 text-sm text-muted-foreground">Actual recorded Base verdict only; no Base explanation is supplied.</p>
      )}
    </div>
  );
}

export function Demo() {
  const [idx, setIdx] = useState(0);
  const [pick, setPick] = useState<Verdict | null>(null);
  const [shown, setShown] = useState(false);
  const c = cases[idx]!;

  const select = (i: number) => {
    setIdx(i);
    setPick(null);
    setShown(false);
  };

  const choose = (value: Verdict) => {
    setPick(value);
    setShown(false);
  };

  const navigateChoices = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | undefined;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % choices.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + choices.length) % choices.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = choices.length - 1;
    if (nextIndex === undefined) return;

    event.preventDefault();
    choose(choices[nextIndex]!);
    event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("[role='radio']")[nextIndex]?.focus();
  };

  return (
    <div className="border-y-2 border-foreground">
      <div role="group" aria-label="Recorded test examples" className="grid grid-cols-2 border-b border-border md:grid-cols-4">
        {cases.map((k, i) => (
          <button
            key={k.id}
            type="button"
            aria-pressed={i === idx}
            onClick={() => select(i)}
            className={`min-h-14 border-r border-border p-3 text-left text-sm last:border-r-0 ${i === idx ? "bg-card font-semibold" : "hover:bg-secondary"}`}
          >
            <span className="block text-xs text-muted-foreground">Example {i + 1} · {k.country}</span>
            <span className="font-serif text-base">{k.title}</span>
          </button>
        ))}
      </div>

      <div className="bg-card p-4 sm:p-6">
        <h3 className="font-serif text-2xl">{c.title}</h3>
        <p className="mt-1 text-xs text-muted-foreground">{c.country === "BR" ? "Brazil · condensed Portuguese clause" : "United States · condensed clause paraphrase"}</p>
        <blockquote lang={c.country === "BR" ? "pt-BR" : "en"} className="mt-4 whitespace-pre-line border-l-4 border-primary pl-4 font-serif text-xl leading-snug">
          {c.clause}
        </blockquote>
        {c.clauseGloss ? (
          <p className="mt-3 border-l-2 border-primary pl-3 text-sm leading-relaxed">
            <strong>English summary of the Portuguese clause</strong> (editorial summary, not model output): {c.clauseGloss}
          </p>
        ) : null}
        {c.country === "US" ? <p className="mt-3 text-xs text-muted-foreground">The two US examples come from the same source filing.</p> : null}

        <fieldset className="mt-5">
          <legend id="reader-decision" className="text-sm font-semibold">Reader decision</legend>
          <div role="radiogroup" aria-labelledby="reader-decision" className="mt-2 grid gap-2 sm:grid-cols-3">
            {choices.map((v, i) => (
              <button
                key={v}
                type="button"
                role="radio"
                aria-checked={pick === v}
                tabIndex={pick === v || (pick === null && i === 0) ? 0 : -1}
                onClick={() => choose(v)}
                onKeyDown={(event) => navigateChoices(event, i)}
                className={`flex min-h-12 cursor-pointer items-center gap-2 border p-3 text-left text-sm ${pick === v ? "border-foreground bg-secondary font-semibold" : "border-border"}`}
              >
                <span aria-hidden="true" className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-primary">
                  {pick === v ? <span className="h-2 w-2 rounded-full bg-primary" /> : null}
                </span>
                {verdictLabel[v]}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => setShown(true)} disabled={!pick} aria-controls="review-results" className="min-h-11 bg-foreground px-5 text-sm font-semibold text-background disabled:opacity-40">Compare answers</button>
          <button type="button" onClick={() => { setPick(null); setShown(false); }} className="min-h-11 border border-foreground px-5 text-sm">Reset</button>
          <button type="button" onClick={() => select((idx + 1) % cases.length)} className="min-h-11 border border-border px-5 text-sm">Next example</button>
        </div>

        <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
          {shown && pick ? `Recorded answers shown. Reader decision: ${verdictLabel[pick]}. Expected answer: ${verdictLabel[c.reference]}. Recorded original and trained model results are now shown.` : ""}
        </div>

        {shown && pick ? (
          <div id="review-results" className="mt-6 border-t border-foreground pt-5" aria-label="Recorded review results">
            <div className="mb-5">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Reader decision</h4>
              <VerdictTag v={pick} reference={c.reference} />
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              <ModelResult title="Original model" modelName="Base · NVIDIA untuned model" verdict={c.baseVerdict} reference={c.reference} country={c.country} />
              <ModelResult title="Trained on examples" modelName="SFT · supervised fine-tune" verdict={c.answers.sft.verdict} reference={c.reference} answer={c.answers.sft} country={c.country} />
              <ModelResult title="Trained with White Circle" modelName="RL B · reinforcement learning with White Circle" verdict={c.answers.b.verdict} reference={c.reference} answer={c.answers.b} country={c.country} />
              <div className="min-w-0 border-t-4 border-foreground pt-3">
                <h4 className="font-serif text-xl">Expected answer</h4>
                <p className="mb-3 text-xs text-muted-foreground">Accepted research label and issue</p>
                <p className="font-semibold">{verdictLabel[c.reference]}</p>
                <p className="mt-2 text-sm leading-relaxed">{c.issue}</p>
              </div>
            </div>
          </div>
        ) : (
          <p id="review-results" className="mt-4 text-sm text-muted-foreground">Recorded answers appear after a reader selects a decision.</p>
        )}
      </div>
      <p className="bg-secondary px-4 py-3 text-xs leading-relaxed">Four examples chosen after testing. You see a summary. The models read the full case. Answers were saved earlier.</p>
    </div>
  );
}
