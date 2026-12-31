namespace GeographyGame.Client.Accounts;

/// <summary>A tab and its name. `Id` is its hash in the address.</summary>
public sealed record AccountTabInfo(AccountTab Tab, string Id, string Label) {
  public string TabId => $"acct-tab-{Id}";
  public string PanelId => $"acct-panel-{Id}";
}

public static class AccountTabList {
  public static readonly IReadOnlyList<AccountTabInfo> OwnPage = [
    new(AccountTab.Overview, "overview", "Overview"),
    new(AccountTab.Stamps, "stamps", "Stamps"),
    new(AccountTab.Achievements, "achievements", "Achievements"),
    new(AccountTab.Games, "games", "Games"),
    new(AccountTab.Friends, "friends", "Friends"),
  ];

  /// <summary>A friend's own friends are nobody else's business.</summary>
  public static readonly IReadOnlyList<AccountTabInfo> FriendPage = OwnPage.Where(t => t.Tab != AccountTab.Friends).ToList();

  public static AccountTabInfo Info(AccountTab tab) => OwnPage.First(t => t.Tab == tab);

  /// <summary>Moves the focus to a tab, which also scrolls to it.</summary>
  public static void Focus(AccountTab tab) => (Document.GetElementById(Info(tab).TabId) as HtmlElement)?.Focus();
}
