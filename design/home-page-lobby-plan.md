# Implement the Lobby home page: component plan

## Context
`design/home-page-options.html` (commit `bf29f72`) holds the chosen design for the home page, the "Lobby". It has:
- a dark navy and gold look, matching the game mockups;
- a tile per region, each with **Create game**;
- a three-step "how to play";
- a **Quick join** button;
- an open-games list with seat meters and "active N min ago";
- a name pill with **Edit**.

It comes in desktop, half-desktop (960px) and mobile versions. Today's [HomePage.tsx](../GeographyGame/client/src/HomePage/HomePage.tsx) is a plain MUI light page: one North America card and a 3/3/1/5 grid that only labels `region === 0`.

This plan replaces it with the Lobby, built from small components.

**Constraint:** keep the backend contract. The client is due for a rewrite, so we change only the client and add no new endpoints. Everything maps onto existing calls in [GameContext.tsx](../GeographyGame/client/src/contexts/GameContext.tsx):
- `getJoinableGames()`
- `createGame(tileSet)`
- `joinGame(gameId, userId, name)`

plus `me`/`setName` from [UserContext.tsx](../GeographyGame/client/src/contexts/UserContext.tsx).

## Backend facts the client must respect
- **Regions:** `TileSet` has only `NorthAmerica = 0` ([Game.cs:16](../GeographyGame.Games/Game.cs#L16)). `POST /api/games/create/{n}` rejects unknown ids with "Unknown tile set". The other five regions in the mockup therefore show as **"Coming soon"** (disabled) until each gets a deck and an enum value. They are driven by a config flag, so turning one on is a one-line change.
- **Joinable games:** `JoinableGame` is `{ id (GUID), region, playerCount, lastActiveOn }`. It only lists unstarted games with 1–3 players ([GameQueries.cs:78](../GeographyGame/GameQueries.cs#L78)). `MaxPlayers = 4`.
- **Join failures:** joining throws "Player limit hit", "Game is already started" or "You are already in the game" ([Game.cs:158-170](../GeographyGame.Games/Game.cs#L158)). Quick join must handle these races.
- **No live lobby updates:** the SignalR `GameHub` is per game, so the lobby list refreshes by polling and by the Refresh button.
- **Creating joins you:** `createGame` already adds the creator as a player. Navigate to `/${game.id}` afterwards, as today.

## Files
New folder `client/src/HomePage/` (replacing the single file), plus shared bits:

| File | Purpose |
|---|---|
| `regions.ts` | Region config: `{ tileSet, name, blurb, color, cover, available }`. North America uses `/north-america-svgs/cover.svg`; the others use placeholder covers under `public/region-covers/` and `available: false`. |
| `lobbyTheme.ts` | Nested MUI dark theme: navy background `#0e1a2b`, surface `#15243a`, accent `#f5b13d`, paper `#fbf6ea`. Applied only around the home page, so the game page is untouched. |
| `HomePage.tsx` | Page shell: `ThemeProvider` + layout grid (see Layout). |
| `components/RegionTile.tsx` | Coloured band, `RegionArt` in a dashed ring, name, blurb and a **Create game** button. Props: `region`, `compact`, `onCreate`, `pending`. Rendered disabled with "Coming soon" when unavailable. |
| `components/RegionArt.tsx` | `<img>` of the region cover. `tone="dark" \| "light"`: dark uses `filter: invert(1)`. Reused by tiles and rows. |
| `components/StartGameSection.tsx` | "Start a game" label plus the region tiles. Layout: `grid` (desktop: 3 columns × 2 rows) or `row` (half desktop and mobile: one row, horizontal scroll when needed). |
| `components/HowToPlay.tsx` | Three static steps: Draw, Swap, Link. Hidden on mobile. |
| `components/OpenGamesPanel.tsx` | Panel: `QuickJoinButton`, header (count and Refresh), list of `OpenGameRow` or `EmptyState`. |
| `components/QuickJoinButton.tsx` | Gold button. Subtitle "Join the next open game in any region · N waiting", or "No open games: starts one in a random region". It never names a specific game. |
| `components/OpenGameRow.tsx` | Left edge in the region colour, `RegionArt`, region name · room code, "N of 4 players · active X ago", `SeatMeter`, **Join**. |
| `components/SeatMeter.tsx` | 4 pips, `playerCount` filled. Uses `aria-label="N of 4 players"`. |
| `components/EmptyState.tsx` | "No open games right now", plus a hint to start one. |
| `hooks/useJoinableGames.ts` | Wraps `getJoinableGames`: sorted by `lastActiveOn` desc, `loading`/`error`, `refresh()`. Polls every 15s, and refetches on window focus. |
| `hooks/useLobbyActions.ts` | `create(tileSet)`, `join(gameId)` and `quickJoin(games)`. Each navigates on success, tracks which action is pending (to disable buttons), and shows errors in a snackbar. |
| `utils/format.ts` | `roomCode(id)` returns the first 4 GUID characters uppercased. `activeAgo(date)` uses `formatDistanceToNowStrict` from date-fns (already a dependency). |

Shared header, changed in place:
- [SiteHeader.tsx](../GeographyGame/client/src/SiteHeader.tsx) becomes **Brand** (globe icon, "Geo.**Games**") plus **PlayerPill**: initial avatar, name and **Edit**. Edit opens the existing [ChangeNameDialog.tsx](../GeographyGame/client/src/dialogs/ChangeNameDialog.tsx), which is reused unchanged.
- The header is used on every route, so the game page gets the new header too. That keeps the product consistent with the game mockup.

## Quick join logic (`useLobbyActions.quickJoin`)
1. Take the open games, newest `lastActiveOn` first, and skip any game the player is already in.
2. Try `joinGame`. On a "Player limit hit" or "already started" error, try the next candidate. Stop after 3 attempts.
3. If nothing succeeds, or the list is empty, call `createGame` with a random **available** region. Today that is always North America.
4. Navigate to `/${game.id}`.

## Layout (MUI breakpoints)
- **`lg` and up (desktop):** two columns, `minmax(0,1fr) 520px`.
  - Left column: heading, lead, StartGameSection (`grid`), HowToPlay.
  - Right column: OpenGamesPanel, scrolling inside itself.
- **`md` (half desktop, around 960px):** one column. StartGameSection uses `row` (six compact tiles of about 140px fit without scrolling), then HowToPlay as a row, then OpenGamesPanel.
- **`xs`/`sm` (mobile):** one scrolling column. The header pill drops to initial and name. The region row scrolls sideways. HowToPlay is hidden.

## Cleanup this replaces
- **Fragments:** the `<>` fragments without keys in `JoinAGame`.
- **Region labels:** rows that only label `region === 0`. Labels now come from the `regions.ts` lookup.
- **Loading state:** using `me.userId` before `me` has loaded. Buttons stay disabled until `me` is set.

## Verification
1. In `client/`, run `npm run lint` and `npm run build`. Both must pass with no type errors.
2. Run the backend (`dotnet run` in `GeographyGame/`) and the client (`npm run dev`). Check the page at 1440, 960 and 390px wide against `design/home-page-options.html`.
3. Create a game from the North America tile. It should go to `/<id>` with you seated, and the other region tiles should be disabled with "Coming soon".
4. In a second browser profile, check that the game appears in the list within 15s, or straight away with Refresh, showing a 1 of 4 seat meter. Click **Join**.
5. Quick join:
   - With open games: it lands in the newest one.
   - With the newest game filled to 4 by other profiles: it falls through to the next game.
   - With no open games: it creates a North America game.
6. Edit the name in the pill. The new name should show in the pill and, after joining, on the game page.
