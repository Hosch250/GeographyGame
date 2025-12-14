using GeographyGame;
using GeographyGame.Database;
using GeographyGame.Database.Extensions;
using GeographyGame.Games;
using Microsoft.AspNetCore.Mvc;
using System.Text.Json;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddHttpContextAccessor();
builder.Services.AddHttpClient();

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

builder.Services.AddDatabase(builder.Configuration);

builder.Services
    .AddTransient<GameManager>()
    .AddTransient<GameQueries>();

var app = builder.Build();

app.Use((context, next) =>
{
    if (!context.Request.Cookies.ContainsKey("userId"))
    {
        var userId = Guid.NewGuid().ToString();
        foreach (var corsOrigins in builder.Configuration.GetSection("Cors:Origins").Get<string[]>()!)
        {
            context.Response.Cookies.Append("userId", JsonSerializer.Serialize(new { userId, name = string.Empty }), new CookieOptions
            {
                IsEssential = true,
                Secure = true,
                Expires = DateTime.UtcNow.AddDays(1)
            });
        }
    }

    return next(context);
});

if (!app.Environment.IsDevelopment())
{
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();
app.UseRouting();
app.UseCors("allowClientOrigins");

app.MapGet("/api/me", async ([FromServices] IHttpContextAccessor context) =>
{
    if (!context.HttpContext!.Request.Cookies.ContainsKey("userId"))
    {
        return Results.Unauthorized();
    }

    return Results.Ok(JsonSerializer.Deserialize<JsonDocument>(context.HttpContext.Request.Cookies["userId"]!));
});

app.MapGet("/api/games/{id}", async (string id, [FromServices] IHttpContextAccessor context, [FromServices] GameQueries queries) =>
{
    if (!context.HttpContext!.Request.Cookies.ContainsKey("userId"))
    {
        return Results.Unauthorized();
    }

    return Results.Ok(await queries.GetGameAsync(id));
});

app.MapGet("/api/games/joinable", async ([FromServices] IHttpContextAccessor context, [FromServices] GameQueries queries) =>
{
    if (!context.HttpContext!.Request.Cookies.ContainsKey("userId"))
    {
        return Results.Unauthorized();
    }

    return Results.Ok(await queries.GetJoinableGamesAsync());
});

app.MapPost("/api/games/create/{tileSet:int}", async (TileSet tileSet, [FromServices] IHttpContextAccessor context, [FromServices] GameManager gameManager) =>
{
    if (!context.HttpContext!.Request.Cookies.ContainsKey("userId"))
    {
        return Results.Unauthorized();
    }

    var (playerId, playerName) = GetPlayer(context.HttpContext);
    var game = await gameManager.CreateGameAsync(tileSet, playerId, playerName);

    return Results.Ok(new NetworkGame(game, playerId));
});

app.MapPost("/api/games/{gameId}/act/{eventType:int}", async (string gameId, GameEventType eventType, [FromBody] JsonDocument body, [FromServices] IHttpContextAccessor context, [FromServices] GameManager gameManager) =>
{
    if (!context.HttpContext!.Request.Cookies.ContainsKey("userId"))
    {
        return Results.Unauthorized();
    }

    var (playerId, _) = GetPlayer(context.HttpContext);
    var game = await gameManager.HandleEventAsync(gameId.FromTinyUuid(), new GameEvent(playerId, eventType, body));

    return Results.Ok(new NetworkGame(game, playerId));
});

app.MapFallbackToFile("/index.html");

app.Run();

(Guid playerId, string playerName) GetPlayer(HttpContext context)
{
    var cookieValue = context.Request.Cookies["userId"];
    var results = JsonDocument.Parse(cookieValue!);
    return (results.RootElement.GetProperty("userId").GetGuid(), results.RootElement.GetProperty("name").GetString()!);
}