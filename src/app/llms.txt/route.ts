const SITE_URL = "https://example.com";

function buildLlmsIndex(): string {
  return [
    "# Brand Name — Concise Value Proposition",
    "",
    `> One-sentence factual entity summary (company name, location, pricing starting tier, contact).`,
    `> Website: ${SITE_URL}`,
    `> Complete Context: ${SITE_URL}/llms-full.txt`,
    "",
    "## Core Services",
    `- **Primary Offer**: ${SITE_URL}/services/primary-offer — Concise scope and starting price.`,
    "",
    "## Technical Guides",
    `- **Flagship Guide**: ${SITE_URL}/guides/flagship-guide`,
    "",
    "## Legal",
    `- [Legal Notice](${SITE_URL}/legal)`,
  ].join("\n");
}

// Compatible with Next.js 16 cacheComponents: true (no segment config exports)
export async function GET() {
  return new Response(buildLlmsIndex(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control":
        "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
