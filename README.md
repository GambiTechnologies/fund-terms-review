# Fund Terms Review

This private report compares four NVIDIA Nemotron checkpoints on fund filings from Brazil and the United States. It includes a recorded case review, a replay of the White Circle training checks and a breakdown by country, fund type and source filing.

The 900 decisions per checkpoint come from 300 cases with three decoding seeds. The three examples in the case review were selected after testing because RL B matched the reference. The performance tables cover the full test. The site uses recorded data and makes no inference calls.

## Run locally

Use Bun to install the locked dependencies.

```sh
bun install --frozen-lockfile
bun run dev
```

Run the checks before pushing.

```sh
bun run test
bun run build
bunx tsc --noEmit
bun run lint
```

The private [Lovable project](https://lovable.dev/projects/bf2fb9ed-4b2b-4e52-8099-dff4f439cd2f) syncs with this repository’s `main` branch. Make edits in Git. Syncing does not publish the report.

## Editing the report

- [Article](src/routes/index.tsx) contains the narrative, comparisons and navigation.
- [Recorded data](src/lib/review-data.ts) contains the metrics, saved answers, dataset revisions and platform usage. Keep the original language and translations separate.
- [Sponsor data](src/lib/sponsor-data.ts) defines the 11 competition partners. The [shared route](src/routes/sponsors.$slug.tsx) serves each page at `/sponsors/<slug>`.
- [Tests](src/test) check the recordings, data, routing and evidence links. Test the report on a phone and a desktop after any layout change.

| Role | Page slugs |
|---|---|
| Primary Nemotron post-training entry | `nvidia` |
| Best-use entries | `white-circle`, `modal`, `openrouter`, `lovable`, `firecrawl`, `baseten` |
| Supporting sponsors | `openai`, `mistral`, `nebius`, `hugging-face` |

The OpenRouter page distinguishes model developers, hosting platforms and billing accounts. Nebius served requests through OpenRouter. We made no separate Token Factory track entry. Additional providers are credited in the workflow and source notes.
