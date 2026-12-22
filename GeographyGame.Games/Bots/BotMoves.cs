namespace GeographyGame.Games.Bots;

/// <summary>
/// A bot's next move, one event at a time, so the server can apply each one as it applies a player's and let everyone
/// watch the bot play. The bot decides from what its seat can see (<see cref="SeatView"/>).
/// </summary>
public static class BotMoves
{
    /// <summary>Whether the game is waiting on a bot.</summary>
    public static bool IsBotTurn(Game game) =>
        game.IsStarted && game.WinningPlayer is null && game.Players.Count > 0
        && (game.CurrentPlayer.Bot is not null || ChoosingGoal(game, anySeat: false) is not null);

    /// <summary>Goal games: the first seat still to keep a goal that a bot plays (any seat, for tools that play every seat).</summary>
    private static Player? ChoosingGoal(Game game, bool anySeat) =>
        game.GoalsOn ? game.Players.Find(p => p.Goal is null && p.GoalOffer is not null && (anySeat || p.Bot is not null)) : null;

    /// <summary>
    /// The event the bot whose turn it is plays next, or null if it isn't a bot's turn. With <paramref name="playAs"/>,
    /// the move that bot would make in the current seat, whoever sits there (for tools and tests that play every seat).
    /// </summary>
    public static GameEvent? Next(Game game, BotKind? playAs = null)
    {
        if (!(playAs is null ? IsBotTurn(game) : game.IsStarted && game.WinningPlayer is null))
        {
            return null;
        }

        // goals are kept by every seat at the start, whoever's turn it is
        if (ChoosingGoal(game, anySeat: playAs is not null) is { } chooser)
        {
            var choice = Bot.ChooseGoal(game.TileSet, chooser.GoalOffer!);
            return new GameEvent(chooser.Id, GameEventType.ChooseGoal, new ChooseGoalEvent(choice).ToJsonDocument());
        }

        var seat = game.CurrentPlayerIndex;
        var player = game.CurrentPlayer;
        var bot = new Bot(Catalog.For(game.TileSet), (playAs ?? player.Bot) == BotKind.Counting);
        var view = new SeatView(game, seat);
        var (type, data) = Decide(game, player, bot, view);
        return new GameEvent(player.Id, type, data.ToJsonDocument());
    }

    private static (GameEventType, object) Decide(Game game, Player player, Bot bot, SeatView view)
    {
        var hand = player.TileInHand;
        if (player.IsSeeding)
        {
            return hand is null
                ? (GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck))
                : (GameEventType.PlayTile, new PlayTileEvent(bot.SeedStop(view)));
        }

        if (game.Route is not null)
        {
            if (hand is null)
            {
                if (game.IsStuck(player))
                {
                    var (stop, pile) = bot.RouteReturn(view);
                    return (GameEventType.ReturnTile, new ReturnTileEvent(stop, pile));
                }

                // after a weather tile the drawer draws again, from the deck
                var from = game.Activity.LastOrDefault() is { Type: ActivityType.WeatherStruck } struck && struck.PlayerId == player.Id
                    ? DrawFromEnum.Deck
                    : bot.RouteDraw(view);
                return (GameEventType.DrawTile, new DrawTileEvent(from));
            }

            return bot.RouteStop(view) is int at
                ? (GameEventType.PlayTile, new PlayTileEvent(at))
                : (GameEventType.DiscardTile, new DiscardTileEvent(bot.RouteDiscard(view)));
        }

        if (hand is null)
        {
            return (GameEventType.DrawTile, new DrawTileEvent(bot.SwapDraw(view)));
        }

        if (!game.HasPlayedThisTurn && bot.SwapStop(view) is int swap)
        {
            return (GameEventType.PlayTile, new PlayTileEvent(swap));
        }

        return (GameEventType.DiscardTile, new DiscardTileEvent(bot.SwapDiscard(view)));
    }
}
