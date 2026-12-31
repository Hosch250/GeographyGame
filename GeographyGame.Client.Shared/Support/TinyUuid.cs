namespace GeographyGame.Client.Support;

/// <summary>The ids of games and players in addresses: a Guid in 22 characters. The server's are in GeographyGame.Database/Utilities.cs.</summary>
public static class TinyUuid {
  extension(string text) {
    /// <summary>The Guid this is the short form of, or null. For addresses: `[{ AsTinyUuid: Guid gameId }]`.</summary>
    public Guid? AsTinyUuid {
      get {
        var bytes = new byte[16];
        return text.Length == 22
          && Convert.TryFromBase64String(text.Replace('-', '+').Replace('_', '/') + "==", bytes, out var written)
          && written == 16 ? new Guid(bytes) : null;
      }
    }
  }

  extension(Guid id) {
    public string ToTinyUuid() => Convert.ToBase64String(id.ToByteArray())[..22].Replace('+', '-').Replace('/', '_');
  }
}
