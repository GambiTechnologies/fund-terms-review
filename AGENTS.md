<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Article data and recorded model outputs live in src/lib/review-data.ts; components read only from there. Why: the site must show exact recorded data, never generated predictions.
- The White Circle training-score replay lives in src/components/review/white-circle.tsx, separate from the held-out case demo. Why: saved training evidence must not be confused with test predictions.
- Sponsor pages link to the reviewed GitHub code and label private access. Other repository references render as plain citations (Doc), private HF artifacts as unlinked names (Priv), public web sources as links (Src). Why: no broken internal links, nothing private fetched.
- Fonts are system serif/sans stacks only. Why: the site makes no external network requests.
- The guided examples reveal all four recorded decisions immediately. Use buttons labeled by the case titles to switch examples.
- Country, fund-category and anonymous filing aggregates live in src/lib/review-data.ts and render through src/components/review/country-results.tsx. Why: one recorded source keeps every hierarchical total and metric consistent.
- The comparison table fits four model columns on a phone. The country explorer switches to labeled metric groups on narrow screens.

- Platform evidence lives in src/lib/sponsor-data.ts and renders through one /sponsors/$slug route; recorded model and dataset pins remain in review-data.ts. Why: every sponsor page shares typed local facts without third-party calls.
- Article evidence deep links open ancestor disclosures after navigation or reload. Why: platform citations must reach visible evidence with browser back support.
