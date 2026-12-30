using System.Text.Json.Serialization;

namespace GeographyGame.Client.Api;

/// <summary>The Grand Tour's two trees: the decks of today, and those of the past. Files have the name.</summary>
[JsonConverter(typeof(JsonStringEnumConverter<Era>))]
public enum Era { Now, Then }
