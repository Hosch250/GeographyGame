namespace GeographyGame.Games;

/// <param name="Mode">Grand Tour unless set: games created before modes existed were all Grand Tour games.</param>
public record CreateGameEvent(TileSet TileSet, List<Tile> Deck, GameMode Mode = GameMode.GrandTour);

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
public record PlayerLeaveEvent(Guid Id);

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

public record StartGameEvent(Guid Id = default);

/// <summary>Destination games, before the start: pick itinerary template 0, 1 or 2 (A, B or C).</summary>
public record ChooseTemplateEvent(Guid Id, int Template);
