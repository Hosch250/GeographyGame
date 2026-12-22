using GeographyGame.Database;
using GeographyGame.Games;
using GeographyGame.SignalR;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using System.Security.Claims;
using System.Text.Json;

namespace GeographyGame;

/// <summary>Reading, listing, creating and playing games. Every change is pushed to the game's SignalR group.</summary>
public static class GameEndpoints
{
    public static void MapGames(this WebApplication app)
    {
        var games = app.MapGroup("/api/games").RequireAuthorization();

        games.MapGet("/{id}", async (string id, ClaimsPrincipal user, [FromServices] GameQueries queries) =>
            Results.Ok(await queries.GetGameAsync(ParseGameId(id), user.UserId())));

        // a won game, event by event, with nothing hidden; refused until the game is won
        games.MapGet("/{id}/replay", async (string id, ClaimsPrincipal user, [FromServices] GameQueries queries) =>
            Results.Ok(await queries.GetReplayAsync(ParseGameId(id), user.UserId())));

        games.MapGet("/joinable", async (ClaimsPrincipal user, [FromServices] GameQueries queries) =>
            Results.Ok(await queries.GetJoinableGamesAsync(user.UserId())));

        // ?mode=1 starts a Free play game; a Grand Tour game (the default) needs a visa for the deck.
        // ?private=true keeps it off the open games list
        games.MapPost("/create/{tileSet:int}", CreateAsync).RequireRateLimiting(RateLimits.CreateGame);

        games.MapPost("/{gameId}/act/{eventType:int}", ActAsync);
    }

    private static async Task<IResult> CreateAsync(TileSet tileSet, HttpContext context, [FromServices] GameManager gameManager, [FromServices] ISqlContext db, [FromServices] GameReviewCache reviews, [FromQuery] GameMode mode = GameMode.GrandTour, [FromQuery(Name = "private")] bool isPrivate = false, [FromQuery] bool goals = false)
    {
        if (!Enum.IsDefined(tileSet))
        {
            throw new GameRuleException($"Unknown tile set '{(int)tileSet}'");
        }
        if (!Enum.IsDefined(mode))
        {
            throw new GameRuleException($"Unknown game mode '{(int)mode}'");
        }

        var userId = context.User.UserId();
        if (Passport.NeedsVisa(mode, tileSet))
        {
            (await Passport.LoadAsync(db, reviews, userId)).EnsureCanPlay(tileSet);
        }
        // the host's seat takes their account name; a guest who has never set one gets the default seat name
        var name = (await db.Accounts.FindAsync(userId))?.Name ?? string.Empty;
        var game = await gameManager.CreateGameAsync(tileSet, userId, name, mode, isPrivate, goals);

        return Results.Ok(new NetworkGame(game, userId));
    }

    private static async Task<IResult> ActAsync(string gameId, GameEventType eventType, [FromBody] JsonDocument body, ClaimsPrincipal user, [FromServices] GameManager gameManager, [FromServices] ISqlContext db, [FromServices] GameReviewCache reviews, [FromServices] IHubContext<GameHub> gameHub, [FromServices] BotRunner bots)
    {
        if (!Enum.IsDefined(eventType))
        {
            throw new GameRuleException($"Unknown event type '{(int)eventType}'");
        }

        var userId = user.UserId();
        // joining a Grand Tour game needs a visa for its deck, as starting one does
        Func<Game, Task>? check = eventType != GameEventType.PlayerJoin ? null : async game =>
        {
            if (Passport.NeedsVisa(game.Mode, game.TileSet) && !game.Players.Any(p => p.Id == userId))
            {
                (await Passport.LoadAsync(db, reviews, userId)).EnsureCanPlay(game.TileSet);
            }
        };
        var game = await gameManager.HandleEventAsync(ParseGameId(gameId), new GameEvent(userId, eventType, body), check);

        var friendlyId = game.Id.ToTinyUuid();
        await gameHub.Clients.Group(friendlyId).SendAsync("UpdateGame", friendlyId);
        bots.Kick(game);

        return Results.Ok(new NetworkGame(game, userId));
    }

    private static Guid ParseGameId(string gameId) =>
        gameId.TryFromTinyUuid(out var id) ? id : throw new GameNotFoundException(gameId);
}
