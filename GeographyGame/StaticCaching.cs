using Microsoft.AspNetCore.StaticFiles;
using Microsoft.Net.Http.Headers;

namespace GeographyGame;

/// <summary>
/// Cache headers for the built client. Vite's bundles in /assets carry a content hash in their names, so they never
/// change and are cached for a year. The page itself is always revalidated, so a deploy shows up on the next visit.
/// The map data (atlas, city maps, flags, facts) keeps fixed names: a day's caching saves returning players from
/// downloading it again without leaving them on old data for long.
/// </summary>
public static class StaticCaching
{
    private const string Immutable = "public, max-age=31536000, immutable";
    private const string OneDay = "public, max-age=86400";
    private const string Revalidate = "no-cache";

    public static void Apply(StaticFileResponseContext context)
    {
        var path = context.Context.Request.Path;
        var name = context.File.Name;

        string value;
        if (path.StartsWithSegments("/assets"))
        {
            value = Immutable;
        }
        else if (name.EndsWith(".html", StringComparison.OrdinalIgnoreCase))
        {
            value = Revalidate;
        }
        else
        {
            value = OneDay;
        }

        context.Context.Response.Headers[HeaderNames.CacheControl] = value;
    }
}
