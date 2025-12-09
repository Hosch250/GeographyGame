using System.Text.Json;

namespace GeographyGame.Console;

internal static class Extensions
{
    extension(object obj)
    {
        public JsonDocument ToJsonDocument() => JsonDocument.Parse(JsonSerializer.Serialize(obj));
    }
}
