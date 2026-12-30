using GeographyGame.Client.World.Drawing;

namespace GeographyGame.Client.Tests.Play;

public class LabelPlacementTests {
  // five letters take 39 pixels, 33 of them letters
  private static MapLabel Label(double x, double y, double width = 50, double priority = 1) => new(x, y, width, priority, 5);

  [Fact]
  public void Names_wait_until_their_place_is_wide_enough() {
    MapLabel[] labels = [Label(100, 100, width: 40)];
    Assert.Null(LabelPlacement.Place(labels, 1)[0]);
    Assert.Equal((100, 100), LabelPlacement.Place(labels, 2)[0]);
  }

  [Fact]
  public void The_bigger_place_keeps_its_spot_and_the_smaller_one_moves_beside_it() {
    var spots = LabelPlacement.Place([Label(100, 100, priority: 1), Label(125, 100, priority: 9)], 1);
    Assert.Equal((125, 100), spots[1]);
    Assert.Equal((80.5, 100), spots[0]);
  }

  [Fact]
  public void A_name_with_no_free_spot_waits_for_a_closer_zoom() {
    MapLabel[] labels = [Label(100, 100), Label(80, 100, priority: 9), Label(120, 100, priority: 8), Label(100, 86, priority: 7), Label(100, 114, priority: 6)];
    Assert.Null(LabelPlacement.Place(labels, 1)[0]);
    Assert.Equal((100, 100), LabelPlacement.Place(labels, 5)[0]);
  }
}
