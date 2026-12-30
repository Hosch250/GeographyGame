namespace GeographyGame.Client.Details;

/// <summary>A facts file, or that loading it failed; neither while it loads.</summary>
public sealed record FactsEntry<T>(T? Facts = null, bool Error = false) where T : class;

public static class CountryFactsHook {
  /// <summary>The deck's facts and whether loading them failed. Fetches lazily on first use; an empty name loads nothing.</summary>
  public static FactsEntry<DeckFacts> UseCountryFactsEntry(string deck) =>
    FactsFiles<DeckFacts>.UseFile(deck == "" ? "" : $"/country-facts/{Uri.EscapeDataString(deck)}.json");

  /// <summary>The facts for a deck ("europe", "north-america"…), or null while they load or when they fail to.</summary>
  public static DeckFacts? UseCountryFacts(string deck) => UseCountryFactsEntry(deck).Facts;

  /// <summary>A destination deck's icons and blurbs ("peru", "cusco"…), built by tools/decks/export-cs.mjs.</summary>
  public static FactsEntry<DestinationFacts> UseDestinationFactsEntry(string deck) =>
    FactsFiles<DestinationFacts>.UseFile(deck == "" ? "" : $"/destination-facts/{Uri.EscapeDataString(deck)}.json");
}

/// <summary>One fetch per file for the whole session; every sheet and map reads the same entry.</summary>
internal static class FactsFiles<T> where T : class {
  private static readonly FactsEntry<T> Empty = new();
  private static readonly Dictionary<string, FactsEntry<T>> Entries = [];
  private static readonly HashSet<string> Pending = [];
  private static readonly HashSet<Action> Listeners = [];

  public static FactsEntry<T> UseFile(string url) {
    var subscribe = UseCallback((Action listener) => {
      Listeners.Add(listener);
      // a failed file is retried the next time a component asks for it
      if (Entries.GetValueOrDefault(url)?.Error == true) Entries.Remove(url);
      _ = Load(url);
      return () => { Listeners.Remove(listener); };
    }, [url]);
    return UseSyncExternalStore(subscribe, () => Entries.GetValueOrDefault(url) ?? Empty);
  }

  private static async Task Load(string url) {
    if (url == "" || Entries.ContainsKey(url) || !Pending.Add(url)) return;
    try {
      Entries[url] = new(await Http.GetFile<T>(url));
    } catch (Exception) {
      Entries[url] = new(Error: true);
    }
    Pending.Remove(url);
    foreach (var listener in Listeners.ToList()) listener();
  }
}
