# Atlas map mockup builder

Builds `design/map-options.html`, the explorable map of every deck. The page is one self-contained file, so the map data is embedded in it. This script regenerates that data and writes the page.

```
node tools/atlas-map/build.mjs              # use cached downloads where there are any
node tools/atlas-map/build.mjs --refresh    # download everything again
```

It needs Node 23.6 or later (it imports the client's `deckGeo.ts`, and Node strips the types) and has no dependencies. Downloads are cached in `.cache/` (git-ignored). A run from an empty cache downloads about 13 MB and takes under a minute.

## Files

| File | What it is |
| --- | --- |
| `build.mjs` | Projects and simplifies the outlines, fetches the climate data, and fills the template. |
| `template.html` | The page: styles, layout and all the map code. Edit this, not `design/map-options.html`. |
| `transport-geo.js` | Where each transport tile runs, traced by hand as rough longitude/latitude points: an outline for each sea or ocean, a line for each river, road and railway, a hub for flights and a home port for cruises. A new transport tile needs an entry here, or it gets no geometry. |

## Inputs

| Data | Source |
| --- | --- |
| Outlines | Natural Earth 1:10m Admin 0 Countries, **US point of view** (`ne_10m_admin_0_countries_usa`), downloaded from the natural-earth-vector repository. Miller projection, simplified to about 750 KB. Guadeloupe, Martinique, French Guiana, Bonaire and Tokelau are cut out of their parent country by a longitude/latitude box. |
| Decks and connections | The snapshot embedded in `design/deck-connections.html`. Regenerate that file first if a deck changes. |
| Subregions and centre points | `GeographyGame/client/src/game/geo/deckGeo.ts` |
| Population, trade, culture | The four researched places (Slovakia, Niger, Dominica, Danube) copied from `design/country-details-options.html`. |
| Climate | World Bank Climate Change Knowledge Portal, 1991–2020 monthly country averages: weather-station records (CRU TS 4.07) and the ERA5 model. Kosovo is `KSV` there; Bonaire uses the Caribbean Netherlands (`BES`). The Falkland Islands and Western Sahara have no data. |

The script prints any deck place with no outline or no climate data. Check that list after each run.
