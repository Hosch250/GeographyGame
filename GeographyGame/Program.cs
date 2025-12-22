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
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddHttpContextAccessor();
builder.Services.AddHttpClient();
builder.Services.AddSignalR();

builder.Services.AddCors(options =>
{
    options.AddPolicy(
        name: "allowClientOrigins",
        policy =>
        {
            policy.WithOrigins(builder.Configuration.GetSection("Cors:Origins").Get<string[]>()!);
            policy.WithHeaders("Content-Type", "Authorization", "Content-Length");
            policy.WithMethods("OPTIONS", "GET", "POST", "PUT", "DELETE");
        }
    );
});

builder.Services.AddAuthentication("BasicAuthentication")
    .AddScheme<AuthenticationSchemeOptions, BasicAuthenticationHandler>("BasicAuthentication", options => { });

builder.Services.AddDatabase(builder.Configuration);

builder.Services
    .AddTransient<GameManager>()
    .AddTransient<GameQueries>();

builder.Services.Configure<JsonOptions>(options =>
{
    options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
    options.JsonSerializerOptions.PropertyNameCaseInsensitive = true;
});

var app = builder.Build();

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
app.MapHub<GameHub>("/gameHub");

app.MapGet("/api/me", async ([FromServices] IHttpContextAccessor context) =>
{
    if (!context.HttpContext!.Request.Cookies.ContainsKey("user"))
    {
        var userId = Guid.NewGuid();
        context.HttpContext!.Response.Cookies.Append("user", JsonSerializer.Serialize(new { userId, name = string.Empty }), new CookieOptions
        {
            IsEssential = true,
            Secure = true,
            Expires = DateTime.UtcNow.AddDays(1)
        });

        return Results.Ok(new { userId, name = string.Empty });
    }

    return Results.Ok(JsonSerializer.Deserialize<JsonDocument>(context.HttpContext.Request.Cookies["user"]!));
}).AllowAnonymous();

app.MapGet("/api/games/{id}", async (string id, [FromServices] IHttpContextAccessor context, [FromServices] GameQueries queries) =>
{
    return Results.Ok(await queries.GetGameAsync(id));
});

app.MapGet("/api/games/joinable", async ([FromServices] IHttpContextAccessor context, [FromServices] GameQueries queries) =>
{
    return Results.Ok(await queries.GetJoinableGamesAsync());
});

app.MapPost("/api/games/create/{tileSet:int}", async (TileSet tileSet, [FromServices] IHttpContextAccessor context, [FromServices] GameManager gameManager) =>
{
    var userIdClaim = context.HttpContext!.User.FindFirstValue(ClaimTypes.NameIdentifier);
    var userId = Guid.Parse(userIdClaim!);

    var playerName = GetPlayer(context.HttpContext);
    var game = await gameManager.CreateGameAsync(tileSet, userId, playerName);

    return Results.Ok(new NetworkGame(game, userId, GameEventType.PlayerJoin));
});

app.MapPost("/api/games/{gameId}/act/{eventType:int}", async (string gameId, GameEventType eventType, [FromBody] JsonDocument body, [FromServices] IHttpContextAccessor context, [FromServices] GameManager gameManager, [FromServices] IHubContext<GameHub> gameHub) =>
{
    var userIdClaim = context.HttpContext!.User.FindFirstValue(ClaimTypes.NameIdentifier);
    var userId = Guid.Parse(userIdClaim!);

    var game = await gameManager.HandleEventAsync(gameId.FromTinyUuid(), new GameEvent(userId, eventType, body));

    await gameHub.Clients.All.SendAsync("UpdateGame", game.Id.ToTinyUuid());

    return Results.Ok(new NetworkGame(game, userId, eventType));
});

app.MapFallbackToFile("/index.html");

app.Run();

string GetPlayer(HttpContext context)
{
    var cookieValue = context.Request.Cookies["user"];
    if (cookieValue is null)
    {
        return string.Empty;
    }

    var results = JsonDocument.Parse(cookieValue);
    return results.RootElement.GetProperty("name").GetString()!;
}