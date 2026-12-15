import { getJson } from "./http.mjs";

const API = "https://en.wikipedia.org/w/api.php?format=json&formatversion=2&redirects=1&";

export const articleUrl = (title, revid) =>
  `https://en.wikipedia.org/w/index.php?title=${encodeURIComponent(title.replace(/ /g, "_"))}${revid ? `&oldid=${revid}` : ""}`;

const chunk = (list, size) => Array.from({ length: Math.ceil(list.length / size) }, (_, i) => list.slice(i * size, i * size + size));

/**
 * For each requested title: the article it resolves to (after redirects), its lead as plain text and its current
 * revision id, or null when there's no such article.
 */
export async function getSummaries(titles) {
  const result = {};
  for (const batch of chunk([...new Set(titles)], 20)) {
    const json = await getJson(
      API + `action=query&prop=extracts|revisions&exintro=1&explaintext=1&exlimit=20&rvprop=ids&titles=${encodeURIComponent(batch.join("|"))}`,
    );
    const resolve = new Map();
    for (const r of [...(json.query.normalized ?? []), ...(json.query.redirects ?? [])]) resolve.set(r.from, r.to);
    const pages = new Map(json.query.pages.map((p) => [p.title, p]));
    for (const title of batch) {
      let t = title;
      for (let i = 0; i < 3 && resolve.has(t); i++) t = resolve.get(t);
      const page = pages.get(t);
      result[title] = !page || page.missing || page.invalid
        ? null
        : { title: page.title, revid: page.revisions?.[0]?.revid ?? null, extract: page.extract?.trim() ?? "" };
    }
  }
  return result;
}

const ABBREVIATION = /(?:\b(?:e\.g|i\.e|etc|vs|St|Mt|Dr|Mr|Mrs|Ms|Jr|Sr|No|ca|approx)|\b[A-Z](?:\.[A-Z])*)\.$/;

/** A paragraph that can open a summary: long enough, not a lead-in to a list, not "This article…". */
const usable = (p) => p.length >= 60 && !/:$/.test(p) && !/^This (?:article|page)\b/i.test(p);

/**
 * Up to `sentences` sentences from the first usable paragraph, without parenthesised pronunciations and the like.
 * Paragraphs are separated by newlines, as in Wikipedia's plain-text extracts.
 */
export function shortSummary(text, sentences = 3) {
  const paragraphs = text.split("\n").map((p) => p.replace(/\s*\([^()]*\)/g, "").replace(/\s+/g, " ").trim());
  const paragraph = paragraphs.find(usable);
  if (!paragraph) return null;
  const out = [];
  let current = "";
  for (const piece of paragraph.split(/(?<=[.!?]["”]?)\s+(?=["“A-Z0-9])/)) {
    current = current ? `${current} ${piece}` : piece;
    if (ABBREVIATION.test(current)) continue; // "e.g." or "U.S." doesn't end a sentence
    out.push(current);
    current = "";
    if (out.length === sentences) break;
  }
  if (current && out.length < sentences) out.push(current);
  return out.join(" ").trim();
}

/** The article's top-level and second-level sections, with their anchors. */
export async function getSections(title) {
  const json = await getJson(API + `action=parse&prop=sections|revid&page=${encodeURIComponent(title)}`);
  if (!json?.parse) return null;
  return {
    revid: json.parse.revid,
    sections: json.parse.sections.map((s) => ({ title: stripHtml(s.line), anchor: s.anchor, level: s.toclevel, index: Number(s.index) })),
  };
}

/**
 * The paragraphs of one section as plain text, one per line. The section's own introduction comes first; its
 * subsections' paragraphs follow, so a summary prefers what's said about the topic as a whole.
 */
export async function getSectionParagraphs(title, index) {
  const json = await getJson(API + `action=parse&prop=text&disableeditsection=1&page=${encodeURIComponent(title)}&section=${index}`);
  const html = json?.parse?.text ?? "";
  const paragraphs = (part) =>
    [...part.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(([, p]) => stripHtml(p.replace(/<sup[\s\S]*?<\/sup>/g, "")).replace(/\s+/g, " ").trim());
  const sub = html.search(/<h3|<div class="mw-heading mw-heading3/);
  return sub < 0 ? paragraphs(html).join("\n") : [...paragraphs(html.slice(0, sub)), ...paragraphs(html.slice(sub))].join("\n");
}

/** The raw wikitext of an article's lead section (where the infobox lives). */
export async function getLeadWikitext(title) {
  const json = await getJson(API + `action=parse&prop=wikitext|revid&section=0&page=${encodeURIComponent(title)}`);
  if (!json?.parse) return null;
  return { title: json.parse.title, revid: json.parse.revid, wikitext: json.parse.wikitext };
}

/** Reads `| name = value` fields from the first infobox in some wikitext; values may span lines. */
export function infoboxFields(wikitext) {
  const fields = {};
  let depth = 0;
  let key = null;
  let value = "";
  const flush = () => {
    if (key) fields[key] = value.trim();
    key = null;
    value = "";
  };
  for (let i = 0; i < wikitext.length; i++) {
    const two = wikitext.slice(i, i + 2);
    if (two === "{{" || two === "[[") { depth++; value += two; i++; continue; }
    if (two === "}}" || two === "]]") {
      depth--;
      i++;
      if (depth === 0) flush(); // the template that held the field closed: lead prose isn't part of it
      else value += two;
      continue;
    }
    const ch = wikitext[i];
    if (ch === "|" && depth === 1) {
      flush();
      const m = /^\|\s*([\w -]+?)\s*=/.exec(wikitext.slice(i));
      if (m) { key = m[1].toLowerCase(); i += m[0].length - 1; }
      continue;
    }
    if (key) value += ch;
  }
  flush();
  return fields;
}

/** Turns an infobox value into plain text, keeping {{As of|2018}} as "2018". */
export function plainWikitext(value) {
  let text = value
    .replace(/<ref[^>]*\/>/g, "")
    .replace(/<ref[\s\S]*?<\/ref>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\{\{\s*as of\s*\|\s*(\d{4})[^{}]*\}\}/gi, "$1")
    .replace(/\{\{\s*(?:increase|decrease|steady)[^{}]*\}\}/gi, "")
    .replace(/\{\{\s*nowrap\s*\|([^{}]*)\}\}/gi, "$1")
    .replace(/\{\{\s*(?:US\$|USD)\s*\|?\s*([^{}|]*)[^{}]*\}\}/gi, "US$$$1");
  // Remaining templates carry no plain-text value we can trust; drop them innermost first.
  for (let i = 0; i < 5; i++) text = text.replace(/\{\{[^{}]*\}\}/g, "");
  return text
    .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, "$1")
    .replace(/\[https?:\S+\s([^\]]*)\]/g, "$1")
    .replace(/'''?/g, "")
    .replace(/<br\s*\/?>/gi, ", ")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function stripHtml(html) {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}
