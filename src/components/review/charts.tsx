import { useState } from "react";
import { combinedCounts, models, seedCounts, type Seed } from "@/lib/review-data";

type SeedSelection = "all" | Seed;

export function SeedExplorer() {
  const [seed, setSeed] = useState<SeedSelection>("all");
  const row = seed === "all" ? combinedCounts : seedCounts[seed];
  const verdictTotal = seed === "all" ? 900 : 300;
  const falseApprovalTotal = seed === "all" ? 600 : 200;
  const label =
    seed === "all" ? "all three strict-test seeds combined" : `strict-test seed ${seed}`;

  return (
    <div>
      <div
        role="group"
        aria-label="Show recorded strict-test results by seed"
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          aria-pressed={seed === "all"}
          onClick={() => setSeed("all")}
          className={`min-h-11 border px-3 text-sm ${seed === "all" ? "border-foreground bg-foreground text-background" : "border-border"}`}
        >
          All seeds combined
        </button>
        {([0, 1, 2] as const).map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={seed === s}
            onClick={() => setSeed(s)}
            className={`min-h-11 min-w-20 border px-3 text-sm ${seed === s ? "border-foreground bg-foreground text-background" : "border-border"}`}
          >
            Seed {s}
          </button>
        ))}
      </div>
      <table className="mt-4 w-full table-fixed text-xs sm:text-sm">
        <caption className="mb-2 text-left text-sm">
          Recorded results for {label}. These controls do not change the seed-0 demo above.
        </caption>
        <thead>
          <tr className="border-b border-foreground text-left">
            <th scope="col" className="w-[20%] py-2 pr-2 align-bottom">
              Model
            </th>
            <th scope="col" className="w-[40%] px-1 py-2 align-bottom">
              Correct verdicts / {verdictTotal}
            </th>
            <th scope="col" className="w-[40%] py-2 pl-2 align-bottom">
              False approvals / {falseApprovalTotal}
            </th>
          </tr>
        </thead>
        <tbody>
          {models.map((m) => (
            <tr key={m} className={`border-b border-border ${m === "RL B" ? "font-semibold" : ""}`}>
              <th scope="row" className="py-3 pr-2 text-left font-normal">
                {m}
              </th>
              <td className="px-1 py-3">
                <span className="tabular-nums">{row[m][0]}</span>
                <span className="mt-1 block h-2 w-full max-w-32 bg-secondary" aria-hidden="true">
                  <span
                    className="block h-full bg-primary"
                    style={{ width: `${(row[m][0] / verdictTotal) * 100}%` }}
                  />
                </span>
              </td>
              <td className="py-3 pl-2">
                <span className="tabular-nums">{row[m][1]}</span>
                <span className="mt-1 block h-2 w-full max-w-32 bg-secondary" aria-hidden="true">
                  <span
                    className="block h-full bg-destructive"
                    style={{ width: `${(row[m][1] / falseApprovalTotal) * 100}%` }}
                  />
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
