using GeographyGame.Database.Models;
using System.Text.Json.Serialization;

namespace GeographyGame;

/// <summary>What the feedback form sends. Optional fields say where it was sent from.</summary>
public record FeedbackRequest(
    [property: JsonConverter(typeof(JsonStringEnumConverter<FeedbackKind>))] FeedbackKind Kind,
    string Message,
    string? Name,
    string? Page,
    string? Deck,
    string? Place,
    string? PlaceName);

/// <summary>A piece of feedback as the review page shows it.</summary>
public record FeedbackItem(
    int Id,
    DateTime CreatedOn,
    Guid UserId,
    string Name,
    [property: JsonConverter(typeof(JsonStringEnumConverter<FeedbackKind>))] FeedbackKind Kind,
    string Message,
    string? Page,
    string? Deck,
    string? Place,
    string? PlaceName,
    DateTime? ResolvedOn);
