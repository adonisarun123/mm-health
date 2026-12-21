#!/usr/bin/env node
/**
 * Submits changed pages to IndexNow (Bing, Yandex, Seznam, Naver and others share submissions).
 *
 * "Changed" means the page's date in lib/lastmod.json moved between two commits, which
 * happens only when its content changed (see scripts/lastmod.mjs). Removed pages are sent
 * too, so engines recrawl and drop them.
 *
 *   node scripts/indexnow.mjs --from <sha> --to <sha> [--wait-for <sha>] [--dry-run]
 *   node scripts/indexnow.mjs --all [--wait-for <sha>] [--dry-run]
 *
 * --wait-for polls /api/build until the live site reports that commit, so engines never
 * fetch a page before the new version is deployed.
 */
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SITE = (process.env.SITE_URL || "https://www.monkmantra.com").replace(/\/$/, "");
const ENDPOINT = "https://api.indexnow.org/indexnow";
const NOT_INDEXED = [/^\/thank-you$/, /^\/lp\//];

const argv = process.argv.slice(2);
const opt = (name) => { const i = argv.indexOf(name); return i >= 0 ? argv[i + 1] : undefined; };
const flag = (name) => argv.includes(name);

const keyFile = fs.readdirSync(path.join(ROOT, "public")).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) throw new Error("No IndexNow key file (public/<32 hex>.txt)");
const KEY = keyFile.replace(/\.txt$/, "");

function manifestAt(sha) {
  if (!sha || /^0+$/.test(sha)) return null;
  try {
    return JSON.parse(execFileSync("git", ["show", `${sha}:lib/lastmod.json`], { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }));
  } catch {
    return null; // the manifest did not exist yet at that commit
  }
}

function changedRoutes() {
  const now = JSON.parse(fs.readFileSync(path.join(ROOT, "lib/lastmod.json"), "utf8"));
  if (flag("--all")) return Object.keys(now);
  const after = manifestAt(opt("--to")) || now;
  const before = manifestAt(opt("--from"));
  if (!before) return Object.keys(after); // first run with a manifest: submit everything once
  const changed = Object.keys(after).filter((r) => before[r] !== after[r]);
  const removed = Object.keys(before).filter((r) => !(r in after));
  return [...changed, ...removed];
}

async function waitForDeploy(sha) {
  const deadline = Date.now() + 20 * 60e3;
  for (;;) {
    let live = null;
    try {
      const r = await fetch(`${SITE}/api/build`, { cache: "no-store" });
      if (r.ok) live = (await r.json()).commit;
    } catch {}
    if (live === sha) return console.log(`Live site is on ${sha.slice(0, 7)}.`);
    if (live === null && Date.now() > deadline - 16 * 60e3) {
      // The deployment does not report its commit (e.g. a CLI deploy): give it a few minutes and go.
      return console.log("Live site does not report a commit; continuing after a 4 minute wait.");
    }
    if (Date.now() > deadline) throw new Error(`Live site still not on ${sha.slice(0, 7)} after 20 minutes (reports ${live}).`);
    await new Promise((r) => setTimeout(r, 15e3));
  }
}

const routes = changedRoutes().filter((r) => !NOT_INDEXED.some((re) => re.test(r))).sort();
const urls = routes.map((r) => (r === "/" ? `${SITE}/` : `${SITE}${r}`));
if (!urls.length) {
  console.log("No page content changed; nothing to submit.");
  process.exit(0);
}
console.log(`${urls.length} URL(s):\n  ${urls.join("\n  ")}`);
if (flag("--dry-run")) process.exit(0);
if (opt("--wait-for")) await waitForDeploy(opt("--wait-for"));

for (let i = 0; i < urls.length; i += 10000) {
  const body = { host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls.slice(i, i + 10000) };
  const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" }, body: JSON.stringify(body) });
  console.log(`IndexNow: HTTP ${res.status} ${res.statusText}`);
  // 200 = accepted, 202 = accepted while the key is being verified (normal on the first submission).
  if (res.status !== 200 && res.status !== 202) {
    console.error(await res.text());
    process.exit(1);
  }
}
