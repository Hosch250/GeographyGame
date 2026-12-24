using System.Collections.Concurrent;
using System.Diagnostics;
using GeographyGame.Bots;
using GeographyGame.Games;
using GeographyGame.Games.Bots;
using GeographyGame.Games.Decks;

// Basic bot vs counting bot. Seats alternate between games so neither kind always sits first.
//
//   dotnet run -c Release -- [--family continent|destination|route|all] [--decks Europe,Rome,...] [--games 200]
//                            [--players 2,4] [--sample 0] [--mirror] [--goals] [--counting-only] [--csv games.csv]
//
// --games is games per deck per player count. --sample N plays N randomly chosen decks of each family (0: all).
// --mirror also plays basic vs basic, to show how much the first seat is worth on its own.
// --goals turns goal cards on (continent decks only), to see how much longer games run.

var opts = args.Select((a, i) => (a, i)).Where(p => p.a.StartsWith("--")).ToDictionary(
    p => p.a[2..],
    p => p.i + 1 < args.Length && !args[p.i + 1].StartsWith("--") ? args[p.i + 1] : "true");
string Opt(string key, string fallback) => opts.TryGetValue(key, out var v) ? v : fallback;

if (opts.ContainsKey("trace"))
{
    GeographyGame.Bots.Trace.On = true;
    var r = Match.Play(Enum.Parse<TileSet>(Opt("trace", "Camino")), [BotKind.Basic, BotKind.Counting], new Random(1));
    Console.WriteLine(r);
    return;
}

var games = int.Parse(Opt("games", "200"));
var playerCounts = Opt("players", "2,4").Split(',').Select(int.Parse).ToArray();
var family = Opt("family", "all");
var sample = int.Parse(Opt("sample", "0"));
var mirror = opts.ContainsKey("mirror");
var rng = new Random(int.Parse(Opt("seed", "7")));

TileSet[] continents = [TileSet.NorthAmerica, TileSet.SouthAmerica, TileSet.Europe, TileSet.Africa, TileSet.Asia, TileSet.Oceania];
var families = new Dictionary<string, TileSet[]>
{
    ["continent"] = continents,
    ["destination"] = [.. DestinationDecks.All.Select(d => d.TileSet)],
    ["route"] = [.. RouteDecks.All.Select(d => d.TileSet)],
    ["empire"] = [.. EmpireDecks.All.Select(d => d.TileSet)],
};

List<(string Family, TileSet Deck)> decks;
if (opts.TryGetValue("decks", out var named))
{
    decks = [.. named.Split(',').Select(Enum.Parse<TileSet>).Select(d => (families.First(f => f.Value.Contains(d)).Key, d))];
}
else
{
    decks = [];
    foreach (var (name, sets) in families)
    {
        if (family != "all" && family != name) continue;
        var chosen = sample > 0 && sample < sets.Length ? sets.OrderBy(_ => rng.Next()).Take(sample) : sets;
        decks.AddRange(chosen.Select(d => (name, d)));
    }
}

// experiment switches (README): which counting-bot advantages are on, and how its prices are worked out
string? Env(string name) => Environment.GetEnvironmentVariable(name);
if (Env("BOT_FEATURES") is { } features) Bot.Features = features;
if (Env("PRICE_POW") is { } pow) Knowledge.Pow = double.Parse(pow);
if (Env("PRICE_DEAD") is { } dead) Knowledge.Dead = double.Parse(dead);
if (Env("PRICE_HOLD") is { } hold) Knowledge.Hold = double.Parse(hold);

const BotKind basic = BotKind.Basic;
const BotKind counting = BotKind.Counting;

var jobs = new List<(string Family, TileSet Deck, int Players, string Matchup, BotKind[] Seats, bool[] IsCounting)>();
foreach (var (fam, deck) in decks)
{
    foreach (var players in playerCounts)
    {
        for (var g = 0; g < games; g++)
        {
            // --counting-only: every seat a counting bot, for each deck's length and spread with the stronger bot
            if (opts.ContainsKey("counting-only"))
            {
                jobs.Add((fam, deck, players, "C-vs-C", [.. Enumerable.Repeat(counting, players)], Enumerable.Repeat(true, players).ToArray()));
                continue;
            }

            // alternate seats: B C B C ... then C B C B ...
            var isCounting = Enumerable.Range(0, players).Select(s => (s + g) % 2 == 1).ToArray();
            jobs.Add((fam, deck, players, "B-vs-C", [.. isCounting.Select(c => c ? counting : basic)], isCounting));
            if (mirror)
            {
                jobs.Add((fam, deck, players, "B-vs-B", [.. Enumerable.Repeat(basic, players)], new bool[players]));
                jobs.Add((fam, deck, players, "C-vs-C", [.. Enumerable.Repeat(counting, players)], Enumerable.Repeat(true, players).ToArray()));
            }
        }
    }
}

