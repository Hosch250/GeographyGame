// Writes GeographyGame.Games/Decks/<ClassName>.cs from an empire module in this folder: a history deck of provinces
// as they were, played like a continent (design/historical-geography.md).
//   node export-cs.mjs romanempire [...]
//
// An empire module exports:
//   meta:      { className, title, year, tileSet }
//   provinces: [[code, name, copies, capital, today, note?], ...]
//   borders:   [[a, b], ...]  land borders and short sea crossings
//   links:     [[code, name, copies, [province, ...]], ...]  "$" seas and rivers, linking every province on them
// Codes never match a real ISO 3166 alpha-3 code, so nothing mistakes a province for today's country.
//
// Before writing, it checks what GeographyGame.Games.Tests/DeckTests.cs checks for continents: borders point at
// tiles in the deck, the deck is big enough for 4 players, every tile is reachable, and a 10-tile route exists.
// The deck is added to GeographyGame.Games/Decks/EmpireDecks.cs and TileSet.cs by hand.
import { writeFileSync } from 'node:fs';
import { makeEmpire } from './empirelib.mjs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HAND = 10;
const PLAYERS = 4;
const q = (s) => JSON.stringify(s);

// ISO 3166 alpha-3 codes an empire's codes must not use (every code in the continent decks and the atlas)
const ISO = new Set(`ABW AFG AGO AIA ALA ALB AND ARE ARG ARM ASM ATA ATF ATG AUS AUT AZE BDI BEL BEN BES BFA BGD BGR BHR BHS
BIH BLM BLR BLZ BMU BOL BRA BRB BRN BTN BVT BWA CAF CAN CCK CHE CHL CHN CIV CMR COD COG COK COL COM CPV CRI CUB CUW CXR
CYM CYP CZE DEU DJI DMA DNK DOM DZA ECU EGY ERI ESH ESP EST ETH FIN FJI FLK FRA FRO FSM GAB GBR GEO GGY GHA GIB GIN GLP
GMB GNB GNQ GRC GRD GRL GTM GUF GUM GUY HKG HMD HND HRV HTI HUN IDN IMN IND IOT IRL IRN IRQ ISL ISR ITA JAM JEY JOR JPN
KAZ KEN KGZ KHM KIR KNA KOR KWT LAO LBN LBR LBY LCA LIE LKA LSO LTU LUX LVA MAC MAF MAR MCO MDA MDG MDV MEX MHL MKD MLI
MLT MMR MNE MNG MNP MOZ MRT MSR MTQ MUS MWI MYS MYT NAM NCL NER NFK NGA NIC NIU NLD NOR NPL NRU NZL OMN PAK PAN PCN PER
PHL PLW PNG POL PRI PRK PRT PRY PSE PYF QAT REU ROU RUS RWA SAU SDN SEN SGP SGS SHN SJM SLB SLE SLV SMR SOM SPM SRB SSD
STP SUR SVK SVN SWE SWZ SXM SYC SYR TCA TCD TGO THA TJK TKL TKM TLS TON TTO TUN TUR TUV TWN TZA UGA UKR UMI URY USA UZB
VAT VCT VEN VGB VIR VNM VUT WLF WSM XKX YEM ZAF ZMB ZWE`.split(/\s+/));

