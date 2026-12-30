using System.Text.Json;

namespace GeographyGame.Client.Home.Tours;

/// <summary>The trees as this browser last loaded them for a player, and as a new player sees them.</summary>
public static class SavedTrees {
  private static Task<TourTrees?>? starter;

  public static TourTrees? Load(string? userId) =>
    userId is not null && LoadTree($"tour-{userId}") is { } decks ? new(decks, LoadTree($"tour-then-{userId}") ?? []) : null;

  public static void Save(string userId, TourTrees trees) {
    Saved.Set($"tour-{userId}", JsonSerializer.Serialize(trees.Decks, AppJson.Default.IReadOnlyListTourDeckView));
    Saved.Set($"tour-then-{userId}", JsonSerializer.Serialize(trees.Then ?? [], AppJson.Default.IReadOnlyListTourDeckView));
  }

  /// <summary>
  /// No stamps and only the continents' visas: wwwroot/tour-tree.json, the API's own answer when the client was built
  /// (GeographyGame.Tests' StaticFileTests keeps it so). Loaded once, for a first visit. Null if it can't load.
  /// </summary>
  public static Task<TourTrees?> LoadStarter() => starter ??= FetchStarter();

  private static async Task<TourTrees?> FetchStarter() {
    try {
      return await Http.GetFile<TourTrees>("/tour-tree.json") is { Decks: not null } trees ? trees : null;
    } catch (Exception) {
      return null;
    }
  }

  private static IReadOnlyList<TourDeckView>? LoadTree(string key) {
    try {
      return Saved.Get(key) is { Length: > 0 } json ? JsonSerializer.Deserialize(json, AppJson.Default.IReadOnlyListTourDeckView) : null;
    } catch (JsonException) {
      return null;
    }
  }
}
