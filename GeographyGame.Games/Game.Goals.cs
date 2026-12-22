using GeographyGame.Games.Goals;

namespace GeographyGame.Games;

/// <summary>
/// Goal cards (design/guidebook-goal-cards.md): each player is dealt three goals at the start, keeps one before their
/// first draw, and a finished route only wins if it meets the goal kept. Continent decks only.
/// </summary>
public partial class Game
{
    /// <summary>Goal cards are on for this game.</summary>
    public bool GoalsOn { get; private set; }

    internal void Handle(SetGoalsEvent ev)
    {
        if (IsStarted)
        {
            throw new GameRuleException("Game has already started");
        }

        if (Players.Count == 0 || Players[0].Id != ev.Id)
        {
            throw new GameRuleException("Only the host can turn goal cards on or off");
        }

        if (ev.On && !GoalFacts.HasFacts(TileSet))
        {
            throw new GameRuleException("Goal cards are only played on continent decks");
        }

        GoalsOn = ev.On;
    }

    /// <summary>The goals to offer each player, in seat order, as the server deals them for the start event.</summary>
    internal DealtGoal[][]? DealGoals(Random random) =>
        GoalsOn
            ? [.. GoalDeal.Deal(TileSet, Players.Count, random).Select(offer => offer.Select(id => Dealt(GoalCards.For(TileSet, id)!)).ToArray())]
            : null;

    private static DealtGoal Dealt(DeckGoal goal) => new(goal.Id, goal.Card.Knobs[goal.Knob].Label);

    /// <summary>At the start: hands each player their offer from the stored deal.</summary>
    private void DealGoals(DealtGoal[][]? deal)
    {
        if (!GoalsOn)
        {
            if (deal is not null)
            {
                throw new GameRuleException("Goal cards are off in this game");
            }

            return;
        }

        // GameManager always deals before storing the event; a missing deal means the event is corrupt.
        if (deal is null || deal.Length != Players.Count)
        {
            throw new InvalidOperationException("Starting a goal game requires a deal for every player");
        }

        for (var i = 0; i < Players.Count; i++)
        {
            if (deal[i].Any(g => Judge(g) is null))
            {
                throw new InvalidOperationException($"The deal has a goal card this game doesn't know: {string.Join(", ", deal[i].Select(g => $"{g.Id} {g.Knob}"))}");
            }

            Players[i].GoalOffer = deal[i];
        }
    }

    internal void Handle(ChooseGoalEvent ev)
    {
        if (!GoalsOn)
        {
            throw new GameRuleException("Goal cards are off in this game");
        }

        if (!IsStarted)
        {
            throw new GameRuleException("Goals are dealt when the game starts");
        }

        var player = Players.Find(p => p.Id == ev.Id) ?? throw new GameRuleException("You are not in the game");
        if (player.Goal is not null)
        {
            throw new GameRuleException("You have already chosen your goal, and it can't be changed");
        }

        player.Goal = player.GoalOffer?.FirstOrDefault(g => g.Id == ev.Goal)
            ?? throw new GameRuleException("Choose one of the three goals you were dealt");
    }

    private void EnsureGoalChosen(Player player)
    {
        if (GoalsOn && player.Goal is null)
        {
            throw new GameRuleException("Choose your goal before you draw");
        }
    }

    /// <summary>The card and knob of a dealt goal, or null if the catalogue no longer has them.</summary>
    private static (GoalCard Card, int Knob)? Judge(DealtGoal goal) =>
        GoalCards.Find(goal.Id) is { } card && card.KnobIndex(goal.Knob) is var knob && knob >= 0 ? (card, knob) : null;

    /// <summary>The card a dealt goal is, with its knob set.</summary>
    public static DeckGoal? CardOf(TileSet tileSet, DealtGoal goal) =>
        Judge(goal) is var (card, knob) ? new DeckGoal(card, knob, GoalCards.For(tileSet, goal.Id)?.Rate ?? 0) : null;

    /// <summary>The goal the player kept, as a card with its knob set; null with goal cards off or before they choose.</summary>
    public DeckGoal? GoalOf(Player player) => GoalsOn && player.Goal is { } goal ? CardOf(TileSet, goal) : null;

    /// <summary>How far <paramref name="route"/> (the player's own, unless given) is toward the player's goal; null with no goal.</summary>
    public GoalProgress? GoalProgressOf(Player player, IReadOnlyList<Tile?>? route = null) =>
        GoalOf(player)?.Judge(GoalRoute.From(TileSet, route ?? player.Tiles));

    /// <summary>True with goal cards off, or when <paramref name="route"/> meets the goal the player kept.</summary>
    private bool GoalMet(Player player, IReadOnlyList<Tile?> route) => !GoalsOn || GoalProgressOf(player, route)?.Met == true;

    /// <summary>Goal games: the player's route would win but for their goal (the amber "route complete, goal not met" line).</summary>
    public bool RouteCompleteGoalUnmet(Player player) =>
        GoalsOn && !player.IsSeeding && IsWinningRoute(player.Tiles) && !GoalMet(player, player.Tiles);
}
