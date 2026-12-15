# Game screen component list

## Context
The client is being rewritten (backend contract stays as is). The mockup [game-ui-options.html](game-ui-options.html) settled on one layout per view state:
- **Desktop** (1440×900): B "Map-first" (`d2r`): full-bleed map, glass panels floating over it, Bottom/Left route switch.
- **Half desktop** (960×1040): C "Map view" (`h3`): full-bleed map, top bar, piles panel, collapsible feed, route as a bottom tray or a left column.
- **Mobile** (390×844): B "Itinerary sheet" (`m2r`): full-bleed map, avatar row and status on top, bottom sheet with Itinerary/Activity tabs, floating action bar holding hand and piles.

All three share the same structure: a map underneath, with panels floating over it. So nearly everything is a shared component. Each view state is just a thin **layout shell** that places the shared pieces and passes size props. This list is the component breakdown to build from.

## 1. Primitives (styling only, no game knowledge)
| Component | Used by | Notes |
|---|---|---|
| `GlassPanel` | all 3 | `.glass`: blurred translucent surface. `as`/`className` passthrough. |
| `IconButton` (`side-btn`) | all 3 | Takes `icon` from a fixed set, never a free-form glyph (see "Standard icons" below). |
| `SegmentedControl` | D, H (Bottom/Left `rpos`), M (Itinerary/Activity `stabs`) | One component; options can include an optional icon. |
| `Avatar` | all 3 | Initial in a coloured circle; sizes sm/md/lg; optional `turn` ring pulse. |
| `Brand` | D, H | Globe logo and wordmark. |
| `StatusDot` | inside `TurnStatus` | States: mine, won, waiting. |

### Standard icons
The mockup mixes «/», ▾/▴, ▸/▾ and text buttons such as "Collapse ▾" and "All stops ▴". Replace them all with one chevron family (a single inline SVG chevron, rotated to point left, right, up or down; no icon library), under one rule: **the chevron points the way the panel will move when clicked**.
| Panel | Open shows | Collapsed shows |
|---|---|---|
| Route dock / tray (bottom) | down: collapse | up: expand |
| Route column (left) | left: collapse | right: expand |
| Activity panel (expands downward) | up: collapse | down: expand |
| Mobile bottom sheet (expands upward) | down: collapse | up: expand |

`IconButton icon` values: `collapse-left | expand-right | collapse-down | expand-up | collapse-up | expand-down`. A `CollapseToggle` (`open`, `direction: left | down | up`, `onToggle`) picks the right icon and title, and every collapsible panel uses it. The mobile sheet's text button becomes this toggle too, and the grab handle stays as a second hit target.

## 2. Game pieces
| Component | Props | Notes |
|---|---|---|
| `Tile` | `tile?`, `width`, `index?`, `variant: face \| back \| empty`, `state: can \| target \| hl \| inHand \| stacked`, `onClick` | Single tile renderer; size classes (`sm`/`xs`) come from `width`. Replaces the current `GamePage/Tile.tsx`. |
| `TilePill` | `tile`, `index`, `state`, `onClick` | Small card used in collapsed strips. |
| `BorderLink` | `a`, `b`, `orientation: h \| v \| strip` | Solid green if `a` borders `b` (using `Tile.bordersISOs`), dashed red otherwise. One component drawn three ways. |
| `Pile` | `source: Deck \| Discard1..3`, `width`, `short` | **One component for the deck and the discards.** It shares the wrapper, label, enabled outline and click handling. The deck shows `Tile variant="back"`, labelled "Deck", and clicking it draws. A discard shows its top tile face up (`stacked` when it holds more than one), or an empty slot reading "Drop" or "Empty"; it is labelled "Discard n" or "Dn", and clicking it draws or discards depending on the hand. `source` matches the API's `drawFrom`/`discardTo` values. |
| `Piles` | `width`, `short` | Renders `Pile` for Deck and Discard1–3, wired to game actions. Used in every shell. |
| `HandTile` | `width` | `Tile` with `inHand`, or the "No tile in hand" placeholder. |
| `HandHint` | `variant: full \| compact` | Desktop: "In hand · name · instruction". Mobile: `handCol` (tile with a 2-line hint). |

## 3. Route (the player's 10 tiles): one component, three variants
**`Route`** with `variant: row | strip | list`, plus `direction: horizontal | vertical` for the strip, `tileWidth`/`gap` for the row, and `compact` for the list.
- Shared logic: it loops over `me.tileSet`, puts a `BorderLink` between each pair, and wires each slot to `onSlot(i)` when `canPlace` holds, along with the target state and the shared hover highlight.
- The variant decides only two things:
| Variant | Item | Link orientation | Used by |
|---|---|---|---|
| `row` | `Tile` (with index) | `h` | D dock (w 98), H tray (w 72) |
| `strip` | `TilePill` | `strip` (row or column) | D/H collapsed dock, D/H slim left column, M collapsed sheet |
| `list` | `RouteStop`: number, code, name, region, "⇄ XXX" swap hint | `v` (`compact` hides the link text) | D/H left column, M expanded sheet |

