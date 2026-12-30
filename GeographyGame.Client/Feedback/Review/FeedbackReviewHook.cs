namespace GeographyGame.Client.Feedback.Review;

/// <summary>What the owner can do with a note.</summary>
public enum FeedbackAction { Resolve, Reopen, Remove }

/// <summary>The feedback list and what can be done with it. `Busy` is the item an action is running on.</summary>
public sealed record FeedbackReview(
  bool HasKey, FeedbackList? Data, bool Loading, string? Error, int? Busy, Func<Task> Load, Func<FeedbackItem, FeedbackAction, Task> Act,
  Action<string> SaveKey, Action<string?> ForgetKey);

public static class FeedbackReviewHook {
  /// <summary>The review key is kept in this browser so the page opens straight to the list next time.</summary>
  private const string KeyStorage = "feedback-review-key";

  /// <summary>The feedback list for a status, loaded with the review key, and the actions on its items.</summary>
  public static FeedbackReview UseFeedbackReview(FeedbackStatus status) {
    var (key, setKey) = UseState(() => Saved.Get(KeyStorage) ?? "");
    var api = UseMemo(() => key == "" ? null : new FeedbackReviewApi(key), [key]);
    var (data, setData) = UseState<FeedbackList?>(null);
    var (loading, setLoading) = UseState(false);
    var (error, setError) = UseState<string?>(null);
    var (busy, setBusy) = UseState<int?>(null);

    var saveKey = UseCallback((string next) => {
      Saved.Set(KeyStorage, next);
      setKey(next);
    }, Deps.Once);

    var forgetKey = UseCallback((string? message) => {
      Window.LocalStorage.RemoveItem(KeyStorage);
      setKey("");
      setData(null);
      setError(message);
    }, Deps.Once);

    var load = UseCallback(async () => {
      if (api is null) return;
      setLoading(true);
      try {
        setData(await api.List(status));
        setError(null);
      } catch (ApiError e) when (e.Status is 401 or 404) {
        forgetKey(e.Status == 404 ? "Feedback review isn't set up on the server: set Feedback:ReviewKey." : e.Message);
      } catch (Exception e) {
        setError(e.Message);
      } finally {
        setLoading(false);
      }
    }, [api, status, forgetKey]);
    UseEffect(() => { _ = load(); }, [load]);

    async Task Act(FeedbackItem item, FeedbackAction action) {
      if (api is null || (action == FeedbackAction.Remove && !Window.Confirm("Delete this feedback for good?"))) return;
      setBusy(item.Id);
      try {
        await (action switch { FeedbackAction.Resolve => api.Resolve(item.Id), FeedbackAction.Reopen => api.Reopen(item.Id), _ => api.Remove(item.Id) });
        await load();
      } catch (Exception e) {
        setError(e.Message);
      } finally {
        setBusy(null);
      }
    }

    return new(api is not null, data, loading, error, busy, load, Act, saveKey, forgetKey);
  }
}
