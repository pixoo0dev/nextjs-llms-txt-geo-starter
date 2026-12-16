# Next.js 16 `llms.txt`, `llms-full.txt`, AI `robots.ts` & IndexNow Starter

Lightweight, zero-dependency pattern for **Generative Engine Optimization (GEO)** and fast AI/Search indexing in **Next.js 16 App Router** (100% compatible with `cacheComponents: true`).

Built from the live production architecture running on **[pixoo.dev](https://pixoo.dev)**:
- Live `/llms.txt`: [https://pixoo.dev/llms.txt](https://pixoo.dev/llms.txt)
- Live `/llms-full.txt`: [https://pixoo.dev/llms-full.txt](https://pixoo.dev/llms-full.txt)
- Full Technical Guide: [Next.js 16 Technical SEO & Core Web Vitals Checklist](https://pixoo.dev/guides/nextjs-technical-seo-core-web-vitals-checklist)

---

## Included Files

1. `src/app/llms.txt/route.ts` — Clean Markdown directory index following the [llmstxt.org](https://llmstxt.org) spec (`text/markdown; charset=utf-8` + edge CDN `Cache-Control`).
2. `src/app/llms-full.txt/route.ts` — Complete machine-readable knowledge base generated directly from your TypeScript data catalogs so it never drifts out of sync.
3. `src/app/robots.ts` — Explicit allow rules for AI search & citation bots (`OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-SearchBot`, `GPTBot`, `ClaudeBot`, `Google-Extended`, `Bingbot`).
4. `scripts/ping-indexnow.mjs` — Zero-dependency script that parses your live `/sitemap.xml` and submits every `<loc>` URL to IndexNow (`https://api.indexnow.org/indexnow`) after deployment.

---

## Why Next.js 16 `cacheComponents: true` Matters

If `cacheComponents: true` is active in `next.config.ts`:
- Do **not** export `export const dynamic = "force-static"` or `export const revalidate = ...` in Route Handlers (Next.js 16 rejects legacy route segment configs under Cache Components).
- Avoid unguarded `new Date()` calls inside prerendered `GET` handlers—use explicit timestamps from your content catalog so Next.js prerenders `/llms.txt` and `/llms-full.txt` as static edge responses (`○`).

---

## Recommended HTTP `Link` Header (`next.config.ts`)

Add a discovery header across all routes so crawlers find `/llms.txt` even before parsing `<head>`:

```ts
{
  key: "Link",
  value: '<https://your-domain.com/llms.txt>; rel="describedby"; type="text/markdown"',
}
```

## IndexNow Usage

1. Place your IndexNow key file at `public/<your-key>.txt` containing only `<your-key>`.
2. Update `SITE_URL`, `HOST`, and `INDEXNOW_KEY` in `scripts/ping-indexnow.mjs`.
3. Run after every production deployment:

```bash
npm run seo:indexnow
```

---

Maintained by **Ahmed** at **[pixoo.dev](https://pixoo.dev/about)** · MIT License.
