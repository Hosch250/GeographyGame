using Microsoft.EntityFrameworkCore;

namespace GeographyGame.Database.Models;

/// <summary>
/// One player's side of a friendship, or a request they sent. A request from A to B is the row (A, B), not yet
/// accepted; accepting it marks that row accepted and adds (B, A), so each player's friends are the accepted rows with
/// their own id. Removing a friend or declining a request deletes both directions.
/// </summary>
[PrimaryKey(nameof(UserId), nameof(FriendId))]
public class Friend
{
    /// <summary>The player whose side this is: the one who sent the request, until it's accepted.</summary>
    public Guid UserId { get; set; }

    /// <summary>The other player.</summary>
    public Guid FriendId { get; set; }

    public bool Accepted { get; set; }

    /// <summary>When the request was sent, then when it was accepted: the day they became friends.</summary>
    public DateTime CreatedOn { get; set; }
}
