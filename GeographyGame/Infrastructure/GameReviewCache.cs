using GeographyGame.Database;
using GeographyGame.Games;
using GeographyGame.Games.Achievements;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Caching.Memory;

namespace GeographyGame;

/// <summary>A game a player joined, replayed, with when it was last active.</summary>
/// <param name="Review">Null when the game no longer replays under today's rules.</param>
public sealed record ReviewedGame(Guid Id, DateTime LastActiveOn, GameReview? Review);

/// <summary>
/// Keeps games replayed for the passport, the Grand Tour and the achievements, so a player's games aren't loaded and
/// replayed on every request. Each game is kept with the time it was last active: a game that has moved on since is
/// loaded and replayed again, and a finished game, which never changes, is replayed once. The database stays the
/// source of truth, so every server keeps its own cache and none can serve a stale game.
/// </summary>
public sealed class GameReviewCache : IDisposable
{
    /// <summary>Games kept; the least recently used go first.</summary>
    public const int MaxGames = 20_000;

    private readonly MemoryCache cache = new(new MemoryCacheOptions { SizeLimit = MaxGames });

    private sealed record Entry(DateTime LastActiveOn, GameReview? Review);

    /// <summary>The <paramref name="max"/> games the player joined that were most recently active, newest first.</summary>
    public async Task<List<ReviewedGame>> ForPlayerAsync(ISqlContext db, Guid userId, int max)
    {
        // only ids and times: the events are loaded below for the games the cache doesn't hold as they are now
        var heads = await db.Games
            .Where(g => g.Events.Any(e => e.Actor == userId && e.EventType == (int)GameEventType.PlayerJoin))
            .OrderByDescending(g => g.LastActiveOn)
            .Take(max)
            .Select(g => new { g.Id, g.LastActiveOn })
            .ToListAsync();

        var reviews = new Dictionary<Guid, GameReview?>();
        var stale = new List<Guid>();
        foreach (var head in heads)
        {
            if (cache.TryGetValue(head.Id, out Entry? entry) && entry!.LastActiveOn == head.LastActiveOn)
            {
                reviews[head.Id] = entry.Review;
            }
            else
            {
                stale.Add(head.Id);
            }
        }

        if (stale.Count > 0)
        {
            await ReplayAsync(db, stale, reviews);
        }

        return [.. heads.Select(h => new ReviewedGame(h.Id, DateTime.SpecifyKind(h.LastActiveOn, DateTimeKind.Utc), reviews.GetValueOrDefault(h.Id)))];
    }

    /// <summary>Loads and replays the games the cache doesn't hold as they are now, and keeps them.</summary>
    private async Task ReplayAsync(ISqlContext db, List<Guid> ids, Dictionary<Guid, GameReview?> reviews)
    {
        var loaded = await db.Games
            .Include(g => g.Events)
            .Where(g => ids.Contains(g.Id))
            .AsNoTracking()
            .ToListAsync();
        foreach (var game in loaded)
        {
            var review = GameReview.Of(game);
            cache.Set(game.Id, new Entry(game.LastActiveOn, review), new MemoryCacheEntryOptions
            {
                Size = 1,
                SlidingExpiration = TimeSpan.FromHours(1),
            });
            reviews[game.Id] = review;
        }
    }

    public void Dispose() => cache.Dispose();
}
