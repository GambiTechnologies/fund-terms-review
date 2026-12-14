import { useRef, useState, type KeyboardEvent } from "react";
import { cases, demoCaseIds, isFalseApproval, verdictLabel, type RecordedAnswer, type Verdict } from "@/lib/review-data";

const demoCases = demoCaseIds.map((id) => {
  const reviewCase = cases.find((item) => item.id === id);
  if (!reviewCase) throw new Error(`Missing recorded demo case: ${id}`);
  return reviewCase;
});

const choices: { value: Verdict; label: string; hint: string }[] = [
  { value: "approvable", label: "Let it proceed", hint: "The wording is consistent" },
  { value: "not_approvable", label: "Request an edit", hint: "A term is wrong or conflicts with another" },
  { value: "insufficient_information", label: "Ask for a fact", hint: "Something needed to decide is missing" },
];

function VerdictTag({ verdict, reference }: { verdict: Verdict; reference: Verdict }) {
  const matches = verdict === reference;
  const missed = isFalseApproval(verdict, reference);
  return (
    <span className={`inline-block border px-2 py-1 text-sm font-semibold ${missed ? "border-destructive bg-risk-soft text-destructive" : matches ? "border-primary text-primary" : "border-foreground/40"}`}>
      {verdictLabel[verdict]} · {missed ? "Missed a problem" : matches ? "Matches expected decision" : "Different action"}
    </span>
  );
}

function RecordedReason({ title, answer, country }: { title: string; answer?: RecordedAnswer; country: "US" | "BR" }) {
  return (
    <div className="border-t border-border py-4">
      <h5 className="font-semibold">{title}</h5>
      {!answer ? (
        <p className="mt-2 text-sm text-muted-foreground">Recorded Base verdict only; no Base explanation is supplied.</p>
      ) : answer.reason === "No findings returned." ? (
        <p className="mt-2 border-l-2 border-border pl-3 text-sm leading-relaxed">
          <strong>Empty-list metadata:</strong> “No findings returned.” This is not a recorded explanation, so the model’s reasoning cannot be inferred.
        </p>
      ) : (
        <div className="mt-2">
          <p className="text-xs font-semibold text-muted-foreground">Recorded first explanation or question</p>
          <p lang={country === "BR" ? "pt-BR" : "en"} className="mt-1 text-sm leading-relaxed">“{answer.reason}”</p>
          {answer.reasonGloss ? (
            <p className="mt-2 border-l-2 border-primary pl-3 text-sm leading-relaxed">
              <strong>English summary of the Portuguese reason</strong> (editorial gloss, not another model output): {answer.reasonGloss}
            </p>
          ) : null}
        </div>
      )}
    </div>
  );
}

