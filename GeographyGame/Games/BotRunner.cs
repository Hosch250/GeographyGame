using System.Collections.Concurrent;
using System.Threading.Channels;
using GeographyGame.Database;
using GeographyGame.Games;
using GeographyGame.Games.Bots;
using GeographyGame.SignalR;
using Microsoft.AspNetCore.SignalR;

namespace GeographyGame;

/// <summary>
/// Plays the bots' moves. When a game is waiting on a bot, <see cref="Kick"/> queues it; the runner then applies the
/// bot's moves one event at a time through <see cref="GameManager"/>, as a player's would be, with a pause before each
/// so the others can watch, and tells the game's SignalR group after each. It stops when a person is to move.
/// Games are kicked after every move and whenever one is loaded, so a game left on a bot's turn (by a restart, say)
/// picks up again as soon as anyone looks at it.
/// </summary>
public sealed class BotRunner(IServiceScopeFactory scopes, IHubContext<GameHub> hub, ILogger<BotRunner> logger) : BackgroundService
{
    /// <summary>The pause before each bot move, and the shorter one while routes are being dealt.</summary>
    public static TimeSpan MoveDelay { get; set; } = TimeSpan.FromMilliseconds(700);
    public static TimeSpan SeedingDelay { get; set; } = TimeSpan.FromMilliseconds(150);

    private readonly Channel<Guid> queue = Channel.CreateUnbounded<Guid>();
    private readonly ConcurrentDictionary<Guid, byte> running = new();

    /// <summary>Queues the game if a bot is to move.</summary>
    public void Kick(Game game)
    {
        if (BotMoves.IsBotTurn(game))
        {
            queue.Writer.TryWrite(game.Id);
        }
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        await foreach (var gameId in queue.Reader.ReadAllAsync(stoppingToken))
        {
            if (running.TryAdd(gameId, 0))
            {
                _ = Task.Run(() => PlayAsync(gameId, stoppingToken), stoppingToken);
            }
        }
    }

    private async Task PlayAsync(Guid gameId, CancellationToken stoppingToken)
    {
        try
        {
            while (!stoppingToken.IsCancellationRequested)
            {
                using var scope = scopes.CreateScope();
                var manager = scope.ServiceProvider.GetRequiredService<GameManager>();
                var (_, game) = await manager.LoadGameAsync(gameId);
                if (BotMoves.Next(game) is not { } move)
                {
                    break;
                }

                await Task.Delay(game.CurrentPlayer.IsSeeding ? SeedingDelay : MoveDelay, stoppingToken);
                await manager.HandleEventAsync(gameId, move);
                var friendlyId = gameId.ToTinyUuid();
                await hub.Clients.Group(friendlyId).SendAsync("UpdateGame", friendlyId, stoppingToken);
            }
        }
        catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
        {
        }
        catch (Exception e)
        {
            logger.LogError(e, "A bot couldn't move in game {GameId}", gameId.ToTinyUuid());
        }
        finally
        {
            running.TryRemove(gameId, out _);
        }
    }
}
