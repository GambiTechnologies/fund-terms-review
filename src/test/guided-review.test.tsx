import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Demo } from "@/components/review/demo";
import { cases, demoCaseIds, verdictLabel } from "@/lib/review-data";

const demoCases = demoCaseIds.map((id) => {
  const found = cases.find((item) => item.id === id);
  if (!found) throw new Error(`missing ${id}`);
  return found;
});

function expectedRows(reviewCase: (typeof demoCases)[number]) {
  const answers = reviewCase.answers;
  return [
    ["Base", reviewCase.baseVerdict],
    ["SFT", answers.sft.verdict],
    ["RL A", answers.a.verdict],
    ["RL B", answers.b.verdict],
  ] as const;
}

function expectTable(reviewCase: (typeof demoCases)[number]) {
  const table = screen.getByRole("table");
  for (const [model, verdict] of expectedRows(reviewCase)) {
    expect(verdict, `${model} recorded verdict for ${reviewCase.id}`).toBeDefined();
    const header = within(table).getByRole("rowheader", { name: new RegExp(`^${model}(\\b|$)`) });
    const row = header.closest("tr")!;
    expect(row).toHaveTextContent(verdictLabel[verdict]);
  }
}

afterEach(cleanup);

describe("guided review demo", () => {
  it("uses three distinct recorded cases", () => {
    expect(demoCases).toHaveLength(3);
    expect(new Set(demoCases.map((c) => c.title)).size).toBe(3);
  });

  it("shows the first case's recorded table immediately without a quiz", () => {
    render(<Demo />);
    expect(screen.getByRole("heading", { name: demoCases[0]!.title })).toBeInTheDocument();
    expect(screen.queryAllByRole("radio")).toHaveLength(0);
    expect(screen.queryByRole("radiogroup")).not.toBeInTheDocument();
    expectTable(demoCases[0]!);
  });

  it("lists the four models as row headers", () => {
    render(<Demo />);
    const headers = within(screen.getByRole("table")).getAllByRole("rowheader");
    expect(headers).toHaveLength(4);
    ["Base", "SFT", "RL A", "RL B"].forEach((m, i) => expect(headers[i]).toHaveTextContent(m));
  });

  demoCases.forEach((reviewCase, i) => {
    it(`title button reveals recorded table for case ${i + 1}: ${reviewCase.title}`, () => {
      render(<Demo />);
      fireEvent.click(
        screen.getByRole("button", {
          name: new RegExp(reviewCase.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
        }),
      );
      expect(screen.queryAllByRole("radio")).toHaveLength(0);
      expectTable(reviewCase);
    });
  });

  it("navigates between cases in either direction", () => {
    render(<Demo />);
    const click = (i: number) =>
      fireEvent.click(
        screen.getByRole("button", {
          name: new RegExp(demoCases[i]!.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
        }),
      );
    click(2);
    expectTable(demoCases[2]!);
    click(0);
    expectTable(demoCases[0]!);
    click(1);
    expectTable(demoCases[1]!);
  });
});