export function problems(tiles) {
  const out = [];
  const byCode = new Map(tiles.map((t) => [t.code, t]));
  const clash = tiles.filter((t) => ISO.has(t.code)).map((t) => t.code);
  if (clash.length) out.push(`codes that are real ISO codes: [${clash}]`);
  const missing = tiles.flatMap((t) => [...t.borders].filter((b) => !byCode.has(b)).map((b) => `${t.code}->${b}`));
  if (missing.length) out.push(`borders to tiles not in the deck: [${missing}]`);
  const total = tiles.reduce((a, t) => a + t.count, 0);
  if (total < PLAYERS * HAND + 3 + 6) out.push(`only ${total} tiles`);
  const seen = new Set([tiles[0].code]);
  const queue = [tiles[0].code];
  while (queue.length) for (const b of byCode.get(queue.shift()).borders) if (!seen.has(b)) { seen.add(b); queue.push(b); }
  const unreached = tiles.filter((t) => !seen.has(t.code)).map((t) => t.code);
  if (unreached.length) out.push(`unreachable: [${unreached}]`);
  const land = tiles.filter((t) => !t.code.startsWith('$'));
  const used = new Map(tiles.map((t) => [t.code, 0]));
  const path = [];
  const extend = () => {
    if (path.length === HAND) return !path.at(-1).startsWith('$');
    for (const next of byCode.get(path.at(-1)).borders) {
      if (used.get(next) >= byCode.get(next).count) continue;
      used.set(next, used.get(next) + 1);
      path.push(next);
      if (extend()) return true;
      path.pop();
      used.set(next, used.get(next) - 1);
    }
    return false;
  };
  if (!land.some((t) => { used.set(t.code, 1); path.push(t.code); if (extend()) return true; path.length = 0; used.set(t.code, 0); return false; })) {
    out.push(`no ${HAND}-tile route`);
  }
  return out;
}

export async function exportEmpire(name) {
  const mod = await import(pathToFileURL(fileURLToPath(new URL(`./${name}.mjs`, import.meta.url))).href);
  const { meta } = mod;
  const tiles = makeEmpire(mod);
  const bad = problems(tiles);
  if (bad.length) throw new Error(`${name}: ${bad.join('; ')}`);
  const provinces = tiles.filter((t) => !t.code.startsWith('$'));
  const total = tiles.reduce((a, t) => a + t.count, 0);
  const row = (t) => `        new(${q(t.name)}, ${q(t.code)}, ${t.count}, [${[...t.borders].sort().map(q).join(', ')}]),`;
  const rows = [...tiles.filter((t) => t.code.startsWith('$')), ...provinces.sort((a, b) => a.name.localeCompare(b.name))].map(row);
  rows[rows.length - 1] = rows.at(-1).replace(/,$/, '');
  const cs = `namespace GeographyGame.Games.Decks;

/// <summary>
/// ${meta.title} (${meta.year < 0 ? `${-meta.year} BC` : `AD ${meta.year}`}) empire tile set: ${provinces.length} provinces and ${tiles.length - provinces.length} seas and rivers, ${total} tiles in all. A history
/// deck played like a continent. Borders are land borders plus short sea crossings between close neighbours; "$" tiles
/// are seas and rivers that connect every province on them. Codes are the deck's own, never a real ISO code. Every
/// border is listed on both tiles.
/// </summary>
/// <remarks>
/// Generated by tools/decks/empires/export-cs.mjs from tools/decks/empires/${name}.mjs. Change the deck there and
/// regenerate this file.
/// </remarks>
public static class ${meta.className}
{
    public const string Title = ${q(meta.title)};

    /// <summary>The year the deck is set in, negative for BC.</summary>
    public const int Year = ${meta.year};

    private static readonly Tile[] tiles = [
${rows.join('\n')}
    ];

    internal static IReadOnlyList<Tile> DistinctTiles => tiles;

    public static List<Tile> Tiles => [.. tiles.SelectMany(s => Enumerable.Repeat(s, s.CountInDeck)).Shuffle()];
}
`;
  const out = fileURLToPath(new URL(`../../../GeographyGame.Games/Decks/${meta.className}.cs`, import.meta.url));
  writeFileSync(out, '\uFEFF' + cs.replace(/\n/g, '\r\n'));
  console.log(`${meta.className}: ${provinces.length} provinces, ${tiles.length - provinces.length} links, ${total} tiles`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  let failed = 0;
  for (const name of process.argv.slice(2)) {
    try {
      await exportEmpire(name);
    } catch (e) {
      failed++;
      console.log(`FAILED ${e.message}`);
    }
  }
  process.exitCode = failed ? 1 : 0;
}
