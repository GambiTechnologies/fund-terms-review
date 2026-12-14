import { useState } from "react";
import { whiteCircleExamples } from "@/lib/review-data";

function Score({ label, value, applies }: { label: string; value: string; applies: boolean }) {
  return (
    <div className={`border p-3 ${applies ? "border-primary bg-secondary" : "border-border"}`}>
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 font-serif text-3xl tabular-nums">{value}</p>
      <p
        className={`mt-1 text-xs font-semibold ${applies ? "text-primary" : "text-muted-foreground"}`}
      >
        {applies ? "Applies now" : "Saved for comparison"}
      </p>
    </div>
  );
}

export function WhiteCircleReplay() {
  const [idx, setIdx] = useState(0);
  const [on, setOn] = useState(true);
  const example = whiteCircleExamples[idx]!;

  return (
    <div className="mt-6 border-y-2 border-foreground">
      <div
        role="group"
        aria-label="Saved training examples"
        className="grid border-b border-border sm:grid-cols-3"
      >
        {whiteCircleExamples.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={i === idx}
            onClick={() => setIdx(i)}
            className={`min-h-14 border-b border-border p-3 text-left last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0 ${i === idx ? "bg-card font-semibold" : "hover:bg-secondary"}`}
          >
            <span className="block font-serif text-lg">{item.title}</span>
            <span className="text-xs text-muted-foreground">{item.country}</span>
          </button>
        ))}
      </div>

      <div className="bg-card p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <div>
            <p className="text-sm font-semibold">Saved training scores · out of 1</p>
            <p className="mt-1 text-xs text-muted-foreground">
              The switch replays the recorded scores.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={on}
            onClick={() => setOn((value) => !value)}
            className="flex min-h-11 min-w-40 items-center justify-between gap-4 border border-foreground px-4 text-sm font-semibold"
          >
            <span>White Circle</span>
            <span className={on ? "text-primary" : "text-muted-foreground"}>
              {on ? "On" : "Off"}
            </span>
          </button>
        </div>

        <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
          {`${example.title}. White Circle ${on ? "on" : "off"}. Saved scores: off ${example.off}, on ${example.on}.`}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h3 className="font-serif text-2xl">{example.title}</h3>
            <p className="mt-2 text-sm leading-relaxed">{example.summary}</p>
            <p className="mt-3 border-l-2 border-primary pl-3 text-sm leading-relaxed">
              <strong>Why the score changed:</strong> {example.explanation}
            </p>
          </div>

          {example.alternative ? (
            <div>
              <table
                className="w-full table-fixed text-sm"
                aria-label="Saved scores for two answers to Unrelated facts"
              >
                <caption className="mb-2 text-left text-xs text-muted-foreground">
                  The more useful answer wins the tie.
                </caption>
                <thead>
                  <tr className="border-y border-foreground">
                    <th scope="col" className="w-[52%] py-2 pr-2 text-left">
                      Answer
                    </th>
                    <th scope="col" className={`px-1 py-2 text-right ${!on ? "bg-secondary" : ""}`}>
                      Off
                    </th>
                    <th
                      scope="col"
                      className={`py-2 pl-1 text-right ${on ? "bg-secondary text-primary" : ""}`}
                    >
                      On
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border">
                    <th scope="row" className="py-3 pr-2 text-left align-top font-normal">
                      Included an unsupported conflict
                    </th>
                    <td
                      className={`px-1 py-3 text-right tabular-nums ${!on ? "bg-secondary font-semibold" : ""}`}
                    >
                      {example.off}
                    </td>
                    <td
                      className={`py-3 pl-1 text-right tabular-nums ${on ? "bg-secondary font-semibold text-primary" : ""}`}
                    >
                      {example.on}
                    </td>
                  </tr>
                  <tr className="border-b border-border">
                    <th scope="row" className="py-3 pr-2 text-left align-top font-normal">
                      Asked for the dates
                    </th>
                    <td
                      className={`px-1 py-3 text-right tabular-nums ${!on ? "bg-secondary font-semibold" : ""}`}
                    >
                      {example.alternative.off}
                    </td>
                    <td
                      className={`py-3 pl-1 text-right tabular-nums ${on ? "bg-secondary font-semibold text-primary" : ""}`}
                    >
                      {example.alternative.on}
                    </td>
                  </tr>
                </tbody>
              </table>
              <p className="mt-3 text-sm leading-relaxed">
                With White Circle on, asking for the dates keeps the higher score. The unsupported
                conflict loses credit.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 self-start">
              <Score label="White Circle off" value={example.off} applies={!on} />
              <Score label="White Circle on" value={example.on} applies={on} />
            </div>
          )}
        </div>
      </div>
      <p className="bg-secondary px-4 py-3 text-xs leading-relaxed">
        White Circle checked training answers only. It did not label or answer the held-out cases
        below.
      </p>
    </div>
  );
}
