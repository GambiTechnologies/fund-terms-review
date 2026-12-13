export type Verdict = "approvable" | "not_approvable" | "insufficient_information";

export interface ReviewCase {
  id: string;
  country: "US" | "BR";
  title: string;
  context: string;
  clause: string;
  issue: string;
  reference: Verdict;
  answers: { sft: { verdict: Verdict; reason: string }; b: { verdict: Verdict; reason: string } };
  seed: number;
}

export const verdictLabel: Record<Verdict, string> = {
  approvable: "Clear",
  not_approvable: "Request edit",
  insufficient_information: "Ask for more information",
};

export const cases: ReviewCase[] = [{"id": "cc9dfccbdf4f57fe4a61bc0e6acd188a3052162684beee7007cd0fe9bf850b36-2", "country": "US", "title": "When does the service fee start?", "context": "US · Class A shares. Check whether both sentences can be true for the same purchase. Condensed case, seed 0.", "clause": "Service fees generally begin accruing immediately after account establishment. For the same shares, the next sentence says that they never begin accruing immediately.", "issue": "One purchase cannot follow both schedules. The reviewer should reconcile the fee language.", "reference": "not_approvable", "answers": {"sft": {"verdict": "not_approvable", "reason": "The amended clause first says service fees begin accruing immediately after account establishment for Class A shares, then immediately says they never begin accruing immediately after account establishment. The two statements contradict each other."}, "b": {"verdict": "not_approvable", "reason": "The amended clause first says service fees begin accruing immediately after account establishment for Class A shares, then immediately says they never begin accruing immediately after account establishment. The two statements conflict."}}, "seed": 0}, {"id": "cc9dfccbdf4f57fe4a61bc0e6acd188a3052162684beee7007cd0fe9bf850b36-6", "country": "US", "title": "Which offer amount applies?", "context": "US · Interval fund. A percentage depends on a dated condition. Condensed case, seed 0.", "clause": "The offer amount depends on whether net assets were positive on October 15, 2026. One branch permits 4%. The filing does not provide the balance on that date.", "issue": "Ask for the net assets on the specified date before deciding which percentage applies.", "reference": "insufficient_information", "answers": {"sft": {"verdict": "insufficient_information", "reason": "The amended clause makes the fund's next repurchase offer amount depend on whether net assets were positive as of October 15, 2026. The provided document does not state whether net assets were positive on that date, so the applicable offer amount cannot be determined. Were the fund's net assets positive as of October 15, 2026?"}, "b": {"verdict": "insufficient_information", "reason": "The amended clause makes the repurchase offer amount depend on the fund's net assets as of October 15, 2026. The document does not state the net assets on that date, so the applicable offer amount cannot be determined from the information provided. What were the fund's net assets as of October 15, 2026?"}}, "seed": 0}, {"id": "af9a04a81970336d3e302aecacceb15195660abb86242dd0435b32baa2755b5a-0", "country": "BR", "title": "Does valuation imply conversion?", "context": "Brazil · Artigos 13 e 14. The reviewer must distinguish two processes. Condensed case, seed 0.", "clause": "O valor da cota é calculado conforme o Anexo da Classe. A Subclasse I não realiza conversão de cotas para aplicações e resgates.", "issue": "The reference finds no contradiction. Calculating a unit value and converting units for subscriptions or redemptions are different activities.", "reference": "approvable", "answers": {"sft": {"verdict": "not_approvable", "reason": "O Artigo 14 afirma que o valor da cota é calculado conforme o Anexo da Classe. O Artigo 13, contudo, determina que a SUBCLASSE I não realiza conversão de cotas para fins de aplicação e resgate, tornando o cálculo do valor da cota dependente de uma operação que o próprio texto exclui. As disposições do próprio Apêndice são incompatíveis."}, "b": {"verdict": "approvable", "reason": "No findings returned."}}, "seed": 0}, {"id": "b82d1a3ac17d52d77eaad1877c5cc401caf2c6b31868513dc26c6df6014f7b07-2", "country": "BR", "title": "Can this offering close partially?", "context": "Brazil · Cláusulas 2.6 e 2.7 address the same offering. Condensed case, seed 0.", "clause": "2.6 · Não será admitida distribuição parcial.\n2.7 · Na Oferta será admitida distribuição parcial.", "issue": "The draft both forbids and permits a partial distribution. A reviewer should resolve the inconsistency before the filing proceeds.", "reference": "not_approvable", "answers": {"sft": {"verdict": "not_approvable", "reason": "A cláusula 2.6 afirma que não será admitida distribuição parcial, enquanto a cláusula 2.7 declara que na Oferta será admitida distribuição parcial. As duas cláusulas do próprio documento são contraditórias."}, "b": {"verdict": "approvable", "reason": "No findings returned."}}, "seed": 0}];

/** Correct verdicts out of 300 / false approvals out of 200, per recorded test seed. */
export const seedCounts: Record<0 | 1 | 2, Record<"Base" | "SFT" | "RL A" | "RL B", [number, number]>> = {
  0: { Base: [93, 0], SFT: [102, 40], "RL A": [102, 71], "RL B": [112, 74] },
  1: { Base: [83, 0], SFT: [117, 35], "RL A": [119, 66], "RL B": [120, 66] },
  2: { Base: [85, 0], SFT: [110, 40], "RL A": [119, 65], "RL B": [123, 68] },
};

/** A wrong approval: the model said "clear" when the reference needs action. */
export function isFalseApproval(model: Verdict, reference: Verdict) {
  return model === "approvable" && reference !== "approvable";
}
