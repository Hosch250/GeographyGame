using GeographyGame;
using GeographyGame.Database;
using GeographyGame.Database.Extensions;
using GeographyGame.Games;
using GeographyGame.SignalR;
using Microsoft.AspNetCore.Authentication;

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
builder.Services.AddAccountRateLimits();
builder.Services.AddExceptionHandler<GameExceptionHandler>();

builder.Services.AddDatabase(builder.Configuration);
// replayed games, shared by every request: see GameReviewCache
builder.Services.AddSingleton<GameReviewCache>();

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
app.UseStaticFiles(new StaticFileOptions { OnPrepareResponse = StaticCaching.Apply });
app.UseRouting();
app.UseCors("allowClientOrigins");

app.UseAuthentication();
app.UseAuthorization();
app.UseRateLimiter();
app.MapHub<GameHub>("/gameHub");

app.MapMe();
app.MapGames();
app.MapFeedback();
app.MapAccount();
app.MapTour();
app.MapAchievements();

app.MapFallbackToFile("/index.html", new StaticFileOptions { OnPrepareResponse = StaticCaching.Apply });

app.Run();
