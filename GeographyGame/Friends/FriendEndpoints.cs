using System.Security.Cryptography;
using GeographyGame.Database;
using GeographyGame.Database.Models;
using GeographyGame.Games;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Game = GeographyGame.Games.Game;

namespace GeographyGame;

/// <summary>
/// Friends: two signed-up players who agreed to it. A player asks from a game they were both in, or by opening the
/// other's friend link; the other accepts or declines, and either can remove the friendship later. Players are never
/// listed or searched for, so nobody can be found without having played them or been given their link. A friend can
/// see the other's profile: their stats, passport, achievements and recent finished games.
/// </summary>
public static class FriendEndpoints
{
    /// <summary>Requests a player can have waiting for an answer at once.</summary>
    public const int MaxSent = 50;

    /// <summary>Friends a player can have.</summary>
    public const int MaxFriends = 500;

    /// <summary>Finished games a friend's profile lists.</summary>
    public const int ProfileGames = 10;

    public static void MapFriends(this WebApplication app)
    {
        var friends = app.MapGroup("/api/friends").RequireAuthorization();

        friends.MapGet("/", ListAsync);
        friends.MapPost("/invite", NewInviteAsync);
        friends.MapGet("/invite/{code}", InviteAsync);
        friends.MapPost("/invite/{code}", AskByInviteAsync);
        friends.MapPost("/{id}/accept", AcceptAsync);
        friends.MapDelete("/{id}", RemoveAsync);
        friends.MapGet("/{id}/profile", ProfileAsync);

        var games = app.MapGroup("/api/games/{gameId}/friends").RequireAuthorization();
        games.MapGet("/", GamePlayersAsync);
        games.MapPost("/{seat:int}", AskFromGameAsync);
    }

    private static async Task<IResult> ListAsync(HttpContext context, [FromServices] ISqlContext db)
    {
        if (await MemberAsync(db, context) is not { } me)
        {
            return NotSignedUp();
        }

        var mine = await db.Friends.Where(f => f.UserId == me.Id).ToListAsync();
        var incoming = await db.Friends.Where(f => f.FriendId == me.Id && !f.Accepted).ToListAsync();
        var ids = mine.Select(f => f.FriendId).Concat(incoming.Select(f => f.UserId)).ToHashSet();
        var accounts = await db.Accounts.Where(a => ids.Contains(a.Id)).ToDictionaryAsync(a => a.Id);

        FriendView[] Views(IEnumerable<Friend> rows, Func<Friend, Guid> other) =>
        [
            .. rows
                .Where(f => accounts.ContainsKey(other(f)))
                .Select(f => View(accounts[other(f)], f.CreatedOn))
                .OrderBy(v => v.Name, StringComparer.CurrentCultureIgnoreCase),
        ];

        var code = me.FriendCode ?? await NewCodeAsync(db, me);
        return Results.Ok(new FriendsView(
            Views(mine.Where(f => f.Accepted), f => f.FriendId),
            Views(incoming, f => f.UserId),
            Views(mine.Where(f => !f.Accepted), f => f.FriendId),
            code));
    }

    /// <summary>Replaces the player's friend link: the old one stops working.</summary>
    private static async Task<IResult> NewInviteAsync(HttpContext context, [FromServices] ISqlContext db)
    {
        if (await MemberAsync(db, context) is not { } me)
        {
            return NotSignedUp();
        }

        return Results.Ok(new { InviteCode = await NewCodeAsync(db, me) });
    }

    /// <summary>Whose link this is. Anyone with the link may see the name on it, a guest too: the owner shared it.</summary>
    private static async Task<IResult> InviteAsync(string code, HttpContext context, [FromServices] ISqlContext db)
    {
        if (await OwnerOfAsync(db, code) is not { } owner)
        {
            return Problem("This friend link doesn't work any more. Ask for a new one.", StatusCodes.Status404NotFound);
        }

        var userId = context.User.UserId();
        var state = await StateAsync(db, userId, owner.Id);
        return Results.Ok(new FriendInvite(Name(owner), owner.Color, state, Handle(owner.Id, state)));
    }

    private static async Task<IResult> AskByInviteAsync(string code, HttpContext context, [FromServices] ISqlContext db)
    {
        if (await MemberAsync(db, context) is not { } me)
        {
            return NotSignedUp();
        }
        if (await OwnerOfAsync(db, code) is not { } owner)
        {
            return Problem("This friend link doesn't work any more. Ask for a new one.", StatusCodes.Status404NotFound);
        }

        return await AskAsync(db, me, owner);
    }

