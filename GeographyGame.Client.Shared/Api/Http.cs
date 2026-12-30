using System.Net.Http.Json;
using System.Text.Json;
using System.Text.Json.Nodes;

namespace GeographyGame.Client.Api;

/// <summary>An error from the API, carrying the problem-details `detail` (e.g. "Player limit hit") as its message.</summary>
public sealed class ApiError(int status, string message) : Exception(message) {
  public int Status { get; } = status;
}

public static class Http {
  /// <summary>The page and the API share an origin, so the browser sends the session cookie along.</summary>
  private static readonly HttpClient Client = new() { BaseAddress = new(Window.Location.Origin) };

  private static Task<Me>? session;

  /// <summary>
  /// Who plays in this browser. The first call has the server start a session for a new visitor, and the other calls wait
  /// for it: a page's effects run before those of the <see cref="UserProvider"/> around it.
  /// </summary>
  public static Task<Me> StartSession() => session ??= Send<Me>(HttpMethod.Get, "api/me");

  /// <summary>Forgets the session after logging out, so the next call starts a new one.</summary>
  public static void EndSession() => session = null;

  /// <summary>A call to the API. The session cookie, which no script can read, says who the player is.</summary>
  public static async Task<T> Request<T>(HttpMethod method, string path, JsonObject? body = null, string? reviewKey = null) {
    try {
      await StartSession();
    } catch (Exception e) when (e is ApiError or HttpRequestException) {
      // the call itself says what's wrong
    }
    return await Send<T>(method, path, body, reviewKey);
  }

  private static async Task<T> Send<T>(HttpMethod method, string path, JsonObject? body = null, string? reviewKey = null) {
    using var request = new HttpRequestMessage(method, "/" + path);
    if (reviewKey is not null) request.Headers.Add("X-Review-Key", reviewKey);
    if (body is not null) request.Content = new StringContent(body.ToJsonString(), Encoding.UTF8, "application/json");
    using var response = await Client.SendAsync(request);
    if (!response.IsSuccessStatusCode) throw await ToApiError(response);
    return await Read<T>(response);
  }

  /// <summary>Like <see cref="Request"/>, when only whether it worked matters.</summary>
  public static async Task Send(HttpMethod method, string path, JsonObject? body = null, string? reviewKey = null) =>
    await Request<JsonElement>(method, path, body, reviewKey);

  /// <summary>One of the site's own data files.</summary>
  public static async Task<T> GetFile<T>(string path, CancellationToken cancel = default) {
    using var response = await Client.GetAsync(path, cancel);
    if (!response.IsSuccessStatusCode) throw new HttpRequestException($"{(int)response.StatusCode} {path}");
    return await Read<T>(response);
  }

  private static async Task<T> Read<T>(HttpResponseMessage response) =>
    (await response.Content.ReadFromJsonAsync(JsonTypes.Find<T>()))!;

  private static async Task<ApiError> ToApiError(HttpResponseMessage response) {
    var status = (int)response.StatusCode;
    var message = Text.Or(response.ReasonPhrase, $"Request failed ({status})");
    try {
      var problem = JsonNode.Parse(await response.Content.ReadAsStringAsync());
      message = (string?)problem?["detail"] ?? (string?)problem?["title"] ?? message;
    } catch (JsonException) {
      // the body wasn't JSON; keep the status text
    }
    return new ApiError(status, message);
  }
}
