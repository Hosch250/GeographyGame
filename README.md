# Geo.Games in Fibra

The geography game with its client in [Fibra](https://github.com/Hosch250/Fibra), React-style components in C#. The server is an ASP.NET app, and everything runs on .NET 11.

| Folder | |
|---|---|
| `GeographyGame` | the API, the SignalR hub and the pages for search engines. It also serves the client |
| `GeographyGame.Client` | the client, with a folder for each page. All the client's files are in its `wwwroot` |
| `GeographyGame.Client.Play` | the big pages: the game, the atlas, the decks and the replays. They're downloaded when one of them opens, or once the home page has settled |
| `GeographyGame.Client.Shared` | what both of them use: components such as `Dialog` and `Toast`, the calls to the API, the player and the tour |
| `GeographyGame.Games`, `GeographyGame.Database` | the rules and the data |
| `e2e` | browser tests of the client, with a stand-in for the API |
| `packages` | Fibra's packages, which aren't on nuget.org. After replacing them, delete `.nuget` and the `bin` and `obj` folders of the three client projects, which keep the old ones |

## Run it

It needs the .NET 11 SDK and LocalDB. Run `dotnet tool restore` and `dotnet ef database update --project GeographyGame` once, then:

```
dotnet run --project GeographyGame
```

## Test it

```
dotnet test --solution GeographyGame.slnx
cd e2e; npm ci; npx playwright install firefox; npm test
```

## The client's projects

- **Put new code in `Client`,** or in `Play` if only its pages use it.
- **Code that both need goes in `Shared`,** as `public` components and classes. `Shared` can't use the other two, and `Client` can only use the `[Lazy]` pages of `Play`.
- **JSON types** that only `Play` reads go in `PlayJson`, and others in `AppJson`.
- All three have the same namespaces.

## Styles

Each feature has its styles in a CSS module beside its components, such as `Play/Game.module.css`. Its classes are constants (`.tile-hit` is `GameStyles.TileHit`), and each gets an ending of its own in the page, so two modules can use the same name.

- **An element that two modules style** gets a class from each, such as `$"{GameStyles.Btn} {GoalsStyles.Btn}"`.
- **Order:** files are bundled in the order of their paths, `Shared` first, then `Client`, and `Play` last. Where two modules set the same thing on one element, make the rule that should win more specific.
- **`.gg`** stays a plain class (`:global(.gg)`), as most of the game's modules use it to scope their rules. So do `.panning` and `.dragging`, which `PanZoom` sets on a map.
- **`00-base.css`** in `Shared` has the palette and the rules for the whole page. Animations that several modules use are in `00-animations.css` in `Play`.
- **Browser tests** find elements by these names with `css(".tile .gdot")` from `e2e/fixtures.ts`.

## Tools that still write TypeScript

These wrote source files of the React client and haven't been changed: `tools/atlas-map/build.mjs` and `build-altitude.mjs`, `tools/decks/register.mjs`, `routes/register.mjs` and `then-destinations.mjs`, `tools/empire-maps/build.mjs`, `tools/goals/export-facts.mjs`, and `tools/site/og-images.mjs`. The others write to `GeographyGame.Client/wwwroot`.

What the move from React showed about Fibra is in [NOTES.md](NOTES.md).
