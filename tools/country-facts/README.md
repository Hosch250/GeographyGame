# Country facts generator

Builds the details shown when a player opens a tile (see `design/country-details-options.html`): an outline, population, trade totals, main exports and imports, a culture summary, and the sources for each figure. It writes one file per deck to `GeographyGame/client/public/country-facts/<deck>.json`. Those files are committed; the game never calls these APIs while people play.

```
cd tools/country-facts
node generate.mjs              # all decks, using cached responses where there are any
node generate.mjs --refresh    # fetch everything again
node generate.mjs --deck europe
```

It needs Node 20 or later and has no dependencies. Tiles come from the C# deck files in `GeographyGame.Games/Decks`, so a new or renamed tile is picked up on the next run.

**Run time.** Wikipedia throttles anonymous clients to about ten requests a minute, so the script spaces its Wikipedia calls 6 seconds apart. A run from an empty cache takes about half an hour; a cached re-run takes about a second. Responses are cached in `.cache/` (git-ignored). Wikimedia asks automated clients to give a contact in their User-Agent; set `COUNTRY_FACTS_CONTACT` (a URL or email) to add one, which can also relax the throttle.

At the end the script lists every tile with a missing field. Check that list after each run.

## Where each field comes from

Each field takes the first source that has a value.

| Field | Sources, in order |
| --- | --- |
| Outline | Natural Earth 1:10m Admin 0 Countries, **US point of view**, so disputed territories follow the US government's view. Overseas territories (Guadeloupe, French Guiana…) and metropolitan France and the Netherlands come from the Map Units file. Remote islands far from the main landmass are dropped. |
| Population | World Bank `SP.POP.TOTL` → CIA World Factbook → Wikidata P1082 |
| Exports, imports (US$) | World Bank `NE.EXP.GNFS.CD` / `NE.IMP.GNFS.CD` → CIA World Factbook → Wikipedia "Economy of X" infobox |
| Main exports, imports | CIA World Factbook (top five commodities) → Wikipedia "Economy of X" infobox |
| Culture | Wikipedia "Culture of X": lead summary and section links → the Culture section of the country's own article |
| Transport tiles | The Wikipedia article in `overrides.mjs` (`TRANSPORT_ARTICLES`), else the tile's name; flight and cruise tiles have none |

The CIA World Factbook is read from the public-domain [factbook.json](https://github.com/factbook/factbook.json) mirror, because cia.gov doesn't answer automated requests.

Every value carries the year it describes, because years differ by source: a 2026 run can still contain a 2023 commodity list.

## Output

```ts
type DeckFacts = {
  deck: string;               // "north-america"
  generatedAt: string;        // "2026-12-14": when this file was built
  tiles: Record<string, CountryFacts | TransportFacts>; // keyed by the tile's code, as in the deck
};

type Source = { label: string; url: string };
type Figure = { value: number; year: number | null; source: number }; // source indexes the tile's sources
type Goods = { items: { name: string; share?: number }[]; year: number | null; source: number };

type CountryFacts = {
  name: string;
  article: { title: string; url: string } | null;
  outline: string | null;     // SVG path data for viewBox="0 0 100 100"
  population: Figure | null;
  exports: Figure | null;     // US$
  imports: Figure | null;     // US$
  exportGoods: Goods | null;
  importGoods: Goods | null;
  culture: { summary: string | null; sections: { title: string; url: string }[]; source: number } | null;
  sources: Source[];
};

type TransportFacts = {
  name: string;
  transport: true;
  about: { summary: string; source: number } | null;
  article: { title: string; url: string } | null;
  sources: Source[];
};
```

The countries a tile connects to aren't repeated here; the client already has them in `Tile.bordersISOs`.

## Fixing a tile

Hand-kept mappings live in `overrides.mjs`: Wikidata items for codes that aren't ISO 3166-1 (Kosovo, Bonaire), FIPS codes Wikidata lacks, outline sources, and transport tile articles.
