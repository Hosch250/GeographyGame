using GeographyGame.Games.Decks;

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

        if (ev.Template is int template)
        {
            if (Destination is null)
            {
                throw new GameRuleException("Only destination games have itinerary templates");
            }

            // validates the index
            Destination.SlotsFor(template);
        }

        var name = string.IsNullOrWhiteSpace(ev.Name) ? $"<Player {Players.Count + 1}>" : ev.Name;
        Players.Add(new Player(ev.Id, name, new Tile?[RouteLength]) { Template = ev.Template, FillsAsItGoes = Route is not null });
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
    }

    internal void Handle(ChangeNameEvent ev)
    {
        var index = Players.FindIndex(a => a.Id == ev.Id);
        if (index == -1)
        {
            throw new GameRuleException("You are not in the game");
        }

        var name = string.IsNullOrWhiteSpace(ev.NewName) ? $"<Player {index + 1}>" : ev.NewName;
        Players[index] = Players[index] with { Name = name };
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

        IsStarted = true;
    }
}
