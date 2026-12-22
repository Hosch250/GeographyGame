using GeographyGame.Games.Decks;

namespace GeographyGame.Games;

/// <summary>Whether a route wins, and why a tile doesn't fit where it was played.</summary>
public partial class Game
{
    /// <summary>A finished route that wins and, in a goal game, meets the player's goal.</summary>
    private bool IsWinningHand(Player player) => !player.IsSeeding && IsWinningRoute(player.Tiles) && GoalMet(player, player.Tiles);

    /// <summary>A full route where each stop borders the next, starting and ending on a place rather than a transport link.</summary>
    internal static bool IsWinningRoute(IReadOnlyList<Tile?> route) =>
        route.All(t => t is not null) && !IsTransportation(route[0]!) && !IsTransportation(route[^1]!) && Links(route) == route.Count - 1;

    /// <summary>Neighbouring stops in a route that border each other; a winning route has one fewer than its stops.</summary>
    public static int Links(IReadOnlyList<Tile?> route) =>
        Enumerable.Range(1, Math.Max(0, route.Count - 1)).Count(i => route[i - 1] is { } a && route[i] is { } b && a.BordersISOs.Contains(b.ISO));

    /// <summary>Whether putting <paramref name="tile"/> in one of the player's stops (one it fits, in a trip) would complete their route.</summary>
    internal bool WouldComplete(Player player, Tile tile) =>
        Route is not null
            ? player.Tiles.Count(t => t is null) == 1 && OpenSlots(player, tile).Length > 0
            : !player.IsSeeding && Enumerable.Range(0, player.Tiles.Length).Any(i =>
        {
            if (Destination is not null && player.Slots is { } slots && !Destination.FitsSlot(tile, slots[i]))
            {
                return false;
            }

            var route = player.Tiles.ToArray();
            route[i] = tile;
            return IsWinningRoute(route) && GoalMet(player, route);
        });

    private bool FitsAnEmptySlot(Player player, Tile tile) =>
        Enumerable.Range(0, player.Tiles.Length).Any(i => player.Tiles[i] is null && Destination!.FitsSlot(tile, player.Slots![i]));

    private string WhyItDoesNotFitRoute(Player player, Tile tile, int index)
    {
        var route = Route!;
        var place = route.PlaceOf(tile);
        var slot = route.Slots[index];
        if (!route.KindFits(place, slot))
        {
            if (slot.Gateway && !place.Gateway && place.Fits.Contains(slot.Kind))
            {
                return "This slot hands over to a travel day, so it needs a gateway: an airport, station or port";
            }

            if (slot.Leg is int leg && place.Section != leg && place.Fits.Contains(slot.Kind))
            {
                return $"{tile.Name} belongs to {route.Sections[(place.Section ?? 1) - 1]}, not {route.Sections[leg - 1]}";
            }

            return $"{tile.Name} doesn't fit a {slot.Kind.ToString().ToLowerInvariant()} slot";
        }

        foreach (var j in new[] { index - 1, index + 1 })
        {
            if (j >= 0 && j < player.Tiles.Length && player.Tiles[j] is { } neighbour && !tile.BordersISOs.Contains(neighbour.ISO))
            {
                return $"{tile.Name} doesn't link to {neighbour.Name}, and placed tiles stay put";
            }
        }

        return route.Kind == RouteDeckKind.Trail && place.Section is not null
            ? $"{tile.Name} would leave the trail going backwards or impossible to finish"
            : $"With {tile.Name} there your route couldn't be finished";
    }

    private string WhyItDoesNotFit(Tile tile, DaySlot slot)
    {
        if (Destination!.IsFullDay(tile))
        {
            return $"{tile.Name} takes a full day, so it can only replace a full-day stop";
        }

        if (slot == DaySlot.Full)
        {
            return $"{tile.Name} is a half day, so it can only replace a morning or afternoon stop";
        }

        return slot == DaySlot.Am ? $"{tile.Name} is afternoon only" : $"{tile.Name} is morning only";
    }
}