## 4. Players and status
| Component | Variants | Used by |
|---|---|---|
| `PlayerList` | `style: cards \| stack \| avatars` | D bottom mode uses `cards`, D left column and H top bar use `stack`, M top and slim columns use `avatars` |
| `PlayerCard`, `PlayerStack`, `PlayerAvatar` | internal to `PlayerList` | Hide progress until someone wins (mockup rule) |
| `TurnStatus` | `short?`, `pill?` (glass pill on mobile) | All 3. Text comes from `useTurnStatus()`. |

## 5. Activity
| Component | Notes |
|---|---|
| `ActivityFeed` | `limit`: list of events, each with an avatar dot. |
| `ActivityPanel` | Collapsible: when collapsed it shows the latest event on one line, and when expanded it shows the `ActivityFeed`. D (top right), H (top left or right). Mobile reuses `ActivityFeed` inside the sheet tab. |

## 6. Map (placeholder only for now)
| Component | Notes |
|---|---|
| `MapPlaceholder` | Fills the area behind the panels (`position: absolute; inset: 0`) with the ocean background and a centred "Map" label. It renders no pins, lines, controls or legend, and does not use Azure Maps. Every shell renders it in the same slot, so the real map can replace it later without touching the shells. |

## 7. Containers (shared collapsible chrome)
| Component | Used by |
|---|---|
| `RouteDock`: open shows `Route row`, collapsed shows `Route strip`, toggled by `CollapseToggle direction="down"`; `tileWidth`, `gap`, `tray` styling flag | D (glass dock), H (tray look) |
| `RouteColumn`: open shows a header and `Route list`, slim shows a vertical `Route strip`, toggled by `CollapseToggle direction="left"`; optional `header` slot (players) | D left mode, H left mode |
| `RoutePlacement`: picks `RouteDock` or `RouteColumn` from the Bottom/Left setting | D, H |
| `BottomSheet`: grab handle, tabs, `CollapseToggle direction="up"`, collapsed and open heights | M |
| `ActionBar`: glass bar with `HandHint compact` and `Piles short` | M |

## 8. Layout shells (one per view state, placement only)
- `DesktopGameLayout`: `MapPlaceholder`, then `Brand` with the route-position `SegmentedControl`, `PlayerList cards` (Bottom) or `RouteColumn` with a `PlayerList stack` header (Left), `TurnStatus` pill top centre, piles panel (`Piles` w 78, `HandTile` w 96, `HandHint full`), `ActivityPanel`, and `RouteDock` (w 98).
- `HalfGameLayout`: `MapPlaceholder`, a top bar (`Brand`, `TurnStatus short`, route-position control, `PlayerList stack`), `ActivityPanel`, a piles panel (`Piles` w 52 short, `HandTile` w 60), and `RoutePlacement` (tray w 72 or `RouteColumn`).
- `MobileGameLayout`: `MapPlaceholder`, `PlayerList avatars` with a `TurnStatus pill`, a `BottomSheet` (Itinerary tab: `Route strip` collapsed or `Route list` open; Activity tab: `ActivityFeed` 2 or 14), and an `ActionBar`.
- `GameInProgress`: picks the shell with `useViewState()` (media queries: under 600px mobile, under 1200px half, otherwise desktop).

## 9. State and hooks (shared by every shell)
- `useGameActions()`: `draw(from)`, `swap(i)`, `discard(to)`; wraps the existing `gameContext` methods.
- `useTurn()`: derived `myTurn`, `canPlace` (`me.nextActionTypes` includes PlayTile), `canDraw`, `mustDiscard`.
- `useTurnStatus(short)`: status text and dot state.
- `useLayoutPrefs()`: `routePos`, `dockOpen`, `colOpen`, `feedOpen`, `sheetOpen`, `sheetTab`; saved in localStorage, kept separately for each view state.
- `useHoverIso()`: shared hover-highlight context, so a tile, pill and stop light up together (map pins come later, with the real map).
- `useActivityLog()`: see gaps below.

## Gaps against the current backend contract (keep the contract, so solve these on the client)
- **Activity feed**: the API has no event log. Build it in `useActivityLog` by diffing successive `Game` snapshots on each SignalR `UpdateGame` (current player changed, discard tops changed, my own actions). The log only covers this session.
- **Region band and colour on tiles**: `Tile` has no region. Add a static `iso → region` map per deck on the client (North America only for now).
- **Deck count ("N left")**: not in the API, so the deck `Pile` doesn't show it.

## Suggested files (new client)
`src/game/primitives/*` (incl. `CollapseToggle`), `src/game/pieces/*` (Tile, TilePill, BorderLink, Pile, Piles…), `src/game/route/*` (Route, RouteStop), `src/game/players/*`, `src/game/activity/*`, `src/game/map/*`, `src/game/containers/*`, `src/game/layouts/{Desktop,Half,Mobile}GameLayout.tsx`, `src/game/hooks/*`.

## Verification
- Build each shared component, then the three shells; use `npm run dev` and resize the browser across the 600px and 1200px breakpoints. All three should play the same game.
- Play a full turn in each shell: draw from the deck, swap into a stop, then discard. Check that hover highlights line up across the tile, pill and stop.
- Check that every collapse control uses the chevron its direction calls for, as listed in the Standard icons table.
- Toggle Bottom/Left, collapse and expand the dock, column, feed and sheet; reload to confirm the preferences persist.
- Run `npm run build` and `npm run lint`.
