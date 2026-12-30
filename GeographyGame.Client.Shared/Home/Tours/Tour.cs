namespace GeographyGame.Client.Home.Tours;

/// <summary>What it takes to get a deck's visa, and whether it's done.</summary>
public sealed record Requirement(string Text, bool Done);

/// <summary>The decks inside another: how many there are, how many are stamped, and how many have a visa and no game yet.</summary>
public sealed record TourSummary(int Built, int Stamped, int ToPlay);

/// <summary>Visas held (or decks already played) out of the decks that need one, stamped decks, and every deck.</summary>
public sealed record TourCounts(int Visas, int Total, int Stamped, int Built);

/// <summary>The tree of an era, with the questions the screens ask of it.</summary>
public sealed class Tour {
  private readonly Dictionary<string, TourNode> byId;
  private readonly ILookup<string, TourNode> children;

  public Tour(IReadOnlyList<TourNode> nodes, Era era) {
    Era = era;
    Nodes = nodes;
    byId = nodes.ToDictionary(n => n.Id);
    children = nodes.SelectMany(n => n.Parents.Select(parent => (parent, n))).ToLookup(x => x.parent, x => x.n);
    Continents = nodes.Where(n => TourModel.IsTop(n.Kind)).ToList();
    Decks = nodes.Where(n => !TourModel.IsTop(n.Kind)).ToList();
  }

  public Era Era { get; }
  public IReadOnlyList<TourNode> Nodes { get; }
  public IReadOnlyDictionary<string, TourNode> ById => byId;

  /// <summary>The tree's tops: today's continents, or the past's regions.</summary>
  public IReadOnlyList<TourNode> Continents { get; }

  /// <summary>Every deck below the tops.</summary>
  public IReadOnlyList<TourNode> Decks { get; }

  public IReadOnlyList<TourNode> ChildrenOf(string id) => children[id].ToList();

  public TourNode ContinentOf(TourNode node) =>
    TourModel.IsTop(node.Kind) || node.Parents.Count == 0 ? node : ContinentOf(byId[node.Parents[0]]);

  public string ColorOf(TourNode node) {
    var top = ContinentOf(node).Id;
    if (Era == Era.Then) return ThenDecks.ThenRegions.GetValueOrDefault(top)?.Color ?? "#4f7fd1";
    return TourLooks.ContinentLooks.GetValueOrDefault(top) is { } look ? Regions.RegionFor(look.TileSet).Color : "#4f7fd1";
  }

  /// <summary>The levels from the top down to a deck, by first parents.</summary>
  public IReadOnlyList<TourNode> PathTo(string id) {
    List<TourNode> path = [];
    for (var node = byId.GetValueOrDefault(id); node is not null; node = node.Parents.Count == 0 ? null : byId[node.Parents[0]]) path.Insert(0, node);
    return path;
  }

  /// <summary>Every deck below another, each once (Istanbul sits in two continents).</summary>
  public IReadOnlyList<TourNode> Inside(string id) => Below(id).DistinctBy(node => node.Id).ToList();

  private IEnumerable<TourNode> Below(string id) => children[id].SelectMany(child => Below(child.Id).Prepend(child));

  /// <summary>A deck that needs no visa: a continent, or one of the past's starting decks (no history deck above it).</summary>
  public bool IsStart(string id) => byId[id].Kind == TourDeckKind.Continent || (byId[id].Kind != TourDeckKind.Region && Gates(byId[id]).Count == 0);

  /// <summary>The past's regions only group decks: they give no visa, so they never count as a parent to win.</summary>
  private List<TourNode> Gates(TourNode node) => node.Parents.Select(parent => byId[parent]).Where(parent => parent.Kind != TourDeckKind.Region).ToList();

  public DeckStanding Standing(string id, GameMode mode) => (mode, byId[id]) switch {
    (GameMode.FreePlay, _) => DeckStanding.Free,
    (_, { Played: > 0 }) => DeckStanding.Stamped,
    (_, { Visa: true }) => DeckStanding.Open,
    _ => DeckStanding.Locked,
  };

  /// <summary>The decks whose win a deck's visa waits on.</summary>
  public IReadOnlyList<TourNode> RequirementDecks(string id) => TourModel.IsTop(byId[id].Kind) ? [] : Gates(byId[id]);

  public IReadOnlyList<Requirement> Requirement(string id) =>
    RequirementDecks(id).Select(deck => new Requirement($"Win a game on {deck.Name}", deck.Won > 0)).ToList();

  /// <summary>A deck's standing in words. A deck of the past leads with its year.</summary>
  public string SubText(string id, GameMode mode) =>
    byId[id].Year is { } year ? $"{Destinations.YearText(year)} · {PlainSubText(byId[id], mode)}" : PlainSubText(byId[id], mode);

  private string PlainSubText(TourNode node, GameMode mode) {
    if (node.Kind == TourDeckKind.Region) return $"{Inside(node.Id).Count} decks";
    return Standing(node.Id, mode) switch {
      DeckStanding.Free => TourModel.KindName[node.Kind],
      DeckStanding.Stamped => $"{node.Played} game{(node.Played > 1 ? "s" : "")}{(node.Won != 0 ? $" · {node.Won} won" : "")}",
      DeckStanding.Open => IsStart(node.Id) ? "Open · play" : "Visa · play",
      _ => $"Win {string.Join(" + ", RequirementDecks(node.Id).Where(deck => deck.Won == 0).Select(deck => deck.Name).Distinct())}",
    };
  }

  /// <summary>Counts over every deck inside another. `ToPlay` is the gold badge that says there's something to play in there.</summary>
  public TourSummary Summary(string id, GameMode mode) {
    var all = Inside(id);
    return new(all.Count, all.Count(d => d.Played > 0), mode == GameMode.FreePlay ? 0 : all.Count(d => Standing(d.Id, mode) == DeckStanding.Open));
  }

  public TourCounts Counts() {
    // the decks that can be played: a region, with no tile set, only groups them
    var built = Nodes.Where(n => n.TileSet is not null).ToList();
    var needVisa = built.Where(n => !IsStart(n.Id)).ToList();
    return new(needVisa.Count(n => n.Visa || n.Played > 0), needVisa.Count, built.Count(n => n.Played > 0), built.Count);
  }
}
