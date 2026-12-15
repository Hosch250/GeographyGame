/**
 * Landscape themes: a 16×16 map pattern and a 360×150 postcard scene each. Which places get which themes is decided
 * by tools/atlas-map/build-data.mjs (hand table, latitude, climate zone, exports and culture) and shipped in decks.json.
 * Patterns and scenes are SVG markup strings, built once.
 */

export type ThemeKey =
  | "ice" | "boreal" | "temperate" | "mountain" | "desert" | "steppe" | "savanna" | "rainforest" | "med" | "paddy" | "islands"
  | "oil" | "plantation" | "mines" | "harbour" | "vineyard";

export type Theme = { name: string; base: string; ink: string; why: string };

export const THEMES: Record<ThemeKey, Theme> = {
  ice: { name: "Ice and glaciers", base: "#dfe9f2", ink: "#9fb9d1", why: "landscape" },
  boreal: { name: "Boreal forest", base: "#4f7d63", ink: "#2b5440", why: "landscape" },
  temperate: { name: "Fields and woods", base: "#86a86b", ink: "#5a7f45", why: "landscape" },
  mountain: { name: "Mountains", base: "#9d917f", ink: "#f2efe9", why: "landscape" },
  desert: { name: "Desert", base: "#e0c287", ink: "#b8914e", why: "landscape" },
  steppe: { name: "Steppe", base: "#c8bf82", ink: "#988c4c", why: "landscape" },
  savanna: { name: "Savanna", base: "#d3a35c", ink: "#8f6428", why: "landscape" },
  rainforest: { name: "Rainforest", base: "#2f8a5c", ink: "#16583a", why: "landscape" },
  med: { name: "Mediterranean", base: "#c79469", ink: "#8a5d3a", why: "landscape" },
  paddy: { name: "Rice terraces", base: "#9cc46b", ink: "#5f8f35", why: "landscape" },
  islands: { name: "Islands and reefs", base: "#7fcfb4", ink: "#2f8f86", why: "landscape" },
  oil: { name: "Oil and gas", base: "#b9a27a", ink: "#3d3428", why: "exports" },
  plantation: { name: "Plantations", base: "#6f9a4a", ink: "#2c5320", why: "exports" },
  mines: { name: "Mines", base: "#a8846a", ink: "#4a3426", why: "exports" },
  harbour: { name: "Fishing harbours", base: "#5b93b0", ink: "#e8f2f7", why: "exports" },
  vineyard: { name: "Vineyards", base: "#9a7a9e", ink: "#4d2f52", why: "exports" },
};
export const THEME_KEYS = Object.keys(THEMES) as ThemeKey[];
export const themeOf = (k: string): Theme => THEMES[k as ThemeKey] ?? THEMES.temperate;

