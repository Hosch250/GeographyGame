# Planned deck tiles

Tile lists for the planned trail and journey decks in `grand-tour-mockup.html`: one file per deck. These are choices only. No copies, links, templates or balancing yet.

The city and country decks have moved to deck modules in `tools/decks/` (for example `tools/decks/paris.mjs`). Each one starts with 2 copies of every place and a first set of links, and none is balanced yet.

## Format

Each tile is one line: `CODE` Name · kind or length.

- Codes starting with `$` are transport tiles. They can't start or end a route.
- Codes starting with `~` are weather tiles. A weather tile is played as soon as it's drawn and locks one day for everyone. Each one names the day or the stretch it hits.
- Every deck has at least 40 distinct tiles and usually no more than 70 (a soft limit), including a few transport tiles.

### Trails

Trails use the fill-as-you-go format from `trail-mockup.html`.

- Tiles are grouped by **stage**, and a route can only go forward through the stages.
- In place of a length, each tile has a kind:
  - **start**: a trailhead. Only a trailhead can fill the first slot.
  - **walk**: a stretch of trail, a pass, a viewpoint or a side trip.
  - **camp**: a camp, hut, lodge or town where a day ends.
  - **finish**: the end of the trail.
- A group headed **Any stage** fits anywhere along the route, such as a zero day in town.
- Transport tiles on a trail are things like a porter, a mule or a shuttle to the trailhead. They fill a walk slot.

### Journeys

Journeys are grouped by **leg** in place of stage.

- Tiles last a half day (**½**) or a full day (**1**), like city decks. **AM** or **PM** after the length means the tile fits only that half of a day.
- Each leg has gateway tiles, marked **✈️ gateway**, **🚉 gateway** or **⚓ gateway**. These are the airports, stations and ports where one leg hands over to the next.
- **Travel days** are full-day `$` tiles. Each one names the two gateways it joins, such as `IST → SKD`.

## Decks

Both kinds need the fill-as-you-go mode and weather tiles, and they unlock only from other decks.

### Trail decks
- [x] incatrail · [x] wtrek · [x] appalachian · [x] pct · [x] cdt · [x] rimtorim · [x] camino
- [x] tmb · [x] laugavegur · [x] kilimanjaro · [x] everest · [x] kumanokodo · [x] milford · [x] overland

### Journey decks (several parent decks)
- [x] silkroad · [x] transsiberian · [x] orientexpress · [x] grandtoureu · [x] capetocairo · [x] spiceroute · [x] andes
- [x] panamerican · [x] route66 · [x] westernparks · [x] reunification · [x] goldentriangle · [x] eastcoast · [x] pacifichop
