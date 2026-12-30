using System.Net;
using GeographyGame.Database;
using Microsoft.AspNetCore.TestHost;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;

namespace GeographyGame.Tests;

/// <summary>
/// The pages that show no game data work while the database can't be reached, for a returning player too.
/// </summary>
public class DatabaseDownTests(ApiFactory api) : IClassFixture<ApiFactory>
{
    /// <summary>A returning player's browser, on a server whose database doesn't answer.</summary>
    private HttpClient ReturningPlayer()
    {
        var server = api.WithWebHostBuilder(builder => builder.ConfigureTestServices(services =>
        {
            services.RemoveAll<IDbContextOptionsConfiguration<SqlContext>>();
            services.RemoveAll<DbContextOptions<SqlContext>>();
            services.RemoveAll<ISqlContext>();
            services.RemoveAll<SqlContext>();
            services.AddDbContext<ISqlContext, SqlContext>(options =>
                options.UseSqlServer("Server=tcp:127.0.0.1,1;Database=None;User Id=none;Password=none;Connect Timeout=1"));
        }));
        var client = server.CreateDefaultClient(ApiFactory.BaseAddress);
        client.DefaultRequestHeaders.Add("Cookie", $"{Sessions.CookieName}=a-token");
        return client;
    }

    [Theory]
    [InlineData("/")]
    [InlineData("/guide")]
    [InlineData("/deck/spain")]
    [InlineData("/robots.txt")]
    public async Task Pages_without_game_data_do_not_need_the_database(string path)
    {
        var response = await ReturningPlayer().GetAsync(path, TestContext.Current.CancellationToken);

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task The_api_looks_the_session_up()
    {
        var response = await ReturningPlayer().GetAsync("/api/me", TestContext.Current.CancellationToken);

        Assert.Equal(HttpStatusCode.InternalServerError, response.StatusCode);
    }
}
