using System.Net;
using System.Text.Json.Nodes;

namespace GeographyGame.Tests;

/// <summary>
/// Files the client serves as they are, generated from the server's own answers so they can't drift from it. Run with
/// UPDATE_STATIC_FILES=1 to write them again after the tree changes.
/// </summary>
public class StaticFileTests(ApiFactory api) : IClassFixture<ApiFactory>
{
    private static CancellationToken Ct => TestContext.Current.CancellationToken;

    /// <summary>
    /// public/tour-tree.json: both Grand Tour trees as /api/tour gives them to a player with no games, so the home page
    /// can draw the tree before the server answers (and without a session). Stamps and visas come from the API after.
    /// </summary>
    [Fact]
    public async Task The_static_tour_tree_is_a_new_players_tour()
    {
        var response = await api.Client(Guid.NewGuid()).GetAsync("/api/tour", Ct);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        var live = JsonNode.Parse(await response.Content.ReadAsStringAsync(Ct))!;

        var file = RepoPaths.Client("public", "tour-tree.json");
        if (Environment.GetEnvironmentVariable("UPDATE_STATIC_FILES") == "1")
        {
            await File.WriteAllTextAsync(file, live.ToJsonString() + "\r\n", Ct);
        }

        Assert.True(File.Exists(file), $"{file} is missing: run the tests with UPDATE_STATIC_FILES=1");
        var saved = JsonNode.Parse(await File.ReadAllTextAsync(file, Ct));
        Assert.True(JsonNode.DeepEquals(live, saved), "public/tour-tree.json is out of date: run the tests with UPDATE_STATIC_FILES=1");
    }
}

/// <summary>Paths in the repository, found from the test's build folder.</summary>
public static class RepoPaths
{
    public static readonly string Root = FindRoot();

    public static string Client(params string[] parts) => Path.Combine([Root, "GeographyGame", "client", .. parts]);

    private static string FindRoot()
    {
        for (var dir = new DirectoryInfo(AppContext.BaseDirectory); dir is not null; dir = dir.Parent)
        {
            if (File.Exists(Path.Combine(dir.FullName, "GeographyGame.slnx")))
            {
                return dir.FullName;
            }
        }
        throw new InvalidOperationException("The repository root (GeographyGame.slnx) wasn't found above the test folder");
    }
}
