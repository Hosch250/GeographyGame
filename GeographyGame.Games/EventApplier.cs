namespace GeographyGame.Games;

/// <summary>Applies stored or live events to a game, logging each one in its activity.</summary>
internal static class EventApplier
{
    /// <summary>
    /// Applies one event to the game and returns the event as it must be stored. For a live event the server may
    /// fill in data the client must not choose (the reshuffled deck order); a replayed event is used as stored.
    /// </summary>
    /// <param name="at">When the event happened, recorded on its activity entries.</param>
    internal static GameEvent Apply(Game game, GameEvent gameEvent, bool isReplay, DateTime? at = null)
    {
        var discardsRevealed = game.Discards.Any(a => a.Count > 0);
        var hadWinner = game.WinningPlayer is not null;
        var log = new ActivityLog(game, at);

        gameEvent = gameEvent.Type switch
        {
            GameEventType.CreateGame => Create(game, gameEvent, log),
            GameEventType.PlayerJoin => Join(game, gameEvent, isReplay, log),
            GameEventType.PlayerLeave => Leave(game, gameEvent, isReplay, log),
            GameEventType.DrawTile => Draw(game, gameEvent, isReplay, log),
            GameEventType.PlayTile => Play(game, gameEvent, isReplay, log),
            GameEventType.DiscardTile => Discard(game, gameEvent, log),
            GameEventType.ReturnTile => Return(game, gameEvent, log),
            GameEventType.ChangeName => Rename(game, gameEvent, log),
            GameEventType.StartGame => Start(game, gameEvent, isReplay, log),
            GameEventType.ChooseTemplate => ChooseTemplate(game, gameEvent, log),
            GameEventType.SetPrivacy => SetPrivacy(game, gameEvent),
            GameEventType.SetGoals => SetGoals(game, gameEvent),
            GameEventType.ChooseGoal => ChooseGoal(game, gameEvent, log),
            _ => throw new GameRuleException($"Unknown event type '{gameEvent.Type}'"),
        };

        AutomatedEvents(game);

        if (!discardsRevealed && game.Discards.Any(a => a.Count > 0))
        {
            log.Add(ActivityType.DiscardsRevealed, null, null);
        }
        if (!hadWinner && game.WinningPlayer is { } winner)
        {
            log.Add(ActivityType.Won, winner.Id, winner.Name);
        }

        return gameEvent;
    }

    private static GameEvent Create(Game game, GameEvent ev, ActivityLog log)
    {
        var create = ev.Data.FromJsonDocument<CreateGameEvent>();
        game.Handle(create);
        log.Add(ActivityType.Created, ev.PlayerId, null, region: create.TileSet);
        return ev;
    }

    private static GameEvent Join(Game game, GameEvent ev, bool isReplay, ActivityLog log)
    {
        var join = ev.Data.FromJsonDocument<PlayerJoinEvent>();
        if (join.Bot is { } kind)
        {
            if (game.Players.Count == 0 || game.Players[0].Id != ev.PlayerId)
            {
                throw new GameRuleException("Only the host can add a bot");
            }

            if (!Enum.IsDefined(kind))
            {
                throw new GameRuleException($"Unknown bot '{(int)kind}'");
            }

            // the server picks the bot's id, name and template, and stores them so replay seats the same bot
            if (!isReplay)
            {
                join = join with
                {
                    Id = Guid.NewGuid(),
                    Name = BotName(game, kind),
                    Template = game.Destination is { } destination ? Random.Shared.Next(destination.Templates.Count) : null,
                };
                ev = ev with { Data = join.ToJsonDocument() };
            }
        }
        else
        {
            join = join with { Id = ev.PlayerId };
        }

        // checked on live events only, so games stored before joining took a template still replay
        if (!isReplay && game.Destination is not null && game.Players.Count > 0 && join.Template is null)
        {
            throw new GameRuleException("Pick an itinerary template to join");
        }

        game.Handle(join);
        log.Add(ActivityType.Joined, join.Id, log.NameOf(join.Id), template: join.Template);
        return ev;
    }

    /// <summary>"Basic bot" or "Advanced bot", or "Basic bot 2" when the game already has one. Never a person's name.</summary>
    private static string BotName(Game game, Bots.BotKind kind)
    {
        var name = kind == Bots.BotKind.Counting ? "Advanced bot" : "Basic bot";
        var taken = game.Players.Select(p => p.Name).ToHashSet();
        if (!taken.Contains(name))
        {
            return name;
        }

        var n = 2;
        while (taken.Contains($"{name} {n}")) n++;
        return $"{name} {n}";
    }

