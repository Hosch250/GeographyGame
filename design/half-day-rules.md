# Half-day and full-day rules

How a destination deck mixes half-day and full-day tiles without mismatched swaps, mismatched discards or running out of tiles.

## Itinerary templates
- Each destination deck defines **three templates**. A template fixes which days of the trip are full days; every other day is a split day (morning and afternoon).
  - Example, 8-day trip: A = days 2, 5, 7 full · B = days 3, 4, 8 full · C = days 1, 4, 6 full.
- All three templates in a deck have the **same number of full days**. Only their positions differ.
- Templates can differ between decks (e.g. Cusco, heavy on day trips, can have more full days than Tokyo).
- Each player picks a template before the deal. The choice is **locked before the first tile is drawn** and shown on that player's route.

## Slots
- A full day is one **full slot**. A split day is two **half slots**: AM and PM.
- Most half-day tiles fit either AM or PM. A few are AM-only (e.g. a dawn market) or PM-only (e.g. a night market) and are marked on the tile.

## Turn
1. Draw one tile from the deck or from the top of a discard pile.
2. Swap like-for-like, or discard the drawn tile:
   - a full tile can only replace a full tile;
   - a half tile can only replace a half tile, in a slot it is allowed in.
3. Discard the tile that was replaced (or the drawn tile, if it wasn't placed).

Every turn moves exactly one tile into the route and one tile out, so slots never empty and discards never mismatch. A player hunting a full day who draws a half day either uses it on a split day or discards it.

## Deck
- One shared, mixed deck. The 3 discard piles are mixed too, and each pile's top shows its ½ or 1 badge.
- Places may have **more than one copy** (2–3 for popular spots). A player may hold the same place twice in their route.
- **Sizing**, for P players, F full days and H half slots (2 × split days) per template:
  - full tiles ≥ 2 × P × F
  - half tiles ≥ 2 × P × H
  - AM-only and PM-only tiles each ≤ P × split days
  - aim for full tiles at 25–35% of the deck, a little above their share of slots, so hunting a full day isn't a long run of dead draws.
- A deck that fails the sizing for a player count caps that count (or adds copies).
- **Reshuffle:** when the deck is empty, shuffle every discard except each pile's top tile into a new deck.

## Deal
- Fill each player's route slot by slot from the deck, following their template.
- If a tile doesn't fit the slot (a full tile for a half slot, a half tile for a full slot, an AM-only tile for a PM slot), set it aside and draw again.
- Shuffle the set-aside tiles back into the deck after the deal.

## Backend notes
- The game needs a template per player and a slot type per route position (full, AM, PM).
- `PlayTile` validates that the tile's size (and AM/PM restriction) fits the target slot.
- The draw → swap → discard loop and the one-tile discard are unchanged.
