namespace GeographyGame.Games.Achievements;

/// <summary>Winning well: how a game was won, and wins in a row.</summary>
internal sealed class WinningWellRule : AchievementRule
{
    private int winsInARow;

    public override void See(FinishedGame g, AchievementBook book)
    {
        var game = g.Game;
        var me = g.Me;
        if (g.Won)
        {
            if (me.Takes == 0)
            {
                book.Earn(g, "clean", "You never took a tile from the discards");
            }
            if (me.Takes >= 5)
            {
                book.Earn(g, "scav", $"{me.Takes} tiles from the discards");
            }
            if (me.TurnsWithFullRoute <= (game.IsTrip ? AchievementBook.ExpressTripTurns : AchievementBook.ExpressChainTurns))
            {
                book.Earn(g, "express", $"Won {me.TurnsWithFullRoute} turn{(me.TurnsWithFullRoute == 1 ? "" : "s")} after your route filled up");
            }
            var comeback = (game.RouteLength - 1 + 2) / 3;
            if (me.MostBehind >= comeback)
            {
                book.Earn(g, "comeback", $"You were {me.MostBehind} links behind");
            }
            if (game.Players.FirstOrDefault(p => p.Id != g.UserId && p.Links == game.RouteLength - 2) is { } close)
            {
                book.Earn(g, "photo", $"{close.Name} needed one more link");
            }
            // bots fill seats at will, so only people make a full house
            if (game.Players.Count(p => p.IsPerson) == Game.MaxPlayers)
            {
                book.Earn(g, "house", $"Won a game with {Game.MaxPlayers} people");
            }
        }
        winsInARow = g.Won ? winsInARow + 1 : 0;
        if (winsInARow == 3)
        {
            book.Earn(g, "roll", "3 wins in a row");
        }
    }

    public override void Track(AchievementBook book) => book.Track("roll", winsInARow, 3);
}
