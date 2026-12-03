// Print the feedback reports from the last N days (default 7) as a JSON array, oldest first.
// Reads production KV through wrangler, so it needs `wrangler login`.
import { execFileSync } from "node:child_process";
import { fileURLToPath, URL } from "node:url";
import console from "node:console";
import process from "node:process";

const days = process.argv[2] === undefined ? 7 : Number(process.argv[2]);
if (!Number.isInteger(days) || days < 1) {
  console.error("Usage: npm run feedback -- [days]   (days is a positive integer, default 7)");
  process.exit(1);
}

const wrangler = fileURLToPath(new URL("../node_modules/wrangler/bin/wrangler.js", import.meta.url));
const run = (...args) => execFileSync(process.execPath, [wrangler, ...args], { encoding: "utf8" });

const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
// Keys look like feedback:<ISO time>:<id>; the ISO time has colons, so cut off the prefix and the id.
const stamp = (name) => Date.parse(name.slice("feedback:".length, name.lastIndexOf(":")));

const keys = JSON.parse(run("kv", "key", "list", "--binding", "OAUTH_KV", "--prefix", "feedback:", "--remote"))
  .map((k) => k.name)
  .filter((name) => stamp(name) >= cutoff)
  .sort();
const reports = keys.map((name) => JSON.parse(run("kv", "key", "get", name, "--binding", "OAUTH_KV", "--remote")));
console.log(JSON.stringify(reports, null, 2));
