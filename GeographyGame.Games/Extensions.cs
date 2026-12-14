using System.Text.Json;
using System.Text.Json.Serialization;

namespace GeographyGame.Games;

public static class Extensions
{
    private static JsonSerializerOptions opts = new JsonSerializerOptions
    {
        PropertyNameCaseInsensitive = true
    };

    static Extensions()
    {
        opts.Converters.Add(new JsonStringEnumConverter());
    }

    extension<TSource>(IEnumerable<TSource> source)
    {
        public int FirstIndexOf(Func<TSource, bool> predicate)
        {
            var i = 0;
            foreach (var item in source)
            {
                if (predicate(item))
                {
                    return i;
                }

                i++;
            }

            return -1;
        }
    }

    extension(object obj)
    {
        public JsonDocument ToJsonDocument() => JsonDocument.Parse(JsonSerializer.Serialize(obj));
    }

    extension<T>(JsonDocument obj)
    {
        public T FromJsonDocument() =>
            JsonSerializer.Deserialize<T>(obj, opts) ?? throw new JsonException($"Expected a {typeof(T).Name} but the body was null");
    }
}