namespace GeographyGame.Client.Support;

/// <summary>What LINQ leaves out.</summary>
public static class Sequences {
  extension<T>(IReadOnlyList<T> items) {
    /// <summary>The first place where <paramref name="matches"/> is true, or -1.</summary>
    public int FindIndex(Func<T, bool> matches) {
      for (var i = 0; i < items.Count; i++) if (matches(items[i])) return i;
      return -1;
    }

    public int IndexOf(T item) => items.FindIndex(x => EqualityComparer<T>.Default.Equals(x, item));

    /// <summary>The item at a place, or the default when there's no such place.</summary>
    public T? At(int index) => index >= 0 && index < items.Count ? items[index] : default;
  }

  extension<T>(IEnumerable<T> items) {
    /// <summary>A sorted copy. Equal items keep their order.</summary>
    public List<T> Sorted(Comparison<T> compare) => items.Order(Comparer<T>.Create(compare)).ToList();
  }

  extension(IEnumerable<string?> words) {
    /// <summary>CSS classes in one string, without the ones that are off.</summary>
    public string Classes() => string.Join(" ", words.Where(word => !string.IsNullOrEmpty(word)));
  }
}
