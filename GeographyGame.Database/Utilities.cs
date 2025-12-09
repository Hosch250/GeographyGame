using System.Text.Json;

namespace GeographyGame.Database;

public static class Utilities
{
    public static string ToTinyUuid(this Guid guid) =>
        Convert.ToBase64String(guid.ToByteArray())[0..^2].Replace('+', '-').Replace('/', '_');

    public static Guid FromTinyUuid(this string guid) =>
        new(Convert.FromBase64String((guid + "==").Replace('-', '+').Replace('_', '/')));


    extension(object obj)
    {
        public JsonDocument ToJsonDocument() => JsonDocument.Parse(JsonSerializer.Serialize(obj));
    }
}