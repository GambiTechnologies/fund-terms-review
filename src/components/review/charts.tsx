import { useState } from "react";
import { seedCounts } from "@/lib/review-data";

function Bar({ label, value, max, tone }: { label: string; value: number; max: number; tone: "b" | "risk" | "muted" }) {
  const cls = tone === "b" ? "bg-primary" : tone === "risk" ? "bg-destructive" : "bg-chart-3";
  return (
    <div className="grid grid-cols-[4.5rem_minmax(0,1fr)_5.5rem] items-center gap-2 text-sm">
      <span>{label}</span>
      <span className="h-4 bg-secondary" aria-hidden="true"><span className={`block h-full ${cls}`} style={{ width: `${(value / max) * 100}%` }} /></span>
      <span className="tabular-nums">{value} / {max}</span>
    </div>
  );
}

export function TradeoffChart() {
  return (
    <figure className="grid gap-6 md:grid-cols-2" aria-labelledby="tradeoff-cap">
      <div className="border-t-4 border-primary pt-3">
        <h3 className="font-serif text-2xl">+60 correct approvals</h3>
        <p className="mb-3 text-sm text-muted-foreground">Clean responses correctly cleared, of 300</p>
        <Bar label="SFT" value={86} max={300} tone="muted" />
        <Bar label="RL B" value={146} max={300} tone="b" />
      </div>
      <div className="border-t-4 border-destructive pt-3">
        <h3 className="font-serif text-2xl text-destructive">+93 false approvals</h3>
        <p className="mb-3 text-sm text-muted-foreground">Responses needing action wrongly cleared, of 600</p>
        <Bar label="SFT" value={115} max={600} tone="muted" />
        <Bar label="RL B" value={208} max={600} tone="risk" />
      </div>
      <figcaption id="tradeoff-cap" className="text-sm md:col-span-2">
        Strict out-of-time test: 300 cases × 3 decoding seeds = 900 reviews. Bars share each panel’s denominator.
      </figcaption>
    </figure>
  );
}

const models = ["Base", "SFT", "RL A", "RL B"] as const;

export function SeedExplorer() {
  const [seed, setSeed] = useState<0 | 1 | 2>(0);
  const row = seedCounts[seed];
  return (
    <div>
      <div role="radiogroup" aria-label="Recorded test seed" className="flex gap-2">
        {([0, 1, 2] as const).map((s) => (
          <button key={s} role="radio" aria-checked={seed === s} onClick={() => setSeed(s)}
            className={`min-h-11 min-w-20 border px-3 text-sm ${seed === s ? "border-foreground bg-foreground text-background" : "border-border"}`}>Seed {s}</button>
        ))}
      </div>
      <table className="mt-4 w-full text-sm">
        <caption className="sr-only">Seed {seed}: correct verdicts out of 300 and false approvals out of 200</caption>
        <thead><tr className="border-b border-foreground text-left"><th className="py-2">Model</th><th>Correct verdicts / 300</th><th>False approvals / 200</th></tr></thead>
        <tbody>
          {models.map((m) => (
            <tr key={m} className={`border-b border-border ${m === "RL B" ? "font-semibold" : ""}`}>
              <th scope="row" className="py-2 text-left font-normal">{m}</th>
              <td className="pr-3"><div className="flex items-center gap-2"><span className="w-8 tabular-nums">{row[m][0]}</span><span aria-hidden="true" className="h-2 bg-primary" style={{ width: `${(row[m][0] / 300) * 8}rem` }} /></div></td>
              <td><div className="flex items-center gap-2"><span className="w-8 tabular-nums">{row[m][1]}</span><span aria-hidden="true" className="h-2 bg-destructive" style={{ width: `${(row[m][1] / 200) * 8}rem` }} /></div></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
