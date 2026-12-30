using Microsoft.AspNetCore.SignalR.Client;
using Microsoft.Extensions.DependencyInjection;

namespace GeographyGame.Client.Play.Hooks;

public static class LiveGameHook {
  /// <summary>Calls <paramref name="refresh"/> whenever the server says the game changed, and after a lost connection comes back.</summary>
  public static void UseLiveGame(string gameId, Func<Task> refresh) {
    // the connection stays open while refresh changes, as it does once the player is known
    var onUpdate = UseEffectEvent(refresh);
    UseEffect(async cancel => {
      await using var connection = Connect();
      connection.On<string>("UpdateGame", _ => onUpdate());
      connection.Reconnected += async _ => {
        await connection.SendAsync("JoinGame", gameId, cancel);
        await onUpdate();
      };
      try {
        await connection.StartAsync(cancel);
        await connection.SendAsync("JoinGame", gameId, cancel);
        await Task.Delay(Timeout.Infinite, cancel);
      } catch (Exception error) when (!cancel.IsCancellationRequested) {
        Console.Error.WriteLine($"Live updates unavailable: {error.Message}");
      }
    }, [gameId]);
  }

  // publishing trims away what reading JSON by reflection would need
  private static HubConnection Connect() => new HubConnectionBuilder()
    .WithUrl($"{Window.Location.Origin}/gameHub")
    .WithAutomaticReconnect()
    .AddJsonProtocol(json => json.PayloadSerializerOptions.TypeInfoResolver = PlayJson.Default)
    .Build();
}
