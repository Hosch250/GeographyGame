using Microsoft.AspNetCore.SignalR;

namespace GeographyGame.SignalR;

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

    public async Task UpdateGame(string gameId)
    {
        await Clients.Group(gameId).SendAsync("UpdateGame");
    }
}