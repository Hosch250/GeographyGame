using GeographyGame.Database;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.Mvc.Testing.Handlers;
using Microsoft.AspNetCore.TestHost;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using System.Net;

namespace GeographyGame.Tests;

/// <summary>
/// The whole API in memory, with an in-memory database in place of SQL Server. Each factory has its own database.
/// </summary>
public sealed class ApiFactory : WebApplicationFactory<Program>
{
    /// <summary>The test server has no client address; requests that send this header come from the address in it.</summary>
    public const string ClientIpHeader = "X-Test-Client-Ip";

    private readonly string databaseName = $"GeographyGame-{Guid.NewGuid()}";
    private int nextAddress;

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.UseEnvironment("Testing");
        builder.UseSetting("Logging:LogLevel:Default", "Warning");
        builder.UseSetting("Logging:LogLevel:Microsoft.EntityFrameworkCore", "Warning");
        builder.ConfigureTestServices(services =>
        {
            services.RemoveAll<IDbContextOptionsConfiguration<SqlContext>>();
            services.RemoveAll<DbContextOptions<SqlContext>>();
            services.RemoveAll<ISqlContext>();
            services.RemoveAll<SqlContext>();
            services.AddDbContext<ISqlContext, SqlContext>(options =>
                // the in-memory store has no rowversion to fill in for Game.Version, so it mustn't insist on one
                options.UseInMemoryDatabase(databaseName, inMemory => inMemory.EnableNullChecks(false)));

            services.AddTransient<IStartupFilter, ClientIpStartupFilter>();
        });
    }

    /// <summary>The address test clients call: HTTPS, as the session cookie is only sent over it.</summary>
    public static readonly Uri BaseAddress = new("https://localhost");

    /// <summary>
    /// A client that plays as <paramref name="userId"/> (or has no session), from an address no other client has
    /// used: the sign-in rate limit counts per address, so tests don't use up each other's tries. It keeps the cookies
    /// the API sets, as a browser would, so signing up or logging in switches its session.
    /// </summary>
    public HttpClient Client(Guid? userId, string? address = null) => ClientWithCookies(userId, address).Client;

    /// <summary><see cref="Client"/>, with the cookies it holds, to look at its session token.</summary>
    public (HttpClient Client, CookieContainer Cookies) ClientWithCookies(Guid? userId, string? address = null)
    {
        var cookies = new CookieContainer();
        if (userId is { } id)
        {
            cookies.Add(BaseAddress, new Cookie(Sessions.CookieName, StartSession(id)) { Secure = true, HttpOnly = true });
        }
        var client = CreateDefaultClient(BaseAddress, new CookieContainerHandler(cookies));
        client.DefaultRequestHeaders.Add(ClientIpHeader, address ?? NewAddress());
        return (client, cookies);
    }

    /// <summary>The session token in <paramref name="cookies"/>, or null.</summary>
    public static string? SessionToken(CookieContainer cookies) => cookies.GetCookies(BaseAddress)[Sessions.CookieName]?.Value;

    /// <summary>A client that keeps no cookies, so a test can read the Set-Cookie headers the API sends.</summary>
    public HttpClient RawClient(string? address = null)
    {
        var client = CreateClient(new WebApplicationFactoryClientOptions { BaseAddress = BaseAddress, HandleCookies = false });
        client.DefaultRequestHeaders.Add(ClientIpHeader, address ?? NewAddress());
        return client;
    }

    /// <summary>A session for <paramref name="userId"/>, as signing in would make: its token.</summary>
    public string StartSession(Guid userId)
    {
        var token = Convert.ToHexString(System.Security.Cryptography.RandomNumberGenerator.GetBytes(32));
        WithDatabase(async db =>
        {
            var now = DateTime.UtcNow;
            db.Sessions.Add(new GeographyGame.Database.Models.Session { TokenHash = Sessions.Hash(token), UserId = userId, CreatedOn = now, ExpiresOn = now + Sessions.Lifetime });
            await db.SaveChangesAsync();
        }).GetAwaiter().GetResult();
        return token;
    }

    public string NewAddress()
    {
        var n = Interlocked.Increment(ref nextAddress);
        return $"10.{(n >> 16) & 255}.{(n >> 8) & 255}.{n & 255}";
    }

    /// <summary>Runs <paramref name="work"/> against the test database.</summary>
    public async Task<T> WithDatabase<T>(Func<ISqlContext, Task<T>> work)
    {
        using var scope = Services.CreateScope();
        return await work(scope.ServiceProvider.GetRequiredService<ISqlContext>());
    }

    public Task WithDatabase(Func<ISqlContext, Task> work) =>
        WithDatabase(async db =>
        {
            await work(db);
            return true;
        });

    private sealed class ClientIpStartupFilter : IStartupFilter
    {
        public Action<IApplicationBuilder> Configure(Action<IApplicationBuilder> next) => app =>
        {
            app.Use((context, nextMiddleware) =>
            {
                if (IPAddress.TryParse(context.Request.Headers[ClientIpHeader].ToString(), out var address))
                {
                    context.Connection.RemoteIpAddress = address;
                }
                return nextMiddleware(context);
            });
            next(app);
        };
    }
}
