import { Fragment, useState } from "react";
import { getRouteApi, useNavigate } from "@tanstack/react-router";
import {
  countryFundRows,
  models,
  type CountryFundRow,
  type Model,
  type SubgroupModelResult,
} from "@/lib/review-data";

const routeApi = getRouteApi("/");

const metricOptions = [
  ["accuracy", "Accuracy"],
  ["f1", "Finding F1"],
  ["false", "False approvals"],
  ["correct", "Correct decisions"],
] as const;

type Metric = (typeof metricOptions)[number][0];

function formatMetric(result: SubgroupModelResult, row: CountryFundRow, metric: Metric) {
  if (metric === "accuracy")
    return row.decisions === 0 ? "Not available" : `${result.accuracyPct.toFixed(2)}%`;
  if (metric === "f1") return `${result.strictF1Pct.toFixed(2)}%`;
  if (metric === "false")
    return row.needsAction === 0
      ? "Not available"
      : `${result.falseApprovals} / ${row.needsAction}`;
  return row.decisions === 0 ? "Not available" : `${result.correct} / ${row.decisions}`;
}

function ValueCells({ row, metric }: { row: CountryFundRow; metric: Metric }) {
  return models.map((model: Model) => (
    <td key={model} className="px-3 py-3 text-right align-top tabular-nums">
      {formatMetric(row.results[model], row, metric)}
    </td>
  ));
}

