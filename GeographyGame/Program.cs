using GeographyGame;
using GeographyGame.Database.Extensions;
using GeographyGame.Games;
using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);

builder.AddServiceDefaults();

builder.Services.AddDatabase(builder.Configuration);

builder.Services
    .AddTransient<GameManager>()
    .AddTransient<GameQueries>();

var app = builder.Build();

app.MapDefaultEndpoints();

app.MapGet("/api/games/{id}", async (Guid id, [FromServices] GameQueries queries) =>
{
    return await queries.GetGameAsync(id);
});

app.MapGet("/api/games/joinable", async ([FromServices] GameQueries queries) =>
{
    return await queries.GetJoinableGamesAsync();
});

app.Run();