    private static async Task<IResult> AcceptAsync(string id, HttpContext context, [FromServices] ISqlContext db)
    {
        if (await MemberAsync(db, context) is not { } me)
        {
            return NotSignedUp();
        }
        if (!id.TryFromTinyUuid(out var otherId)
            || await db.Friends.FindAsync(otherId, me.Id) is not { Accepted: false } request)
        {
            return Problem("That friend request isn't waiting any more.", StatusCodes.Status404NotFound);
        }
        if (await db.Friends.CountAsync(f => f.UserId == me.Id && f.Accepted) >= MaxFriends)
        {
            return Problem($"You have {MaxFriends} friends, the most there can be. Remove one to add another.", StatusCodes.Status409Conflict);
        }

        await BefriendAsync(db, request, me.Id);
        return Results.Ok(new FriendResult(FriendState.Friends, id));
    }

    /// <summary>Removes a friend, declines their request or takes back one sent: whichever there is.</summary>
    private static async Task<IResult> RemoveAsync(string id, HttpContext context, [FromServices] ISqlContext db)
    {
        if (await MemberAsync(db, context) is not { } me)
        {
            return NotSignedUp();
        }
        if (id.TryFromTinyUuid(out var otherId))
        {
            var rows = await db.Friends
                .Where(f => (f.UserId == me.Id && f.FriendId == otherId) || (f.UserId == otherId && f.FriendId == me.Id))
                .ToListAsync();
            db.Friends.RemoveRange(rows);
            await db.SaveChangesAsync();
        }

        return Results.Ok(new FriendResult(FriendState.None, null));
    }

    /// <summary>A friend's account page as they'd show it to a friend: no username, and only finished public games.</summary>
    private static async Task<IResult> ProfileAsync(string id, HttpContext context, [FromServices] ISqlContext db, [FromServices] GameReviewCache reviews)
    {
        if (await MemberAsync(db, context) is not { } me)
        {
            return NotSignedUp();
        }
        if (!id.TryFromTinyUuid(out var otherId)
            || await db.Friends.FindAsync(me.Id, otherId) is not { Accepted: true }
            || await db.Accounts.FindAsync(otherId) is not { } friend)
        {
            return Problem("Only friends can see each other's profiles.", StatusCodes.Status404NotFound);
        }

        var view = await AccountService.BuildViewAsync(db, reviews, friend, forFriend: true);
        return Results.Ok(view with { Name = Name(friend) });
    }

    /// <summary>The other signed-up players in a game the player was in, and where the player stands with each.</summary>
    private static async Task<IResult> GamePlayersAsync(string gameId, HttpContext context, [FromServices] ISqlContext db, [FromServices] GameManager games)
    {
        var userId = context.User.UserId();
        var game = await GameFor(games, gameId, userId);
        var me = await db.Accounts.FindAsync(userId);
        var seats = game.Players
            .Select((player, seat) => (player, seat))
            .Where(p => p.player.Bot is null && p.player.Id != userId)
            .ToList();
        var ids = seats.Select(s => s.player.Id).ToList();
        var members = await db.Accounts.Where(a => ids.Contains(a.Id) && a.Username != null).Select(a => a.Id).ToListAsync();

        var players = new List<GameFriend>();
        foreach (var (player, seat) in seats.Where(s => members.Contains(s.player.Id)))
        {
            var state = me?.Username is null ? FriendState.None : await StateAsync(db, userId, player.Id);
            players.Add(new GameFriend(seat, player.Name, state, Handle(player.Id, state)));
        }
        return Results.Ok(new GameFriends(me?.Username is not null, [.. players]));
    }

    private static async Task<IResult> AskFromGameAsync(string gameId, int seat, HttpContext context, [FromServices] ISqlContext db, [FromServices] GameManager games)
    {
        if (await MemberAsync(db, context) is not { } me)
        {
            return NotSignedUp();
        }

        var game = await GameFor(games, gameId, me.Id);
        if (seat < 0 || seat >= game.Players.Count || game.Players[seat] is not { Bot: null } player
            || await db.Accounts.FindAsync(player.Id) is not { } other)
        {
            return Problem("There's no player in that seat to add.", StatusCodes.Status404NotFound);
        }

        return await AskAsync(db, me, other);
    }

