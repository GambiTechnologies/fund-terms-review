import { useState } from "react";
import {
  cases,
  demoCaseIds,
  isFalseApproval,
  verdictLabel,
  type RecordedAnswer,
  type Verdict,
} from "@/lib/review-data";

const demoCases = demoCaseIds.map((id) => {
  const reviewCase = cases.find((item) => item.id === id);
  if (!reviewCase) throw new Error(`Missing recorded demo case: ${id}`);
  return reviewCase;
});

function VerdictTag({ verdict, reference }: { verdict: Verdict; reference: Verdict }) {
  const matches = verdict === reference;
  const missed = isFalseApproval(verdict, reference);
  return (
    <span
      className={`inline-block max-w-full border px-2 py-1 text-sm leading-snug font-semibold ${missed ? "border-destructive bg-risk-soft text-destructive" : matches ? "border-primary text-primary" : "border-foreground/40"}`}
    >
      {verdictLabel[verdict]} ·{" "}
      {missed ? "Missed a problem" : matches ? "Matches expected decision" : "Different action"}
    </span>
  );
}

function RecordedReason({
  title,
  answer,
  country,
}: {
  title: string;
  answer?: RecordedAnswer;
  country: "US" | "BR";
}) {
  return (
    <div className="border-t border-border py-4">
      <h5 className="font-semibold">{title}</h5>
      {!answer ? (
        <p className="mt-2 text-sm text-muted-foreground">
          We have the original model’s decision only.
        </p>
      ) : answer.reason === "No findings returned." ? (
        <p className="mt-2 border-l-2 border-border pl-3 text-sm leading-relaxed">
          <strong>Empty-list metadata:</strong> “No findings returned.” This is not a recorded
          explanation, so the model’s reasoning cannot be inferred.
        </p>
      ) : (
        <div className="mt-2">
          <p className="text-xs font-semibold text-muted-foreground">
            Recorded first explanation or question
          </p>
          <p lang={country === "BR" ? "pt-BR" : "en"} className="mt-1 text-sm leading-relaxed">
            “{answer.reason}”
          </p>
          {answer.reasonGloss ? (
            <p className="mt-2 border-l-2 border-primary pl-3 text-sm leading-relaxed">
              <strong>English summary of the Portuguese reason</strong> (editorial gloss, not
              another model output): {answer.reasonGloss}
            </p>
          ) : null}
        </div>
      )}
    </div>
  );
}

export function Demo() {
  const [index, setIndex] = useState(0);
  const reviewCase = demoCases[index]!;

  return (
    <div className="border-y-2 border-foreground">
      <div className="bg-card p-4 sm:p-6">
        <div role="group" aria-label="Choose a recorded example">
          <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Recorded examples
          </p>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            {demoCases.map((item, itemIndex) => {
              const selected = itemIndex === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  aria-controls="demo-example"
                  onClick={() => setIndex(itemIndex)}
                  className={`min-h-11 border px-3 py-2 text-left text-sm font-semibold ${selected ? "border-primary bg-secondary text-primary" : "border-border bg-card text-foreground hover:bg-secondary"}`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>
        </div>

        <div id="demo-example" key={reviewCase.id} className="mt-6 border-t border-foreground pt-5">
          <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Example {index + 1} of {demoCases.length} ·{" "}
            {reviewCase.country === "BR" ? "Brazil" : "United States"}
          </p>
          <h3 aria-live="polite" className="mt-2 font-serif text-2xl">
            {reviewCase.title}
          </h3>
          <p className="mt-4 max-w-[65ch] font-serif text-xl leading-relaxed">
            {reviewCase.prompt}
          </p>

          {reviewCase.country === "BR" ? (
            <details className="mt-4 max-w-[65ch] border-y border-border">
              <summary className="min-h-11 cursor-pointer py-2 text-sm font-semibold">
                Original Portuguese and English summary
              </summary>
              <blockquote
                lang="pt-BR"
                className="whitespace-pre-line pb-4 font-serif text-lg leading-relaxed"
              >
                {reviewCase.clause}
              </blockquote>
              <p className="pb-3">{reviewCase.clauseGloss}</p>
            </details>
          ) : null}

          <div className="mt-5 border border-primary bg-secondary p-3 text-primary sm:p-4">
            <h4 className="text-xs font-semibold tracking-wider uppercase">Expected decision</h4>
            <p className="mt-1 font-serif text-xl font-semibold">
              {verdictLabel[reviewCase.reference]}
            </p>
            <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-foreground">
              {reviewCase.explanation}
            </p>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full table-fixed border-collapse text-sm">
              <caption className="mb-2 text-left font-serif text-xl">
                Recorded model answers
              </caption>
              <thead>
                <tr className="border-y border-foreground">
                  <th scope="col" className="w-[38%] px-2 py-2 text-left sm:w-[28%]">
                    Model
                  </th>
                  <th scope="col" className="px-2 py-2 text-left">
                    Recorded verdict
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <th scope="row" className="px-2 py-3 text-left font-normal">
                    <strong>Base</strong>
                    <span className="block text-xs text-muted-foreground">Original model</span>
                  </th>
                  <td className="px-2 py-3">
                    <VerdictTag verdict={reviewCase.baseVerdict} reference={reviewCase.reference} />
                  </td>
                </tr>
                <tr className="border-b border-border">
                  <th scope="row" className="px-2 py-3 text-left font-normal">
                    <strong>SFT</strong>
                    <span className="block text-xs text-muted-foreground">Trained on examples</span>
                  </th>
                  <td className="px-2 py-3">
                    <VerdictTag
                      verdict={reviewCase.answers.sft.verdict}
                      reference={reviewCase.reference}
                    />
                  </td>
                </tr>
                <tr className="border-b border-border">
                  <th scope="row" className="px-2 py-3 text-left font-normal">
                    <strong>RL A</strong>
                    <span className="block text-xs text-muted-foreground">
                      Further training without White Circle
                    </span>
                  </th>
                  <td className="px-2 py-3">
                    <VerdictTag
                      verdict={reviewCase.answers.a.verdict}
                      reference={reviewCase.reference}
                    />
                  </td>
                </tr>
                <tr className="border-b border-border">
                  <th scope="row" className="px-2 py-3 text-left font-normal">
                    <strong>RL B</strong>
                    <span className="block text-xs text-muted-foreground">
                      Further training with White Circle
                    </span>
                  </th>
                  <td className="px-2 py-3">
                    <VerdictTag
                      verdict={reviewCase.answers.b.verdict}
                      reference={reviewCase.reference}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <details className="mt-4 border-b border-border">
            <summary className="min-h-12 cursor-pointer py-3 font-semibold">
              Recorded reasons and questions
            </summary>
            <div className="pb-3">
              <RecordedReason title="Base" country={reviewCase.country} />
              <RecordedReason
                title="SFT"
                answer={reviewCase.answers.sft}
                country={reviewCase.country}
              />
              <RecordedReason
                title="RL A"
                answer={reviewCase.answers.a}
                country={reviewCase.country}
              />
              <RecordedReason
                title="RL B"
                answer={reviewCase.answers.b}
                country={reviewCase.country}
              />
            </div>
          </details>
        </div>
      </div>
      <p className="bg-secondary px-4 py-3 text-xs leading-relaxed">
        The models read the full test cases. We condensed the excerpts for this report.
      </p>
    </div>
  );
}
