# City plans

A plan of a history city as it was in its deck's year (design/historical-geography.md), drawn by hand from published
plans and surveys. `build.mjs` projects it with the deck's pins and writes it into the city's map file; the game draws
it on parchment (`client/src/game/map/city/PlanLayers.tsx`) over today's land, water and rivers, in the same parchment
tones, so day trips still sit on a coast. Where the shore or a river has moved, `water` adds what was water then and
`land` covers what is water only now; a plan that redraws all its water instead gives an `extent` (Pompeii). A history city with no plan is drawn on
today's map in parchment tones instead: that is the choice for the few cities too little is known about (see the list
in `build.mjs`).

Each plan is `plans/<deck>.mjs`, with a default export. Every shape is a string of `lat,lon` points separated by spaces,
so plans and pins share one projection. Areas are closed for you.

| Key | What | Drawn as |
| --- | --- | --- |
| `extent` | optional: an area where the plan hides today's water and draws all its own | the plan's parchment, over today's map |
| `land` | ground that was dry then and is water now (areas) | land, over today's water |
| `water` | sea, lakes, harbours, moats as they were (areas) | water |
| `rivers` | `[line, width in metres]` | water lines |
| `canals` | lines | thin water lines |
| `green` | gardens, fields, groves (areas) | faint green |
| `built` | built-up quarters (areas) | a darker parchment |
| `squares` | forums, plazas, market squares (areas) | paved |
| `buildings` | temples, palaces, arenas, terraces (areas) | sepia blocks |
| `streets` | main streets (lines) | sepia lines |
| `lanes` | lesser streets (lines) | thin sepia lines |
| `walls` | city walls (lines; repeat the first point to close one) | heavy dark lines with towers |
| `labels` | `[lat, lon, text, kind, angle]`, kind `quarter`, `street`, `water` or `place` | italic serif |
| `sources` | what the plan is drawn after, for the map's credit | |

Shapes are schematic: a street's line follows its real course to within a few tens of metres where the excavated or
surviving plan is known, and less closely where the source is a reconstruction. Say which in `sources`.
