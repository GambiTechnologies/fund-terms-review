import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { getSponsor } from "@/lib/sponsor-data";
import {
  ArticleLink,
  ArtifactPins,
  LossCurve,
  SponsorTable,
} from "@/components/review/sponsor-evidence";
import { WhiteCircleReplay } from "@/components/review/white-circle";

export const Route = createFileRoute("/sponsors/$slug")({
  loader: ({ params }) => {
    const sponsor = getSponsor(params.slug);
    if (!sponsor) throw notFound();
    return sponsor;
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.title} | Fund Terms Review`
          : "Platform not found | Fund Terms Review",
      },
      { name: "description", content: loaderData?.summary ?? "This platform page does not exist." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: loaderData?.title ?? "Platform not found" },
      {
        property: "og:description",
        content: loaderData?.summary ?? "Return to the sponsor tracks in Fund Terms Review.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SponsorPage,
  notFoundComponent: () => (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-serif text-3xl">Platform not found</h1>
      <p className="my-4 max-w-[65ch]">
        No platform page matches this address. The article lists each platform used in this
        experiment.
      </p>
      <ArticleLink hash="sponsors">Back to sponsor tracks</ArticleLink>
    </main>
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-serif text-3xl">This platform page could not load</h1>
      <p className="my-4">
        {error instanceof Error ? error.message : "Return to the report to continue."}
      </p>
      <ArticleLink hash="sponsors">Back to sponsor tracks</ArticleLink>
    </main>
  ),
});

function SponsorPage() {
  const sponsor = Route.useLoaderData();
  return (
    <div className="min-h-screen">
      <header className="border-b border-foreground">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <span className="font-serif text-lg font-bold">Fund Terms Review</span>
          <ArticleLink hash="sponsors">Back to sponsor tracks</ArticleLink>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 md:py-10">
        <article>
          <p className="text-xs uppercase tracking-wider text-muted-foreground">{sponsor.role}</p>
          <h1 className="mt-4 max-w-[65ch] font-serif text-3xl leading-tight md:text-4xl">
            {sponsor.title}
          </h1>
          <p className="mt-4 text-lg font-bold text-primary">{sponsor.result}</p>
          <p className="mt-4 max-w-[65ch] font-serif text-lg leading-relaxed">{sponsor.summary}</p>
          {sponsor.tables?.map((table) => (
            <SponsorTable key={table.caption} table={table} />
          ))}
          {sponsor.slug === "modal" ? <LossCurve /> : null}
          <div className="mt-6 space-y-4">
            {sponsor.paragraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-[65ch] font-serif text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
          {sponsor.slug === "white-circle" ? (
            <section className="mt-8" aria-labelledby="replay-heading">
              <h2 id="replay-heading" className="font-serif text-2xl">
                Three saved training-score examples
              </h2>
              <WhiteCircleReplay />
            </section>
          ) : null}
          {sponsor.slug === "hugging-face" ? <ArtifactPins /> : null}
          <section className="mt-8 border-t border-border pt-5" aria-labelledby="scope-heading">
            <h2 id="scope-heading" className="font-serif text-2xl">
              Scope and limits
            </h2>
            {sponsor.limits.map((limit) => (
              <p key={limit} className="mt-3 max-w-[65ch] text-sm leading-relaxed">
                {limit}
              </p>
            ))}
          </section>
          <section className="mt-8 border-t border-border pt-5" aria-labelledby="evidence-heading">
            <h2 id="evidence-heading" className="font-serif text-2xl">
              Evidence
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {sponsor.evidence.map((evidence) => (
                <li key={evidence.label}>
                  <ArticleLink hash={evidence.hash}>{evidence.label}</ArticleLink>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-muted-foreground">
              Implementation and results · team access required during private review
            </p>
            <ul className="mt-2 space-y-2">
              {sponsor.paths.map((path) => (
                <li key={path} className="break-all font-mono text-xs leading-relaxed">
                  <a
                    className="underline underline-offset-4"
                    href={
                      path.startsWith("src/")
                        ? `https://github.com/GambiTechnologies/fund-terms-review/blob/main/${path}`
                        : `https://github.com/mlemes/halo-private/blob/29bcf5db21b63142d97057193549ed7bd458f322/${path}`
                    }
                  >
                    {path}
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <nav aria-label="Related platforms" className="mt-8 border-t border-border pt-5">
            <h2 className="font-serif text-2xl">Related platforms</h2>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              {sponsor.related.map((slug) => (
                <li key={slug}>
                  <Link to="/sponsors/$slug" params={{ slug }} className="text-primary underline">
                    {getSponsor(slug)?.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mt-8">
            <ArticleLink hash="sponsors">Back to sponsor tracks</ArticleLink>
          </p>
        </article>
      </main>
      <footer className="border-t border-foreground">
        <div className="mx-auto max-w-6xl space-y-2 px-4 py-6 text-xs text-muted-foreground">
          <p>Gambi Technologies · White Circle Halo Competition</p>
          <p>Private, unpublished report · recorded evidence only.</p>
        </div>
      </footer>
    </div>
  );
}
