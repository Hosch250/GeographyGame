using System.Runtime.CompilerServices;
using System.Text.Json;
using System.Text.Json.Serialization.Metadata;

namespace GeographyGame.Client.Tests.DataFiles;

/// <summary>
/// Reads each data file in wwwroot with the types the game reads it with. One value that doesn't fit, such as a number too
/// large for an int, stops the whole file from loading.
/// </summary>
public class DataFileTests {
  public static TheoryData<string> CountryFacts => Files("country-facts");
  public static TheoryData<string> DestinationFacts => Files("destination-facts");
  public static TheoryData<string> CityMaps => Files("city-maps");

  [Theory, MemberData(nameof(CountryFacts))]
  public void CountryFactsCanBeRead(string file) => Assert.NotEmpty(Read(file, PlayJson.Default.DeckFacts).Tiles);

  [Theory, MemberData(nameof(DestinationFacts))]
  public void DestinationFactsCanBeRead(string file) => Assert.NotEmpty(Read(file, PlayJson.Default.DestinationFacts).Tiles);

  [Theory, MemberData(nameof(CityMaps))]
  public void CityMapsCanBeRead(string file) => Read(file, PlayJson.Default.CityMapFile);

  [Fact]
  public void TheAtlasCanBeRead() {
    Assert.NotEmpty(Read("atlas/outlines.json", PlayJson.Default.OutlinesFile).Shapes);
    Assert.NotEmpty(Read("atlas/decks.json", PlayJson.Default.DecksFile).Decks);
  }

  [Fact]
  public void TheHomeAndDeckPagesFilesCanBeRead() {
    Assert.NotNull(Read("tour-tree.json", AppJson.Default.TourTrees).Decks);
    Assert.NotEmpty(Read("grand-tour/world.json", AppJson.Default.IReadOnlyDictionaryStringString));
    Assert.NotEmpty(Read("site/decks.json", PlayJson.Default.SiteDecksFile).Decks!);
  }

  private static TheoryData<string> Files(string folder) =>
    [.. Directory.EnumerateFiles(Path.Combine(Root(), folder), "*.json").Select(file => $"{folder}/{Path.GetFileName(file)}")];

  private static T Read<T>(string file, JsonTypeInfo<T> type) {
    using var json = System.IO.File.OpenRead(Path.Combine(Root(), file));
    return JsonSerializer.Deserialize(json, type)!;
  }

  private static string Root([CallerFilePath] string here = "") =>
    Path.Combine(Path.GetDirectoryName(here)!, "..", "..", "GeographyGame.Client", "wwwroot");
}
