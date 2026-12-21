#!/usr/bin/env node
/**
 * Keeps lib/lastmod.json: the date each page's content last changed.
 *
 * For every route it hashes the files that make up that page's content and compares the
 * hash with the one stored in scripts/lastmod-hashes.json. A changed hash means the page
 * changed, so its date moves to now. Unchanged pages keep their date, so dateModified,
 * the sitemap's <lastmod> and IndexNow submissions only move when content really moves.
 *
 * Runs from the pre-commit hook (.githooks/pre-commit). Flags:
 *   --rebaseline   store the current hashes without moving any date (refactors, metadata plumbing)
 *   --check        exit 1 if any page changed and the manifest was not updated (CI)
 */
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { execFileSync } from "child_process";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "lib/lastmod.json");
const HASHES = path.join(ROOT, "scripts/lastmod-hashes.json");
const args = new Set(process.argv.slice(2));

const rel = (p) => path.relative(ROOT, p);
const read = (p) => fs.readFileSync(p, "utf8").replace(/[ \t]+$/gm, "");
const sha = (s) => crypto.createHash("sha1").update(s).digest("hex").slice(0, 16);

/** Now, in IST with offset, e.g. 2026-12-21T14:05:00+05:30 */
function nowIst() {
  const d = new Date(Date.now() + 5.5 * 3600e3);
  return d.toISOString().replace(/\.\d{3}Z$/, "+05:30");
}

function gitDate(files) {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...files], { cwd: ROOT, encoding: "utf8" }).trim();
    return out || null;
  } catch {
    return null;
  }
}

/** route -> { files: [...], text: string to hash, seed?: date } */
const routes = new Map();

// 1. App routes: page.tsx plus the layout and other files that sit beside it.
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name.startsWith("[") || e.name === "api") continue;
      walk(p);
    } else if (e.name === "page.tsx") {
      const route = "/" + path.relative(path.join(ROOT, "app"), dir).split(path.sep).filter((s) => !s.startsWith("(")).join("/");
      const r = route === "/" ? "/" : route.replace(/\/$/, "");
      const siblings = fs.readdirSync(dir, { withFileTypes: true })
        .filter((f) => f.isFile() && /\.(tsx?|json|md)$/.test(f.name))
        .map((f) => path.join(dir, f.name))
        .filter((f) => r !== "/" || !/\/layout\.tsx$/.test(f)); // root layout is site chrome, not homepage content
      const files = siblings.sort();
      routes.set(r, { files: files.map(rel), text: files.map(read).join("\n") });
    }
  }
}
walk(path.join(ROOT, "app"));

// 2. Legal pages read their copy from content/legal.
for (const f of fs.readdirSync(path.join(ROOT, "content/legal"))) {
  const r = "/" + f.replace(/\.json$/, "");
  const entry = routes.get(r);
  if (entry) {
    entry.files.push(`content/legal/${f}`);
    entry.text += "\n" + read(path.join(ROOT, "content/legal", f));
  }
}

// 3. Blog posts, the blog index and the four topic pages.
const posts = fs.readdirSync(path.join(ROOT, "content/posts")).filter((f) => f.endsWith(".json"))
  .map((f) => ({ file: `content/posts/${f}`, raw: read(path.join(ROOT, "content/posts", f)) }))
  .map((x) => ({ ...x, p: JSON.parse(x.raw) }));
const topicOf = (p) => {
  const c = (p.category || "").toLowerCase();
  if (c.includes("health")) return "healthcare-marketing";
  if (c.includes("hospitality") || c.includes("travel")) return "travel-hospitality-marketing";
  if (c.includes("d2c") || c.includes("ecommerce")) return "d2c-ecommerce-marketing";
  return "growth-strategy";
};
const card = ({ p }) => [p.slug, p.title, p.excerpt, p.date, p.category || ""].join("|");
for (const x of posts) {
  routes.set(`/blog/${x.p.slug}`, { files: [x.file], text: x.raw, seed: x.p.updated || x.p.date });
}
const index = routes.get("/blog");
if (index) index.text += "\n" + posts.map(card).sort().join("\n");
for (const t of ["growth-strategy", "d2c-ecommerce-marketing", "travel-hospitality-marketing", "healthcare-marketing"]) {
  const inTopic = posts.filter((x) => topicOf(x.p) === t);
  routes.set(`/blog/category/${t}`, {
    files: ["app/blog/category/[topic]/page.tsx", ...inTopic.map((x) => x.file)],
    text: read(path.join(ROOT, "app/blog/category/[topic]/page.tsx")) + "\n" + inTopic.map(card).sort().join("\n"),
  });
}

// Compare with stored hashes.
const prevDates = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
const prevHashes = fs.existsSync(HASHES) ? JSON.parse(fs.readFileSync(HASHES, "utf8")) : {};
const dates = {};
const hashes = {};
const changed = [];
const now = nowIst();

for (const r of [...routes.keys()].sort()) {
  const { files, text, seed } = routes.get(r);
  const h = sha(text);
  hashes[r] = h;
  if (prevDates[r] && prevHashes[r] === h) {
    dates[r] = prevDates[r];
  } else if (prevDates[r] && args.has("--rebaseline")) {
    dates[r] = prevDates[r];
  } else if (!prevDates[r]) {
    // First time we see this route: take the date from history, not today.
    dates[r] = seed || gitDate(files) || now;
    if (!seed && !gitDate(files)) changed.push(r);
  } else {
    dates[r] = now;
    changed.push(r);
  }
}
const removed = Object.keys(prevDates).filter((r) => !routes.has(r));

if (args.has("--check")) {
  if (changed.length || removed.length) {
    console.error(`lastmod: out of date for ${[...changed, ...removed].join(", ")}. Run: node scripts/lastmod.mjs`);
    process.exit(1);
  }
  process.exit(0);
}

fs.writeFileSync(OUT, JSON.stringify(dates, null, 1) + "\n");
fs.writeFileSync(HASHES, JSON.stringify(hashes, null, 1) + "\n");
if (changed.length) console.log(`lastmod: ${changed.length} page(s) changed: ${changed.join(", ")}`);
if (removed.length) console.log(`lastmod: ${removed.length} page(s) removed: ${removed.join(", ")}`);
