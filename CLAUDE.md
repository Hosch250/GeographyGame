# Geo.Games (GeographyGame)

A multiplayer tile-swapping geography game. Players draw and swap tiles until every stop on their route borders or links to the next. There are 365 decks: continents (border chains), countries and cities (trips of full and half days), trails and journeys (stage by stage), and history decks (empires, past cities, old roads).

## Layout

| Path | What it is |
| --- | --- |
| `GeographyGame/` | ASP.NET Core host (.NET 11): endpoints by feature (`Games/`, `Accounts/`, `Tour/`, `Friends/`…), `SignalR/GameHub.cs`, EF migrations. It also serves the client |
| `GeographyGame.Database/` | The EF context and its models |
| `GeographyGame.Games/` | The game engine, with no web code: `Game*.cs` (partials by concern), `EventApplier`, `GameReplay`, `Bots/`, `Goals/`, `Achievements/`, `GrandTour*.cs`, `HistoryTree.cs` |
| `GeographyGame.Games/Decks/` | One generated C# class per deck. **Don't hand-edit**: they come from `tools/decks` |
| `GeographyGame.Games.Tests/`, `GeographyGame.Tests/` | Engine tests, and API tests (`ApiFactory`, EF in-memory) |
| `GeographyGame.CoreTests/` | The rules players are told, tested through the public API. **Don't edit** (see Checks) |
| `GeographyGame.Client/` | The client's start: home, account, friends, guide. Written in Fibra. All the client's static files are in its `wwwroot/` |
| `GeographyGame.Client.Play/` | The big pages, loaded on demand: the game, the atlas, the decks and the replays |
| `GeographyGame.Client.Shared/` | What both of them use |
| `GeographyGame.Client.Tests/` | Component tests with `Fibra.Testing` |
| `e2e/` | Browser tests of the client in Playwright, against a fake API |
| `tools/decks/` | One `.mjs` module per deck. `balance.mjs` tunes the copy counts and writes the C#; `routes/` holds trails and journeys, `empires/` holds empires. Read its README first |
| `tools/country-facts/`, `tools/city-maps/`, `tools/atlas-map/`, `tools/empire-maps/` | Offline generators for the committed files in `GeographyGame.Client/wwwroot/` (see Tools below) |
| `tools/bots/` | Harness that plays the bots against each other (`dotnet run -c Release -- …`) |
| `infra/` | Azure provisioning scripts |
| `design/` | Local design mockups (HTML); not part of the app |

The `TileSet` enum (`GeographyGame.Games/TileSet.cs`) gives every deck its id. The client mirrors it in `GeographyGame.Client.Shared/Home/`: `Regions.cs` (continents 0–5) and `Destinations.cs` (every other deck, by `tileSet`). `Destinations.cs` is large (~7k lines): grep it, don't read it whole.

The client was in React until December 2026. That code is on the branch `react`.

## The client

