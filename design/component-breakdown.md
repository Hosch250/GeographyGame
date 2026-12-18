# Client component breakdown

Plan for splitting the client's UI into small, focused components. Paths are
relative to `GeographyGame/client/src/`. The line counts are from 2026-12-18.

Do the work one page per commit. Check each commit with `tsc -b`, eslint and
the e2e suite (`--workers 4`).

Order: shared pieces first (Dialog, which shrinks nine files), then atlas,
account, game, home, feedback.

## Shared: new `ui/` folder

| Component | Replaces |
|---|---|
| `Dialog` (backdrop, close, focus, title) | The hand-rolled dialogs in AccountDialog, AuthDialog, NameDialog, FeedbackDialog, AchievementDetail, GameOverCard, VisaGranted, TourMobile and MapModeControl |
| `Toast` | Separate copies in AccountPage and HomePage |
| `ThemeSwatch` | The duplicate `Swatch` in `atlas/AtlasPage.tsx` and `game/map/MapModeControl.tsx` |
| `FormField` | `Field` in AuthDialog (FeedbackDialog and NameDialog can use it too) |
| `Avatar`, `IconButton`, `SegmentedControl`, `StatusDot`, `GlassPanel`, `CollapseToggle`, `Brand` | Move out of `game/primitives/`: none of them is specific to games |

## Atlas page

`atlas/AtlasPage.tsx` has 790 lines, nearly all of them in `AtlasExplorer`.

- `useAtlasSelection`: a hook that holds the deck, place and hover state kept in the URL
- `AtlasSidebar`: the desktop and mobile layout shell
- `AtlasTileList`: the tile list head and its rows
- `RouteFinder`: the route form, its error message and the step list
- `AtlasPlacePanel`: details of the selected place
- `AtlasIntro`: the no-deck and empty states, with `TryChips`
- `PlaceChip`, `KindIcon`

`atlas/MapView.tsx` has 688 lines.

- `atlas/map/layers/`: Graticule, AltLayer, WaterLayer, LandLayer, LinesLayer and LabelsLayer. These components exist already; they only move to their own files.
- `HighlightLayer`: the selection and route overlay, which is now a large `useMemo`
- `MapDefs`
- `useMapCamera`: pan, zoom, animation and the imperative handle
- `fills.ts` and `related.ts` for the pure helpers

## Account page

`account/AccountPage.tsx` has 516 lines.

- `PassportCard`: photo, name editing, the MRZ line and the visa desk
- `ColorPicker`
- `AccountStats` with `StatTile`
- `StampBook`, built from `StampTabs`, `StampPage`, `Stamp`, `StampPager` and `StampKey`
- `RecentGames` with `GameRow`; its game-type filter uses the shared `SegmentedControl`
- `MobileAccountCard`

## Place details

This is the details sheet that the atlas and games both use.

- `details/PlaceDetails.tsx` has 415 lines. Split out:
  - `PlaceHeader` (with Flag and Emblem)
  - `GoodsBlock`
  - `StatFigure`
  - `CountrySections`
  - `ConnectionsSection` (already exported and used elsewhere)
- `details/Climate.tsx`: move `Climograph` to its own file.

## Game page

- `game/route/Route.tsx` has 354 lines. `Route` keeps only the layout. Split out `TripBoard` (with `TripDayHeading`) and `DayBoard` (with `DayHeading`).
- `game/pieces/HandHint.tsx` has 268 lines. Split out `TileDetails`, `WeatherNote` and `MobileTileSheet`, and move the instruction text to `handHintText.ts`.
- `game/map/CityMap.tsx` has 331 lines. Split out `useCityMap` (load and cache), `CityMapLayers` and `CityMapView`.
- `game/map/MapModeControl.tsx`: split out `MapKey`, `ColorScale` and `MonthSlider`.
- `game/states/WaitingRoom.tsx` has 177 lines in one component. The likely pieces are `InviteLink` and `SeatList`; confirm when doing the split.

## Home page

- `HomePage/tour/TourLevel.tsx` has 248 lines. Split out `TourNode`, and move the cloud and ellipse geometry to `tourLevelGeometry.ts`.
- `HomePage/tour/TourPanel.tsx`: split out `PanelSection`, `OpensList`, `HighlightsList` and `PanelActions`.
- `HomePage/HomePage.tsx`: only switch it to the shared `Toast`.

## Feedback review page

- `feedback/FeedbackReviewPage.tsx`: split out `KeyForm` and `FeedbackItem`.
