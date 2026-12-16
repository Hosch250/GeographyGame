namespace GeographyGame.Games.Tests;

/// <summary>
/// Drives a game through <see cref="GameManager.Apply"/> exactly as the server does (events round-trip through JSON),
/// and keeps the events as they would be stored so the game can be replayed.
/// </summary>
internal sealed class GameDriver
{
    public Game Game { get; }
    public Guid[] PlayerIds { get; }
    public List<GameEvent> Stored { get; } = [];

    public GameDriver(int playerCount, List<Tile> deck, TileSet tileSet = TileSet.NorthAmerica)
    {
        Game = new Game(Guid.NewGuid());
        PlayerIds = Enumerable.Range(0, playerCount).Select(_ => Guid.NewGuid()).ToArray();

        Record(PlayerIds[0], GameEventType.CreateGame, new CreateGameEvent(tileSet, deck));
        foreach (var id in PlayerIds)
        {
            Record(id, GameEventType.PlayerJoin, new PlayerJoinEvent(id, string.Empty));
        }
    }

    public void Act(int playerIndex, GameEventType type, object data) => Record(PlayerIds[playerIndex], type, data);

    public void ActAsCurrent(GameEventType type, object data) => Act(Game.CurrentPlayerIndex, type, data);

    public void Start() => Act(0, GameEventType.StartGame, new StartGameEvent());

    /// <summary>
    /// Every player draws from the deck and fills their next empty slot, in turn order, until no one is seeding
    /// or someone completes a winning hand (which ends the game immediately).
    /// </summary>
    public void SeedAll()
    {
        while (Game.Players.Any(p => p.IsSeeding) && Game.WinningPlayer is null)
        {
            var slot = Array.IndexOf(Game.CurrentPlayer.Tiles, null);
            ActAsCurrent(GameEventType.DrawTile, new DrawTileEvent(DrawFromEnum.Deck));
            ActAsCurrent(GameEventType.PlayTile, new PlayTileEvent(slot));
        }
    }

    public Game Replay()
    {
        var game = new Game(Game.Id);
        foreach (var ev in Stored)
        {
            GameManager.Apply(game, ev, isReplay: true);
        }

        return game;
    }

    private void Record(Guid playerId, GameEventType type, object data) =>
        Stored.Add(GameManager.Apply(Game, new GameEvent(playerId, type, data.ToJsonDocument()), isReplay: false));

    public static Tile Filler(string iso) => new(iso, iso, 1, []);

    public static List<Tile> Fillers(string prefix, int count) =>
        Enumerable.Range(0, count).Select(i => Filler($"{prefix}{i}")).ToList();

    /// <summary>Ten tiles where each borders the next: a winning hand when placed in order.</summary>
    public static List<Tile> Chain(string prefix) =>
        Enumerable.Range(0, Game.HandSize)
            .Select(i => new Tile(
                $"{prefix}{i}",
                $"{prefix}{i}",
                1,
                new[] { i - 1, i + 1 }.Where(n => n >= 0 && n < Game.HandSize).Select(n => $"{prefix}{n}").ToArray()))
            .ToList();

    /// <summary>A comparable picture of everything replay must reproduce.</summary>
    public static string Snapshot(Game game) => string.Join(" | ",
    [
        $"deck:{string.Join(",", game.Deck.Select(t => t.ISO))}",
        $"discards:{string.Join("/", game.Discards.Select(d => string.Join(",", d.Select(t => t.ISO))))}",
        $"current:{game.CurrentPlayerIndex}",
        .. game.Players.Select(p => $"{p.Name}:{string.Join(",", p.Tiles.Select(t => t?.ISO ?? "-"))}+{p.TileInHand?.ISO ?? "-"}")
    ]);
}
