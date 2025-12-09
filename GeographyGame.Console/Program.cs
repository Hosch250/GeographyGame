using GeographyGame.Games;
using System.Text;
using System.Text.Json;

var game = new Game();
game.HandleEvent(new GameEvent(GameEventType.CreateGame, JsonDocument.Parse(JsonSerializer.Serialize(new CreateGameEvent(Deck.NorthAmerica)))));

// step one: players are joining the game
var playerNames = new[]
{
    "Meg", "Joe", "Kim"
};
for (var i = 0; i < 3; i++)
{
    var data = new PlayerJoinEvent(playerNames[i]);
    game.HandleEvent(new GameEvent(GameEventType.PlayerJoin, JsonDocument.Parse(JsonSerializer.Serialize(data))));
}

// step two: players are seeding their decks
while (game.CurrentPlayer.IsSeeding)
{
    var currentPlayer = game.CurrentPlayer;
    Console.WriteLine($"{currentPlayer.Name} is playing");

    var drawData = new DrawTileEvent(DrawFromEnum.Deck);
    game.HandleEvent(new GameEvent(GameEventType.DrawTile, JsonDocument.Parse(JsonSerializer.Serialize(drawData))));

    Console.WriteLine($"{currentPlayer.Name} draws {currentPlayer.TileInHand!.Name}");
    Console.WriteLine("Current deck: {0}", FormatPlayerDeck(currentPlayer.Tiles));
    Console.Write("Which tile do you wish to place your card in? ");
    var input = Console.ReadLine();

    var index = int.Parse(input!);

    var playData = new PlayTileEvent(index);
    game.HandleEvent(new GameEvent(GameEventType.PlayTile, JsonDocument.Parse(JsonSerializer.Serialize(playData))));

    Console.WriteLine();
}

// step three: playing the actual game
while (game.WinningPlayer == null)
{
    var currentPlayer = game.CurrentPlayer;
    Console.WriteLine($"{currentPlayer.Name} is playing");
    Console.WriteLine("Current deck: {0}", FormatPlayerDeck(currentPlayer.Tiles));

    var input = "N";
    if (game.LastDiscard is not null)
    {
        Console.Write($"The last discard was {game.LastDiscard?.ISO ?? ""}--do you wish to draw it? ");
        input = Console.ReadLine();
    }

    var drawData = new DrawTileEvent(input!.ToUpper() == "Y" ? DrawFromEnum.Discard : DrawFromEnum.Deck);
    game.HandleEvent(new GameEvent(GameEventType.DrawTile, JsonDocument.Parse(JsonSerializer.Serialize(drawData))));

    Console.WriteLine($"{currentPlayer.Name} draws {currentPlayer.TileInHand!.Name} ({currentPlayer.TileInHand!.ISO})");
    Console.Write("Which tile do you wish to place your card in? ");
    input = Console.ReadLine();

    var index = int.Parse(input!);

    if (index != -1)
    {
        var playData = new PlayTileEvent(index);
        game.HandleEvent(new GameEvent(GameEventType.PlayTile, JsonDocument.Parse(JsonSerializer.Serialize(playData))));
    }

    Console.WriteLine($"Discarding {currentPlayer.TileInHand.ISO}");

    game.HandleEvent(new GameEvent(GameEventType.DiscardTile));

    Console.WriteLine("Resulting deck: {0}", FormatPlayerDeck(currentPlayer.Tiles));
    Console.WriteLine();
}

var winningPlayer = game.WinningPlayer;
Console.WriteLine($"{winningPlayer.Name} won with deck:\n{FormatPlayerDeck(winningPlayer.Tiles)}");

static string FormatPlayerDeck(Tile?[] tiles)
{
    var sb = new StringBuilder();
    for (int i = 0; i < tiles.Length; i++)
    {
        Tile? tile = tiles[i];
        if (i > 0)
        {
            var previousTile = tiles[i - 1];
            sb.Append(previousTile is null || !previousTile.BordersISOs.Contains(tile?.ISO) ? " | " : " - ");
        }

        sb.Append(tile?.ISO ?? "");
    }

    return sb.ToString();
}