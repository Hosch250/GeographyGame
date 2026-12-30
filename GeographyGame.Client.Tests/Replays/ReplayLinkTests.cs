using GeographyGame.Client.Replays;

namespace GeographyGame.Client.Tests.Replays;

public class ReplayLinkTests {
  [Theory]
  [InlineData("", 19, null)]
  [InlineData("#move=5&view=1", 4, 1)]
  [InlineData("#move=5&move=9", 4, null)] // the first one counts
  [InlineData("#move=99&view=7", 19, null)]
  public void Opens_on_the_move_and_view_of_the_link(string hash, int at, int? view) =>
    Assert.Equal((at, view), ReplayLink.Read(hash, frames: 20, seats: 2));
}
