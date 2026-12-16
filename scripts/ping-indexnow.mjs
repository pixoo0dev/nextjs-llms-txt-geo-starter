const SITE_URL = "https://example.com";
const HOST = "example.com";
const INDEXNOW_KEY = "replace-with-your-32-char-indexnow-key";
const KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`;
const SITEMAP_URL = `${SITE_URL}/sitemap.xml`;

async function run() {
  const sitemapRes = await fetch(SITEMAP_URL, {
    headers: { "User-Agent": "nextjs-indexnow/1.0" },
  });

  if (!sitemapRes.ok) {
    throw new Error(`Failed to fetch sitemap: HTTP ${sitemapRes.status}`);
  }

  const xml = await sitemapRes.text();
  const urlList = [
    ...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())),
  ];

  if (urlList.length === 0) {
    throw new Error("No <loc> URLs found in sitemap.xml");
  }

  console.log(`Submitting ${urlList.length} URLs to IndexNow...`);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    }),
  });

  console.log(`IndexNow response: HTTP ${res.status}`);
  if (res.status !== 200 && res.status !== 202) {
    process.exitCode = 1;
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
