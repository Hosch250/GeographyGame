# City maps

`build.mjs` writes the maps for the city destination decks: `GeographyGame/client/public/city-maps/<deck>.json`, one per
deck in its `CITIES` table. The game draws them behind a city destination game (`client/src/game/map/CityMap.tsx`), with
a pin for each place. Country destination decks don't need one: their pins go on the atlas map.

```
node tools/city-maps/build.mjs              # every city, from cached tiles where there are any
node tools/city-maps/build.mjs tokyo rome   # only these
node tools/city-maps/build.mjs --refresh    # download the tiles again
```

Node 18 or later, no dependencies. Tiles and boundaries are cached in `.cache/` (git-ignored, about 70 MB for all eleven cities). From
an empty cache a city takes a few seconds. Run it again after moving or adding a pin (it decides which railways show, and
how far the map reaches) or after changing `CITIES`, and commit the output.

## Data

OpenStreetMap, as the [OpenMapTiles](https://openmaptiles.org/schema/) vector tiles [OpenFreeMap](https://openfreemap.org)
serves free of charge. The map credits all three. What it takes from the tiles:

| Layer | From | Where |
| --- | --- | --- |
| Water (sea, lakes, wide rivers) | `water` polygons, no swimming pools or tunnels | every tier |
| Built-up land | `landuse` residential, commercial, retail, industrial | every tier |
| Protected land (a faint tint) | `park`: national parks, reserves, heritage sites | every tier |
| City parks | `landcover` park, garden, recreation ground | ring and core |
| Rivers | `waterway` river (and canals in the core) | ring and core |
| Railways | `transportation` rail and narrow gauge (tunnels too), light rail, metro and monorail above ground; not sidings or yards; only those that link pins (below) | every tier, read from z10 tiles or finer |
| Roads | `transportation` motorway and trunk; primary in the ring and core; more classes per city in `CITIES` | by tier |

Small streets are never drawn, so some pins sit between the roads.

### Railways

The tiles don't say which lines carry passengers, so the map keeps the rail a traveller could use between the deck's
places. Each pin within reach of rail (800 m in the core, more in coarser tiers) gets a stop at the nearest track, and
for each two stops the shortest rail route between them is kept, unless it is more than twice as long as the crow
flies (plus 3 km). Rail that no such route uses, such as freight lines, branches to nowhere and lines through the
region that pass no pin, is left out. Before routing, the rail of every tier is joined into one network: track ends
within three snapping distances of another line join it, which also bridges the short pieces tiles drop, and a line
leaving one tier joins its continuation in the next.

### City limits

`limits` in `CITIES` names an OpenStreetMap relation, whose boundary comes from Nominatim's `lookup` (one request a city,
cached in `.cache/limits/`). It is drawn as a faint dashed line over every tier, less where it runs through water or
within 150 m of it, since the shore already shows those parts. To pick a relation for a new city, search for it on
nominatim.openstreetmap.org and take the administrative boundary people mean by the city: the comune for Rome, the
county for Nairobi, and for Sydney the place=city area rather than the City of Sydney council, which is only the CBD.

## Tiers

A deck's places reach from the city centre to day trips hours away (Kyoto from Tokyo, Luxor from Cairo), so a map has
up to three tiers, coarse to fine, each drawn inside its box less the next one's:

- **region**: every pin with an 8% margin, at a zoom that fits it in about five tiles;
- **ring**: four core radii round the centre (`ringKm` to change it), two zooms above the core's;
- **core**: `core: [lat, lon, radius km]`, about seven tiles across, and what the map frames when it opens.

Coordinates are a local equirectangular projection from the core centre in units of 10 m (`proj` in the file says
how). Each tier is simplified to about a pixel of a 1500-pixel view of it; built-up and protected land, which are only
shading, much harder.

## Checks

The script prints each pin that falls in water at the finest tier that has it. Some are meant to (lakes, piers,
bridges, a harbour cruise, islands too small for their tier); the rest are a sign the pin's position in
`tools/decks/details/<deck>.json` is off.
