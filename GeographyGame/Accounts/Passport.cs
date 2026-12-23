using GeographyGame.Database;
using GeographyGame.Games;
using GeographyGame.Games.Achievements;

namespace GeographyGame;

/// <summary>
/// A player's games, replayed from their events: the account page's stats and the Grand Tour's stamps and visas.
/// Only finished Grand Tour games count towards stamps and visas; Free play games are listed but earn nothing.
/// </summary>
public sealed class Passport
{
    /// <summary>Whether starting or joining a game needs a visa: a Grand Tour game on any deck but a continent.</summary>
    public static bool NeedsVisa(GameMode mode, TileSet tileSet) =>
        mode == GameMode.GrandTour && GrandTour.For(tileSet)?.Kind != TourDeckKind.Continent;

    /// <summary>Games replayed, newest first. Older games aren't counted.</summary>
    public const int MaxGames = 300;

    private readonly Dictionary<TileSet, AccountStamp> stamps;

    private Passport(List<PlayedGame> games, List<GameReview> reviews, DateTime? firstEvent)
    {
        Games = games;
        Reviews = reviews;
        FirstEvent = firstEvent;
        Finished = games.Where(g => g.Mode == GameMode.GrandTour && g.Result is GameResult.Won or GameResult.Lost).ToList();
        stamps = Finished
            .GroupBy(g => g.TileSet)
            .ToDictionary(group => group.Key, group => new AccountStamp(group.Key, group.Count(), group.Count(g => g.Result == GameResult.Won)));
    }

    /// <summary>Every game the player joined, newest activity first, either mode.</summary>
    public IReadOnlyList<PlayedGame> Games { get; }

    /// <summary>The same games replayed event by event, for the achievements.</summary>
    public IReadOnlyList<GameReview> Reviews { get; }

    /// <summary>Finished Grand Tour games the player was still in at the end: the passport's games.</summary>
    public IReadOnlyList<PlayedGame> Finished { get; }

    /// <summary>When the player first did anything in a game, or null if they never joined one.</summary>
    public DateTime? FirstEvent { get; }

    public IReadOnlyCollection<AccountStamp> Stamps => stamps.Values;

    public AccountStamp StampFor(TileSet tileSet) => stamps.GetValueOrDefault(tileSet) ?? new AccountStamp(tileSet, 0, 0);

    public bool Won(TileSet tileSet) => StampFor(tileSet).Won > 0;

    public bool Played(TileSet tileSet) => StampFor(tileSet).Played > 0;

    public bool HasVisa(TourDeck deck) => GrandTour.HasVisa(deck, Won);

    /// <summary>Whether the player may start or join a Grand Tour game on the deck.</summary>
    public bool CanPlay(TileSet tileSet) => GrandTour.CanPlay(tileSet, Won, Played);

    /// <summary>Throws the reason a Grand Tour game on the deck is closed to the player, if it is.</summary>
    public void EnsureCanPlay(TileSet tileSet)
    {
        if (!CanPlay(tileSet))
        {
            throw new GameRuleException(GrandTour.VisaNeeded(tileSet, Won));
        }
    }

    /// <summary>The player's games, replayed through <paramref name="cache"/> so only new or changed games are loaded.</summary>
    public static async Task<Passport> LoadAsync(ISqlContext db, GameReviewCache cache, Guid userId)
    {
        var reviews = new List<GameReview>();
        var games = new List<PlayedGame>();
        DateTime? firstEvent = null;
        foreach (var (_, lastActiveOn, review) in await cache.ForPlayerAsync(db, userId, MaxGames))
        {
            // a game stored under older rules that no longer replays is left out rather than failing
            if (review is null)
            {
                continue;
            }

            reviews.Add(review);
            var game = review.Game;
            var inGame = game.Players.Any(p => p.Id == userId);
            var winner = game.WinningPlayer;
            var result = winner is not null
                ? winner.Id == userId ? GameResult.Won : inGame ? GameResult.Lost : GameResult.Left
                : !inGame ? GameResult.Left : game.IsStarted ? GameResult.Playing : GameResult.Waiting;
            var players = game.Activity.Where(a => a.Type == ActivityType.Joined).Select(a => a.PlayerId).Distinct().Count();
            var turns = game.Activity.Count(a => a.PlayerId == userId && a.Type is ActivityType.DrewFromDeck or ActivityType.TookFromDiscard);
            var first = game.Activity.Where(a => a.PlayerId == userId).Select(a => a.At).Min();
            if (first < firstEvent || firstEvent is null)
            {
                firstEvent = first;
            }

            games.Add(new PlayedGame(game.Id, game.TileSet, game.Mode, result, players, turns, lastActiveOn, game.IsPrivate));
        }

        return new Passport(games, reviews, firstEvent);
    }
}
