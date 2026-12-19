# Destination deck tools

Offline Node scripts that balance a destination deck and write its C# class. You need Node 20 or later. There are no packages to install.

Run them from this folder:

```sh
cd tools/decks
node balance.mjs berlin
```

## Balance a deck and write its C#

```sh
node balance.mjs <deck> [<deck> ...] [options]
```

`<deck>` is a deck module's name in this folder (`berlin` means `berlin.mjs`) or a path to one (`./bangkok.mjs`). You can give several decks.

For each deck, `balance.mjs`:

1. Tunes copy counts so that, with 4 players and an 8-day trip, the mean + 1 standard deviation of reshuffles before someone wins is about **4**. It tries templates with 2 full days and with 3.
2. Keeps the number of full days whose copy counts moved least from 2 copies each, among those that reached the target. That is the trip shape the deck's places suit best.
3. Replays the levels around the best one at 2,000 games and keeps the closest to the target.
4. Checks the deck the way `GeographyGame.Games.Tests/DestinationDeckTests.cs` will:
   - the sizing rules
   - every place can be reached
   - each of the 3 templates has a winning route
5. Writes the copy counts, `tripDays`, `templateFullDays` and `summary` back into the deck module.
6. Writes `GeographyGame.Games/Decks/<ClassName>.cs` with the places, borders, full-day, AM-only and PM-only codes, and the 3 board templates.

A deck takes about 4 minutes. It prints a `WARNING:` line for anything the C# tests would fail, or if the target couldn't be reached. When there's a warning, the exit code is 1.

### Options

| Option | Default | Meaning |
| --- | --- | --- |
| `--days` | 8 | Trip length |
| `--target` | 5 | Mean + 1 SD of reshuffles before a win |
| `--full` | auto | Full days per template; `auto` picks from `--candidates` |
| `--candidates` | auto | Full-day counts `--full auto` tries. `auto` tries every count from 2 to 6 the deck's places can be sized for with 4 copies each, or 1 when the deck is too small for 2 |
| `--games` | 2000 | Games per level in the final pass |
| `--coarse` | 300 | Games per level in the search |
| `--seed` | 11 | Random seed. The same seed gives the same result |
| `--dry-run` | | Print the result and change no files |
| `--no-export` | | Update the module but not the C# |

For a quick look, run `node balance.mjs bangkok --dry-run --coarse 150 --games 500`.

## Build every deck that has no C# yet

```sh
node build-missing.mjs [--list] [--no-balance] [balance options]
```

This finds every deck module in this folder, meaning any `.mjs` file that exports `meta.className` and `buildDeck`. For each one with no `GeographyGame.Games/Decks/<className>.cs`, it runs `balance.mjs`, which balances the module and writes the `.cs`. Decks that already have a `.cs` are skipped.

- `--list` only prints which decks would be built.
- `--no-balance` exports each module's current counts without tuning them.
- Other options, such as `--target` and `--games`, are passed to `balance.mjs`.

Each deck takes about 4 minutes, so a batch can run for a while.

## Write a deck module

Copy `berlin.mjs` and change it. `lib.mjs` explains the format at its top. In short:

```js
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BangkokDeck',      // the C# class and file name
  title: 'Bangkok',
  tripDays: 8,                   // balance.mjs rewrites these three
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  oldCity: [
    ['GPA', 'Grand Palace and the Emerald Buddha', 0.5, 2, 'am'],  // [code, name, size, copies, only?]
    ['WPH', 'Wat Pho, the Reclining Buddha', 0.5, 2],
  ],
  dayTrips: [['AYU', 'Ayutthaya temples', 1, 2]],                   // size 1 = a full day
  transport: [['$BOA', 'Chao Phraya Express boat', 0.5, 2]],       // "$" = transport
};

export const links = [['WPH', 'AYU'], ['$BOA', 'oldCity']];        // an area's name stands for all its places

export const buildDeck = (counts) => makeDeck(areas, links, counts);
```

- **Sizes.** `0.5` is a half day and `1` is a full day. Add `'am'` or `'pm'` after the copies for a half day that fits only that slot, such as a dawn market or a night show. The balancer takes these into account:
  - An AM-only or PM-only place is worth half as much when it ranks places for extra copies.
  - The total copies of each are capped at 4 × split days, the deal rule in `design/half-day-rules.md`.
  - The simulator only puts them in their own slot.
- **Links.** Every place links to the rest of its area automatically, except in `transport`. Add the links between areas in `links`, both ways. A place with no route to the rest of the deck gets a warning.
- **Copies.** Start with 2 everywhere. `balance.mjs` sets the final counts, from 1 to 4.
- **Details.** `details/<name>.json` holds each place's icon, blurb and map position. It's optional.
  - If it's missing, or a place's values are empty, the C# gets `""` as the icon.
  - The client's facts file is written only once every place has a blurb and every non-transport place has a position, as `{ "CODE": { "icon": "", "blurb": "", "at": null } }` filled in.

The tool doesn't register the deck in the game. To make a new deck playable, add it to:

- `tools/decks/decks.mjs`
- `TileSet`
- `DestinationDecks.All` in `GeographyGame.Games/Decks/DestinationDecks.cs`
- the deck list in `GeographyGame.Games.Tests/DestinationDeckTests.cs`

Then run the tests.

## The other scripts

`balance.mjs` is built from these. Each can also be run by itself.

| Script | What it does |
| --- | --- |
| `simulate.mjs --deck berlin --full 2 --deal aside-first [--games 1000] [--sweep]` | Plays bot games and prints the reshuffle stats for the module's current counts. `--sweep` tries every number of full days |
| `autotune.mjs --deck berlin [--days-full 2,3] [--target 5] [--games 300]` | The coarse search: prints the best ladder level and its copy counts for each number of full days |
| `nudge.mjs --deck berlin --full 2 --levels 36,37,38 [--games 2000]` | Replays the given ladder levels at more games and prints the closest |
| `export-cs.mjs [berlin ...]` | Writes the C# (and the facts file) from the modules as they are. With no names, it does every deck in `decks.mjs` |

**The ladder.** Places are ranked by how useful an extra copy is: the place's slot flexibility times the flexibility of every place it links to. At level *k* > 0, the top *k* places get a third copy, and past the last place, a fourth. At level *k* < 0, the bottom |*k*| places drop to one copy. A level that breaks the sizing rules counts as too hard.

**The numbers.** Stalled games are games still going after 15 reshuffles. They count as 16 reshuffles, so they widen the spread instead of vanishing. Results at a few hundred games are noisy, which is why the final pass replays the nearby levels at 2,000.
