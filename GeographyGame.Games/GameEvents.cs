namespace GeographyGame.Games;

/// <param name="Mode">Grand Tour unless set: games created before modes existed were all Grand Tour games.</param>
/// <param name="Private">Kept off the open games list: only people with the invite link can join.</param>
/// <param name="Goals">Goal cards are on: each player keeps one of three dealt goals, and a route only wins if it meets it. Continent decks only.</param>
public record CreateGameEvent(TileSet TileSet, List<Tile> Deck, GameMode Mode = GameMode.GrandTour, bool Private = false, bool Goals = false);

/// <param name="Template">
/// Destination games: the itinerary template (0-2) the player joins with. Every player but the host must pick one to
/// join (GameManager checks it on live events); the host picks theirs in the waiting room.
/// </param>
/// <param name="Bot">
/// Set when the host adds a bot to a seat. The server, never the client, then fills in the bot's id, name and
/// template, and stores them so replay seats the same bot.
/// </param>
public record PlayerJoinEvent(Guid Id, string Name, int? Template = null, Bots.BotKind? Bot = null);

/// <param name="Id">The player leaving: yourself, or (host only) a bot to take out of its seat.</param>
/// <param name="Seat">
/// Set when the host removes someone from the waiting room, since people's ids are never sent: the seat to empty.
/// The server then stores the player's id with it, so replay removes the same player.
/// </param>
/// <param name="Name">With <paramref name="Seat"/>: the name the host saw in that seat. A different name there refuses the removal.</param>
public record PlayerLeaveEvent(Guid Id, int? Seat = null, string? Name = null);

public enum DrawFromEnum { Deck, Discard1, Discard2, Discard3 }

/// <param name="ReshuffledDeck">
/// Set by the server, never the client, when drawing from an empty deck: the new deck order after the
/// discard piles are shuffled back in. Storing it keeps replaying the events deterministic.
/// </param>
public record DrawTileEvent(DrawFromEnum DrawFrom, List<Tile>? ReshuffledDeck = null);

/// <param name="DeckAfterSeeding">
/// Set by the server, never the client, on the play that fills the last empty slot in a destination game: the deck
/// order after the set-aside tiles are shuffled back in. Storing it keeps replaying the events deterministic.
/// </param>
public record PlayTileEvent(int AtIndex, List<Tile>? DeckAfterSeeding = null);

public enum DiscardToEnum { Discard1, Discard2, Discard3 }
public record DiscardTileEvent(DiscardToEnum DiscardTo);

/// <summary>
/// Route games: a player whose route can no longer be finished (every copy of a place it needs is placed in some
/// route) puts the tile at <paramref name="AtIndex"/> back on a discard pile in place of their turn.
/// </summary>
public record ReturnTileEvent(int AtIndex, DiscardToEnum DiscardTo);

public record ChangeNameEvent(Guid Id, string NewName);

/// <param name="Goals">
/// Set by the server, never the client, when goal cards are on: the three goals offered to each player, in seat
/// order, each with the knob it was dealt with. Storing them keeps replays from dealing again or retuning.
/// </param>
public record StartGameEvent(Guid Id = default, DealtGoal[][]? Goals = null);

/// <summary>A goal card as dealt: the card and its knob's label on the game's deck.</summary>
public record DealtGoal(string Id, string Knob);

/// <summary>Host only, before the start: turn goal cards on or off (continent decks only).</summary>
/// <param name="Id">Set by the server to the player acting.</param>
public record SetGoalsEvent(bool On, Guid Id = default);

/// <summary>Goal games, once started: keep one of the three goals you were offered. Once per player, before their first draw.</summary>
/// <param name="Id">Set by the server to the player acting.</param>
public record ChooseGoalEvent(string Goal, Guid Id = default);

/// <summary>Host only, before the start: keep the game off the open games list, or put it back on.</summary>
/// <param name="Id">Set by the server to the player acting.</param>
public record SetPrivacyEvent(bool Private, Guid Id = default);

/// <summary>Destination games, before the start: pick itinerary template 0, 1 or 2 (A, B or C).</summary>
public record ChooseTemplateEvent(Guid Id, int Template);
