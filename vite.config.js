import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { posts } from "./src/data/blog.js";

function seoFiles() {
  return {
    name: "seo-files",
    apply: "build",
    generateBundle() {
      const origin = (process.env.VITE_SITE_URL || "").replace(/\/$/, "");
      const latest = posts.map((post) => post.updated).sort().at(-1);
      const paths = ["/", "/blog", ...posts.map((post) => `/blog/${post.slug}`)];
      const body = origin
        ? `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map((path) => {
    const post = posts.find((item) => path === `/blog/${item.slug}`);
    const lastmod = post?.updated ?? latest;
    return `  <url><loc>${origin}${path}</loc><lastmod>${lastmod}</lastmod></url>`;
  })
  .join("\n")}
</urlset>
`
        : "";
      if (body) {
        this.emitFile({ type: "asset", fileName: "sitemap.xml", source: body });
      }

      const rss = origin
        ? `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Caderno de biomecânica do boxe — Gustavo Zonta</title>
    <link>${origin}/blog</link>
    <description>Artigos sobre fisioterapia e biomecânica aplicada ao boxe.</description>
    <language>pt-BR</language>
${posts
  .map(
    (post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${origin}/blog/${post.slug}</link>
      <pubDate>${new Date(`${post.published}T12:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeXml(post.description)}</description>
    </item>`,
  )
  .join("\n")}
  </channel>
</rss>
`
        : "";
      if (rss) this.emitFile({ type: "asset", fileName: "rss.xml", source: rss });

      if (origin) {
        this.emitFile({
          type: "asset",
          fileName: "robots.txt",
          source: `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
        });
      }
    },
  };
}

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoFiles()],
});
