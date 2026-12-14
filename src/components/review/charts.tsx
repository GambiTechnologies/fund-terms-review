import { useState } from "react";
import { combinedCounts, models, seedCounts, tradeoff, type Seed } from "@/lib/review-data";

function Bar({ label, value, max, tone }: { label: string; value: number; max: number; tone: "b" | "risk" | "muted" }) {
  const cls = tone === "b" ? "bg-primary" : tone === "risk" ? "bg-destructive" : "bg-chart-3";
  return (
    <div className="grid grid-cols-[3.5rem_minmax(0,1fr)_4.75rem] items-center gap-2 text-sm">
      <span>{label}</span>
      <span className="h-4 bg-secondary" aria-hidden="true"><span className={`block h-full ${cls}`} style={{ width: `${(value / max) * 100}%` }} /></span>
      <span className="text-right tabular-nums">{value} / {max}</span>
    </div>
  );
}

export function TradeoffChart() {
  return (
    <figure className="grid gap-6 md:grid-cols-2" aria-labelledby="tradeoff-cap">
      <div className="border-t-4 border-primary pt-3">
        <h3 className="font-serif text-2xl">60 more correct approvals</h3>
        <p className="mb-3 text-sm text-muted-foreground">Clean responses correctly cleared, of {tradeoff.cleanResponses}</p>
        <div className="space-y-2">
          <Bar label="SFT" value={tradeoff.sftCorrectApprovals} max={tradeoff.cleanResponses} tone="muted" />
          <Bar label="RL B" value={tradeoff.bCorrectApprovals} max={tradeoff.cleanResponses} tone="b" />
        </div>
      </div>
      <div className="border-t-4 border-destructive pt-3">
        <h3 className="font-serif text-2xl text-destructive">93 more false approvals</h3>
        <p className="mb-3 text-sm text-muted-foreground">Responses needing action wrongly cleared, of {tradeoff.responsesNeedingAction}</p>
        <div className="space-y-2">
          <Bar label="SFT" value={tradeoff.sftFalseApprovals} max={tradeoff.responsesNeedingAction} tone="muted" />
          <Bar label="RL B" value={tradeoff.bFalseApprovals} max={tradeoff.responsesNeedingAction} tone="risk" />
        </div>
      </div>
      <figcaption id="tradeoff-cap" className="text-sm md:col-span-2">
        Strict out-of-time test: 300 cases × 3 decoding seeds = 900 reviews. Each panel uses its own stated denominator; the bars compare RL B with SFT.
      </figcaption>
    </figure>
  );
}

type SeedSelection = "all" | Seed;

export function SeedExplorer() {
  const [seed, setSeed] = useState<SeedSelection>("all");
  const row = seed === "all" ? combinedCounts : seedCounts[seed];
  const verdictTotal = seed === "all" ? 900 : 300;
  const falseApprovalTotal = seed === "all" ? 600 : 200;
  const label = seed === "all" ? "all three strict-test seeds combined" : `strict-test seed ${seed}`;

  return (
    <div>
      <div role="group" aria-label="Show recorded strict-test results by seed" className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={seed === "all"} onClick={() => setSeed("all")} className={`min-h-11 border px-3 text-sm ${seed === "all" ? "border-foreground bg-foreground text-background" : "border-border"}`}>All seeds combined</button>
        {([0, 1, 2] as const).map((s) => (
          <button key={s} type="button" aria-pressed={seed === s} onClick={() => setSeed(s)} className={`min-h-11 min-w-20 border px-3 text-sm ${seed === s ? "border-foreground bg-foreground text-background" : "border-border"}`}>Seed {s}</button>
        ))}
      </div>
      <table className="mt-4 w-full table-fixed text-xs sm:text-sm">
        <caption className="mb-2 text-left text-sm">Recorded results for {label}. These controls do not change the seed-0 demo above.</caption>
        <thead>
          <tr className="border-b border-foreground text-left">
            <th scope="col" className="w-[20%] py-2 pr-2 align-bottom">Model</th>
            <th scope="col" className="w-[40%] px-1 py-2 align-bottom">Correct verdicts / {verdictTotal}</th>
            <th scope="col" className="w-[40%] py-2 pl-2 align-bottom">False approvals / {falseApprovalTotal}</th>
          </tr>
        </thead>
        <tbody>
          {models.map((m) => (
            <tr key={m} className={`border-b border-border ${m === "RL B" ? "font-semibold" : ""}`}>
              <th scope="row" className="py-3 pr-2 text-left font-normal">{m}</th>
              <td className="px-1 py-3">
                <span className="tabular-nums">{row[m][0]}</span>
                <span className="mt-1 block h-2 w-full max-w-32 bg-secondary" aria-hidden="true"><span className="block h-full bg-primary" style={{ width: `${(row[m][0] / verdictTotal) * 100}%` }} /></span>
              </td>
              <td className="py-3 pl-2">
                <span className="tabular-nums">{row[m][1]}</span>
                <span className="mt-1 block h-2 w-full max-w-32 bg-secondary" aria-hidden="true"><span className="block h-full bg-destructive" style={{ width: `${(row[m][1] / falseApprovalTotal) * 100}%` }} /></span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