/** The motif drawn on a 16×16 cell, in `ink`. */
export function patternBody(t: string, ink: string): string {
  const s = `stroke="${ink}" fill="none" stroke-width="1.3" stroke-linecap="round"`;
  switch (t) {
    case "ice": return `<path d="M2 5h6M10 13h5M1 14h3M11 4l3 2" ${s}/>`;
    case "boreal": return `<path d="M4.5 1.5l3 5.5h-6zM12.5 9.5l3 5.5h-6z" fill="${ink}"/>`;
    case "temperate": return `<circle cx="4" cy="4" r="2" fill="${ink}"/><circle cx="12" cy="12" r="2" fill="${ink}"/><path d="M9 4h6M1 12h6" ${s} opacity=".6"/>`;
    case "mountain": return `<path d="M1 8l3.5-5 3.5 5M9 16l3.5-5 3.5 5" ${s} opacity=".85"/>`;
    case "desert": return `<path d="M0 6q4-4 8 0t8 0M0 14q4-4 8 0t8 0" ${s}/>`;
    case "steppe": return `<path d="M3 6v-3M5 6v-4M7 6v-3M11 14v-3M13 14v-4M15 14v-3" ${s}/>`;
    case "savanna": return `<path d="M4.5 8.5v-3" ${s}/><ellipse cx="4.5" cy="5" rx="3.4" ry="1.2" fill="${ink}"/><circle cx="12" cy="13" r="1" fill="${ink}"/>`;
    case "rainforest": return `<ellipse cx="4" cy="4" rx="3" ry="1.6" transform="rotate(-35 4 4)" fill="${ink}"/><ellipse cx="12" cy="7" rx="3" ry="1.6" transform="rotate(30 12 7)" fill="${ink}"/><ellipse cx="6" cy="12.5" rx="3" ry="1.6" transform="rotate(20 6 12.5)" fill="${ink}"/>`;
    case "med": return `<path d="M0 6.5h16M0 14.5h16" ${s} opacity=".55"/><circle cx="4" cy="4.5" r="1.5" fill="${ink}"/><circle cx="12" cy="12.5" r="1.5" fill="${ink}"/>`;
    case "paddy": return `<path d="M0 4q4 2 8 0t8 0M0 9.5q4 2 8 0t8 0M0 15q4 2 8 0t8 0" ${s}/>`;
    case "islands": return `<path d="M1 6q2-2 4 0t4 0M8 13q2-2 4 0t4 0" ${s}/>`;
    case "oil": return `<path d="M2 8l2.5-6.5L7 8M3 5.5h3" ${s}/><path d="M12 9.5q-2 3 0 4.5q2-1.5 0-4.5z" fill="${ink}"/>`;
    case "plantation": return `<circle cx="3" cy="4" r="1.7" fill="${ink}"/><circle cx="8" cy="4" r="1.7" fill="${ink}"/><circle cx="13" cy="4" r="1.7" fill="${ink}"/><path d="M0 9h16" ${s} opacity=".45"/><circle cx="5.5" cy="13" r="1.7" fill="${ink}"/><circle cx="10.5" cy="13" r="1.7" fill="${ink}"/>`;
    case "mines": return `<path d="M1 7h3V5h3V3h3M7 15h3v-2h3v-2h3" ${s}/><path d="M12.5 3l1.5 1.5-1.5 1.5-1.5-1.5z" fill="${ink}"/>`;
    case "harbour": return `<path d="M2 6h7l-1.5 2h-4z" fill="${ink}"/><path d="M5.5 6V1.5l2.5 4" ${s}/><path d="M7 14q2-2 4 0t4 0" ${s} opacity=".7"/>`;
    case "vineyard": return `<path d="M3 1v6M8 1v6M13 1v6M5.5 9v6M10.5 9v6" ${s} stroke-dasharray="1.2 1.8"/>`;
  }
  return "";
}

/** Pattern markup for a cell of `size`×`size`: one theme fills it; several alternate in staggered cells, on the first theme's base. */
export function patternMarkup(id: string, themes: string[], base: string, inkFor: (t: string) => string): string {
  const n = Math.max(1, Math.min(themes.length, 3));
  const size = 16 * n;
  let body = `<rect width="${size}" height="${size}" fill="${base}"/>`;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const t = themes[(c + r) % n];
      body += `<g transform="translate(${c * 16} ${r * 16})">${patternBody(t, inkFor(t))}</g>`;
    }
  }
  return `<pattern id="${id}" class="pat" patternUnits="userSpaceOnUse" width="${size}" height="${size}">${body}</pattern>`;
}

/* ---------- postcard scenes (360×150) ---------- */

const sky = (id: string, a: string, b: string) =>
  `<defs><linearGradient id="sky-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="360" height="150" fill="url(#sky-${id})"/>`;