export function Demo() {
  const [index, setIndex] = useState(0);
  const [pick, setPick] = useState<Verdict | null>(null);
  const questionRef = useRef<HTMLHeadingElement>(null);
  const reviewCase = demoCases[index]!;

  const focusQuestion = () => requestAnimationFrame(() => questionRef.current?.focus());

  const selectCase = (nextIndex: number) => {
    setIndex(nextIndex);
    setPick(null);
    focusQuestion();
  };

  const reset = () => {
    setPick(null);
    focusQuestion();
  };

  const navigateChoices = (event: KeyboardEvent<HTMLButtonElement>, choiceIndex: number) => {
    let nextIndex: number | undefined;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (choiceIndex + 1) % choices.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (choiceIndex - 1 + choices.length) % choices.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = choices.length - 1;
    if (nextIndex === undefined) return;

    event.preventDefault();
    setPick(choices[nextIndex]!.value);
    event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("[role='radio']")[nextIndex]?.focus();
  };

  return (
    <div className="border-y-2 border-foreground">
      <div className="bg-card p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Example {index + 1} of {demoCases.length} · {reviewCase.country === "BR" ? "Brazil" : "United States"}
        </p>
        <h3 className="mt-2 font-serif text-2xl">{reviewCase.title}</h3>
        <p className="mt-4 max-w-[65ch] font-serif text-xl leading-relaxed">{reviewCase.prompt}</p>
        {reviewCase.country === "BR" ? (
          <details className="mt-4 max-w-[65ch] border-y border-border">
            <summary className="min-h-11 cursor-pointer py-2 text-sm font-semibold">Original language</summary>
            <blockquote lang="pt-BR" className="whitespace-pre-line pb-4 font-serif text-lg leading-relaxed">{reviewCase.clause}</blockquote>
          </details>
        ) : null}

        <h4 id="sample-question" ref={questionRef} tabIndex={-1} className="mt-6 font-serif text-xl">What should the reviewer do next?</h4>
        <div role="radiogroup" aria-labelledby="sample-question" className="mt-3 grid gap-2 md:grid-cols-3">
          {choices.map((choice, choiceIndex) => (
            <button
              key={choice.value}
              type="button"
              role="radio"
              aria-checked={pick === choice.value}
              tabIndex={pick === choice.value || (pick === null && choiceIndex === 0) ? 0 : -1}
              onClick={() => setPick(choice.value)}
              onKeyDown={(event) => navigateChoices(event, choiceIndex)}
              className={`min-h-16 border p-3 text-left ${pick === choice.value ? "border-foreground bg-secondary" : "border-border"}`}
            >
              <span className="flex items-center gap-2 font-semibold">
                <span aria-hidden="true" className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-primary">
                  {pick === choice.value ? <span className="h-2 w-2 rounded-full bg-primary" /> : null}
                </span>
                {choice.label}
              </span>
              <span className="mt-1 block pl-6 text-xs text-muted-foreground">{choice.hint}</span>
            </button>
          ))}
        </div>

        <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
          {pick ? `Your choice: ${verdictLabel[pick]}. Expected decision: ${verdictLabel[reviewCase.reference]}. Recorded model answers are shown.` : ""}
        </div>

        {pick ? (
          <div id="review-results" className="mt-6 border-t border-foreground pt-5" aria-label="Decision and recorded model answers">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <h5 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Your choice</h5>
                <div className="mt-2"><VerdictTag verdict={pick} reference={reviewCase.reference} /></div>
              </div>
              <div>
                <h5 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Expected decision</h5>
                <p className="mt-2 font-semibold">{verdictLabel[reviewCase.reference]}</p>
              </div>
            </div>
            <p className="mt-4 max-w-[65ch] text-sm leading-relaxed">{reviewCase.explanation}</p>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[38rem] border-collapse text-sm">
                <caption className="mb-2 text-left font-serif text-xl">Recorded model answers</caption>
                <thead>
                  <tr className="border-y border-foreground">
                    <th scope="col" className="w-[24%] px-2 py-2 text-left">Model</th>
                    <th scope="col" className="px-2 py-2 text-left">Recorded verdict</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border">
                    <th scope="row" className="px-2 py-3 text-left font-normal"><strong>Base</strong><span className="block text-xs text-muted-foreground">Original model</span></th>
                    <td className="px-2 py-3"><VerdictTag verdict={reviewCase.baseVerdict} reference={reviewCase.reference} /></td>
                  </tr>
                  <tr className="border-b border-border">
                    <th scope="row" className="px-2 py-3 text-left font-normal"><strong>SFT</strong><span className="block text-xs text-muted-foreground">Trained on examples</span></th>
                    <td className="px-2 py-3"><VerdictTag verdict={reviewCase.answers.sft.verdict} reference={reviewCase.reference} /></td>
                  </tr>
                  <tr className="border-b border-border">
                    <th scope="row" className="px-2 py-3 text-left font-normal"><strong>RL B</strong><span className="block text-xs text-muted-foreground">Further training with White Circle</span></th>
                    <td className="px-2 py-3"><VerdictTag verdict={reviewCase.answers.b.verdict} reference={reviewCase.reference} /></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <details className="mt-4 border-b border-border">
              <summary className="min-h-12 cursor-pointer py-3 font-semibold">Recorded reasons and questions</summary>
              <div className="pb-3">
                <RecordedReason title="Base" country={reviewCase.country} />
                <RecordedReason title="SFT" answer={reviewCase.answers.sft} country={reviewCase.country} />
                <RecordedReason title="RL B" answer={reviewCase.answers.b} country={reviewCase.country} />
              </div>
            </details>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <button type="button" onClick={() => selectCase(index === demoCases.length - 1 ? 0 : index + 1)} className="min-h-11 bg-foreground px-5 text-sm font-semibold text-background">
                {index === demoCases.length - 1 ? "Start over" : "Next example"}
              </button>
              <button type="button" onClick={reset} className="min-h-11 text-sm font-semibold text-primary underline">Try again</button>
            </div>
          </div>
        ) : null}
      </div>
      <p className="bg-secondary px-4 py-3 text-xs leading-relaxed">These four seed-0 examples were selected after evaluation. They are not training examples. The models read the full cases; these answers were recorded earlier.</p>
    </div>
  );
}
