namespace GeographyGame.Client.Home.Lobby;

public static class LobbyFormat {
  /// <summary>Short code for a game, taken from the start of its id.</summary>
  public static string RoomCode(string id) => Text.First(id, 4).ToUpperInvariant();

  /// <summary>"just now", "12 min ago", "3 h ago", "2 d ago".</summary>
  public static string ActiveAgo(DateTimeOffset date) {
    var minutes = Math.Max(0, (int)(DateTimeOffset.Now - date).TotalMinutes);
    if (minutes < 1) return "just now";
    if (minutes < 60) return $"{minutes} min ago";
    var hours = minutes / 60;
    if (hours < 24) return $"{hours} h ago";
    return $"{hours / 24} d ago";
  }
}
