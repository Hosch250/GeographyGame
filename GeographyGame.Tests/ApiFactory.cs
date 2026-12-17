using GeographyGame.Database;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using System.Net;
using System.Net.Http.Headers;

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

    /// <summary>
    /// A client that plays as <paramref name="userId"/> (or sends no credential), from an address no other client
    /// has used: the sign-in rate limit counts per address, so tests don't use up each other's tries.
    /// </summary>
    public HttpClient Client(Guid? userId, string? address = null)
    {
        var client = CreateClient();
        if (userId is { } id)
        {
            client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Basic", id.ToString());
        }
        client.DefaultRequestHeaders.Add(ClientIpHeader, address ?? NewAddress());
        return client;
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
