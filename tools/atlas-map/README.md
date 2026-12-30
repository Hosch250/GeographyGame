# Atlas map builders

Two scripts share the inputs and the download cache here:

- `build-data.mjs` writes the data the client's atlas serves (`/atlas`, the waiting room and the in-game map): `GeographyGame.Client/wwwroot/atlas/outlines.json` and `decks.json`. Run it after a deck, `deckGeo.ts`, `transport-geo.js` or the country facts change, and commit the output.
- `build-altitude.mjs` writes the Altitude fill: `public/atlas/altitude/` (the land coloured by height and shaded by its slopes, in the atlas projection, transparent over the sea: a 1500-pixel overview for a zoomed-out map and 750-pixel detail tiles the map shows once zoomed in, since one big picture is too slow for the browser to draw) and `src/atlas/altitudePlaces.ts` (each place's typical height). Run it after `build-data.mjs` changes the outlines, and commit the output. Its height colours must match `ALT_STOPS` in `client/src/atlas/altitude.ts`.
- `build.mjs` builds `design/map-options.html`, the self-contained mockup the client's atlas was ported from.

```
node tools/atlas-map/build-data.mjs            # client data, from cached downloads where there are any
node tools/atlas-map/build-data.mjs --refresh  # download the outlines again
node tools/atlas-map/build-altitude.mjs        # the Altitude image, from cached tiles where there are any
node tools/atlas-map/build.mjs                 # the mockup page
```

Both need Node 23.6 or later (they import the client's `deckGeo.ts`, and Node strips the types) and has no dependencies. Downloads are cached in `.cache/` (git-ignored). A run from an empty cache downloads about 13 MB and takes under a minute.

## Files

| File | What it is |
| --- | --- |
| `build.mjs` | Projects and simplifies the outlines, fetches the climate data, and fills the template. |
| `template.html` | The page: styles, layout and all the map code. Edit this, not `design/map-options.html`. |
| `build-data.mjs` | Writes `public/atlas/`: the outlines, the decks and their connections (parsed from the C# decks), the transport geometry and each place's landscape themes. |
| `transport-geo.js` | Where each transport tile runs, traced by hand as rough longitude/latitude points: an outline for each sea or ocean, a line for each river, road and railway, a hub for flights and a home port for cruises. A new transport tile needs an entry here, or it gets no geometry. |

## Inputs

| Data | Source |
| --- | --- |
| Heights | Terrain Tiles on AWS Open Data (Mapzen/Tilezen, terrarium PNGs at zoom 5, about 5 km a pixel; at that zoom ETOPO1, GMTED2010 and SRTM, all public domain), for `build-altitude.mjs`. Only tiles under land are fetched: about 430 tiles, 30 MB. |
| Outlines | Natural Earth 1:10m Admin 0 Countries, **US point of view** (`ne_10m_admin_0_countries_usa`), downloaded from the natural-earth-vector repository. Miller projection, simplified to about 750 KB. Guadeloupe, Martinique, French Guiana, Bonaire and Tokelau are cut out of their parent country by a longitude/latitude box. |
| Decks and connections | The snapshot embedded in `design/deck-connections.html`. Regenerate that file first if a deck changes. |
| Subregions and centre points | `GeographyGame/client/src/game/geo/deckGeo.ts` |
| Population, trade, culture | The four researched places (Slovakia, Niger, Dominica, Danube) copied from `design/country-details-options.html`. |
| Climate | World Bank Climate Change Knowledge Portal, 1991–2020 monthly country averages: weather-station records (CRU TS 4.07) and the ERA5 model. Kosovo is `KSV` there; Bonaire uses the Caribbean Netherlands (`BES`). The Falkland Islands and Western Sahara have no data. |

The script prints any deck place with no outline or no climate data. Check that list after each run.

## Client data (`build-data.mjs`)

| File | Size | What's in it |
| --- | --- | --- |
| `outlines.json` | 744 KB raw, 189 KB gzip, 165 KB Brotli | `W`, `H`, every country outline (Natural Earth 1:10m, US worldview, the whole globe, Miller projection, same simplification as the mockup) as a relative SVG path with its box, and Natural Earth names. Loaded once per page and shared by every map. |
| `decks.json` | 76 KB | Each deck: id (`Europe`, used in `/atlas?deck=`), name, TileSet number, country-facts file name, tiles (`c` code, `n` name, `k` copies) and connections, parsed from `GeographyGame.Games/Decks/*.cs`; the transport geometry from `transport-geo.js` as longitude/latitude (the client projects it); `themes`, each place's landscape themes, most important first; `climate`, each place's monthly temperature (`t`, °C) and rain (`r`, mm) normals with its climate zone (`z`); and `holidays`, each place's national holidays (`n` name, `m` month from 0, `d` day or null when the date moves). |

Subregions, colours and centre points are not copied: the client takes them from `deckGeo.ts`. The Miller projection in `build-data.mjs` and `client/src/atlas/geo.ts` must stay the same.

### Themes

A place can have up to four themes. The map splits its pattern between the first three (staggered cells on the first theme's colour) and the details sheet shows one postcard scene per theme.

1. **Hand table** (`THEME_LIST` in `build-data.mjs`), else *Islands* for Caribbean and Pacific places and tiny outlines, else by latitude (ice above 66°, boreal above 55°, otherwise temperate).
2. **Climate zone**: a Köppen-like class from the monthly normals in the country facts' `climate` field (weather stations, else the model; the cached World Bank portal series if a place has none). Polar → ice, arid → desert or steppe, tropical → rainforest or savanna, dry summers → Mediterranean, long cold winters → boreal. It's added when it isn't *Fields and woods* and adds something. It's a country average, not by land area: the portal has no gridded data.
3. **What it lives from**: the top three export goods (crude oil or gas → *Oil and gas*; coffee, cocoa, tea, bananas, palm oil, sugar… → *Plantations*; gold, diamonds, ores, coal → *Mines*; fish and shellfish → *Fishing harbours*; rice → *Rice terraces*; wine → *Vineyards*), and words in the "Culture of X" summary and section titles (nomads → steppe, seafaring or fishing → harbours, wine, rice).

### Climate and holiday fills

The atlas's Layers menu can also fill places by this month's temperature, yearly rain, climate zone, or national holidays in a month (`client/src/atlas/climate.ts`).

- **Climate zone** (`climateZone`) is separate from the landscape themes: Köppen main groups split into ten zones. Two changes from textbook Köppen: the temperate/continental line is 0 °C, not −3 °C, and *Mediterranean* also needs the winter half to be wetter than the summer half, or Mexico's dry April counts as a dry summer.
- **Holidays** are parsed from the Factbook's national holiday text ("Independence Day, 5 July (1962); …"), also "June 21" and month-only dates ("the first Monday in July"). `HOLIDAY_FIX` gives a date where the text has none (Switzerland). The UK has no national day.

The script prints how many places got 1, 2, 3 or 4 themes, the count per climate zone, any holiday text with no date found, and any deck place or transport tile with no outline, point or geometry.