    private static GameEvent Leave(Game game, GameEvent ev, bool isReplay, ActivityLog log)
    {
        var leave = ev.Data.FromJsonDocument<PlayerLeaveEvent>();
        if (leave.Seat is int seat)
        {
            return Remove(game, ev, leave, seat, isReplay, log);
        }

        var target = game.Players.Find(p => p.Id == leave.Id);
        if (target?.Bot is not null && leave.Id != ev.PlayerId)
        {
            // the host takes a bot out of its seat
            if (game.Players.Count == 0 || game.Players[0].Id != ev.PlayerId)
            {
                throw new GameRuleException("Only the host can remove a bot");
            }
        }
        else
        {
            leave = leave with { Id = ev.PlayerId };
        }

        var leaverName = log.NameOf(leave.Id);
        game.Handle(leave);
        log.Add(ActivityType.Left, leave.Id, leaverName);
        return ev;
    }

    /// <summary>The host takes someone out of the seat they saw them in. The stored event names the player, so replay removes the same one.</summary>
    private static GameEvent Remove(Game game, GameEvent ev, PlayerLeaveEvent leave, int seat, bool isReplay, ActivityLog log)
    {
        if (!isReplay)
        {
            if (game.IsStarted)
            {
                throw new GameRuleException("Game has already started");
            }

            if (seat < 0 || seat >= game.Players.Count || game.Players[seat].Name != leave.Name)
            {
                throw new GameRuleException("The seats changed; look again before removing anyone");
            }

            var target = game.Players[seat];
            leave = new PlayerLeaveEvent(target.Id, seat, target.Name);
            ev = ev with { Data = leave.ToJsonDocument() };
        }

        var name = log.NameOf(leave.Id);
        var person = game.Players.Find(p => p.Id == leave.Id) is { Bot: null };
        game.Remove(ev.PlayerId, leave.Id);
        log.Add(person ? ActivityType.Removed : ActivityType.Left, leave.Id, name);
        return ev;
    }

    private static GameEvent SetPrivacy(Game game, GameEvent ev)
    {
        game.Handle(ev.Data.FromJsonDocument<SetPrivacyEvent>() with { Id = ev.PlayerId });
        return ev;
    }

    private static GameEvent Draw(Game game, GameEvent ev, bool isReplay, ActivityLog log)
    {
        var draw = ev.Data.FromJsonDocument<DrawTileEvent>();
        var reshuffling = game.NeedsReshuffle(draw.DrawFrom);
        if (!isReplay)
        {
            draw = draw with
            {
                ReshuffledDeck = reshuffling ? [.. game.ReshufflePool().Shuffle()] : null
            };
            ev = ev with { Data = draw.ToJsonDocument() };
        }
        var drawer = game.CurrentPlayer;
        game.Handle(draw);

        if (reshuffling)
        {
            log.Add(ActivityType.DeckReshuffled, null, null);
        }
        if (draw.DrawFrom == DrawFromEnum.Deck && drawer.TileInHand is null && game.Weather is { } weather)
        {
            // route games: the draw was a weather tile, played at once
            log.Add(ActivityType.WeatherStruck, drawer.Id, drawer.Name, tile: weather, stop: game.LockedDay);
        }
        else if (draw.DrawFrom == DrawFromEnum.Deck)
        {
            log.Add(ActivityType.DrewFromDeck, drawer.Id, drawer.Name, tile: drawer.TileInHand);
        }
        else
        {
            log.Add(ActivityType.TookFromDiscard, drawer.Id, drawer.Name, pile: (int)draw.DrawFrom - (int)DrawFromEnum.Discard1, tile: drawer.TileInHand);
        }
        return ev;
    }

    private static GameEvent Play(Game game, GameEvent ev, bool isReplay, ActivityLog log)
    {
        var play = ev.Data.FromJsonDocument<PlayTileEvent>();
        if (!isReplay)
        {
            play = play with
            {
                DeckAfterSeeding = game.PlayEndsSeeding() ? [.. game.DeckAfterSeedingPool().Shuffle()] : null
            };
            ev = ev with { Data = play.ToJsonDocument() };
        }
        var placer = game.CurrentPlayer; // placing can end the turn, so capture the player first
        var placed = placer.TileInHand;
        game.Handle(play);
        log.Add(ActivityType.PlacedTile, placer.Id, placer.Name, tile: placed, swappedOut: placer.TileInHand, stop: play.AtIndex);
        return ev;
    }

