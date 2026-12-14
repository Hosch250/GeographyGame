using System.ComponentModel.DataAnnotations;
using System.Text.Json;

namespace GeographyGame.Database.Models;

public class Game
{
    public Guid Id { get; set; }
    public string FriendlyId => Id.ToTinyUuid();

    /// <summary>
    /// When the latest event was appended. Updating it on every append also makes EF check <see cref="Version"/>,
    /// which is what rejects concurrent appends to the same game.
    /// </summary>
    public DateTime LastActiveOn { get; set; }

    public virtual List<Event> Events { get; } = [];

    [Timestamp]
    public byte[] Version { get; set; } = null!;
}

public class Event
{
    /// <summary>Database identity; the order in which events were appended.</summary>
    public int Id { get; set; }

    public Guid Actor { get; set; }
    public DateTime CreatedOn { get; set; }
    public int EventType { get; set; }

    public JsonDocument? EventData { get; set; }
}
