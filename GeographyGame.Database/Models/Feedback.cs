using System.ComponentModel.DataAnnotations;

namespace GeographyGame.Database.Models;

/// <summary>What a piece of feedback is about.</summary>
public enum FeedbackKind
{
    /// <summary>Something in the game or the site doesn't work.</summary>
    Bug,
    /// <summary>A fact, name, blurb or link in a deck is wrong.</summary>
    WrongFact,
    Idea,
    Other,
}

/// <summary>A note a player sent from the site, with where they sent it from.</summary>
public class Feedback
{
    public const int MaxMessageLength = 2000;

    public int Id { get; set; }
    public DateTime CreatedOn { get; set; }

    /// <summary>The sender's user id and, if they had set one, their name.</summary>
    public Guid UserId { get; set; }
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    public FeedbackKind Kind { get; set; }
    [MaxLength(MaxMessageLength)]
    public string Message { get; set; } = string.Empty;

    /// <summary>The page it was sent from, such as "/" or "/atlas?place=FRA".</summary>
    [MaxLength(300)]
    public string? Page { get; set; }

    /// <summary>When sent from a place's details: its deck ("europe", "rome"), code and name.</summary>
    [MaxLength(40)]
    public string? Deck { get; set; }
    [MaxLength(20)]
    public string? Place { get; set; }
    [MaxLength(100)]
    public string? PlaceName { get; set; }

    /// <summary>When it was marked as dealt with on the review page; null while it is open.</summary>
    public DateTime? ResolvedOn { get; set; }
}
