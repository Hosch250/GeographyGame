using static GeographyGame.Games.Tests.GameDriver;

namespace GeographyGame.Games.Tests;

public class PlayerNameTests
{
    [Fact]
    public void A_name_is_trimmed_and_cut_to_the_limit()
    {
        var driver = new GameDriver(2, Fillers("T", 30));

        driver.Act(1, GameEventType.ChangeName, new ChangeNameEvent(default, "  Ana  "));
        Assert.Equal("Ana", driver.Game.Players[1].Name);

        driver.Act(1, GameEventType.ChangeName, new ChangeNameEvent(default, new string('x', 500)));
        Assert.Equal(new string('x', Game.MaxNameLength), driver.Game.Players[1].Name);

        driver.Act(1, GameEventType.ChangeName, new ChangeNameEvent(default, "   "));
        Assert.Equal("<Player 2>", driver.Game.Players[1].Name);
    }

    [Fact]
    public void A_joining_player_name_is_cut_to_the_limit()
    {
        var driver = new GameDriver(1, Fillers("T", 30));
        var id = Guid.NewGuid();

        var join = new GameEvent(id, GameEventType.PlayerJoin, new PlayerJoinEvent(id, new string('y', 500)).ToJsonDocument());
        driver.Stored.Add(EventApplier.Apply(driver.Game, join, isReplay: false));

        Assert.Equal(new string('y', Game.MaxNameLength), driver.Game.Players[1].Name);
        // a replay, from the stored events, gives the same name
        Assert.Equal(new string('y', Game.MaxNameLength), driver.Replay().Players[1].Name);
    }
}
