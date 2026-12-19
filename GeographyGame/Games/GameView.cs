using GeographyGame.Games;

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
                entry.Template))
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
            return new Me(player.Tiles, player.TileInHand, game.AvailableActions(me), player.Slots, open, game.BlockedPiles(player));
        }

        return new Me(player.Tiles, player.TileInHand, game.AvailableActions(me), player.Slots);
    }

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
