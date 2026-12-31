using GeographyGame;
using GeographyGame.Database;
using GeographyGame.Database.Extensions;
using GeographyGame.Games;
using GeographyGame.SignalR;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.HttpOverrides;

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
            policy.WithHeaders("Content-Type", "Content-Length", "X-Requested-With", "X-SignalR-User-Agent", FeedbackEndpoints.ReviewKeyHeader);
            policy.WithMethods("OPTIONS", "GET", "POST", "PUT", "DELETE");
            policy.AllowCredentials();
        }
    );
});

// a browser signs in with its session cookie: see Sessions
builder.Services.AddAuthentication(Sessions.Scheme)
    .AddScheme<AuthenticationSchemeOptions, SessionAuthenticationHandler>(Sessions.Scheme, options => { });
builder.Services.AddAuthorization();

// Azure Container Apps' ingress is the only way in. It passes on the client's address and scheme in X-Forwarded-For
// and X-Forwarded-Proto, so the rate limits count real clients, not the proxy. Its addresses aren't fixed, so no proxy
// is listed as known; taking only the last hop means a client's own X-Forwarded-For is ignored, as the ingress adds the
// real address after it.
builder.Services.Configure<ForwardedHeadersOptions>(options =>
{
    options.ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto;
    options.KnownIPNetworks.Clear();
    options.KnownProxies.Clear();
    options.ForwardLimit = 1;
});

builder.Services.AddProblemDetails();
builder.Services.AddRateLimits();
builder.Services.AddExceptionHandler<GameExceptionHandler>();

builder.Services.AddDatabase(builder.Configuration);
// replayed games, shared by every request: see GameReviewCache
builder.Services.AddSingleton<GameReviewCache>();

builder.Services
    .AddScoped<GameManager>()
    .AddScoped<GameQueries>();
// plays the bots' moves in the background: see BotRunner
builder.Services.AddSingleton<BotRunner>();
builder.Services.AddHostedService(sp => sp.GetRequiredService<BotRunner>());
// the public pages' deck list and guidebook text: see SitePages
builder.Services.AddSitePages();

var app = builder.Build();

app.UseForwardedHeaders();
app.UseSecurityHeaders();
app.UseExceptionHandler();

if (app.Environment.IsDevelopment())
{
    // the proxy between VS Code and the browser, for breakpoints in the client's .csxm and .cs files
    // it is marked obsolete because VS Code debugs Blazor without it, but the Fibra extension still connects through it
#pragma warning disable ASPDEPR011
    app.UseWebAssemblyDebugging();
#pragma warning restore ASPDEPR011
}
else
{
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticCaching();
app.UseRouting();
app.UseCors("allowClientOrigins");

app.UseAuthentication();
app.UseAuthorization();
app.UseRateLimiter();
app.MapHub<GameHub>("/gameHub");

// the client's files, compressed when the app is published
app.MapStaticAssets();

app.MapMe();
app.MapGames();
app.MapFeedback();
app.MapAccount();
app.MapTour();
app.MapAchievements();
app.MapDecks();
app.MapFriends();

// the client's page for every other path, with link previews and the text search engines read: see SitePages
app.MapSitePages();

app.Run();
