using GeographyGame.Games;
using GeographyGame.Games.Goals;

namespace GeographyGame;

/// <summary>How a game is shown to one player: the parts of <see cref="NetworkGame"/> worked out from the game.</summary>
internal static class GameView
{
    /// <summary>The latest activity entries, as <paramref name="me"/> may see them.</summary>
    public static NetworkActivity[] Activity(Game game, Guid me, int max) =>
        game.Activity
            .TakeLast(max)
            .Select(entry => entry.ForViewer(me))
            .Select(entry => new NetworkActivity(
                entry.Seq,
                entry.At,
                entry.Type,
                entry.PlayerId is Guid id && game.Players.FindIndex(p => p.Id == id) is var seat and >= 0 ? seat : null,
                entry.PlayerName,
                entry.Pile,
                entry.Tile,
                entry.SwappedOut,
                entry.Stop,
                entry.PreviousName,
                entry.Region,
                entry.Template,
                entry.Goal))
            .ToArray();

    public static GameState State(Game game)
    {
        if (!game.IsStarted)
        {
            return GameState.NotStarted;
        }

        if (game.WinningPlayer is not null)
        {
            return GameState.Finished;
        }

        return GameState.InProgress;
    }

    /// <summary>The player's own route, hand and next moves, or null for a viewer who isn't playing.</summary>
    public static Me? Mine(Game game, Guid me)
    {
        var player = game.Players.SingleOrDefault(s => s.Id == me);
        if (player is null)
        {
            return null;
        }

        if (game.Route is not null && game.IsStarted)
        {
            int[]? open = player.TileInHand is { } hand ? game.OpenSlots(player, hand) : null;
            return new Me(player.Tiles, player.TileInHand, game.AvailableActions(me), player.Slots, open, game.BlockedPiles(player), PileOpenSlots: game.PileOpenSlots(player));
        }

        return new Me(player.Tiles, player.TileInHand, game.AvailableActions(me), player.Slots, Goal: GoalOf(game, player), GoalOffer: Offer(game, player));
    }

    /// <summary>Goal games: the player's kept goal and their route's progress.</summary>
    private static NetworkGoal? GoalOf(Game game, Player player) =>
        game.GoalOf(player) is { } goal ? NetworkGoal.Of(goal, game.GoalProgressOf(player), game.RouteCompleteGoalUnmet(player)) : null;

    /// <summary>Goal games, until the player chooses: the three goals they were dealt.</summary>
    private static NetworkGoal[]? Offer(Game game, Player player) =>
        game.GoalsOn && player.Goal is null && player.GoalOffer is { } offer
            ? [.. offer.Select(g => Game.CardOf(game.TileSet, g)).OfType<DeckGoal>().Select(g => NetworkGoal.Of(g))]
            : null;

    /// <summary>Goal games: every player's goal and progress, once the game is won. Opponents' goals are never sent before.</summary>
    public static NetworkGoal? RevealedGoal(Game game, Player player) =>
        game.WinningPlayer is not null ? GoalOf(game, player) : null;

    /// <summary>The winner's route, shown to everyone once the game is won.</summary>
    public static WinningPlayer? Winner(Game game)
    {
        if (game.WinningPlayer is null)
        {
            return null;
        }

        return new WinningPlayer(
            game.WinningPlayer.Tiles,
            game.WinningPlayer.TileInHand,
            game.WinningPlayer.Slots);
    }
}
