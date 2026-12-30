using System.Text.Json.Nodes;
using System.Text.Json.Serialization;

namespace GeographyGame.Client.Api;

/// <summary>Where a note was sent from: the page, and the place when it came from a details sheet.</summary>
public sealed record FeedbackContext(string? Deck = null, string? Place = null, string? PlaceName = null);

/// <summary>What a note is about, as in the backend's FeedbackKind. The server sends and takes the name.</summary>
[JsonConverter(typeof(JsonStringEnumConverter<FeedbackKind>))]
public enum FeedbackKind { Bug, WrongFact, Idea, Other }

/// <summary>Which notes the review list has.</summary>
public enum FeedbackStatus { Open, Resolved, All }

/// <summary>A player's note.</summary>
public sealed record FeedbackItem(
  int Id, DateTimeOffset CreatedOn, string UserId, string Name, FeedbackKind Kind, string Message,
  string? Page, string? Deck, string? Place, string? PlaceName, DateTimeOffset? ResolvedOn);

public sealed record FeedbackSent(int Id);

public sealed record FeedbackList(IReadOnlyList<FeedbackItem> Items, int Open, int Resolved);

public static class FeedbackCalls {
  public static Task<FeedbackSent> Send(FeedbackKind kind, string message, string name, string page, FeedbackContext? context) {
    var note = new JsonObject { ["kind"] = kind.ToString(), ["message"] = message, ["name"] = name, ["page"] = page };
    if (context?.Deck is { } deck) note["deck"] = deck;
    if (context?.Place is { } place) note["place"] = place;
    if (context?.PlaceName is { } placeName) note["placeName"] = placeName;
    return Http.Request<FeedbackSent>(HttpMethod.Post, "api/feedback", note);
  }
}

/// <summary>The review calls, authorised by the review key (Feedback:ReviewKey on the server).</summary>
public sealed class FeedbackReviewApi(string key) {
  public Task<FeedbackList> List(FeedbackStatus status) => Http.Request<FeedbackList>(HttpMethod.Get, $"api/feedback/review?status={Query(status)}", reviewKey: key);

  public Task Resolve(int id) => Act(id, "resolve");

  public Task Reopen(int id) => Act(id, "reopen");

  public Task Remove(int id) => Act(id, "delete");

  private static string Query(FeedbackStatus status) => status switch {
    FeedbackStatus.Open => "open",
    FeedbackStatus.Resolved => "resolved",
    _ => "all",
  };

  private Task Act(int id, string action) => Http.Send(HttpMethod.Post, $"api/feedback/review/{id}/{action}", [], key);
}
