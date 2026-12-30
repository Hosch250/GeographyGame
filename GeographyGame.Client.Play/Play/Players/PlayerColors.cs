namespace GeographyGame.Client.Play.Players;

public static class PlayerColors {
  public static readonly IReadOnlyList<string> Colors = ["#ffb547", "#4fd1c5", "#f687b3", "#9f7aea"];

  public static string PlayerColor(int index) => Colors[index % Colors.Count];

  /// <summary>First letter of the name; unnamed players ("&lt;Player 2&gt;") fall back to their seat number.</summary>
  public static string InitialOf(string name, int index) {
    var letter = Regex.Match(name, @"\p{L}");
    return letter.Success ? letter.Value.ToUpperInvariant() : $"{index + 1}";
  }
}