    private static GameEvent Discard(Game game, GameEvent ev, ActivityLog log)
    {
        var discard = ev.Data.FromJsonDocument<DiscardTileEvent>();
        var discarder = game.CurrentPlayer;
        var discarded = discarder.TileInHand;
        game.Handle(discard);
        log.Add(ActivityType.Discarded, discarder.Id, discarder.Name, pile: (int)discard.DiscardTo, tile: discarded);
        return ev;
    }

    private static GameEvent Return(Game game, GameEvent ev, ActivityLog log)
    {
        var giveBack = ev.Data.FromJsonDocument<ReturnTileEvent>();
        var returner = game.CurrentPlayer;
        var returned = returner.Tiles.ElementAtOrDefault(giveBack.AtIndex);
        game.Handle(giveBack);
        log.Add(ActivityType.ReturnedTile, returner.Id, returner.Name, pile: (int)giveBack.DiscardTo, tile: returned, stop: giveBack.AtIndex);
        return ev;
    }

    private static GameEvent Rename(Game game, GameEvent ev, ActivityLog log)
    {
        var oldName = log.NameOf(ev.PlayerId);
        game.Handle(ev.Data.FromJsonDocument<ChangeNameEvent>() with { Id = ev.PlayerId });
        log.Add(ActivityType.Renamed, ev.PlayerId, log.NameOf(ev.PlayerId), previousName: oldName);
        return ev;
    }

    private static GameEvent Start(Game game, GameEvent ev, bool isReplay, ActivityLog log)
    {
        var start = ev.Data.FromJsonDocument<StartGameEvent>() with { Id = ev.PlayerId };
        if (!isReplay)
        {
            // the server deals the goals, and stores the deal so replay hands out the same ones
            start = start with { Goals = game.DealGoals(Random.Shared) };
            ev = ev with { Data = start.ToJsonDocument() };
        }

        game.Handle(start);
        log.Add(ActivityType.Started, ev.PlayerId, log.NameOf(ev.PlayerId));
        return ev;
    }

    private static GameEvent SetGoals(Game game, GameEvent ev)
    {
        game.Handle(ev.Data.FromJsonDocument<SetGoalsEvent>() with { Id = ev.PlayerId });
        return ev;
    }

    private static GameEvent ChooseGoal(Game game, GameEvent ev, ActivityLog log)
    {
        var choice = ev.Data.FromJsonDocument<ChooseGoalEvent>() with { Id = ev.PlayerId };
        game.Handle(choice);
        log.Add(ActivityType.ChoseGoal, ev.PlayerId, log.NameOf(ev.PlayerId), goal: choice.Goal);
        return ev;
    }

    private static GameEvent ChooseTemplate(Game game, GameEvent ev, ActivityLog log)
    {
        var choice = ev.Data.FromJsonDocument<ChooseTemplateEvent>() with { Id = ev.PlayerId };
        game.Handle(choice);
        log.Add(ActivityType.ChoseTemplate, ev.PlayerId, log.NameOf(ev.PlayerId), template: choice.Template);
        return ev;
    }

    private static void AutomatedEvents(Game game)
    {
        if (!game.IsStarted)
        {
            return;
        }

        if (game.Discards.All(a => a.Count == 0) && !game.Players.Any(a => a.IsSeeding))
        {
            game.RevealDiscards();
        }
    }

    /// <summary>The game's activity, written to only after an event applied cleanly, so a rejected event leaves no trace.</summary>
    private sealed class ActivityLog(Game game, DateTime? at)
    {
        public string? NameOf(Guid id) => game.Players.Find(p => p.Id == id)?.Name;

        public void Add(ActivityType type, Guid? playerId, string? name, int? pile = null, Tile? tile = null,
            Tile? swappedOut = null, int? stop = null, string? previousName = null, TileSet? region = null, int? template = null, string? goal = null) =>
            game.Activity.Add(new GameActivity(game.Activity.Count + 1, at, type, playerId, name, pile, tile, swappedOut, stop, previousName, region, template, goal));
    }
}
