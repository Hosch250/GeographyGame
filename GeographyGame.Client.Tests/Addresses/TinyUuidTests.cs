namespace GeographyGame.Client.Tests.Addresses;

public class TinyUuidTests {
  // made by the server's own ToTinyUuid
  private static readonly Guid Id = new("e0ffeeff-fbff-4f3e-bfff-0123456789ab");
  private const string Short = "_-7_4P_7Pk-__wEjRWeJqw";

  [Fact]
  public void ReadsAndWritesTheServersShortForm() {
    Assert.Equal(Short, Id.ToTinyUuid());
    Assert.Equal(Id, Short.AsTinyUuid);
  }

  [Theory]
  [InlineData("")]
  [InlineData("no-such-game")]
  [InlineData("e0ffeeff-fbff-4f3e-bfff-0123456789ab")]
  [InlineData("!!!!!!!!!!!!!!!!!!!!!!")]
  public void OtherTextIsNoId(string text) => Assert.Null(text.AsTinyUuid);
}
