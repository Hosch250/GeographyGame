using GeographyGame.Client.Play.Pieces;

namespace GeographyGame.Client.Tests.Play;

public class TileNameTests {
  [Theory]
  [InlineData("Chad", "Chad")]
  [InlineData("Botswana", "Botswana")]
  [InlineData("Argentina", "Argen-tina")]
  [InlineData("Turkmenistan", "Turkm-e-n-i-stan")]
  [InlineData("Strait of Kyrgyzstan", "Strait of Kyrgy-z-stan")]
  public void Long_words_can_break_but_keep_four_letters_on_each_side(string name, string expected) =>
    Assert.Equal(expected, TileParts.Breakable(name).Replace('\u00AD', '-'));
}
