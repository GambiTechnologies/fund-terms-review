import { useState } from "react";
import { cases, isFalseApproval, verdictLabel, type Verdict } from "@/lib/review-data";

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

export function Demo() {
  const [idx, setIdx] = useState(0);
  const [pick, setPick] = useState<Verdict | null>(null);
  const [shown, setShown] = useState(false);
  const c = cases[idx]!;

  const select = (i: number) => { setIdx(i); setPick(null); setShown(false); };

  return (
    <div className="border-y-2 border-foreground">
      <div role="tablist" aria-label="Choose a case" className="grid grid-cols-2 border-b border-border lg:grid-cols-4">
        {cases.map((k, i) => (
          <button key={k.id} role="tab" aria-selected={i === idx} onClick={() => select(i)}
            className={`min-h-14 border-r border-border p-3 text-left text-sm last:border-r-0 focus-visible:outline-2 focus-visible:outline-ring ${i === idx ? "bg-card font-semibold" : "hover:bg-secondary"}`}>
            <span className="block text-xs tracking-widest text-muted-foreground">CASE {i + 1} · {k.country}</span>
            <span className="font-serif text-base">{k.title}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" className="grid gap-6 bg-card p-4 md:grid-cols-2 md:p-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">{c.context}</p>
          <blockquote lang={c.country === "BR" ? "pt-BR" : "en"} className="mt-3 whitespace-pre-line border-l-4 border-primary pl-4 font-serif text-xl leading-snug md:text-2xl">
            {c.clause}
          </blockquote>
          <fieldset className="mt-5">
            <legend className="text-sm font-semibold">Your call as reviewer</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {choices.map((v) => (
                <label key={v} className={`flex min-h-12 cursor-pointer items-center gap-2 border p-2 text-sm has-focus-visible:outline-2 has-focus-visible:outline-ring ${pick === v ? "border-foreground bg-secondary font-semibold" : "border-border"}`}>
                  <input type="radio" name="call" value={v} checked={pick === v} onChange={() => { setPick(v); setShown(false); }} className="accent-primary" />
                  {verdictLabel[v]}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={() => setShown(true)} disabled={!pick} className="min-h-11 bg-foreground px-5 text-sm font-semibold text-background disabled:opacity-40">Reveal</button>
            <button onClick={() => { setPick(null); setShown(false); }} className="min-h-11 border border-foreground px-5 text-sm">Retry</button>
            <button onClick={() => select((idx + 1) % cases.length)} className="min-h-11 border border-border px-5 text-sm">Next case →</button>
          </div>
        </div>
        <div aria-live="polite">
          {shown && pick ? (
            <div className="space-y-4">
              <div><h4 className="text-xs uppercase tracking-widest text-muted-foreground">Your call</h4><VerdictTag v={pick} reference={c.reference} /></div>
              <div className="border-t border-border pt-3">
                <h4 className="text-xs uppercase tracking-widest text-muted-foreground">Accepted research label</h4>
                <p className="font-semibold">{verdictLabel[c.reference]}</p>
                <p className="text-sm">{c.issue}</p>
              </div>
              {([["b", "RL B (with White Circle)"], ["sft", "SFT (starting model)"]] as const).map(([k, name]) => (
                <div key={k} className={`border-t pt-3 ${isFalseApproval(c.answers[k].verdict, c.reference) ? "border-destructive" : "border-border"}`}>
                  <h4 className={`text-xs uppercase tracking-widest ${k === "b" ? "text-primary" : "text-muted-foreground"}`}>{name}</h4>
                  <VerdictTag v={c.answers[k].verdict} reference={c.reference} />
                  <p lang={c.country === "BR" && c.answers[k].reason !== "No findings returned." ? "pt-BR" : "en"} className="mt-2 text-sm leading-relaxed">“{c.answers[k].reason}”</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Read the clause, choose an action, then reveal the label and both models’ recorded verdicts.</p>
          )}
        </div>
      </div>
      <p className="bg-secondary px-4 py-2 text-xs leading-relaxed">
        <strong>Recorded BF16 responses · seed 0 · no live inference.</strong> These four examples were chosen after scoring and are condensed; the full prompts were longer. Human review is required for every clearance.
      </p>
    </div>
  );
}
