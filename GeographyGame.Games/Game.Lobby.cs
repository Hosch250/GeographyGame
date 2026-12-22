using GeographyGame.Games.Decks;
using GeographyGame.Games.Goals;

namespace GeographyGame.Games;

/// <summary>Before the start: creating the game, joining, leaving, renaming, picking a template and starting.</summary>
public partial class Game
{
    internal void Handle(CreateGameEvent ev)
    {
        if (isCreated)
        {
            throw new GameRuleException("Game has already been created");
        }

        isCreated = true;
        TileSet = ev.TileSet;
        Mode = ev.Mode;
        IsPrivate = ev.Private;
        if (ev.Goals && !GoalFacts.HasFacts(ev.TileSet))
        {
            throw new GameRuleException("Goal cards are only played on continent decks");
        }

        GoalsOn = ev.Goals;
        Destination = DestinationDecks.For(ev.TileSet);
        Route = RouteDecks.For(ev.TileSet);
        Deck.AddRange(ev.Deck);
    }

    internal void Handle(PlayerJoinEvent ev)
    {
        if (IsStarted)
        {
            throw new GameRuleException("Game is already started");
        }

        if (Players.Count == MaxPlayers)
        {
            throw new GameRuleException("Player limit hit");
        }

        if (Players.Any(a => a.Id == ev.Id))
        {
            throw new GameRuleException("You are already in the game");
        }

        if (removed.Contains(ev.Id))
        {
            throw new GameRuleException("The host removed you from this game");
        }

        if (ev.Template is int template)
        {
            if (Destination is null)
            {
                throw new GameRuleException("Only destination games have itinerary templates");
            }

            // validates the index
            Destination.SlotsFor(template);
        }

        var name = SeatName(ev.Name, Players.Count + 1);
        Players.Add(new Player(ev.Id, name, new Tile?[RouteLength]) { Template = ev.Template, FillsAsItGoes = Route is not null, Bot = ev.Bot });
    }

    internal void Handle(PlayerLeaveEvent ev)
    {
        if (IsStarted)
        {
            throw new GameRuleException("Game has already started");
        }

        if (Players.All(a => a.Id != ev.Id))
        {
            throw new GameRuleException("You are not in the game");
        }

        Players.RemoveAll(player => player.Id == ev.Id);

        // bots never host: the first person left takes over, and a game with no people left has no bots either
        var firstPerson = Players.FindIndex(p => p.Bot is null);
        if (firstPerson == -1)
        {
            Players.Clear();
        }
        else if (firstPerson > 0)
        {
            var host = Players[firstPerson];
            Players.RemoveAt(firstPerson);
            Players.Insert(0, host);
        }
    }

    /// <summary>The host takes someone else out of the waiting room; a person removed this way can't join again.</summary>
    internal void Remove(Guid hostId, Guid playerId)
    {
        if (Players.Count == 0 || Players[0].Id != hostId)
        {
            throw new GameRuleException("Only the host can remove players");
        }

        if (playerId == hostId)
        {
            throw new GameRuleException("Leave the game to give up your seat");
        }

        var person = Players.Find(p => p.Id == playerId) is { Bot: null };
        Handle(new PlayerLeaveEvent(playerId));
        if (person)
        {
            removed.Add(playerId);
        }
    }

    internal void Handle(SetPrivacyEvent ev)
    {
        if (IsStarted)
        {
            throw new GameRuleException("Game has already started");
        }

        if (Players.Count == 0 || Players[0].Id != ev.Id)
        {
            throw new GameRuleException("Only the host can make the game private");
        }

        IsPrivate = ev.Private;
    }

    internal void Handle(ChangeNameEvent ev)
    {
        var index = Players.FindIndex(a => a.Id == ev.Id);
        if (index == -1)
        {
            throw new GameRuleException("You are not in the game");
        }

        Players[index] = Players[index] with { Name = SeatName(ev.NewName, index + 1) };
    }

    /// <summary>The most characters a player's name in a game can have, as for account names.</summary>
    public const int MaxNameLength = 40;

    /// <summary>The name a seat shows: the one given, trimmed and cut to <see cref="MaxNameLength"/>, or "&lt;Player n&gt;".</summary>
    private static string SeatName(string? name, int seat)
    {
        var trimmed = name?.Trim() ?? string.Empty;
        if (trimmed.Length == 0)
        {
            return $"<Player {seat}>";
        }

        return trimmed.Length > MaxNameLength ? trimmed[..MaxNameLength] : trimmed;
    }

    internal void Handle(ChooseTemplateEvent ev)
    {
        if (Destination is null)
        {
            throw new GameRuleException("Only city and country games have itinerary templates");
        }

        if (IsStarted)
        {
            throw new GameRuleException("Templates are locked once the game starts");
        }

        var player = Players.Find(p => p.Id == ev.Id) ?? throw new GameRuleException("You are not in the game");

        // validates the index
        Destination.SlotsFor(ev.Template);
        player.Template = ev.Template;
    }

    internal void Handle(StartGameEvent ev)
    {
        if (IsStarted)
        {
            throw new GameRuleException("Game has already started");
        }

        if (Players.Count == 0 || Players[0].Id != ev.Id)
        {
            throw new GameRuleException("Only the host can start the game");
        }

        if (Players.Count < MinPlayers)
        {
            throw new GameRuleException($"Game can only be played with {MinPlayers}-{MaxPlayers} players");
        }

        // destination games: templates lock now, and each player fills their own route's slots while seeding
        if (Destination is not null)
        {
            foreach (var player in Players)
            {
                player.Template ??= 0;
                player.Slots = Destination.SlotsFor(player.Template.Value);
            }
        }

        DealGoals(ev.Goals);
        IsStarted = true;
    }
}