Console.WriteLine($"{decks.Count} decks, {jobs.Count} games...");
var results = new ConcurrentBag<(string Family, TileSet Deck, int Players, string Matchup, bool[] IsCounting, MatchResult Result)>();
var clock = Stopwatch.StartNew();
var done = 0;
Parallel.ForEach(jobs, new ParallelOptions { MaxDegreeOfParallelism = Environment.ProcessorCount }, job =>
{
    var result = Match.Play(job.Deck, job.Seats, Random.Shared, opts.ContainsKey("goals"));
    results.Add((job.Family, job.Deck, job.Players, job.Matchup, job.IsCounting, result));
    var n = Interlocked.Increment(ref done);
    if (n % 2000 == 0) Console.Error.WriteLine($"  {n}/{jobs.Count} ({clock.Elapsed:mm\\:ss})");
});
Console.WriteLine($"Done in {clock.Elapsed:mm\\:ss}.\n");

// --csv writes one line per game, for analysis outside the harness
if (opts.TryGetValue("csv", out var csvPath))
{
    File.WriteAllLines(csvPath, ["family,deck,players,matchup,winner,turns,reshuffles,stall",
        .. results.Select(r => $"{r.Family},{r.Deck},{r.Players},{r.Matchup},{r.Result.Winner},{r.Result.Turns},{r.Result.Reshuffles},{r.Result.Stall?.Replace(',', ';')}")]);
    Console.WriteLine($"Wrote {results.Count} games to {csvPath}");
}

static string Ci(int wins, int n)
{
    if (n == 0) return "-";
    var p = (double)wins / n;
    var half = 1.96 * Math.Sqrt(p * (1 - p) / n);
    return $"{p:P1} ± {half:P1}";
}

// counting share of wins: in a 2-player game each kind has 1 seat, in a 4-player game 2 seats, so a fair share is 50%
Console.WriteLine("Counting bot's share of decided games (fair share is 50%)");
Console.WriteLine($"{"family",-12} {"players",7} {"games",6} {"stalled",8} {"counting wins",18} {"mean turns",10}");
foreach (var group in results.Where(r => r.Matchup == "B-vs-C").GroupBy(r => (r.Family, r.Players)).OrderBy(g => g.Key.Family).ThenBy(g => g.Key.Players))
{
    var decided = group.Where(r => r.Result.Winner >= 0).ToList();
    var countingWins = decided.Count(r => r.IsCounting[r.Result.Winner]);
    Console.WriteLine($"{group.Key.Family,-12} {group.Key.Players,7} {group.Count(),6} {group.Count() - decided.Count,8} {Ci(countingWins, decided.Count),18} {decided.DefaultIfEmpty().Average(r => r.Result?.Turns ?? 0),10:F0}");
}

Console.WriteLine();
Console.WriteLine("Turns of decided games: median, slowest tenth, slowest game");
foreach (var group in results.GroupBy(r => (r.Family, r.Players)).OrderBy(g => g.Key.Family).ThenBy(g => g.Key.Players))
{
    var turns = group.Where(r => r.Result.Winner >= 0).Select(r => r.Result.Turns).Order().ToArray();
    if (turns.Length == 0) continue;
    Console.WriteLine($"  {group.Key.Family,-12} {group.Key.Players}p  median {turns[turns.Length / 2],5}  p90 {turns[(int)(turns.Length * 0.9)],5}  max {turns[^1],5}");
}

Console.WriteLine();
Console.WriteLine("By matchup: first seat's share of decided games, stalled games, mean turns of decided games");
foreach (var group in results.GroupBy(r => (r.Matchup, r.Family, r.Players)).OrderBy(g => g.Key.Family).ThenBy(g => g.Key.Players).ThenBy(g => g.Key.Matchup))
{
    var decided = group.Where(r => r.Result.Winner >= 0).ToList();
    Console.WriteLine($"  {group.Key.Family,-12} {group.Key.Players}p {group.Key.Matchup}: first seat {Ci(decided.Count(r => r.Result.Winner == 0), decided.Count),16} (fair {1.0 / group.Key.Players:P0})  stalled {(double)(group.Count() - decided.Count) / group.Count(),6:P1}  turns {decided.DefaultIfEmpty().Average(r => r.Result?.Turns ?? 0),5:F0}");
}

Console.WriteLine();
Console.WriteLine("Per deck (2 and 4 players together): counting share of decided games");
foreach (var group in results.Where(r => r.Matchup == "B-vs-C").GroupBy(r => (r.Family, r.Deck)).OrderBy(g => g.Key.Family).ThenBy(g =>
{
    var d = g.Where(r => r.Result.Winner >= 0).ToList();
    return d.Count == 0 ? 0 : -(double)d.Count(r => r.IsCounting[r.Result.Winner]) / d.Count;
}))
{
    var decided = group.Where(r => r.Result.Winner >= 0).ToList();
    var stalls = group.Where(r => r.Result.Winner < 0).GroupBy(r => r.Result.Stall).Select(s => $"{s.Key}:{s.Count()}");
    Console.WriteLine($"  {group.Key.Family,-12} {group.Key.Deck,-24} {Ci(decided.Count(r => r.IsCounting[r.Result.Winner]), decided.Count),16}  stalled {group.Count() - decided.Count} {string.Join(" ", stalls)}");
}
