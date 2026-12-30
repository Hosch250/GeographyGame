using Microsoft.Net.Http.Headers;

namespace GeographyGame;

/// <summary>
/// Cache headers for the client's map data. MapStaticAssets already caches files with a hash in their names for good, and
/// has the browser check the others on each visit. The map data (atlas, city maps, flags, facts) keeps fixed names, so a
/// day's caching saves returning players those checks without leaving them on old data for long.
/// </summary>
public static class StaticCaching
{
    private const string OneDay = "public, max-age=86400";

    private static readonly PathString[] DataFolders =
    [
        "/atlas", "/city-maps", "/country-facts", "/destination-facts", "/flags", "/grand-tour", "/north-america-svgs",
        "/og", "/region-covers", "/tour-tree.json",
    ];

    public static IApplicationBuilder UseStaticCaching(this IApplicationBuilder app) =>
        app.Use((context, next) =>
        {
            if (DataFolders.Any(folder => context.Request.Path.StartsWithSegments(folder, out var rest) && IsFile(folder, rest)))
            {
                context.Response.OnStarting(() => CacheForADay(context.Response));
            }
            return next();
        });

    /// <summary>/atlas is a page too, so only paths to a file count.</summary>
    private static bool IsFile(PathString folder, PathString rest) => Path.HasExtension(rest.HasValue ? rest.Value : folder.Value);

    private static Task CacheForADay(HttpResponse response)
    {
        if (response.StatusCode is StatusCodes.Status200OK or StatusCodes.Status304NotModified)
        {
            response.Headers[HeaderNames.CacheControl] = OneDay;
        }
        return Task.CompletedTask;
    }
}
