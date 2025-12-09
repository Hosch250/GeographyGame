using GeographyGame;
using GeographyGame.Database.Extensions;
using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);

builder.AddServiceDefaults();

builder.Services.AddDatabase(builder.Configuration);

builder.Services.AddTransient<GameQueries>();

var app = builder.Build();

app.MapDefaultEndpoints();

app.MapGet("/api/games/joinable", ([FromServices] GameQueries queries) =>
{
    return queries.GetJoinableGames();
});

app.Run();