const SCENES: Record<ThemeKey, () => string> = {
  ice: () => sky("ice", "#1c3a63", "#7fb3d9") + `<path d="M0 40q90-30 180 0t180-10" stroke="#7fe3b8" stroke-width="10" fill="none" opacity=".35"/><path d="M0 105l40-22 30 14 50-30 40 26 60-18 50 20 40-12 50 14v53H0z" fill="#eef5fb"/><path d="M0 125q60-10 120 0t120 0 120-4v29H0z" fill="#cfe2f1"/><path d="M120 67l20 15-10 0zM70 97l-12 12" stroke="#b5cde2" stroke-width="2" fill="none"/>`,
  boreal: () => sky("boreal", "#26476a", "#a9c3cf") + `<path d="M0 110q90-25 180-5t180-10v55H0z" fill="#355f4a"/>` + Array.from({ length: 16 }, (_, i) => { const x = 8 + i * 23 + (i % 3) * 4, h = 40 + (i * 37) % 28; return `<path d="M${x} ${130 - h}l11 ${h * .45}h-6l9 ${h * .3}h-6l9 ${h * .3}h-34l9-${h * .3}h-6l9-${h * .3}h-6z" transform="translate(-6 0)" fill="#1f4433"/>`; }).join("") + `<rect y="128" width="360" height="22" fill="#2b5240"/>`,
  temperate: () => sky("temperate", "#5e9fd6", "#cfe6f4") + `<circle cx="300" cy="34" r="14" fill="#fff4c2"/><path d="M0 100q70-35 150-10t210-5v65H0z" fill="#8db86f"/><path d="M0 120q100-30 200 0t160-6v36H0z" fill="#6f9e52"/><path d="M40 140l60-30M110 146l70-38M190 150l60-36" stroke="#a9c98d" stroke-width="2"/>` + [[70, 88], [96, 92], [250, 86], [272, 90]].map(([x, y]) => `<rect x="${x - 1.5}" y="${y}" width="3" height="10" fill="#5b4632"/><circle cx="${x}" cy="${y - 4}" r="9" fill="#4d7d3a"/>`).join(""),
  mountain: () => sky("mountain", "#4f87c2", "#d7e7f3") + `<path d="M0 150V95l50-45 35 30 55-60 50 55 40-35 60 55 40-25 30 20v60z" fill="#7d7468"/><path d="M140 20l-22 24 12-2 10 8 10-8 12 4z M50 50l-14 13 10-1 4 5 6-6 8 3zM230 40l-14 12 9 0 5 5 6-5 9 1z" fill="#fff"/><path d="M0 150v-30q90-20 180 0t180-12v42z" fill="#5f8a55"/>`,
  desert: () => sky("desert", "#f0b65d", "#fbe3b0") + `<circle cx="80" cy="44" r="18" fill="#fff6dc"/><path d="M0 105q60-30 130-5t120-10 110 5v55H0z" fill="#e2b56f"/><path d="M0 125q90-25 180 0t180-5v30H0z" fill="#cf9b52"/><path d="M40 112v-28M40 94h-8v-10M40 100h8v-9" stroke="#5f7a3a" stroke-width="5" stroke-linecap="round" fill="none"/>`,
  steppe: () => sky("steppe", "#6ea3d6", "#e3eef7") + `<path d="M40 40q30-12 60 0M180 30q40-14 80 0" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".7"/><path d="M0 108h360v42H0z" fill="#cbbf7c"/><path d="M0 108q180-6 360 0" stroke="#b3a663" stroke-width="2" fill="none"/>` + Array.from({ length: 40 }, (_, i) => `<path d="M${i * 9 + 3} ${150 - (i % 4) * 6}v-${8 + (i % 3) * 4}" stroke="#a3964f" stroke-width="2"/>`).join(""),
  savanna: () => sky("savanna", "#e7793d", "#f8c76e") + `<circle cx="180" cy="98" r="34" fill="#ffd98a"/><path d="M0 112h360v38H0z" fill="#b97b35"/><path d="M80 112v-34M80 82q-20-6-30-2M80 82q20-6 34-2" stroke="#3a2614" stroke-width="4" fill="none"/><ellipse cx="80" cy="76" rx="40" ry="8" fill="#3a2614"/><path d="M280 112v-22" stroke="#3a2614" stroke-width="3"/><ellipse cx="280" cy="88" rx="22" ry="5" fill="#3a2614"/>`,
  rainforest: () => sky("rainforest", "#4f9c7c", "#bfe3c9") + ([["#1f6b47", 60], ["#17573a", 85], ["#0f442c", 112]] as const).map(([c, y]) => `<path d="M0 ${y + 20}` + Array.from({ length: 10 }, (_, i) => `q18 -${22 + (i * 7) % 14} 36 0`).join("") + `V150H0z" fill="${c}"/>`).join("") + `<path d="M300 150q-10-40 10-80M300 70q-26-6-40 10M300 70q24-10 40 4M300 70q-6-22 -24-28" stroke="#0b3221" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  med: () => sky("med", "#3c86c9", "#bfe0f4") + `<path d="M0 90h360v60H0z" fill="#2f78b8"/><path d="M150 150V95l60-20 150 10v65z" fill="#d9a77c"/><path d="M160 120h200M175 105h185" stroke="#bf8a5c" stroke-width="3"/>` + [[200, 98], [240, 96], [290, 99], [330, 97], [220, 115], [280, 115], [320, 115]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#6f7f3e"/>`).join("") + `<rect x="250" y="70" width="26" height="22" fill="#fff"/><path d="M247 71l16-10 16 10z" fill="#c4572f"/>`,
  paddy: () => sky("paddy", "#7cb7cf", "#e6f2e1") + [0, 1, 2, 3, 4].map((i) => `<path d="M0 ${70 + i * 18}q90 ${-10 + i * 2} 180 0t180 ${-4}V150H0z" fill="${["#b9d98f", "#a5cd75", "#8fbf5e", "#7cb04d", "#6a9f40"][i]}"/><path d="M0 ${70 + i * 18}q90 ${-10 + i * 2} 180 0t180 ${-4}" stroke="#d9ecc0" stroke-width="2" fill="none"/>`).join(""),
  islands: () => sky("islands", "#3fa7d6", "#c9ecf5") + `<path d="M0 100h360v50H0z" fill="#1f8fb8"/><path d="M0 118q30-6 60 0t60 0 60 0 60 0 60 0 60 0" stroke="#7fd3ea" stroke-width="2" fill="none"/><ellipse cx="220" cy="102" rx="70" ry="10" fill="#f1dfa8"/><path d="M220 100q4-30 -6-56" stroke="#6b4a2a" stroke-width="5" fill="none"/><path d="M214 44q-26 0 -36 16M214 44q24-4 34 14M214 44q-12-20 -30-20M214 44q16-18 32-14" stroke="#2f8a4f" stroke-width="6" fill="none" stroke-linecap="round"/>`,
  oil: () => sky("oil", "#e9a65a", "#f7dcae") + `<circle cx="290" cy="46" r="16" fill="#fff1cf"/><path d="M0 112q90-14 180-4t180-6v48H0z" fill="#c9a26a"/><path d="M60 112l18-66 18 66M66 90h24M70 74h16M74 60h8" stroke="#3d3428" stroke-width="3.5" fill="none" stroke-linejoin="round"/><path d="M210 112v-26M190 112h40M180 70l60 14" stroke="#3d3428" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M178 66l-8 10 14 2z" fill="#3d3428"/><circle cx="210" cy="78" r="6" fill="#3d3428"/><path d="M120 112v-24h22v24M300 112v-18h26v18" fill="#8c7a5c"/>`,
  plantation: () => sky("plantation", "#77b3d8", "#e2f0e0") + [0, 1, 2, 3].map((i) => `<path d="M0 ${78 + i * 18}q90 -14 180 -2t180 -8V150H0z" fill="${["#86b05a", "#76a24c", "#66943f", "#578634"][i]}"/>` + Array.from({ length: 16 }, (_, j) => `<circle cx="${j * 24 + (i % 2) * 12}" cy="${84 + i * 18 - (j < 8 ? j : 16 - j) * 0.6}" r="6" fill="${["#4f7d2c", "#467226", "#3c6620", "#325a1a"][i]}"/>`).join("")).join("") + `<path d="M318 150q-6-46 6-70M324 80q-22-4-32 10M324 80q20-8 32 4M324 80q-4-18-20-24M324 80q10-16 26-14" stroke="#2c4a18" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  mines: () => sky("mines", "#8fb5d4", "#e9e2d4") + `<path d="M0 84h360v66H0z" fill="#b48a66"/><path d="M40 84l30 14h220l30-14M70 98l25 14h170l25-14M95 112l22 14h126l22-14M117 126l20 12h86l20-12" stroke="#7d5a40" stroke-width="3" fill="none"/><path d="M137 138h86l-10 12h-66z" fill="#6b4a33"/><rect x="230" y="104" width="30" height="12" rx="2" fill="#e5b33d"/><path d="M230 104l-10-8h22z" fill="#e5b33d"/><circle cx="236" cy="118" r="3.5" fill="#2a2a2a"/><circle cx="254" cy="118" r="3.5" fill="#2a2a2a"/><path d="M300 84V40h10v44M296 48h18" stroke="#5b5b5b" stroke-width="4" fill="none"/>`,
  harbour: () => sky("harbour", "#4c8fc9", "#cde6f6") + `<path d="M0 92h360v58H0z" fill="#2b6f9e"/><path d="M0 110q30-6 60 0t60 0 60 0 60 0 60 0 60 0M0 130q30-6 60 0t60 0 60 0 60 0 60 0 60 0" stroke="#78b6e2" stroke-width="2" fill="none" opacity=".7"/><path d="M220 92h140v14H220z" fill="#8a6a4a"/><path d="M232 106v30M262 106v30M292 106v30M322 106v30" stroke="#6b4f35" stroke-width="4"/><path d="M60 108h70l-10 14H72z" fill="#d84b3a"/><path d="M92 108V64M92 66l26 38H92" stroke="#3b3b3b" stroke-width="2" fill="#f5f1e6"/><path d="M150 118h46l-7 10h-32z" fill="#f2c14a"/><path d="M170 118V92l16 22" stroke="#3b3b3b" stroke-width="2" fill="none"/><circle cx="300" cy="40" r="4" fill="#fff"/><path d="M250 50q6-6 12 0M274 34q6-6 12 0" stroke="#fff" stroke-width="2" fill="none"/>`,
  vineyard: () => sky("vineyard", "#86b4dc", "#f2e4cf") + `<path d="M0 96q90-40 180-20t180-6v80H0z" fill="#a7b56a"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${-20 + i * 46} 150Q${40 + i * 40} 110 ${90 + i * 36} 86" stroke="#5b6a2e" stroke-width="5" stroke-dasharray="2 6" fill="none"/>`).join("") + `<rect x="270" y="58" width="44" height="28" fill="#efe3cc"/><path d="M264 60l28-18 28 18z" fill="#b5523a"/><rect x="286" y="70" width="10" height="16" fill="#6b4a33"/><path d="M240 86v-26M240 64q-10-4-14 4M240 64q10-6 16 2" stroke="#4a5a28" stroke-width="3" fill="none"/>`,
};
const sceneCache = new Map<string, string>();
/** Inner markup of a postcard scene (wrap in <svg viewBox="0 0 360 150">). */
export function sceneSvg(t: string): string {
  let s = sceneCache.get(t);
  if (!s) {
    s = (SCENES[t as ThemeKey] ?? SCENES.temperate)();
    sceneCache.set(t, s);
  }
  return s;
}

