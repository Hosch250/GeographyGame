using GeographyGame.Games;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using GeographyGame.Database;

namespace GeographyGame;

/// <summary>
/// One deck of the Grand Tour tree as a player sees it: its place in the tree, its stamp (finished Grand Tour games
/// and wins) and whether they hold its visa. <paramref name="TileSet"/> is null for a planned deck.
/// </summary>
public record TourDeckView(string Id, string Name, TourDeckKind Kind, string[] Parents, TileSet? TileSet, int Played, int Won, bool Visa);

public record TourView(TourDeckView[] Decks);

public static class TourEndpoints
{
    public static void MapTour(this WebApplication app)
    {
        // the whole tree with the player's stamps and visas; Free play shows the same tree with everything open
        app.MapGet("/api/tour", async (ClaimsPrincipal user, [FromServices] ISqlContext db, [FromServices] GameReviewCache reviews) =>
        {
            var passport = await Passport.LoadAsync(db, reviews, Guid.Parse(user.FindFirstValue(ClaimTypes.NameIdentifier)!));
            return Results.Ok(new TourView([.. GrandTour.Decks.Select(deck =>
            {
                var stamp = deck.TileSet is { } tileSet ? passport.StampFor(tileSet) : null;
                return new TourDeckView(deck.Id, deck.Name, deck.Kind, deck.Parents, deck.TileSet, stamp?.Played ?? 0, stamp?.Won ?? 0, passport.HasVisa(deck));
            })]));
        }).RequireAuthorization();
    }
}
