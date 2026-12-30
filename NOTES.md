# Notes from the move to Fibra

The client was rewritten from the React app in December 2026, on .NET 11 and Fibra 0.1.0 (built from Fibra's commit `b7faa71`; the packages here are now from `2386a85`). It started from the React code, not from an earlier port, and has the React app's changes up to its commit `f82487d`. The rewrite used only Fibra's skill, the metadata of its packages and compiler errors. It never needed Fibra's source, but whoever did it had worked on Fibra before, so this isn't a clean test of the skill.

These notes are for whoever works on Fibra or its skills. The client is now three projects: `GeographyGame.Client`, `GeographyGame.Client.Play` with the pages that load on demand, and `GeographyGame.Client.Shared` for both. The paths below are in one of them.

## What was checked

- **Server:** all 4,004 .NET tests pass, and 14 more for the client's turn rules.
- **Browser:** all 120 Playwright tests of the React app pass, on a Release build and on the published, trimmed app. Five more are new here, three of them about loading pages on demand.
- **Real server:** two browsers played part of a live game over SignalR. That found the second gap below, which the stand-in API couldn't show.
- **Looks:** a screenshot at the end of each test was compared with the React app's. About 80 of 120 are identical to the pixel; the number changes from run to run. In those looked at, the differences were a random deck or id, or a map or page that was still moving. The replay's list of moves also differs: it scrolls to the current move, as the React code means to.
- **Looks after the split into projects:** on 122 test pages, the computed style of every kind of element was compared with the styles from before the split. The site's pages were also checked after the game's styles had loaded. Nothing differs but the map, which was still zooming in two of them.
- **Holidays:** the dates match for 2024 to 2029. In 2030 and 2033 to 2036, some Islamic dates are a day off, because .NET and browsers use different tables.

| Published app | Fibra | React |
|---|---|---|
| First visit to the home page | about 2.6 MB (Brotli), of which 0.3 MB is the game's; the rest is .NET and Fibra | about 0.2 MB (gzip) |
| Home page shows, on a fast local machine | 0.2 to 0.6 s | 0.1 to 0.3 s |
| Atlas shows | about 1 s | about 0.45 s |

## Not done

- The `Dockerfile` is updated, but the image was never built. Publishing the same files on Windows works, and the result runs in Production mode against a real database.
- React's dark theme sets `--well-ink` to itself, so empty stops lose their text colour. Here it has the colour it had before the light theme (`#c9d5e4`).
- The React repository's deploy workflows weren't copied.
- Eight tools in `tools` still depend on the React client's source. `README.md` lists them.

## Gaps in Fibra

1. **DONE** **Lazy loading needs a project for each page.** The React app loads nine pages on demand. Here they were all in the first download, and so was all the CSS. Now the atlas, deck, game and replay pages load on demand, with their styles and SignalR. The game's own part of the first download went from 910 KB to 301 KB. The other five pages are too small to be worth a project.
2. **DONE** **An error from a cancelled effect blanks the page.** When an async effect is cancelled and then throws anything but an `OperationCanceledException`, Fibra treats it as unhandled and removes the app. SignalR does that when a page closes while it's connecting. `Play/Hooks/LiveGameHook.cs` caught everything after a cancellation because of this. Now Fibra only logs such an error.
3. **DONE** **`Js.Undefined` becomes `null`** unless it's the last argument. `Support/Locale.cs` passed the browser's language instead.
4. **DONE** **`Setter<T>` doesn't convert to `Action<T>`.** Passing a setter to a component needed `onKind={setKind.Invoke}`. In plain C#, and in a longer expression such as `then ? setView.Invoke : null`, it still does.
5. **DONE** **`{condition ? list.Select(…) : null}` warns** (CS8604).
6. **NOT AN ISSUE: USE .Any()** **`Children` can't say whether it's empty.** `Feedback/FeedbackLink.csxm` compares it with `default`.
7. **LEAVING AS IS** **Some events are typed too loosely.** `Target` and `CurrentTarget` sometimes need `.As<HtmlElement>()`. `contextmenu` didn't have the pointer's type; that's fixed in Fibra.
8. **NOTED IN THE DOCS** **A tag's name can't be a variable.** A component can take the tag's method instead, such as `Html.section`, but not for tags with props of their own, such as `div` and `h2`. Fibra's `docs/guide.md` shows how.
9. **DONE** **The router can't say whether there's a page to go back to.** It has `CanGoBack` now.
10. **DONE** **The packages have no XML docs,** so editors show no help for the API.

The React app's unions of string literals, such as `"tree" | "map"`, aren't a gap: they're enums here. The first version had plain strings instead, which let typos through.

## What the skill didn't say

**DONE:** Fibra's two skills say these now, apart from two that work the same in React or don't compile: the order of effects, and `_` in a lambda.

### Setting up
- How to start a project: the template, `Fibra.Sdk` and a feed for the packages.
- How to host the client in ASP.NET: a project reference, `MapStaticAssets`, and `'wasm-unsafe-eval'` in the content security policy.
- `Program.cs` needs a `using` for the namespace of `App`.
- How to use SignalR in a trimmed app. It needs a JSON type resolver (`Play/Hooks/LiveGameHook.cs`).
- Browser tests should run on a Release build. A Debug build is much slower.

### Components and hooks
- The signature of `UseSyncExternalStore`, and `UseEffectEvent` with more than one parameter.
- Methods that call hooks must be named `Use…`, in `.cs` files too.
- `Ref<T>.Current` is nullable even with a first value.
- A child's effects run before its parent's. A page can call the API before the provider around it has a session, so `Api/Http.cs` makes every call wait for it.
- Setters need a lambda as a prop if the types differ, such as `Setter<int?>` for an `Action<int>`.
- What to do when a component and a record want the same name.
- How to give a component's caller a handle, as `UseImperativeHandle` doesn't exist.

### Markup and styles
- Which types can be children.
- `dangerouslySetInnerHTML={new() { __html = … }}`, and that it gives warning CSX0202.
- `["aria-label"] = …` in a props object, and `Html.SvgProps`.
- How a hook returns handlers to spread on an element (`Details/LongPressHook.cs`).
- CSS variables: `style={new() { ["--w"] = "40px" }}`.
- `.css` files, modules or not, are bundled in the order of their paths. Those of `Shared` come first and those of `Play` last, so a rule in one module that has to beat a rule in another needs to be more specific.
- A module's classes are `internal`. A project that uses another's needs `InternalsVisibleTo`.

### Browser APIs
- Submit handlers get a `SubmitEvent`.
- `ScrollIntoView(block: "nearest")` and `ScrollTo(x, y)`, `Dataset["x"]`, and `ResizeObserver`.
- Listeners that call `PreventDefault` on touch or wheel events need `Passive = false` (`Ui/PanZoom.cs`).
- `Address.Hash` has no `#`, but `Window.Location.Hash` does.

### JavaScript habits that break in C#
These fit the `migrate-from-react` skill better than the `fibra` one.

- A union of string literals should become an enum, or reuse one the server already has. Write its text, in a `switch`, only where it leaves C#: CSS classes, addresses and saved settings. For JSON, use the generic `JsonStringEnumConverter<T>`, which survives trimming.
- An enum in an interpolated string compiles and gives its C# name, so `$"status {state}"` quietly asks for the class `Mine`, not `mine`.
- `GetValueOrDefault` on a dictionary of enums gives the first enum value for a missing key, not null.
- A `switch` over an enum still needs a `_` case, even when it names every value.
- `dictionary[key]` and `text[..n]` throw where JavaScript gives `undefined` or a shorter text. One missing key took the game page down.
- `List.Sort` isn't stable, and JavaScript's `sort` is. `OrderBy` is stable.
- `(int)` where JavaScript kept a fraction. One made the replay's tiles too narrow.
- In `_ => { _ = Refresh(); }`, the second `_` is the lambda's parameter, not a discard.
- Numbers follow the browser's language unless the culture is set. `Support/Locale.cs` sets the invariant one.
- .NET has no date format for just the day, month and year in the order of each language. `Support/Locale.cs` asks the browser.
- Regexes over large texts are slow in WebAssembly. Scanning the map's outlines by hand cut building the atlas from about 3 s to 0.5 s in a Debug build (`World/MapMath.cs`).
