using System.Runtime.CompilerServices;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace GeographyGame.Client.Api;

/// <summary>What only the game, the maps and the replays read as JSON. The rest is in AppJson.</summary>
[JsonSourceGenerationOptions(JsonSerializerDefaults.Web, GenerationMode = JsonSourceGenerationMode.Metadata, Converters = [typeof(UtcDateConverter), typeof(PairConverter), typeof(BoxConverter), typeof(EdgeConverter)])]
[JsonSerializable(typeof(string))]
[JsonSerializable(typeof(GameAchievements))]
[JsonSerializable(typeof(GameFriends))]
[JsonSerializable(typeof(DeckView))]
[JsonSerializable(typeof(SiteDecksFile))]
[JsonSerializable(typeof(ReplayData))]
[JsonSerializable(typeof(OutlinesFile))]
[JsonSerializable(typeof(DecksFile))]
[JsonSerializable(typeof(DeckFacts))]
[JsonSerializable(typeof(DestinationFacts))]
[JsonSerializable(typeof(CityMapFile))]
[JsonSerializable(typeof(LayoutPrefs))]
internal sealed partial class PlayJson : JsonSerializerContext {
  /// <summary>Runs when this project's code is loaded, so before any of its calls.</summary>
#pragma warning disable CA2255 // meant for apps, but nothing else runs by itself when a lazy project loads
  [ModuleInitializer]
#pragma warning restore CA2255
  internal static void Register() => JsonTypes.Add(Default);
}
