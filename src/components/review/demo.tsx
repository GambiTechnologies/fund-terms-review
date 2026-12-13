import { useState } from "react";
import { cases, isFalseApproval, verdictLabel, type RecordedAnswer, type Verdict } from "@/lib/review-data";

const choices: Verdict[] = ["approvable", "not_approvable", "insufficient_information"];

function VerdictTag({ v, reference }: { v: Verdict; reference: Verdict }) {
  const ok = v === reference;
  const falseOk = isFalseApproval(v, reference);
  return (
    <span className={`inline-block border px-2 py-0.5 text-sm font-semibold ${falseOk ? "border-destructive bg-risk-soft text-destructive" : ok ? "border-primary text-primary" : "border-foreground/40 text-foreground"}`}>
      {verdictLabel[v]} · {falseOk ? "False approval" : ok ? "Matches label" : "Differs from label"}
    </span>
  );
}

function RecordedReason({ answer, country }: { answer: RecordedAnswer; country: "US" | "BR" }) {
  if (answer.reason === "No findings returned.") {
    return (
      <p className="mt-2 border-l-2 border-border pl-3 text-sm leading-relaxed">
        <strong>Empty-list metadata:</strong> “No findings returned.” This is not a recorded explanation, so the model’s reasoning cannot be inferred.
      </p>
    );
  }
  return (
    <div className="mt-2">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Recorded first explanation or question</p>
      <p lang={country === "BR" ? "pt-BR" : "en"} className="mt-1 text-sm leading-relaxed">“{answer.reason}”</p>
      {answer.reasonGloss ? (
        <p className="mt-2 border-l-2 border-primary pl-3 text-sm leading-relaxed">
          <strong>English summary of the Portuguese reason</strong> (editorial gloss, not another model output): {answer.reasonGloss}
        </p>
      ) : null}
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

  return (
    <div className="border-y-2 border-foreground">
      <div role="group" aria-label="Choose a recorded case" className="grid grid-cols-2 border-b border-border lg:grid-cols-4">
        {cases.map((k, i) => (
          <button
            key={k.id}
            type="button"
            aria-pressed={i === idx}
            onClick={() => select(i)}
            className={`min-h-14 border-r border-border p-3 text-left text-sm last:border-r-0 ${i === idx ? "bg-card font-semibold" : "hover:bg-secondary"}`}
          >
            <span className="block text-xs tracking-widest text-muted-foreground">CASE {i + 1} · {k.country}</span>
            <span className="font-serif text-base">{k.title}</span>
          </button>
        ))}
      </div>
      <div className="grid gap-6 bg-card p-4 md:grid-cols-2 md:p-6">
        <div>
          <h3 className="font-serif text-xl">{c.title}</h3>
          <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{c.context}</p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {c.country === "BR" ? "Condensed Portuguese clause · not the full prompt" : "Condensed clause paraphrase · not the full prompt"}
          </p>
          <blockquote lang={c.country === "BR" ? "pt-BR" : "en"} className="mt-2 whitespace-pre-line border-l-4 border-primary pl-4 font-serif text-xl leading-snug md:text-2xl">
            {c.clause}
          </blockquote>
          {c.clauseGloss ? (
            <p className="mt-3 border-l-2 border-primary pl-3 text-sm leading-relaxed">
              <strong>English summary of the Portuguese clause</strong> (editorial summary, not model output): {c.clauseGloss}
            </p>
          ) : null}
          {c.country === "US" ? <p className="mt-3 text-xs text-muted-foreground">The two US examples are condensed from the same source filing.</p> : null}
          <fieldset className="mt-5">
            <legend className="text-sm font-semibold">Your call as reviewer</legend>
            <div className="mt-2 grid gap-2">
              {choices.map((v) => (
                <label key={v} className={`flex min-h-12 cursor-pointer items-center gap-2 border p-2 text-sm has-focus-visible:outline-2 has-focus-visible:outline-ring ${pick === v ? "border-foreground bg-secondary font-semibold" : "border-border"}`}>
                  <input type="radio" name="call" value={v} checked={pick === v} onChange={() => { setPick(v); setShown(false); }} className="accent-primary" />
                  {verdictLabel[v]}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => setShown(true)} disabled={!pick} aria-controls="review-results" className="min-h-11 bg-foreground px-5 text-sm font-semibold text-background disabled:opacity-40">Reveal recorded results</button>
            <button type="button" onClick={() => { setPick(null); setShown(false); }} className="min-h-11 border border-foreground px-5 text-sm">Retry</button>
            <button type="button" onClick={() => select((idx + 1) % cases.length)} className="min-h-11 border border-border px-5 text-sm">Next case</button>
          </div>
        </div>
        <div>
          <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
            {shown && pick ? `Results revealed. Your call: ${verdictLabel[pick]}. Accepted research label: ${verdictLabel[c.reference]}. Recorded Base, SFT and RL B results are now shown.` : ""}
          </div>
          {shown && pick ? (
            <div id="review-results" className="space-y-4" aria-label="Recorded review results">
              <div><h4 className="text-xs uppercase tracking-widest text-muted-foreground">Your call</h4><VerdictTag v={pick} reference={c.reference} /></div>
              <div className="border-t border-border pt-3">
                <h4 className="text-xs uppercase tracking-widest text-muted-foreground">Accepted research label and issue</h4>
                <p className="font-semibold">{verdictLabel[c.reference]}</p>
                <p className="text-sm">{c.issue}</p>
              </div>
              <div className={`border-t pt-3 ${isFalseApproval(c.baseVerdict, c.reference) ? "border-destructive" : "border-border"}`}>
                <h4 className="text-xs uppercase tracking-widest text-muted-foreground">Base · NVIDIA untuned model</h4>
                <VerdictTag v={c.baseVerdict} reference={c.reference} />
                <p className="mt-2 text-sm text-muted-foreground">Actual recorded Base verdict only; no Base explanation is supplied.</p>
              </div>
              {([["sft", "SFT · supervised fine-tune"], ["b", "RL B · RL with White Circle"]] as const).map(([k, name]) => (
                <div key={k} className={`border-t pt-3 ${isFalseApproval(c.answers[k].verdict, c.reference) ? "border-destructive" : "border-border"}`}>
                  <h4 className={`text-xs uppercase tracking-widest ${k === "b" ? "text-primary" : "text-muted-foreground"}`}>{name}</h4>
                  <VerdictTag v={c.answers[k].verdict} reference={c.reference} />
                  <RecordedReason answer={c.answers[k]} country={c.country} />
                </div>
              ))}
            </div>
          ) : (
            <p id="review-results" className="text-sm text-muted-foreground">Read the clause and make your choice. The reference, Base verdict, SFT verdict and RL B verdict appear only after you reveal the recorded results.</p>
          )}
        </div>
      </div>
      <p className="bg-secondary px-4 py-3 text-xs leading-relaxed">
        <strong>Recorded BF16 responses · seed 0 only · no live inference.</strong> These four examples were selected after scoring the strict test. The models saw full cases and longer prompts; this replay shows condensed clauses and recorded first explanations or questions where available. Human review is required for every clearance.
      </p>
    </div>
  );
}