[Fibra](https://github.com/Hosch250/Fibra) is React-style components in C#: markup in `.csxm` files, with hooks. It isn't Blazor or Razor. Its rules for writing components are in `.claude/skills/fibra/SKILL.md` in that repo.

- **Where new code goes:** `Client`, or `Play` if only its pages use it. What both need goes in `Shared`, as `public`. `Client` can only use the `[Lazy]` pages of `Play`, which keeps the first download to the home page.
- **All three share their namespaces**, such as `GeographyGame.Client.Friends`. A new folder needs a `global using` in `GlobalUsings.cs`.
- **JSON:** publishing trims reflection away, so types go in `AppJson`, or in `PlayJson` if only `Play` reads them.
- **Server data** is a `Query`, such as `AccountData.Current`, read with `UseTask`.
- **Styles** are CSS modules beside the components: `.tile-hit` in `Game.module.css` is `GameStyles.TileHit`. The README has the rules for their order and for `.gg`.

`GeographyGame.Client/`:

- `Home/`: the lobby (`Lobby/`), the deck lists (`LobbyDecks.cs`) and the Grand Tour tree (`Tours/`)
- `Accounts/`: the account page. `AccountRecord.csxm` has its tabs, which a friend's page uses too; then `Overview/`, `Stamps/`, `Recent/` and `Passports/`
- `Achievements/`, `Friends/`, `Guide/`, `Header/`, `Feedback/`
- `App.csxm`: which address opens which page. `LazyPages.csxm`: the pages of `Play`

`GeographyGame.Client.Play/`:

- `Play/`: the game page. `Layouts/` (one for each view state), `Board/`, `Pieces/` (tiles), `Containers/`, `Maps/`, `Geography/`, `Goals/`, `Log/`, `Players/`, `Waiting/`, `Hooks/`, and `ActivityText.cs` (move-log wording)
- `World/`: the atlas and its maps. `Explorer/` (the atlas page), `Drawing/`, `Holidays/`
- `Details/`: the guidebook sheet for a tile
- `DeckPages/`, `Replays/`

`GeographyGame.Client.Shared/`:

- `Api/`: the calls to the server and their types
- `Ui/`: shared bits such as `Dialog` and `Toast` (`Contrast.TextSafe` darkens a colour for text)
- `Home/` (decks and the tour), `Achievements/` (the catalog and medals), `Users/`, `Support/`
- `00-base.css`: the palette and the rules for the whole page

View states come from `ViewStateHook`: mobile under 600px, half under 1200px, desktop otherwise. The account page has its own breakpoint at 760, and `Replay.module.css` at 1180 and 720.

## Checks

From the repo root, with `MSBUILDDISABLENODEREUSE=1` set:

```sh
dotnet build GeographyGame.slnx -p:UseSharedCompilation=false
dotnet test --solution GeographyGame.slnx --no-build
```

From `e2e` (`npm ci` once):

```sh
npm test                                     # whole suite, about 130 tests in 3 to 4 minutes
npx playwright test replay --project desktop
```

- The runner of the .NET tests is Microsoft.Testing.Platform, set in `global.json`.
- Playwright runs **Firefox only** (no Chromium installed). Its projects are `desktop` (1440×900) and `phone` (390×844, tests tagged `@phone`). The tests run against a fake API (`e2e/fakeApi.ts`, with the `fake` and `playAs` fixtures in `e2e/fixtures.ts`).
- Playwright starts a Release build of the client on port 5310, so **never run two Playwright runs at once**.
- The stylesheets' class names get an ending in the page. `css(".tile .gdot")` from `e2e/fixtures.ts` finds elements by the names in the source.
- For screenshots, write a throwaway `zz-*.spec.ts` in `e2e`, then delete it before any full run (a leftover one has made the suite fail).
- Known flaky test that passes alone: sometimes `account.spec.ts:42` (40 repeats passed on 2026-12-26).

CI (`.github/workflows/deploy.yml`) runs `dotnet test` and the whole Playwright suite before it deploys.

**`GeographyGame.CoreTests` is not to be edited unless the user asks for a change to it.** Any change there, even a passing one, stops the deploy until a person approves it on GitHub.

- If a core test fails, fix the code. If the rule itself is meant to change, stop and ask.
- Tests for new features go in the other test projects.
- Never approve the change on GitHub, or edit the workflow or `.github/scripts/core-tests-check.sh` to get past it.

Deck changes: run `node balance.mjs <deck>` in `tools/decks` (about 4 minutes a deck). It checks the same rules as `DestinationDeckTests.cs`.

## Tools

These still read or write files of the React client in `GeographyGame/client`, so they don't work on `main` until they're changed: `build.mjs`, `build-data.mjs` and `build-altitude.mjs` in `tools/atlas-map`, `register.mjs`, `routes/register.mjs` and `then-destinations.mjs` in `tools/decks`, `tools/empire-maps/build.mjs`, `tools/goals/export-facts.mjs`, and `export-site.mjs` and `og-images.mjs` in `tools/site`. Until then, add a new deck to `Destinations.cs` by hand.

## Conventions

- **Line endings: CRLF** for every file written, from scripts too. Keep an existing file's endings.
- Comments and UI text are plain sentences that say what a thing is or does. The code uses "colour".
- Commit messages describe the result for the player, for example "Keep the moved tile's ring whole at the ends of a replay route".
- The game UI states facts and rules only. It never suggests a move or marks the best one.
- Deck cards are places to go or things to do, never events. A new link must join places that are really close or connected; never remove a true one.
- Disputed territories follow the US view (Natural Earth `_usa` files).
- Only the dev environment is deployed. There is no prod yet.