function MobileValueGrid({ row, metric }: { row: CountryFundRow; metric: Metric }) {
  return (
    <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-3">
      {models.map((model) => (
        <div key={model}>
          <dt className="text-xs font-semibold text-muted-foreground">{model}</dt>
          <dd className="mt-0.5 text-sm font-semibold tabular-nums">
            {formatMetric(row.results[model], row, metric)}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function MobileResultRow({
  row,
  label,
  countryName,
  level,
  metric,
  expanded,
  onToggle,
}: {
  row: CountryFundRow;
  label: string;
  countryName: string;
  level: 0 | 1 | 2;
  metric: Metric;
  expanded?: boolean;
  onToggle?: () => void;
}) {
  const testId = `mobile-result-${row.country}-${row.filing || row.fundType || "total"}`;
  const padding = level === 0 ? "" : level === 1 ? "pl-5" : "pl-9";
  return (
    <div
      data-testid={testId}
      className={`border-b border-border p-3 ${padding} ${level === 0 ? "bg-card" : level === 1 ? "bg-secondary/60" : ""}`}
    >
      {onToggle ? (
        <button
          type="button"
          aria-expanded={Boolean(expanded)}
          aria-label={
            level === 0
              ? `${expanded ? "Hide" : "Show"} fund categories for ${countryName}`
              : `${expanded ? "Hide" : "Show"} filings for ${label} in ${countryName}`
          }
          onClick={onToggle}
          className="min-h-11 w-full text-left"
        >
          <span className="flex items-center gap-2 font-semibold">
            <span aria-hidden="true" className="w-4">
              {expanded ? "−" : "+"}
            </span>
            {label}
          </span>
          <span className="mt-1 block pl-6 text-xs text-muted-foreground">Cases: {row.cases}</span>
        </button>
      ) : (
        <div>
          <p className="font-semibold">
            {label}
            {row.family ? (
              <span className="ml-2 text-xs font-normal text-muted-foreground">
                Family {row.family}
              </span>
            ) : null}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">Cases: {row.cases}</p>
        </div>
      )}
      <MobileValueGrid row={row} metric={metric} />
    </div>
  );
}

export function CountryResults() {
  const search = routeApi.useSearch();
  const navigate = useNavigate({ from: "/" });
  const metric = metricOptions.some(([value]) => value === search.metric)
    ? (search.metric as Metric)
    : "accuracy";
  const [openCountries, setOpenCountries] = useState<Record<string, boolean>>({});
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({});
  const metricLabel = metricOptions.find(([value]) => value === metric)?.[1] ?? "Accuracy";

  const toggleCountry = (country: string) => {
    setOpenCountries((current) => ({ ...current, [country]: !current[country] }));
  };

  const toggleCategory = (key: string) => {
    setOpenCategories((current) => ({ ...current, [key]: !current[key] }));
  };

  return (
    <div className="min-w-0">
      <div
        role="group"
        aria-label="Choose a result measure"
        className="mb-5 flex flex-wrap border border-foreground"
      >
        {metricOptions.map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={metric === value}
            onClick={() =>
              void navigate({
                replace: true,
                resetScroll: false,
                search: (previous) => ({ ...previous, metric: value }),
              })
            }
            className={`min-h-11 grow px-3 py-2 text-sm font-semibold sm:grow-0 ${metric === value ? "bg-foreground text-background" : "bg-background"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="border-y border-foreground md:hidden">
        <p className="border-b border-border p-3 text-sm">
          {metricLabel} across the same three recorded runs. Expand a country, then a fund category,
          to see its anonymous source filings.
        </p>
        {(["BR", "US"] as const).map((country) => {
          const total = countryFundRows.find((row) => row.country === country && !row.fundType)!;
          const countryOpen = Boolean(openCountries[country]);
          const countryName = country === "BR" ? "Brazil" : "United States";
          const categories = countryFundRows.filter(
            (row) => row.country === country && row.fundType && !row.filing,
          );
          return (
            <Fragment key={country}>
              <MobileResultRow
                row={total}
                label={countryName}
                countryName={countryName}
                level={0}
                metric={metric}
                expanded={countryOpen}
                onToggle={() => toggleCountry(country)}
              />
              {countryOpen
                ? categories.map((category) => {
                    const categoryKey = `${country}-${category.fundType}`;
                    const categoryOpen = Boolean(openCategories[categoryKey]);
                    const filings = countryFundRows.filter(
                      (row) =>
                        row.country === country && row.fundType === category.fundType && row.filing,
                    );
                    return (
                      <Fragment key={categoryKey}>
                        <MobileResultRow
                          row={category}
                          label={category.fundType}
                          countryName={countryName}
                          level={1}
                          metric={metric}
                          expanded={categoryOpen}
                          onToggle={() => toggleCategory(categoryKey)}
                        />
                        {categoryOpen
                          ? filings.map((filing) => (
                              <MobileResultRow
                                key={filing.filing}
                                row={filing}
                                label={filing.filing}
                                countryName={countryName}
                                level={2}
                                metric={metric}
                              />
                            ))
                          : null}
                      </Fragment>
                    );
                  })
                : null}
            </Fragment>
          );
        })}
      </div>

      <div className="hidden min-w-0 overflow-x-auto border-y border-foreground md:block">
        <table className="w-full min-w-[46rem] border-collapse text-sm">
          <caption className="p-3 text-left text-sm">
            {metricLabel} across the same three recorded runs. Expand a country, then a fund
            category, to see its anonymous source filings.
          </caption>
          <thead>
            <tr className="border-y border-foreground bg-secondary">
              <th scope="col" className="w-[30%] px-3 py-3 text-left">
                Country, category or filing
              </th>
              <th scope="col" className="px-3 py-3 text-right">
                Cases
              </th>
              {models.map((model) => (
                <th key={model} scope="col" className="px-3 py-3 text-right">
                  {model}
                </th>
              ))}
            </tr>
          </thead>
          {(["BR", "US"] as const).map((country) => {
            const total = countryFundRows.find((row) => row.country === country && !row.fundType)!;
            const countryOpen = Boolean(openCountries[country]);
            const countryName = country === "BR" ? "Brazil" : "United States";
            const categories = countryFundRows.filter(
              (row) => row.country === country && row.fundType && !row.filing,
            );
            return (
              <tbody key={country}>
                <tr className="border-b border-foreground bg-card font-semibold">
                  <th scope="row" className="px-3 py-3 text-left">
                    <button
                      type="button"
                      aria-expanded={countryOpen}
                      aria-label={`${countryOpen ? "Hide" : "Show"} fund categories for ${countryName}`}
                      onClick={() => toggleCountry(country)}
                      className="flex min-h-11 w-full items-center gap-2 text-left"
                    >
                      <span aria-hidden="true" className="w-4">
                        {countryOpen ? "−" : "+"}
                      </span>
                      {countryName}
                    </button>
                  </th>
                  <td className="px-3 py-3 text-right tabular-nums">{total.cases}</td>
                  <ValueCells row={total} metric={metric} />
                </tr>
                {countryOpen
                  ? categories.map((category) => {
                      const categoryKey = `${country}-${category.fundType}`;
                      const categoryOpen = Boolean(openCategories[categoryKey]);
                      const filings = countryFundRows.filter(
                        (row) =>
                          row.country === country &&
                          row.fundType === category.fundType &&
                          row.filing,
                      );
                      return (
                        <Fragment key={categoryKey}>
                          <tr className="border-b border-border bg-secondary/60">
                            <th scope="row" className="py-1 pl-7 pr-3 text-left font-normal">
                              <button
                                type="button"
                                aria-expanded={categoryOpen}
                                aria-label={`${categoryOpen ? "Hide" : "Show"} filings for ${category.fundType} in ${countryName}`}
                                onClick={() => toggleCategory(categoryKey)}
                                className="flex min-h-11 w-full items-center gap-2 text-left"
                              >
                                <span aria-hidden="true" className="w-4">
                                  {categoryOpen ? "−" : "+"}
                                </span>
                                {category.fundType}
                              </button>
                            </th>
                            <td className="px-3 py-3 text-right tabular-nums">{category.cases}</td>
                            <ValueCells row={category} metric={metric} />
                          </tr>
                          {categoryOpen
                            ? filings.map((filing) => (
                                <tr key={filing.filing} className="border-b border-border">
                                  <th scope="row" className="py-3 pl-14 pr-3 text-left font-normal">
                                    <span>{filing.filing}</span>
                                    {filing.family ? (
                                      <span className="ml-2 text-xs text-muted-foreground">
                                        Family {filing.family}
                                      </span>
                                    ) : null}
                                  </th>
                                  <td className="px-3 py-3 text-right tabular-nums">
                                    {filing.cases}
                                  </td>
                                  <ValueCells row={filing} metric={metric} />
                                </tr>
                              ))
                            : null}
                        </Fragment>
                      );
                    })
                  : null}
              </tbody>
            );
          })}
        </table>
      </div>
      <div role="status" aria-live="polite" className="sr-only">
        Showing {metricLabel} for all recorded country, category and filing rows.
      </div>
    </div>
  );
}
