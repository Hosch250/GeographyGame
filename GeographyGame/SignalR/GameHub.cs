using Microsoft.AspNetCore.SignalR;

namespace GeographyGame.SignalR;

/// <summary>
/// Clients join a group per game. The server sends "UpdateGame" to that group after every move;
/// clients then refetch the game over REST.
/// </summary>
public class GameHub : Hub
{
    public async Task JoinGame(string gameId)
    {
        await Groups.AddToGroupAsync(Context.ConnectionId, gameId);
    }

    public async Task LeaveGame(string gameId)
    {
        await Groups.RemoveFromGroupAsync(Context.ConnectionId, gameId);
    }
}
