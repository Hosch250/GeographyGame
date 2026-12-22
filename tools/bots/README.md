# Bot players

A harness that plays the game's two bots against each other through the real game engine (`EventApplier`, as the server applies events). The bots themselves live in `GeographyGame.Games/Bots`, where the server uses them to play the seats a host fills with a bot. Players see them as "Basic bot" and "Advanced bot"; in code they are `BotKind.Basic` and `BotKind.Counting`. You need the .NET 10 SDK.

```sh
cd tools/bots
dotnet run -c Release -- --sample 20 --games 40 --mirror
```

## The bots

Both bots think the same way and differ only in what they know.

| | Basic | Counting |
| --- | --- | --- |
| Its own route and hand | ✓ | ✓ |
| The discard piles, including buried tiles | ✓ | ✓ |
| The deck's copy counts | | ✓ |
| Tiles opponents took from the discards and haven't thrown back | | ✓ |

A bot sees only what a player sees (`SeatView`): opponents' deck draws and placements stay hidden, as `GameActivity.ForViewer` hides them.

**How they decide.** Each turn is a one-move lookahead over a score of the whole route:

- **Swap games** (continent and destination decks): `SwapPlan` scores the route by every winning route it could become. Each place still needed costs its price, and the score is a soft minimum over all of them. A forward and a backward pass make it O(1) to score any tile in any stop, so the bot can compare:
  - each discard top against a blind draw
  - each stop to swap into
  - each pile to cover
- **Route games** (trails and journeys): `RoutePlan` does the same over the ways the route can still be finished, since placed tiles stay put.

**Where they differ** (`Knowledge`, `Bot`):

- **Prices.**
  - Basic prices every missing place at 1, or 0.5 when it's on a discard top.
  - Counting prices a place by its unseen copies. It discounts places opponents are likely to hold in their routes (well-connected places are held more often), and prices a place with no unseen copies at 4.
- **Taking a discard.**
  - Basic takes a discard when it improves the route by at least 0.25.
  - Counting takes one only when it beats the expected score of a blind draw.
- **Covering a pile.**
  - Basic covers the top that's least use to it.
  - Counting also prefers to bury a top that borders tiles its opponents took.

## Options

| Option | Default | Meaning |
| --- | --- | --- |
| `--family` | all | `continent`, `destination`, `route` or `all` |
| `--decks` | | Named decks, such as `Europe,Rome,Camino` |
| `--sample` | 0 | Random decks per family (0: all) |
| `--games` | 200 | Basic-vs-counting games per deck per player count. Seats alternate. |
| `--players` | 2,4 | Player counts |
| `--mirror` | | Also play basic vs basic and counting vs counting, for seat bias and stall baselines |
| `--seed` | 7 | Seed for the deck sample. Games themselves use the engine's own shuffles. |
| `--trace <deck>` | | Print one basic-vs-counting game turn by turn |

A game still going after 15 reshuffles or 3,000 turns counts as stalled.

## Experiment switches

Environment variables, for testing what each part of the counting bot is worth:

| Variable | Default | Meaning |
| --- | --- | --- |
| `BOT_FEATURES` | `pdb` | The counting bot's advantages that are on: `p` prices, `d` draw rule, `b` burying |
| `PRICE_POW` | 1 | How strongly copy counts move prices (0: not at all) |
| `PRICE_DEAD` | 4 | Price of a place with no unseen copies |
| `PRICE_HOLD` | 2 | How strongly well-connected places count as held in opponents' routes (0: off) |
