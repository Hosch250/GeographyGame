# Backend breakdown

Splitting the C# projects into focused files, the way a person would lay them out. These are moves only: namespaces,
JSON shapes and endpoint routes stay the same, so the client's API contract doesn't change.

Left alone: one file per deck (Decks/*Deck.cs) is already right, as are the small files (Activity, Exceptions,
Extensions, UserCookie, DaySlot, the database models).

## GeographyGame.Games (game rules)

### Game.cs (1,027 lines)

- **Tile.cs**: `Tile`.
- **Player.cs**: `Player`.
- **TileSet.cs**: the deck enum, plus `GameMode`.
- **GameEvents.cs**: the event records (`CreateGameEvent` … `ChooseTemplateEvent`), `DrawFromEnum`, `DiscardToEnum`.
- **`Game` as a partial class:**
  - **Game.cs**: state, constants and read-only queries (`AvailableActions`, `OpenSlots`, `BlockedPiles`, `IsStuck`,
    `Gone`).
  - **Game.Lobby.cs**: create, join, leave, rename, choose template, start.
  - **Game.Turns.cs**: draw, play, discard, return, reshuffle, `PlayOnRoute`, `EndTurn`, `EnsureInProgress`.
  - **Game.Seeding.cs**: trip seeding (`DrawForSeeding`, `PlayEndsSeeding`, `ReturnSetAside`, `RevealDiscards`).
  - **Game.Rules.cs**: the win and fit checks (`IsWinningRoute`, `Links`, `WouldComplete`, `WhyItDoesNotFitRoute`,
    `WhyItDoesNotFit`, `FitsAnEmptySlot`). A partial file, not a separate class: they read the game's own state.

### GameManager.cs

- **GameEvent.cs**: `GameEvent` and `GameEventType`.
- **EventApplier.cs**: the `Apply` switch as one small method per event type, plus the activity logging. GameReview
  and the test helpers call `EventApplier.Apply`.
- **GameManager** keeps create, load, replay, save and the automatic events.

### GrandTour.cs

- **TourDeck.cs**: `TourDeck` and `TourDeckKind`.
- **GrandTourTree.cs**: the tree data, as its own class: GrandTour's lookups are built from it, and static fields
  in partial files have no set order.
- **GrandTour** keeps the visa rules (`HasVisa`, `CanPlay`, `Requirement`, `VisaNeeded`).

### Decks/

- **DestinationDecks.cs**: the deck list, moved out of DestinationDeck.cs.
- **RouteTypes.cs**: `RouteDeckKind`, `RouteSlotKind`, `RouteSlot`, `RoutePlace`.
- **RouteDecks.Lookup.cs**: `RouteDecks.For`, moved out of RouteDeck.cs. RouteDecks.cs stays as tools/decks/routes/register.mjs
  generates it.

### Achievements/AchievementBook.cs

- **AchievementRecords.cs**: `AchievementEarned`, `AchievementProgress`.
- **AchievementHints.cs**: `AchievementHints`, `DawnPair` and the hints builder.
- **Rules/**: `Run` split into one rule class per category, each holding its own tallies, following its commented
  sections: Passport, Home turf, Trails, Winning well, Trips (with `DawnToDusk`), Geography, Playing together, Secret.
  They run in that order, which keeps the order achievements are listed in.

The deck tools (tools/decks/register.mjs, tools/decks/routes/register.mjs) now edit TileSet.cs, GrandTourTree.cs
and DestinationDecks.cs.

**Done** (Games): everything above.

## GeographyGame (web)

Files move into feature folders: **Accounts/**, **Games/**, **Feedback/**, **Tour/**, **Achievements/**, **Auth/**,
**Infrastructure/**.

### Program.cs

- **Games/GameEndpoints.cs**: the four `/api/games` endpoints.
- **Auth/MeEndpoint.cs**: `/api/me`.
- Program.cs keeps service setup only.

### AccountEndpoints.cs

- **AccountContracts.cs**: the request and view records, plus `GameResult`.
- **AccountValidation.cs**: the username and password checks.
- **AccountService.cs**: `EnsureAccountAsync`, `BuildViewAsync`.
- **AccountRateLimits.cs**: the rate limits.
- AccountEndpoints.cs keeps the endpoints.

### GameQueries.cs

- **GameContracts.cs**: `NetworkGame`, `Me`, the other `Network…` records, `JoinableGame`, `GameState`.
- **GameView.cs**: `Mine`, `Activity`, `State` and `Winner`, which `NetworkGame` is built from. The destination and
  route views stay as constructors on their records in GameContracts.cs.
- **GameQueries** keeps its two queries.

### FeedbackEndpoints.cs

- **FeedbackContracts.cs**: the feedback records.
- **FeedbackReviewKeyFilter.cs**: the review key check, as an endpoint filter.

### Other files

- **Passport.cs**: `PlayedGame` moves to its own file.
- **Accounts/**: Passport sits with the account code; the tour, games and achievements read it too.
- **Auth/**: BasicAuthHandler and UserCookie, plus **ClaimsPrincipalExtensions.cs** (`user.UserId()`, which five
  files each wrote out for themselves).
- **Infrastructure/**: StaticCaching, GameExceptionHandler, GameReviewCache.
- **`Passport.NeedsVisa(mode, tileSet)`**: the "Grand Tour game on a deck that isn't a continent" check, written out
  three times before (create, join, open games).

**Done** (Web): everything above.

## Order and checks

Games first (Game, GameManager, Achievements, GrandTour, Decks), then Web. One commit per step, each with the solution
building and both test projects passing (`dotnet test`). Run the client e2e suite once at the end.
