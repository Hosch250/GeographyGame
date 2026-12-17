using GeographyGame;
using GeographyGame.Database;
using GeographyGame.Database.Extensions;
using GeographyGame.Games;
using GeographyGame.SignalR;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using System.Security.Claims;
using System.Text.Json;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddSignalR();

builder.Services.AddCors(options =>
{
    options.AddPolicy(
        name: "allowClientOrigins",
        policy =>
        {
            policy.WithOrigins(builder.Configuration.GetSection("Cors:Origins").Get<string[]>() ?? []);
            // X-Requested-With and X-SignalR-User-Agent are sent by the SignalR client during negotiation
            // X-Review-Key carries the feedback review key (FeedbackEndpoints)
            policy.WithHeaders("Content-Type", "Authorization", "Content-Length", "X-Requested-With", "X-SignalR-User-Agent", FeedbackEndpoints.ReviewKeyHeader);
            policy.WithMethods("OPTIONS", "GET", "POST", "PUT", "DELETE");
            policy.AllowCredentials();
        }
    );
});

builder.Services.AddAuthentication("BasicAuthentication")
    .AddScheme<AuthenticationSchemeOptions, BasicAuthenticationHandler>("BasicAuthentication", options => { });
builder.Services.AddAuthorization();

builder.Services.AddProblemDetails();
builder.Services.AddExceptionHandler<GameExceptionHandler>();

builder.Services.AddDatabase(builder.Configuration);

builder.Services
    .AddScoped<GameManager>()
    .AddScoped<GameQueries>();

var app = builder.Build();

app.UseExceptionHandler();

if (!app.Environment.IsDevelopment())
{
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();
app.UseRouting();
app.UseCors("allowClientOrigins");

app.UseAuthentication();
app.UseAuthorization();
app.MapHub<GameHub>("/gameHub");

app.MapGet("/api/me", (HttpContext context) =>
{
    if (!context.Request.Cookies.ContainsKey("user"))
    {
        var userId = Guid.NewGuid();
        context.Response.Cookies.Append("user", JsonSerializer.Serialize(new { userId, name = string.Empty }), new CookieOptions
        {
            IsEssential = true,
            Secure = true,
            Expires = DateTime.UtcNow.AddDays(1)
        });

        return Results.Ok(new { userId, name = string.Empty });
    }

    return Results.Ok(JsonSerializer.Deserialize<JsonDocument>(context.Request.Cookies["user"]!));
}).AllowAnonymous();

var games = app.MapGroup("/api/games").RequireAuthorization();

games.MapGet("/{id}", async (string id, ClaimsPrincipal user, [FromServices] GameQueries queries) =>
{
    return Results.Ok(await queries.GetGameAsync(ParseGameId(id), GetUserId(user)));
});

games.MapGet("/joinable", async ([FromServices] GameQueries queries) =>
{
    return Results.Ok(await queries.GetJoinableGamesAsync());
});

games.MapPost("/create/{tileSet:int}", async (TileSet tileSet, HttpContext context, [FromServices] GameManager gameManager) =>
{
    if (!Enum.IsDefined(tileSet))
    {
        throw new GameRuleException($"Unknown tile set '{(int)tileSet}'");
    }

    var userId = GetUserId(context.User);
    var game = await gameManager.CreateGameAsync(tileSet, userId, GetPlayerName(context));

    return Results.Ok(new NetworkGame(game, userId));
});

games.MapPost("/{gameId}/act/{eventType:int}", async (string gameId, GameEventType eventType, [FromBody] JsonDocument body, ClaimsPrincipal user, [FromServices] GameManager gameManager, [FromServices] IHubContext<GameHub> gameHub) =>
{
    if (!Enum.IsDefined(eventType))
    {
        throw new GameRuleException($"Unknown event type '{(int)eventType}'");
    }

    var userId = GetUserId(user);
    var game = await gameManager.HandleEventAsync(ParseGameId(gameId), new GameEvent(userId, eventType, body));

    var friendlyId = game.Id.ToTinyUuid();
    await gameHub.Clients.Group(friendlyId).SendAsync("UpdateGame", friendlyId);

    return Results.Ok(new NetworkGame(game, userId));
});

app.MapFeedback();

app.MapFallbackToFile("/index.html");

app.Run();

// only called from endpoints that require authorization, so the claim is always present
static Guid GetUserId(ClaimsPrincipal user) => Guid.Parse(user.FindFirstValue(ClaimTypes.NameIdentifier)!);

static Guid ParseGameId(string gameId) =>
    gameId.TryFromTinyUuid(out var id) ? id : throw new GameNotFoundException(gameId);

static string GetPlayerName(HttpContext context)
{
    var cookieValue = context.Request.Cookies["user"];
    if (cookieValue is null)
    {
        return string.Empty;
    }

    try
    {
        using var results = JsonDocument.Parse(cookieValue);
        return results.RootElement.TryGetProperty("name", out var name) && name.ValueKind == JsonValueKind.String
            ? name.GetString()!
            : string.Empty;
    }
    catch (JsonException)
    {
        return string.Empty;
    }
}
