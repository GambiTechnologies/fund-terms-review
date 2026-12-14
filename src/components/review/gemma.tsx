import { gemmaReview as study } from "@/lib/review-data";

const example = study.example;

export function GemmaStudy({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <article id="gemma" aria-labelledby="gemma-title" className="gemma-study">
      <div className="gm-byline">
        <span>White Circle Halo Competition</span>
        <span>Gemma · ft-gemma</span>
      </div>
      <Heading id="gemma-title">Can Gemma find the rule that decides a fund request?</Heading>
      <p className="gm-intro">
        An analyst has a question in Portuguese, a few operational records and two places to look.
        We trained Gemma to search a Brazilian fund filing and the applicable rules, then choose
        whether to proceed, intervene or ask for more information.
      </p>
      <p className="gm-team">Gambi Technologies · Team lead: @mlemes · Team member: @yankaled</p>
      <nav aria-label="Gemma resources">
        <a href={study.code}>Experiment code</a>
        <a href={study.model}>Gemma adapter</a>
        <a href={study.data}>Data and trajectories</a>
      </nav>
      <section>
        <h3>What changed after training?</h3>
        <p>
          Gemma with White Circle scored highest on the sampled runs. It answered 47% of requests
          correctly, up from 22% for the base model. Most of the gain came from supervised learning.
          Adding White Circle to the same reinforcement learning (RL) update gave another 3.67
          percentage points over RL alone.
        </p>
        <table className="gm-scores">
          <caption>Mean scores across three runs on the same 100 requests</caption>
          <thead>
            <tr>
              <th scope="col">Gemma 4 E4B IT</th>
              <th scope="col">Accuracy</th>
              <th scope="col">Macro F1</th>
            </tr>
          </thead>
          <tbody>
            {study.scores.map((row) => (
              <tr key={row.name}>
                <th scope="row">{row.name}</th>
                <td>
                  <span className="gm-bar" aria-hidden="true">
                    <i style={{ width: row.accuracy + "%" }} />
                  </span>
                  {row.accuracy}%
                </td>
                <td>{row.f1}%</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          Macro F1 gives equal weight to each decision type. Always choosing the most common answer,
          intervene, also gives 47% accuracy but only 21.32% macro F1. A higher F1 matters here
          because analysts need to distinguish all three actions.
        </p>
        <p>
          <strong>The extra benefit from White Circle remains uncertain.</strong> The paired 95%
          interval for the gain over RL alone ran from −2.67 to +10.00 points. We resampled requests
          10,000 times and kept each request’s three answers together. The interval reflects case
          variation. We trained each model once.
        </p>
        <details>
          <summary>See all three seeds and the greedy comparison</summary>
          <table>
            <caption>Correct decisions out of 100 per decoding seed</caption>
            <thead>
              <tr>
                <th scope="col">Condition</th>
                {[428, 429, 430, "Greedy"].map((s) => (
                  <th key={s} scope="col">
                    {s}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {study.scores.map((row) => (
                <tr key={row.name}>
                  <th scope="row">{row.name}</th>
                  {row.seeds.map((n, i) => (
                    <td key={i}>{n}</td>
                  ))}
                  <td>{row.greedy}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            Greedy decoding selects the most likely next token. SFT led in that setting. For the
            sampled comparison, the White Circle model gained 4.00 accuracy points over SFT (95%
            interval −2.67 to +10.67) and 25.00 over the base model (+15.67 to +34.33).
          </p>
        </details>
        <details>
          <summary>Check wrong approvals and evidence use</summary>
          <table>
            <caption>Mean counts per 100 requests</caption>
            <thead>
              <tr>
                <th scope="col">Condition</th>
                <th scope="col">Clean and correct</th>
                <th scope="col">Wrong approvals</th>
                <th scope="col">Both hits</th>
                <th scope="col">Both hits and correct</th>
              </tr>
            </thead>
            <tbody>
              {study.scores.map((row) => (
                <tr key={row.name}>
                  <th scope="row">{row.name}</th>
                  <td>{row.cleanCorrect}</td>
                  <td>{row.wrong}</td>
                  <td>{row.both}</td>
                  <td>{row.grounded}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            A clean answer followed valid commands, opened both sources and returned a recognized
            decision. In 69 of the 100 requests, approval would be wrong. Both hits means the agent
            opened passages with the exact reference quote and rule ID. Other passages may also
            support an answer.
          </p>
        </details>
        <p className="gm-note">
          SFT made fewer wrong approvals on average than RL with White Circle (12.67 versus 15.33)
          and opened both annotated passages more often (17.67% versus 14%). A person should check
          every decision.
        </p>
      </section>
      <section>
        <h3>Inside one investigation</h3>
        <p>
          In request {example.id}, the auditor issued an unmodified opinion. Investors could read
          the accounts on March 20, before the April 10 meeting. The team still had a question.
        </p>
        <blockquote>{example.question}</blockquote>
        <p>
          The agent saw no suggested citations. These are its four commands from a recorded greedy
          run, in order.
        </p>
        <ol>
          {example.steps.map(([label, command]) => (
            <li key={command}>
              <strong>{label}</strong>
              <code lang="pt-BR">{command}</code>
            </li>
          ))}
        </ol>
        <p>
          <strong>{example.answer}.</strong> The agent opened both annotated passages, including
          article 71, paragraph 3 of CVM Resolution 175. Its decision agreed with the reference. We
          chose this example after scoring to show a successful search.
        </p>
        <details>
          <summary>Read the recorded answer in Portuguese</summary>
          <p lang="pt-BR">{example.explanation}</p>
        </details>
      </section>
      <section>
        <h3>How White Circle shaped the reward</h3>
        <p>
          We trained a rank-16 LoRA adapter for three epochs on 522 demonstrations, 174 per
          decision. Each example showed two searches, two reads and an answer. At evaluation the
          agent could choose up to six tool calls. Repeated training patterns may make it harder to
          recover from a poor search.
        </p>
        <p>
          We froze that adapter and sampled four attempts on each of 60 different requests from 18
          fund families. Of 240 attempts, 238 followed the protocol. We kept the 44 groups with four
          valid attempts and a mix of right and wrong decisions. Both RL runs used those same 176
          trajectories.
        </p>
        <p>
          White Circle checked each conversation for invented facts, inadequate evidence, missed
          exceptions, unjustified decisions and weak explanations. We masked common identifiers and
          withheld the answers. Each distinct violation removed one fifth of the policy score.
        </p>
        <dl>
          <div>
            <dt>55%</dt>
            <dd>Correct decision</dd>
          </div>
          <div>
            <dt>20%</dt>
            <dd>Opening the two annotated passages, 10% each</dd>
          </div>
          <div>
            <dt>25%</dt>
            <dd>White Circle’s score for the full conversation</dd>
          </div>
        </dl>
        <p>
          The control omitted only the last term. White Circle gave different scores within 35 of 44
          groups. It favored the correct attempt in 43 of 145 comparisons, favored the wrong one in
          29 and tied 73. Only one normalized advantage changed sign. The policy checks gave limited
          information about decision correctness.
        </p>
        <p>
          We used Halo’s offline GRPO implementation with a custom multi-turn training loop. We
          normalized rewards within each group and split the training weight equally between tool
          commands and the final answer. Tool observations received no loss. We ran 22 updates per
          arm with a KL penalty of 0.04 and a peak learning rate of 0.00001.
        </p>
      </section>
      <section>
        <h3>What the scores cover</h3>
        <p>
          The 100 development requests came from 100 fund families outside supervised and RL
          training. They cover 21 issues across eight categories. We used fixed reference decisions
          to score the answers. Invalid answers counted as errors. White Circle scored training
          conversations only.
        </p>
        <p>
          We built synthetic requests from actual fund filings and Brazilian CVM Resolution 175 and
          its annexes. Models checked the labels. Similar wording and prior knowledge can help even
          without retrieval. The RL sample excludes FIDC funds. We used this benchmark during
          development, with no independent legal review or later-period test. The separate Nemotron
          study tests a different task.
        </p>
      </section>
      <section>
        <h3>Platforms used</h3>
        <p>
          <strong>White Circle</strong> checked 706 tool calls and 176 final answers. The 1,764
          conversation events represent about $4.41 in promotional credits at the observed rate. The
          service reported zero cash billing.
        </p>
        <p>
          <strong>Hugging Face Jobs</strong> ran Gemma on NVIDIA H200 GPUs. The RL and evaluation
          round used an estimated $3.17 of GPU time, including stopped attempts. Earlier SFT
          training took about 405 seconds. We used Google’s Gemma 4 E4B IT and White Circle’s Halo
          training framework.
        </p>
        <p>
          <strong>OpenRouter</strong> served GPT-6 Luna to produce and check candidate scenarios
          from masked excerpts. The main expansion generated 6,252 candidates and the RL expansion
          generated 2,068 more. The development pool started with 300 calls. GPT-6 Astra in Codex
          also reviewed development examples. The same model could repeat an error across separate
          reviews.
        </p>
      </section>
      <section>
        <h3>Reproduce the experiment</h3>
        <p>
          Start on the <a href={study.code}>ft-gemma-fund-review branch</a> with the{" "}
          <a href={study.data}>recorded data</a> and <a href={study.model}>adapter</a>. Use the Halo
          Hopper 1.3.1 image with one H200 per process. The first command evaluates the selected
          model. The second runs training.
        </p>
        <pre>
          <code>{study.reproduce}</code>
        </pre>
        <p>
          We used decoding seeds 428, 429 and 430 with temperature 0.6, top-p 0.95 and at most 128
          generated tokens per turn. The data include recorded decisions and White Circle ratings so
          the reward can be reconstructed without calling the judge again.
        </p>
      </section>
    </article>
  );
}