    /// <summary>
    /// Sends <paramref name="me"/>'s request to <paramref name="other"/>, or accepts theirs if they asked first.
    /// Asking again changes nothing.
    /// </summary>
    private static async Task<IResult> AskAsync(ISqlContext db, Account me, Account other)
    {
        if (other.Id == me.Id)
        {
            return Problem("That's you.", StatusCodes.Status400BadRequest);
        }
        if (other.Username is null)
        {
            return Problem("Only players who have signed up can be friends.", StatusCodes.Status409Conflict);
        }

        var handle = other.Id.ToTinyUuid();
        if (await db.Friends.FindAsync(me.Id, other.Id) is { } mine)
        {
            return Results.Ok(new FriendResult(mine.Accepted ? FriendState.Friends : FriendState.Sent, handle));
        }
        if (await db.Friends.CountAsync(f => f.UserId == me.Id && f.Accepted) >= MaxFriends)
        {
            return Problem($"You have {MaxFriends} friends, the most there can be. Remove one to add another.", StatusCodes.Status409Conflict);
        }
        if (await db.Friends.FindAsync(other.Id, me.Id) is { Accepted: false } theirs)
        {
            await BefriendAsync(db, theirs, me.Id);
            return Results.Ok(new FriendResult(FriendState.Friends, handle));
        }
        if (await db.Friends.CountAsync(f => f.UserId == me.Id && !f.Accepted) >= MaxSent)
        {
            return Problem($"You have {MaxSent} friend requests waiting for an answer. Wait for some, or take some back.", StatusCodes.Status409Conflict);
        }

        db.Friends.Add(new Friend { UserId = me.Id, FriendId = other.Id, CreatedOn = DateTime.UtcNow });
        await SaveAllowingRaceAsync(db);
        return Results.Ok(new FriendResult(FriendState.Sent, handle));
    }

    /// <summary>Accepts <paramref name="request"/>, sent to <paramref name="me"/>: both sides become friends from now.</summary>
    private static async Task BefriendAsync(ISqlContext db, Friend request, Guid me)
    {
        var now = DateTime.UtcNow;
        request.Accepted = true;
        request.CreatedOn = now;
        if (await db.Friends.FindAsync(me, request.UserId) is { } mine)
        {
            mine.Accepted = true;
            mine.CreatedOn = now;
        }
        else
        {
            db.Friends.Add(new Friend { UserId = me, FriendId = request.UserId, Accepted = true, CreatedOn = now });
        }
        await SaveAllowingRaceAsync(db);
    }

    /// <summary>Two requests at the same moment can add the same row twice; the second simply loses.</summary>
    private static async Task SaveAllowingRaceAsync(ISqlContext db)
    {
        try
        {
            await db.SaveChangesAsync();
        }
        catch (DbUpdateException)
        {
            // the row is there already: the outcome the player asked for
        }
    }

    private static async Task<FriendState> StateAsync(ISqlContext db, Guid me, Guid other)
    {
        if (me == other)
        {
            return FriendState.Self;
        }
        if (await db.Friends.FindAsync(me, other) is { } mine)
        {
            return mine.Accepted ? FriendState.Friends : FriendState.Sent;
        }
        return await db.Friends.FindAsync(other, me) is not null ? FriendState.Received : FriendState.None;
    }

    /// <summary>The other player's handle, once there's a friendship or a request to act on.</summary>
    private static string? Handle(Guid other, FriendState state) =>
        state is FriendState.Friends or FriendState.Sent or FriendState.Received ? other.ToTinyUuid() : null;

    /// <summary>A game the player sat in, still seated at its end; a game they left is no longer theirs to add from.</summary>
    private static async Task<Game> GameFor(GameManager games, string gameId, Guid userId)
    {
        if (!gameId.TryFromTinyUuid(out var id))
        {
            throw new GameNotFoundException(gameId);
        }

        var (_, game) = await games.LoadGameAsync(id);
        return game.Players.Any(p => p.Id == userId) ? game : throw new GameNotFoundException(gameId);
    }

    private static async Task<Account?> MemberAsync(ISqlContext db, HttpContext context) =>
        await db.Accounts.FindAsync(context.User.UserId()) is { Username: not null } me ? me : null;

    private static async Task<Account?> OwnerOfAsync(ISqlContext db, string code) =>
        code.Length == Account.FriendCodeLength
            ? await db.Accounts.FirstOrDefaultAsync(a => a.FriendCode == code && a.Username != null)
            : null;

    /// <summary>A new random friend code for <paramref name="me"/>: 96 bits, so links can't be guessed.</summary>
    private static async Task<string> NewCodeAsync(ISqlContext db, Account me)
    {
        me.FriendCode = Convert.ToBase64String(RandomNumberGenerator.GetBytes(12)).Replace('+', '-').Replace('/', '_');
        await db.SaveChangesAsync();
        return me.FriendCode;
    }

    private static FriendView View(Account account, DateTime since) =>
        new(account.Id.ToTinyUuid(), Name(account), account.Color, DateTime.SpecifyKind(since, DateTimeKind.Utc));

    private static string Name(Account account) => string.IsNullOrWhiteSpace(account.Name) ? "A player" : account.Name;

    private static IResult NotSignedUp() => Problem("Sign up to add friends.", StatusCodes.Status403Forbidden);

    private static IResult Problem(string detail, int status) => Results.Problem(detail, statusCode: status);
}
