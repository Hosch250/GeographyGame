using GeographyGame;
using GeographyGame.Database.Extensions;
using GeographyGame.Games;
using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);

builder.AddServiceDefaults();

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

if (!app.Environment.IsDevelopment())
{
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();
app.UseRouting();
app.UseCors("allowClientOrigins");

app.MapDefaultEndpoints();

app.MapGet("/api/games/{id}", async (Guid id, [FromServices] GameQueries queries) =>
{
    return await queries.GetGameAsync(id);
});

app.MapGet("/api/games/joinable", async ([FromServices] GameQueries queries) =>
{
    return await queries.GetJoinableGamesAsync();
});

app.MapFallbackToFile("/index.html");

app.Run();