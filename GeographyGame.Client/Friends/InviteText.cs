namespace GeographyGame.Client.Friends;

/// <summary>What the page of a friend link says, by where the player stands with its owner.</summary>
public static class InviteText {
  public static string Heading(FriendInvite invite) => invite.State switch {
    FriendState.Self => "This is your friend link",
    FriendState.Friends => $"{invite.Name} is your friend",
    FriendState.Sent => $"You asked {invite.Name}",
    _ => $"Be friends with {invite.Name}?",
  };

  public static string Message(FriendInvite invite, bool signedUp) => invite.State switch {
    FriendState.Self => "Send it to someone you've played with, so they can ask to be your friend.",
    FriendState.Friends => $"You and {invite.Name} are friends.",
    FriendState.Sent => $"You asked {invite.Name} to be friends. They'll see it on their account page.",
    FriendState.Received => $"{invite.Name} has already asked to be your friend.",
    _ when signedUp => $"{invite.Name} sent you their friend link. Friends can see each other's stats, stamps and games.",
    _ => $"{invite.Name} sent you their friend link. Sign up or log in to ask them to be friends.",
  };
}
