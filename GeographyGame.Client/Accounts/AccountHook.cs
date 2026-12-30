namespace GeographyGame.Client.Accounts;

/// <summary>`Clear` drops the loaded account, as when this browser becomes someone else; `Reload` also fetches it again.</summary>
public sealed record AccountState(Account? Account, Setter<Account?> SetAccount, string? Error, Action Clear, Action Reload);

public static class AccountHook {
  /// <summary>
  /// Loads the player's account and keeps it in step with this browser: a name whose save didn't reach the account is saved,
  /// and the page learns the account's username if it doesn't have it yet.
  /// </summary>
  public static AccountState UseAccount() {
    var userId = UserHook.UseUser().Me?.UserId;
    var (account, setAccount) = UseState<Account?>(null);
    var (error, setError) = UseState<string?>(null);
    // bumped to load the account again: signing up keeps the player id, so `userId` alone wouldn't change
    var (loads, setLoads) = UseState(0);

    UseEffect(async cancel => {
      if (userId is null) return;
      try {
        var loaded = await AccountApi.Get();
        if (cancel.IsCancellationRequested) return;
        setAccount(loaded);
        setError(null);
      } catch (Exception e) {
        if (!cancel.IsCancellationRequested) setError(e.Message);
      }
    }, [userId, loads]);
    UseInStep(account);

    var clear = UseCallback(() => setAccount(null), Deps.Once);
    var reload = UseCallback(() => {
      setAccount(null);
      setLoads.Update(n => n + 1);
    }, Deps.Once);
    return new(account, setAccount, error, clear, reload);
  }

  /// <summary>Once per load: gives the account a name set here whose save failed, and this page the account's username.</summary>
  private static void UseInStep(Account? account) {
    var user = UserHook.UseUser();
    var synced = UseRef<Account?>(null);
    UseEffect(() => {
      if (account is null || user.Me is not { } me || synced.Current == account) return;
      synced.Current = account;
      var name = me.Name.Trim();
      if (name != "" && account.Name != name) _ = AccountApi.TrySaveName(name);
      if (account.Username != me.Username) user.SwitchTo(me with { Username = account.Username });
    }, [account, user]);
  }
}
