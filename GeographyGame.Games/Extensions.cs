using System.Text.Json;

namespace GeographyGame.Games;

public static class Extensions
{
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
        public T FromJsonDocument() => JsonSerializer.Deserialize<T>(obj, new JsonSerializerOptions
        {
            PropertyNameCaseInsensitive = true
        })!;
    }
}