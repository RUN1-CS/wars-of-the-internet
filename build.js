import fs from "node:fs/promises";
import path from "node:path";
import { marked } from "marked";

const WIKI_DIR = path.resolve("wiki");
const OUT_DIR = path.resolve("dist");

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };

  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim();
    meta[key] = val;
  }
  return { meta, body: match[2] };
}

function relativeHref(fromOutputPath, toOutputPath) {
  return path.posix.relative(path.posix.dirname(fromOutputPath), toOutputPath);
}

function replaceWikiLinks(markdown, validSlugs, currentOutputPath) {
  return markdown.replace(
    /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,
    (_, target, label) => {
      const slug = target.trim().toLowerCase().replace(/\s+/g, "-");
      const text = (label ?? target).trim();
      const targetOutputPath = validSlugs.get(slug);
      if (!targetOutputPath) {
        return `<span class="broken-link" title="Missing page">${escapeHtml(text)}</span>`;
      }
      const href = relativeHref(currentOutputPath, targetOutputPath);
      return `<a href="${escapeHtml(href)}">${escapeHtml(text)}</a>`;
    },
  );
}

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function decodeHtml(str) {
  return str
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&amp;", "&");
}

function renderMermaid(contentHtml) {
  return contentHtml.replace(
    /<pre><code class="language-mermaid">([\s\S]*?)<\/code><\/pre>/g,
    (_, code) => `<div class="mermaid">${decodeHtml(code)}</div>`,
  );
}

function renderLayout({ title, meta, navHtml, contentHtml }) {
  const metaRows = Object.entries(meta)
    .filter(([k]) => k !== "title")
    .map(
      ([k, v]) =>
        `<li><strong>${escapeHtml(k)}:</strong> ${escapeHtml(v)}</li>`,
    )
    .join("");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)} — Wars of the Internet Wiki</title>
  <style>
    :root { --bg: #0f172a; --panel: #1e293b; --text: #e2e8f0; --muted: #94a3b8; --accent: #38bdf8; }
    body { margin: 0; font-family: system-ui, sans-serif; background: var(--bg); color: var(--text); display: grid; grid-template-columns: 240px 1fr; min-height: 100vh; }
    aside { background: var(--panel); padding: 1.25rem; border-right: 1px solid #334155; }
    aside a { display: block; color: var(--text); text-decoration: none; padding: 0.35rem 0; }
    aside a:hover { color: var(--accent); }
    main { max-width: 780px; padding: 2rem; line-height: 1.6; }
    a { color: var(--accent); }
    .broken-link { color: #f87171; border-bottom: 1px dashed #f87171; }
    .meta { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 0.75rem 1.5rem; color: var(--muted); font-size: 0.9rem; border-bottom: 1px solid #334155; padding-bottom: 0.75rem; }
    .mermaid { margin: 1.5rem 0; overflow-x: auto; }
  </style>
  <script src="https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js"></script>
  <script>
    mermaid.initialize({ startOnLoad: true, theme: "dark" });
  </script>
</head>
<body>
  <aside>
    <h2>Wiki Pages</h2>
    <nav>${navHtml}</nav>
  </aside>
  <main>
    ${metaRows ? `<ul class="meta">${metaRows}</ul>` : ""}
    ${contentHtml}
  </main>
</body>
</html>`;
}

async function build() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const files = [];
  async function collectMarkdownFiles(dir) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        await collectMarkdownFiles(fullPath);
      } else if (entry.name.endsWith(".md")) {
        files.push(fullPath);
      }
    }
  }
  await collectMarkdownFiles(WIKI_DIR);
  files.sort();

  const pages = [];
  for (const file of files) {
    const relativePath = path
      .relative(WIKI_DIR, file)
      .split(path.sep)
      .join("/");
    const slug = path.basename(relativePath, ".md").toLowerCase();
    const category = path.posix.dirname(relativePath);
    const outputPath =
      category === "." ? "index.html" : `${category}/${slug}.html`;
    const raw = await fs.readFile(file, "utf8");
    const { meta, body } = parseFrontmatter(raw);
    pages.push({
      slug,
      title: meta.title || slug,
      meta,
      body,
      outputPath,
    });
  }

  const validSlugs = new Map(pages.map((p) => [p.slug, p.outputPath]));
  const pageBySlug = new Map(pages.map((p) => [p.slug, p]));
  const coreSlugs = [
    "editor-war",
    "unix-wars",
    "browser-wars",
    "protocol-wars",
  ];
  const additionalSlugs = [
    "framework-wars",
    "search-engine-wars",
    "social-network-wars",
    "app-store-wars",
    "content-format-wars",
    "open-source-license-wars",
    "dns-cdn-wars",
  ];
  const navLink = (slug) => {
    const page = pageBySlug.get(slug);
    return page
      ? `<a href="${escapeHtml(relativeHref(navCurrentOutputPath, page.outputPath))}">${escapeHtml(page.title)}</a>`
      : "";
  };
  let navCurrentOutputPath;
  const buildNavHtml = (currentOutputPath) => {
    navCurrentOutputPath = currentOutputPath;
    return (
      `<a href="${escapeHtml(relativeHref(currentOutputPath, "index.html"))}">Wiki Index</a>` +
      `<h3>Core Wars</h3>` +
      coreSlugs.map(navLink).join("") +
      `<h3>Additional Internet Wars</h3>` +
      additionalSlugs.map(navLink).join("")
    );
  };

  for (const page of pages) {
    const linkedMd = replaceWikiLinks(page.body, validSlugs, page.outputPath);
    const contentHtml = renderMermaid(marked.parse(linkedMd));
    const html = renderLayout({
      title: page.title,
      meta: page.meta,
      navHtml: buildNavHtml(page.outputPath),
      contentHtml,
    });
    const outputFile = path.join(OUT_DIR, ...page.outputPath.split("/"));
    await fs.mkdir(path.dirname(outputFile), { recursive: true });
    await fs.writeFile(outputFile, html, "utf8");
  }

  console.log(`Built ${pages.length} wiki pages in ${OUT_DIR}`);
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
