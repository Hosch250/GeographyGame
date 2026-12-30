namespace GeographyGame.Client.Support;

/// <summary>A value outside of the components that they can follow with <see cref="State.UseSyncExternalStore"/>.</summary>
public sealed class Store<T>(T value) {
  private readonly HashSet<Action> listeners = [];

  public T Value { get; private set; } = value;

  public void Set(T next) {
    Value = next;
    foreach (var listener in listeners.ToList()) listener();
  }

  public Action Subscribe(Action listener) {
    listeners.Add(listener);
    return () => listeners.Remove(listener);
  }
}

/// <summary>Settings kept in the browser. Storage can be full or turned off: then a setting lasts as long as the page.</summary>
public static class Saved {
  public static string? Get(string key) {
    try {
      return Window.LocalStorage.GetItem(key);
    } catch (Exception) {
      return null;
    }
  }

  public static void Set(string key, string value) {
    try {
      Window.LocalStorage.SetItem(key, value);
    } catch (Exception) {
      // the page keeps the value it has
    }
  }
}
