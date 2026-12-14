import { Link } from "@tanstack/react-router";
import { lossPoints, type EvidenceTable } from "@/lib/sponsor-data";
import { modelAndSourceRows, pinnedDatasets, scoreCommands } from "@/lib/review-data";

export function ArticleLink({ hash, children }: { hash: string; children: React.ReactNode }) {
  return (
    <Link to="/" search={{ metric: "accuracy" }} hash={hash} className="text-primary underline">
      {children}
    </Link>
  );
}

export function SponsorTable({ table }: { table: EvidenceTable }) {
  return (
    <div className="my-6 min-w-0">
      <table className="hidden w-full table-fixed text-sm md:table">
        <caption className="mb-3 text-left text-xs uppercase tracking-wider text-muted-foreground">
          {table.caption}
        </caption>
        <thead>
          <tr className="border-y border-foreground">
            {table.headers.map((header) => (
              <th key={header} scope="col" className="break-words p-3 text-left align-bottom">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i} className="border-b border-border">
              {row.map((cell, j) =>
                j === 0 ? (
                  <th
                    key={j}
                    scope="row"
                    className="break-words p-3 text-left align-top font-normal"
                  >
                    {cell}
                  </th>
                ) : (
                  <td key={j} className="break-words p-3 align-top">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="md:hidden" aria-label={table.caption}>
        <h3 className="mb-3 text-xs uppercase tracking-wider text-muted-foreground">
          {table.caption}
        </h3>
        {table.rows.map((row, i) => (
          <dl key={i} className="space-y-3 border-t border-border py-4">
            {row.map((cell, j) => (
              <div key={j} className="min-w-0">
                <dt className="text-xs font-semibold text-muted-foreground">{table.headers[j]}</dt>
                <dd className="mt-1 break-words text-sm leading-relaxed">{cell}</dd>
              </div>
            ))}
          </dl>
        ))}
      </div>
    </div>
  );
}

export function LossCurve() {
  const x = (step: number) => 45 + ((step - 8) / 21) * 420;
  const y = (loss: number) => 175 - ((loss - 0.54) / 0.18) * 140;
  return (
    <figure className="my-6 max-w-2xl border-y border-border py-5">
      <figcaption className="font-serif text-xl">Supervised validation loss</figcaption>
      <svg
        role="img"
        aria-labelledby="loss-title"
        aria-describedby="loss-desc"
        viewBox="0 0 520 220"
        className="mt-3 w-full text-primary"
      >
        <title id="loss-title">Validation loss at four supervised training steps</title>
        <desc id="loss-desc">
          Step 8: 0.706729; step 16: 0.576024; step 24: 0.557748; step 29: 0.555984. Step 29 was
          selected. Lower loss is better.
        </desc>
        <path d="M45 25V175H480" stroke="currentColor" fill="none" className="text-border" />
        <text x="5" y="40" fontSize="12" fill="currentColor">
          0.72
        </text>
        <text x="5" y="175" fontSize="12" fill="currentColor">
          0.54
        </text>
        <polyline
          points={lossPoints.map((point) => `${x(point.step)},${y(point.loss)}`).join(" ")}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        {lossPoints.map((point) => (
          <g key={point.step}>
            <circle cx={x(point.step)} cy={y(point.loss)} r="4" fill="currentColor" />
            <text x={x(point.step)} y="198" textAnchor="middle" fontSize="12" fill="currentColor">
              {point.step}
            </text>
          </g>
        ))}
        <text x="255" y="217" textAnchor="middle" fontSize="12" fill="currentColor">
          Training step
        </text>
      </svg>
      <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
        {lossPoints.map((point) => (
          <div key={point.step}>
            <dt>Step {point.step}</dt>
            <dd className="tabular-nums">{point.loss.toFixed(6)}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-muted-foreground">Lower is better. We selected step 29.</p>
    </figure>
  );
}

export function ArtifactPins() {
  const checkpoints = scoreCommands
    .split("\n")
    .filter((line) => line.startsWith("score "))
    .map((line) => {
      const [, label, name, revision] = line.split(" ");
      return [label ?? "", name ?? "", revision ?? ""];
    });
  const source = modelAndSourceRows[0][1].split("release ")[1]?.replace(/\.$/, "") ?? "";
  return (
    <section className="my-6" aria-labelledby="pins-heading">
      <h2 id="pins-heading" className="font-serif text-2xl">
        Frozen identifiers and revisions
      </h2>
      <p className="mt-3 text-sm">Private rerun inputs are unlinked and never fetched here.</p>
      <div className="mt-4 space-y-4">
        {pinnedDatasets.map((dataset) => (
          <div key={dataset.name} className="border-t border-border pt-3">
            <h3 className="text-sm font-semibold">{dataset.label}</h3>
            <p className="mt-1 break-all font-mono text-xs leading-relaxed">
              {dataset.name}@{dataset.rev}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">Private</p>
          </div>
        ))}
        {checkpoints.map(([label, name, revision]) => (
          <div key={label} className="border-t border-border pt-3">
            <h3 className="text-sm font-semibold">{label}</h3>
            <p className="mt-1 break-all font-mono text-xs leading-relaxed">
              {name}@{revision}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {label === "base" ? "Upstream Base checkpoint" : "Private"}
            </p>
          </div>
        ))}
        <div className="border-t border-border pt-3">
          <h3 className="text-sm font-semibold">Original source release</h3>
          <p className="mt-1 break-all font-mono text-xs leading-relaxed">{source}</p>
        </div>
      </div>
    </section>
  );
}
