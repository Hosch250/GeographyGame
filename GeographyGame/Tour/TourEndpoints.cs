using GeographyGame.Games;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using GeographyGame.Database;

namespace GeographyGame;

/// <summary>
/// One deck of the Grand Tour tree as a player sees it: its place in the tree, its stamp (finished Grand Tour games
/// and wins) and whether they hold its visa. <paramref name="TileSet"/> is null for a region of the past. A deck of the past
/// is set in one <paramref name="Year"/>, negative for BC.
/// </summary>
public record TourDeckView(string Id, string Name, TourDeckKind Kind, string[] Parents, TileSet? TileSet, int Played, int Won, bool Visa, int? Year = null);

/// <param name="Decks">Today's tree.</param>
/// <param name="Then">The past's tree (design/historical-geography.md), which gives today's decks no visas and takes none from them.</param>
public record TourView(TourDeckView[] Decks, TourDeckView[] Then);

public static class TourEndpoints
{
    public static void MapTour(this WebApplication app)
    {
        // both trees with the player's stamps and visas; Free play shows the same trees with everything open
        app.MapGet("/api/tour", async (ClaimsPrincipal user, [FromServices] ISqlContext db, [FromServices] GameReviewCache reviews) =>
        {
            var passport = await Passport.LoadAsync(db, reviews, user.UserId());
            TourDeckView View(TourDeck deck)
            {
                var stamp = deck.TileSet is { } tileSet ? passport.StampFor(tileSet) : null;
                return new TourDeckView(deck.Id, deck.Name, deck.Kind, deck.Parents, deck.TileSet, stamp?.Played ?? 0, stamp?.Won ?? 0, passport.HasVisa(deck), deck.Year);
            }

            return Results.Ok(new TourView([.. GrandTour.Decks.Select(View)], [.. GrandTour.Then.Select(View)]));
        }).RequireAuthorization();
    }
}
