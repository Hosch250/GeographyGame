namespace GeographyGame.Client.Accounts;

public static class AccountHook {
  /// <summary>
  /// The player's account, kept in step with this browser, once per load: a name whose save didn't reach the account is
  /// saved, and the page learns the account's username if it doesn't have it yet.
  /// </summary>
  public static Account UseAccount() {
    var account = UseTask(AccountData.Current);
    var user = UserHook.UseUser();
    var synced = UseRef<Account?>(null);
    UseEffect(() => {
      if (user.Me is not { } me || synced.Current == account) return;
      synced.Current = account;
      var name = me.Name.Trim();
      if (name != "" && account.Name != name) _ = AccountApi.TrySaveName(name);
      if (account.Username != me.Username) user.SwitchTo(me with { Username = account.Username });
    }, [account, user]);
    return account;
  }
}
