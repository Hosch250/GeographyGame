using System.Text.Json;
using System.Text.Json.Serialization;

namespace GeographyGame.Client.Api;

/// <summary>
/// What arrives as JSON at startup or on several pages: publishing trims away what reading it by reflection would need.
/// What only the game, the maps and the replays read is in PlayJson, which loads with them.
/// </summary>
[JsonSourceGenerationOptions(JsonSerializerDefaults.Web, GenerationMode = JsonSourceGenerationMode.Metadata, Converters = [typeof(UtcDateConverter)])]
[JsonSerializable(typeof(JsonElement))]
[JsonSerializable(typeof(string))]
[JsonSerializable(typeof(Me))]
[JsonSerializable(typeof(Game))]
[JsonSerializable(typeof(Account))]
[JsonSerializable(typeof(ProfileSaved))]
[JsonSerializable(typeof(IReadOnlyList<JoinableGame>))]
[JsonSerializable(typeof(FeedbackSent))]
[JsonSerializable(typeof(FeedbackList))]
[JsonSerializable(typeof(FriendsView))]
[JsonSerializable(typeof(FriendInvite))]
[JsonSerializable(typeof(NewInvite))]
[JsonSerializable(typeof(FriendResult))]
[JsonSerializable(typeof(TourTrees))]
[JsonSerializable(typeof(IReadOnlyDictionary<string, string>))]
[JsonSerializable(typeof(IReadOnlyList<TourDeckView>))]
public sealed partial class AppJson : JsonSerializerContext;

/// <summary>The server sends UTC times without an offset. Reading them as local time would be wrong.</summary>
public sealed class UtcDateConverter : JsonConverter<DateTimeOffset> {
  public override DateTimeOffset Read(ref Utf8JsonReader reader, Type type, JsonSerializerOptions options) =>
    DateTimeOffset.Parse(reader.GetString()!, CultureInfo.InvariantCulture, DateTimeStyles.AssumeUniversal);

  public override void Write(Utf8JsonWriter writer, DateTimeOffset value, JsonSerializerOptions options) => writer.WriteStringValue(value.ToString("O"));
}