/* ---------- transport ---------- */

export type LinkKind = "water" | "river" | "rail" | "road" | "air" | "ship";

export const linkKind = (n: string): LinkKind =>
  /River/.test(n) ? "river"
  : /Rail|Express|Trans-Siberian/.test(n) ? "rail"
  : /Highway|Road/.test(n) ? "road"
  : /Flight|Hopper|Hub/.test(n) ? "air"
  : /Cruise/.test(n) ? "ship"
  : "water";

export const KIND_ORDER: LinkKind[] = ["water", "river", "road", "rail", "ship", "air"];
export const LINK_KIND_NAME: Record<LinkKind, string> = { water: "sea or ocean", river: "river", rail: "railway", road: "road", air: "flights", ship: "cruise" };

export const LINK_ICON: Record<LinkKind, string> = {
  water: `<path d="M-5 -1q2.5-2.5 5 0t5 0M-5 3q2.5-2.5 5 0t5 0" stroke="#7fb8ee"/>`,
  river: `<path d="M-5 -4q5 0 4 4t5 4" stroke="#5fa8e8"/>`,
  rail: `<path d="M-5 -4v8M5 -4v8M-5 -2h10M-5 2h10" stroke="#c3ccd8"/>`,
  road: `<path d="M-3 5l2-10M3 5l-2-10M0 -1v2" stroke="#e0bd72"/>`,
  air: `<path d="M-5 1l10-4-3 5-3 3z" stroke="#dbe8f7"/>`,
  ship: `<path d="M-5 1h10l-2 3h-6zM-2 1v-4h4v4" stroke="#7fd3ea"/>`,
};

