import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { getSponsor, lossPoints, sponsorSlugs, sponsors } from "@/lib/sponsor-data";
import { platformUsage } from "@/lib/review-data";
import { routeTree } from "@/routeTree.gen";

describe("platform page lookup", () => {
  it("addresses only the 11 competition partners we used through the shared route", () => {
    const expected = [
      "white-circle",
      "modal",
      "openrouter",
      "lovable",
      "firecrawl",
      "baseten",
      "nvidia",
      "openai",
      "mistral",
      "nebius",
      "hugging-face",
    ];
    expect(sponsorSlugs).toEqual(expected);
    expect(Object.keys(platformUsage).sort()).toEqual([...expected].sort());
    expect(sponsors.map((sponsor) => sponsor.slug)).toEqual(expected);
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const slug of expected) {
      expect(getSponsor(slug)?.slug).toBe(slug);
      expect(router.matchRoutes(`/sponsors/${slug}`).at(-1)?.routeId).toBe("/sponsors/$slug");
    }
  });
  it("rejects unknown slugs rather than substituting a platform", () => {
    for (const name of ["missing-platform", "anthropic", "groq", "opencode-go"]) {
      expect(getSponsor(name)).toBeUndefined();
    }
    expect(getSponsor("toString")).toBeUndefined();
  });
  it("resolves every related platform without an external destination", () => {
    for (const sponsor of sponsors)
      for (const related of sponsor.related) expect(getSponsor(related)?.slug).toBe(related);
  });
  it("preserves all four recorded loss points", () => {
    expect(lossPoints).toEqual([
      { step: 8, loss: 0.706729 },
      { step: 16, loss: 0.576024 },
      { step: 24, loss: 0.557748 },
      { step: 29, loss: 0.555984 },
    ]);
  });
});
