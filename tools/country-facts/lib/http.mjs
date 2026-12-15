import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Wikimedia asks automated clients for a contact (URL or email) in the User-Agent and throttles anonymous ones harder;
// set COUNTRY_FACTS_CONTACT to add one.
const USER_AGENT = `GeographyGameCountryFacts/1.0 (build-time data generator${process.env.COUNTRY_FACTS_CONTACT ? "; " + process.env.COUNTRY_FACTS_CONTACT : ""})`;

let cacheDir = null;
let refresh = false;
const fetchedThisRun = new Set();

/** Responses are cached on disk so a re-run is fast and gentle on the APIs; --refresh ignores the cache. */
export function configureHttp(options) {
  cacheDir = options.cacheDir;
  refresh = options.refresh;
  mkdirSync(cacheDir, { recursive: true });
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// One queue per host, so Wikipedia's throttle doesn't slow down the World Bank.
const lastCall = new Map();
const GAP_MS = { "en.wikipedia.org": 6000, "query.wikidata.org": 1000, "commons.wikimedia.org": 1000, "upload.wikimedia.org": 1000 };

async function throttle(host) {
  const gap = GAP_MS[host] ?? 150;
  const wait = (lastCall.get(host) ?? 0) + gap - Date.now();
  lastCall.set(host, Math.max(Date.now(), (lastCall.get(host) ?? 0) + gap));
  if (wait > 0) await sleep(wait);
}

async function download(url, attempt = 1) {
  const host = new URL(url).host;
  await throttle(host);
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT, Accept: "application/json" } });
  if ((res.status === 429 || res.status >= 500) && attempt < 10) {
    const retryAfter = Number(res.headers.get("retry-after")) || Math.min(2 ** attempt, 60);
    console.warn(`  ${res.status} from ${host}, retrying in ${retryAfter}s`);
    await sleep(retryAfter * 1000);
    return download(url, attempt + 1);
  }
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res.text();
}

/** GET a URL and return its body as text (null for 404), cached by URL. */
export async function getText(url) {
  const file = join(cacheDir, createHash("sha1").update(url).digest("hex") + ".txt");
  if ((!refresh || fetchedThisRun.has(file)) && existsSync(file)) {
    const cached = readFileSync(file, "utf8");
    return cached === "\u0000404" ? null : cached;
  }
  const body = await download(url);
  writeFileSync(file, body ?? "\u0000404");
  fetchedThisRun.add(file);
  return body;
}

export async function getJson(url) {
  const text = await getText(url);
  if (text == null) return null;
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`Not JSON from ${url}: ${text.slice(0, 120)}`);
  }
}

/** GET a URL as bytes (null for 404), cached by URL like getText. */
export async function getBytes(url, attempt = 1) {
  const file = join(cacheDir, createHash("sha1").update(url).digest("hex") + ".bin");
  if ((!refresh || fetchedThisRun.has(file)) && existsSync(file)) {
    const cached = readFileSync(file);
    return cached.length === 0 ? null : cached;
  }
  const host = new URL(url).host;
  await throttle(host);
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if ((res.status === 429 || res.status >= 500) && attempt < 10) {
    const retryAfter = Number(res.headers.get("retry-after")) || Math.min(2 ** attempt, 60);
    console.warn(`  ${res.status} from ${host}, retrying in ${retryAfter}s`);
    await sleep(retryAfter * 1000);
    return getBytes(url, attempt + 1);
  }
  if (!res.ok && res.status !== 404) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  const body = res.status === 404 ? Buffer.alloc(0) : Buffer.from(await res.arrayBuffer());
  writeFileSync(file, body);
  fetchedThisRun.add(file);
  return body.length ? body : null;
}
