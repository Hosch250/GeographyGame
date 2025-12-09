using System.ComponentModel.DataAnnotations;
using System.Text.Json;

namespace GeographyGame.Database.Models;

public class Game
{
    public Guid Id { get; set; }
    public string FriendlyId => Id.ToTinyUuid();

    public virtual List<Event> Events { get; } = [];

    [Timestamp]
    public byte[] Version { get; set; } = null!;
}

public class Event
{
    public Guid Actor { get; set; }
    public DateTime CreatedOn { get; set; }
    public int EventType { get; set; }

    public JsonDocument? EventData { get; set; }
}