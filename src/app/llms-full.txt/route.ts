const SITE_URL = "https://example.com";

function buildFullKnowledgeBase(): string {
  return [
    "# Brand Name — Complete Machine-Readable Knowledge Base (llms-full.txt)",
    "",
    "> Replace these sections by importing directly from your TypeScript service, project, and guide catalogs.",
    `> Canonical Index: ${SITE_URL}/llms.txt`,
    "",
    "---",
    "",
    "## Services & Pricing Table",
    "",
    "| Service | Starting Price | Timeline | URL |",
    "| --- | --- | --- | --- |",
    `| Custom Next.js Website | From €1,000 | 3–5 weeks | ${SITE_URL}/services/custom-nextjs-websites |`,
    "",
    "---",
    "",
    "## Frequently Asked Questions",
    "",
    "- **Q: What is included in the starting tier?**",
    "  A: Document transparent deliverables, timelines, and code ownership guarantees directly here.",
  ].join("\n");
}

export async function GET() {
  return new Response(buildFullKnowledgeBase(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control":
        "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
