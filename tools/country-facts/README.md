# Country facts generator

Builds the details shown when a player opens a tile (see `design/country-details-options.html`): an outline, population, trade totals, main exports and imports, a culture summary, a monthly climate chart, a short encyclopedia entry (the blurb), and the sources for each. It writes one file per deck to `GeographyGame.Client/wwwroot/country-facts/<deck>.json`. Those files are committed; the game never calls these APIs while people play.

```
cd tools/country-facts
node generate.mjs              # all decks, using cached responses where there are any
node generate.mjs --refresh    # fetch everything again
node generate.mjs --deck europe
```

It needs Node 20 or later and has no dependencies. Tiles come from the C# deck files in `GeographyGame.Games/Decks`, so a new or renamed tile is picked up on the next run.

**Run time.** Wikipedia throttles anonymous clients to about ten requests a minute, so the script spaces its Wikipedia calls 6 seconds apart. A run from an empty cache takes about half an hour; a cached re-run takes about a second. Responses are cached in `.cache/` (git-ignored). Wikimedia asks automated clients to give a contact in their User-Agent; set `COUNTRY_FACTS_CONTACT` (a URL or email) to add one, which can also relax the throttle.

Everything is fetched from public sources except the blurbs, which are written by hand in `blurbs/<deck>.json` (see [Writing a blurb](#writing-a-blurb)), and the few mappings and corrections in `overrides.mjs`.

At the end the script lists every tile with a missing field, then the codes of every tile that has no blurb yet. Check those lists after each run.

## Where each field comes from

Each field takes the first source that has a value.

| Field | Sources, in order |
| --- | --- |
| Outline | Natural Earth 1:10m Admin 0 Countries, **US point of view**, so disputed territories follow the US government's view. Overseas territories (Guadeloupe, French Guiana…) and metropolitan France and the Netherlands come from the Map Units file. Remote islands far from the main landmass are dropped. |
| Population | World Bank `SP.POP.TOTL` → CIA World Factbook → Wikidata P1082 |
| Exports, imports (US$) | World Bank `NE.EXP.GNFS.CD` / `NE.IMP.GNFS.CD` → CIA World Factbook → Wikipedia "Economy of X" infobox |
| Main exports, imports | CIA World Factbook (top five commodities) → Wikipedia "Economy of X" infobox |
| Culture | Wikipedia "Culture of X": lead summary and section links → the Culture section of the country's own article |
| Climate | World Bank [Climate Change Knowledge Portal](https://climateknowledgeportal.worldbank.org/), country-average monthly climatology 1991–2020, both series it has: weather stations (CRU TS 4.07, 0.5° grid) and model (ERA5 reanalysis, 0.25° grid). The portal knows Kosovo as `KSV` and Bonaire as `BES` (`lib/climate.mjs`); the Falklands and Western Sahara have no data, and Saint Barthélemy has only ERA5. The source links to the portal's country page, whose path is the World Bank's country name ("Congo, Dem. Rep." → `congo-dem-rep`); places the World Bank doesn't list link to the portal's home page. |
| Blurb | Written by hand in `blurbs/<deck>.json`, in an active, encyclopedic "Civilopedia" voice, grounded in the tile's Wikipedia article, which is cited as "Written for Geo.Games from Wikipedia, “Title”". A tile with no entry has none. Flight and cruise tiles have no article, so their blurb's `source` is `null`. |
| Transport tiles | The Wikipedia article in `overrides.mjs` (`TRANSPORT_ARTICLES`), else the tile's name; flight and cruise tiles have none |
| Profile: name origin, capital, largest cities, area, highest and lowest points, languages, web domain, climate and terrain text, independence, national holiday, time zones, natural resources | CIA World Factbook text, parsed in `lib/profile.mjs`. Capital falls back to Wikidata P36, and area to Wikidata P2046 (the Factbook rounds Vatican City to 0 sq km). The Factbook writes surnames and cities in capitals ("Amerigo VESPUCCI", "BERLIN"); they're put back in normal case, apart from known acronyms. Independence keeps only the first clause. HTML entities ("Carb&oacute;n") are decoded. `CITIES` in `overrides.mjs` replaces three outdated city figures. Elevation names lose the Factbook's asides in brackets ("(highest point in Africa)"), keeping short alternative names ("Labe (Elbe) River"). Natural resources drop "Negl", "None" and tourism entries; a place left with none is marked `negligible`. Time zones use a real minus sign and hours:minutes ("UTC−3", "UTC+5:30"). |
| Profile: flag | Wikidata P41 → the Commons file, downloaded as a 320 px wide PNG to `GeographyGame.Client/wwwroot/flags/<code>.png` so the game makes no outside requests. Western Sahara has none. |
| Profile: currency, calling code | Wikidata P38 (with its ISO 4217 code, P498) and P474. Currencies whose statement has an end date are skipped, and only those with an ISO code are shown unless `CURRENCIES` in `overrides.mjs` picks them. Currency falls back to the Factbook's exchange-rate line |
| Profile: GDP per person, life expectancy, urban share | World Bank `NY.GDP.PCAP.CD`, `SP.DYN.LE00.IN`, `SP.URB.TOTL.IN.ZS`, or the Factbook's figure when it's newer (not for GDP: the Factbook's is in PPP dollars) |
| Profile: density | Population ÷ area, so it has no source of its own |
| Profile: deck ranks | Worked out per deck: rank by area and population among the deck's countries, and the deck country closest in area (within 25%) |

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
  climate: {
    station: Months | null;   // weather stations, CRU TS 4.07
    model: Months | null;     // ERA5 reanalysis
    period: "1991–2020";
    source: number;           // World Bank Climate Change Knowledge Portal
  } | null;                   // null when the portal has neither series
  blurb: Blurb | null;
  profile: Profile;
  sources: Source[];
};

type Text = { text: string; source: number };
type Profile = {
  nameOrigin: Text | null;
  flag: { image: string; source: number } | null;              // image: "/flags/DEU.png"
  capital: { name: string; note: string | null; source: number } | null; // name can list several ("Pretoria (administrative capital); …")
  cities: { items: { name: string; population: number; capital?: true }[]; year: number | null; source: number } | null; // up to 5, largest first
  area: Figure | null;                                         // sq km
  density: { value: number; year: number | null } | null;      // people per sq km
  elevation: { highest: Point | null; lowest: Point | null; source: number } | null;
  languages: Goods | null;                                     // share is % of people, when given
  currency: { items: { name: string; code: string | null }[]; source: number } | null;
  callingCode: { value: string; source: number } | null;       // "+49"
  webDomain: { value: string; source: number } | null;         // ".de"
  climateSummary: Text | null;
  terrain: Text | null;
  independence: Text | null;                                   // "none (overseas territory of the UK)" for territories
  nationalHoliday: Text | null;
  timeZones: { capital: string; count: number | null; note: string | null; source: number } | null; // capital: "UTC+1"
  resources: { items: string[]; negligible?: true; source: number } | null; // negligible: no significant resources, items empty
  gdpPerPerson: Figure | null;                                 // current US$
  lifeExpectancy: Figure | null;                               // years
  urbanShare: Figure | null;                                   // % of people
  deckRanks: {
    area: { rank: number; of: number } | null;
    population: { rank: number; of: number } | null;
    similarArea: { code: string; name: string } | null;
  };
};
type Point = { name: string; metres: number };

type Months = { tempC: number[]; rainMm: number[] }; // 12 values, Jan..Dec: mean temperature °C (1 decimal), precipitation mm (whole)
type Blurb = { text: string; source: number | null }; // source: "Written for Geo.Games from Wikipedia, “Title”", the tile's article; null for flight and cruise tiles

type TransportFacts = {
  name: string;
  transport: true;
  about: { summary: string; source: number } | null;
  article: { title: string; url: string } | null;
  blurb: Blurb | null;
  sources: Source[];
};
```

The countries a tile connects to aren't repeated here; the client already has them in `Tile.bordersISOs`.

## Writing a blurb

A blurb is the short entry at the top of a tile's details, written like a Civilopedia entry rather than a dictionary definition. Entries live in `blurbs/<deck>.json`, one file per deck (`africa`, `asia`, `europe`, `north-america`, `oceania`, `south-america`), keyed by the tile's code exactly as it appears in the deck:

```json
{
  "SVK": "Slovakia …",
  "$DR": "The Danube …"
}
```

- **Ground it in the tile's Wikipedia article** (the `article` field in the output); that's the source the blurb cites. Don't add facts the article doesn't support.
- **Write in an active voice**: people and places do things. "Norse longships crossed its northern edge around 1000 AD", not "It was crossed by…".
- **Keep it to about four sentences**: what the place is, a turn of its history, what it's known for today.
- A tile shared by several decks can be written once; any deck's entry is used where the tile's own deck has none.

Then run `node generate.mjs` again (no `--refresh` needed) to merge the entries into the deck files. A file that's missing or doesn't parse is skipped with a warning, and its tiles simply have no blurb.

## Fixing a tile

Hand-kept mappings live in `overrides.mjs`: Wikidata items for codes that aren't ISO 3166-1 (Kosovo, Bonaire), FIPS codes Wikidata lacks, outline sources, transport tile articles, which currencies to show where Wikidata lists old or merely accepted ones (`CURRENCIES`), elevation points the Factbook's text garbles (`ELEVATION_OVERRIDES`), and resources it describes in a sentence (`RESOURCE_NAMES`). The generator warns when a `CURRENCIES` entry no longer matches Wikidata.
