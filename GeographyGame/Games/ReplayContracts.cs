using GeographyGame.Database;
using GeographyGame.Games;
using GeographyGame.Games.Bots;
using GeographyGame.Games.Decks;

namespace GeographyGame;

/// <param name="Slots">Destination games: the slot type of each route position.</param>
public record ReplayPlayer(string Name, bool IsMe, int? Template, BotKind? Bot, DaySlot[]? Slots);

/// <summary>
/// The table after one event. Tiles are indexes into <see cref="NetworkReplay.Tiles"/>, which keeps a long game small.
/// </summary>
/// <param name="Turn">0 while the routes are dealt, then the turn, counting every player's turn from 1.</param>
/// <param name="Player">The seat whose turn event this was (draw, play, discard, put back), or null.</param>
/// <param name="Deck">
/// The deck in draw order, next tile first; null when it is the previous frame's deck less tiles drawn from the top,
/// which <paramref name="DeckCount"/> then says how many are left of.
/// </param>
/// <param name="Activity">What the event logged, with nothing hidden.</param>
public record ReplayFrame(int Turn, int? Player, int?[][] Routes, int?[] Hands, int[][] Discards, int[]? Deck, int DeckCount, NetworkWeather? Weather, ReplayActivity[] Activity);

/// <summary>An activity entry in a replay (see <see cref="NetworkActivity"/>), its tiles as indexes into <see cref="NetworkReplay.Tiles"/>.</summary>
public record ReplayActivity(int Seq, DateTime? At, ActivityType Type, int? Player, string? Name, int? Pile, int? Tile, int? SwappedOut, int? Stop, string? PreviousName, int? Template);

/// <summary>
/// A finished game, event by event, with nothing hidden: every route, hand, discard and the deck order. Sent only once
/// the game is won, so it never shows a live game.
/// </summary>
/// <param name="Tiles">Every tile the frames refer to, by index.</param>
/// <param name="Turns">The number of turns played.</param>
public record NetworkReplay(string Id, TileSet TileSet, GameMode Mode, int RouteLength, NetworkDestination? Destination, NetworkRoute? Route, ReplayPlayer[] Players, int WinningPlayerIndex, int Turns, Tile[] Tiles, ReplayFrame[] Frames)
{
    public static NetworkReplay From(Game game, List<ReplayStep> steps, Guid me)
    {
        var tiles = new List<Tile>();
        var index = new Dictionary<string, int>();
        int Of(Tile tile)
        {
            if (!index.TryGetValue(tile.ISO, out var i))
            {
                i = tiles.Count;
                index[tile.ISO] = i;
                tiles.Add(tile);
            }
            return i;
        }
        int? OfOrNull(Tile? tile) => tile is null ? null : Of(tile);

        int? SeatOf(Guid? id) => id is Guid player && game.Players.FindIndex(p => p.Id == player) is var seat and >= 0 ? seat : null;

        Tile[] previous = [];
        var frames = new List<ReplayFrame>(steps.Count);
        foreach (var step in steps)
        {
            // most events draw from the top of the deck or leave it be, so only a reshuffle or a deal sends it whole
            var drawnFromTop = step.Deck.Length <= previous.Length && step.Deck.AsSpan().SequenceEqual(previous.AsSpan(previous.Length - step.Deck.Length));
            frames.Add(new ReplayFrame(
                step.Turn,
                step.Player,
                [.. step.Routes.Select(route => route.Select(OfOrNull).ToArray())],
                [.. step.Hands.Select(OfOrNull)],
                [.. step.Discards.Select(pile => pile.Select(Of).ToArray())],
                drawnFromTop && frames.Count > 0 ? null : [.. step.Deck.Select(Of)],
                step.Deck.Length,
                step.Weather is { } weather && step.LockedDay is int day && step.WeatherBy is int by ? new NetworkWeather(weather, day, by) : null,
                [.. step.Activity.Select(a => new ReplayActivity(a.Seq, a.At, a.Type, SeatOf(a.PlayerId), a.PlayerName, a.Pile, OfOrNull(a.Tile), OfOrNull(a.SwappedOut), a.Stop, a.PreviousName, a.Template))]));
            previous = step.Deck;
        }

        return new NetworkReplay(
            game.Id.ToTinyUuid(),
            game.TileSet,
            game.Mode,
            game.RouteLength,
            game.Destination is { } destination ? new NetworkDestination(destination) : null,
            game.Route is { } route ? new NetworkRoute(route) : null,
            [.. game.Players.Select(p => new ReplayPlayer(p.Name, p.Id == me, p.Template, p.Bot, p.Slots))],
            game.WinningPlayerIndex!.Value,
            steps.Count == 0 ? 0 : steps[^1].Turn,
            [.. tiles],
            [.. frames]);
    }
}