export const LINK_SCENES: Record<LinkKind, string> = {
  water: `<rect width="360" height="150" fill="#2c6fa8"/>${[30, 60, 90, 120].map((y, i) => `<path d="M${-20 + i * 9} ${y}q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" stroke="#6fb0e0" stroke-width="3" fill="none" opacity=".7"/>`).join("")}`,
  river: `<rect width="360" height="150" fill="#7fa66a"/><path d="M-10 40q80-30 140 20t120 30 120-20" stroke="#3d82bf" stroke-width="30" fill="none"/><path d="M-10 40q80-30 140 20t120 30 120-20" stroke="#6fb0e0" stroke-width="6" fill="none" stroke-dasharray="10 14"/>`,
  rail: `<rect width="360" height="150" fill="#8d9a7a"/><path d="M0 110h360" stroke="#5b4632" stroke-width="22"/>${Array.from({ length: 24 }, (_, i) => `<rect x="${i * 16}" y="96" width="6" height="28" fill="#3d2f22"/>`).join("")}<path d="M0 103h360M0 117h360" stroke="#c9ced6" stroke-width="3"/><rect x="40" y="62" width="120" height="34" rx="6" fill="#c4572f"/><rect x="50" y="68" width="18" height="12" fill="#cfe0f5"/><rect x="78" y="68" width="18" height="12" fill="#cfe0f5"/><rect x="106" y="68" width="18" height="12" fill="#cfe0f5"/>`,
  road: `<rect width="360" height="150" fill="#c9b27a"/><path d="M150 0h60l110 150H40z" fill="#4a4f57"/><path d="M180 0v150" stroke="#f5d36b" stroke-width="4" stroke-dasharray="14 12"/>`,
  air: `<rect width="360" height="150" fill="#5ea2db"/><path d="M40 50q20-10 50 0M220 100q30-14 70 0" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".6"/><path d="M60 120Q180 20 320 60" stroke="#fff" stroke-width="2" stroke-dasharray="6 6" fill="none"/><path d="M300 52l22 6-20 8-4 10-4-2 2-9-12-2-4 5-3-1 3-8z" fill="#fff"/>`,
  ship: `<rect width="360" height="150" fill="#9fd4ee"/><rect y="98" width="360" height="52" fill="#2c7fb3"/><path d="M90 98h170l-20 22H112z" fill="#fff"/><rect x="120" y="76" width="110" height="22" fill="#fff"/><rect x="140" y="60" width="70" height="16" fill="#f2f2f2"/><rect x="190" y="44" width="14" height="16" fill="#c4572f"/>`,
};
