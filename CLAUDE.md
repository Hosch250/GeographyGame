# Geo.Games (GeographyGame)

A multiplayer tile-swapping geography game. Players draw and swap tiles until every stop on their route borders or links to the next. There are 365 decks: continents (border chains), countries and cities (trips of full and half days), trails and journeys (stage by stage), and history decks (empires, past cities, old roads).

## Layout

| Path | What it is |
| --- | --- |
| `GeographyGame/` | ASP.NET Core host (.NET 11): endpoints by feature (`Games/`, `Accounts/`, `Tour/`, `Friends/`…), `SignalR/GameHub.cs`, EF migrations |
| `GeographyGame.Games/` | The game engine, with no web code: `Game*.cs` (partials by concern), `EventApplier`, `GameReplay`, `Bots/`, `Goals/`, `Achievements/`, `GrandTour*.cs`, `HistoryTree.cs` |
| `GeographyGame.Games/Decks/` | One generated C# class per deck. **Don't hand-edit**: they come from `tools/decks` |
| `GeographyGame.Games.Tests/`, `GeographyGame.Tests/` | Engine tests, and API tests (`ApiFactory`, EF in-memory) |
| `GeographyGame.CoreTests/` | The rules players are told, tested through the public API. **Don't edit** (see Checks) |
| `GeographyGame/client/` | React 19 + TypeScript + Vite (rolldown-vite) client |
| `tools/decks/` | One `.mjs` module per deck. `balance.mjs` tunes the copy counts and writes the C#; `routes/` holds trails and journeys, `empires/` holds empires. Read its README first |
| `tools/country-facts/`, `tools/city-maps/`, `tools/atlas-map/`, `tools/empire-maps/` | Offline generators for the committed files in `client/public/` |
| `tools/bots/` | Harness that plays the bots against each other (`dotnet run -c Release -- …`) |
| `infra/` | Azure provisioning scripts |
| `design/` | Local design mockups (HTML); not part of the app |

The `TileSet` enum (`GeographyGame.Games/TileSet.cs`) gives every deck its id. The client mirrors it in `src/HomePage/regions.ts` (continents 0–5) and `src/HomePage/destinations.ts` (every other deck, by `tileSet`). That file is large (~7k lines): grep it, don't read it whole.

## Client map (`GeographyGame/client/src`)

- `HomePage/`: the lobby, the deck lists (`decks.ts`, `destinations.ts`, `regions.ts`) and the Grand Tour tree (`tour/`)
- `game/`: the game page (lazy-loaded). `GamePage`, `GameInProgress`; `pieces/` (Tile, hint), `route/`, `containers/`, `map/GameMap.tsx`, `activity.ts` (move-log wording), `hooks/`
- `atlas/`: maps. `MapView.tsx`, `Pins.tsx`, `map/` (camera, highlights, layers), `atlas.css`, `pins.css`
- `details/`: the guidebook sheet for a tile (`GamePlaceSheet`, `PlaceDetails`, `PlaceBody`, `details.css`)
- `replay/`: the replay page (`ReplayPage`, `ReplayControls`, `ReplayHeader`, `ReplayTable`, `model.ts`, `replay.css`)
- `account/`: the passport (`stamps/`, `passport/VisaPanel.tsx`, `account.css`)
- `api/`: fetch wrappers and the shared types (`types.ts`)
- `ui/`: shared bits (`contrast.ts` has `textSafe`, which darkens a colour for text)

View states come from `useViewState`: mobile under 600px, half under 1200px, desktop otherwise. `replay.css` has its own breakpoints at 1180 and 720.

Keep the main chunk to the home page: the game page is lazy-loaded.

## Checks

From `GeographyGame/client`:

```sh
npx tsc -b
npx eslint src
npx playwright test --reporter=line          # whole suite, about 130 tests
npx playwright test e2e/replay.spec.ts --project desktop
```

- Playwright runs **Firefox only** (no Chromium installed). Its projects are `desktop` (1440×900) and `phone` (390×844, tests tagged `@phone`). The tests run against a fake API (`e2e/fakeApi.ts`, with the `fake` and `playAs` fixtures in `e2e/fixtures.ts`).
- The dev server uses port 5310 with `--strictPort`, so **never run two Playwright runs at once**.
- For screenshots, write a throwaway `e2e/zz-*.spec.ts`, then delete it before any full run (a leftover one has made the suite fail).
- Known flaky test that passes alone: sometimes `account.spec.ts:42` (40 repeats passed on 2026-12-26).

From the repo root: `dotnet test` (the runner is Microsoft.Testing.Platform, set in `global.json`).

CI (`.github/workflows/deploy.yml`) runs the client lint and build, `dotnet test` and the whole Playwright suite before it deploys.

**`GeographyGame.CoreTests` is not to be edited unless the user asks for a change to it.** Any change there, even a passing one, stops the deploy until a person approves it on GitHub.

- If a core test fails, fix the code. If the rule itself is meant to change, stop and ask.
- Tests for new features go in the other test projects.
- Never approve the change on GitHub, or edit the workflow or `.github/scripts/core-tests-check.sh` to get past it.

Deck changes: run `node balance.mjs <deck>` in `tools/decks` (about 4 minutes a deck). It checks the same rules as `DestinationDeckTests.cs`.

## Conventions

- **Line endings: CRLF** for every file written, from scripts too. Keep an existing file's endings.
- Comments and UI text are plain sentences that say what a thing is or does. The code uses "colour".
- Commit messages describe the result for the player, for example "Keep the moved tile's ring whole at the ends of a replay route".
- The game UI states facts and rules only. It never suggests a move or marks the best one.
- Deck cards are places to go or things to do, never events. A new link must join places that are really close or connected; never remove a true one.
- Disputed territories follow the US view (Natural Earth `_usa` files).
- Only the dev environment is deployed. There is no prod yet.
