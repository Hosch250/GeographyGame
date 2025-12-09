using GeographyGame.Console;
using GeographyGame.Database.Extensions;
using GeographyGame.Games;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using System.Text;

var config = new ConfigurationBuilder()
    .AddJsonFile("appsettings.json")
    .Build();

var services = new ServiceCollection();
var sp = services.AddDatabase(config)
    .AddTransient<GameManager>()
    .BuildServiceProvider();

var gameManager = sp.GetRequiredService<GameManager>();

Guid[] playerIds = [ Guid.NewGuid(), Guid.NewGuid(), Guid.NewGuid() ];

var game = await gameManager.CreateGameAsync(playerIds[0], TileSet.NorthAmerica);

// step 1: players are joining the game
string[] playerNames = [ "Meg", "Joe", "Kim" ];
for (var i = 0; i < 3; i++)
{
    var data = new PlayerJoinEvent(playerIds[i], playerNames[i]);
    game = await gameManager.HandleEventAsync(game.Id, new GameEvent(playerIds[i], GameEventType.PlayerJoin, data.ToJsonDocument()));
}

// step 2: players are seeding their decks
while (game.CurrentPlayer.IsSeeding)
{
    Console.WriteLine($"{game.CurrentPlayer.Name} is playing");

    var drawData = new DrawTileEvent(DrawFromEnum.Deck);
    game = await gameManager.HandleEventAsync(game.Id, new GameEvent(game.CurrentPlayer.Id, GameEventType.DrawTile, drawData.ToJsonDocument()));

    Console.WriteLine($"{game.CurrentPlayer.Name} draws {game.CurrentPlayer.TileInHand!.Name}");
    Console.WriteLine("Current deck: {0}", FormatPlayerDeck(game.CurrentPlayer.Tiles));
    Console.Write("Which tile do you wish to place your card in? ");
    var input = Console.ReadLine();

    var index = int.Parse(input!);

    var playData = new PlayTileEvent(index);
    game = await gameManager.HandleEventAsync(game.Id, new GameEvent(game.CurrentPlayer.Id, GameEventType.PlayTile, playData.ToJsonDocument()));

    Console.WriteLine();
}

// step 3: seed the initial discard piles
game = await gameManager.HandleEventAsync(game.Id, new GameEvent(playerIds[0], GameEventType.RevealDiscards, new RevealDiscardsEvent().ToJsonDocument()));

// step 4: playing the actual game
while (game.WinningPlayer == null)
{
    Console.WriteLine($"{game.CurrentPlayer.Name} is playing");
    Console.WriteLine("Current deck: {0}", FormatPlayerDeck(game.CurrentPlayer.Tiles));

    Console.Write($"The top discards are (1): {game.LastDiscards[0]!.ISO}, (2): {game.LastDiscards[1]!.ISO}, and (3): {game.LastDiscards[2]!.ISO}. Choose the respective number, or 0 to draw from the deck: ");
    var input = Console.ReadLine();

    var drawData = new DrawTileEvent(Enum.Parse<DrawFromEnum>(input!));
    game = await gameManager.HandleEventAsync(game.Id, new GameEvent(game.CurrentPlayer.Id, GameEventType.DrawTile, drawData.ToJsonDocument()));

    Console.WriteLine($"{game.CurrentPlayer.Name} draws {game.CurrentPlayer.TileInHand!.Name} ({game.CurrentPlayer.TileInHand!.ISO})");
    Console.Write("Which tile do you wish to place your card in? ");
    input = Console.ReadLine();

    var index = int.Parse(input!);

    if (index != -1)
    {
        var playData = new PlayTileEvent(index);
        game = await gameManager.HandleEventAsync(game.Id, new GameEvent(game.CurrentPlayer.Id, GameEventType.PlayTile, playData.ToJsonDocument()));
    }

    Console.WriteLine("Resulting deck: {0}", FormatPlayerDeck(game.CurrentPlayer.Tiles));
    Console.Write($"Choose a discard pile to discard {game.CurrentPlayer.TileInHand!.ISO} to: ");
    input = Console.ReadLine();

    game = await gameManager.HandleEventAsync(game.Id, new GameEvent(game.CurrentPlayer.Id, GameEventType.DiscardTile, new DiscardTileEvent(Enum.Parse<DiscardToEnum>(input!)).ToJsonDocument()));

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