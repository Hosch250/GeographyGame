using GeographyGame.Games;
using GeographyGame.Games.Bots;

namespace GeographyGame.Bots;

public sealed record MatchResult(int Winner, int Turns, int Reshuffles, string? Stall);

/// <summary>Plays one game between bots through <see cref="EventApplier"/>, exactly as the server applies events.</summary>
public static class Match
{
    /// <summary>A game still going after this many reshuffles, or this many turns, counts as stalled.</summary>
    public const int MaxReshuffles = 15;
    public const int MaxTurns = 3000;

    /// <summary>Every seat is an ordinary player, played by <see cref="BotMoves"/> as the kind of bot given for it.</summary>
    /// <param name="goals">Goal cards on (continent decks only): every seat keeps a goal before its first draw.</param>
    public static MatchResult Play(TileSet tileSet, BotKind[] seats, Random rng, bool goals = false)
    {
        var game = new Game(Guid.NewGuid());
        var ids = seats.Select(_ => Guid.NewGuid()).ToArray();
        void Apply(GameEvent ev) => EventApplier.Apply(game, ev, isReplay: false);
        void Act(Guid who, GameEventType type, object data) => Apply(new GameEvent(who, type, data.ToJsonDocument()));

        var deck = Games.Decks.DestinationDecks.For(tileSet)?.NewDeck() ?? Games.Decks.RouteDecks.For(tileSet)?.NewDeck()
            ?? [.. Catalog.For(tileSet).Tiles.SelectMany(t => Enumerable.Repeat(t, t.CountInDeck)).Shuffle()];
        Act(ids[0], GameEventType.CreateGame, new CreateGameEvent(tileSet, deck, GameMode.FreePlay, Goals: goals));
        for (var i = 0; i < ids.Length; i++)
        {
            int? template = game.Destination is null ? null : rng.Next(game.Destination.Templates.Count);
            Act(ids[i], GameEventType.PlayerJoin, new PlayerJoinEvent(ids[i], $"P{i}", template));
        }

        Act(ids[0], GameEventType.StartGame, new StartGameEvent());

        var turns = 0;
        var seat = -1;
        int Reshuffles() => game.Activity.Count(a => a.Type == ActivityType.DeckReshuffled);
        try
        {
            while (game.WinningPlayerIndex is null)
            {
                if (game.CurrentPlayerIndex != seat)
                {
                    seat = game.CurrentPlayerIndex;
                    if (turns++ > MaxTurns) return new(-1, turns, Reshuffles(), "turns");
                    if (Reshuffles() > MaxReshuffles) return new(-1, turns, Reshuffles(), "reshuffles");
                }

                var move = BotMoves.Next(game, seats[game.CurrentPlayerIndex])!;
                if (Trace.On) Trace.Log($"T{turns} s{seat} {seats[seat]} {move.Type} {move.Data.RootElement}");
                Apply(move);
            }
        }
        catch (GameRuleException e)
        {
            return new(-1, turns, Reshuffles(), e.Message);
        }

        return new(game.WinningPlayerIndex!.Value, turns, Reshuffles(), null);
    }
}
