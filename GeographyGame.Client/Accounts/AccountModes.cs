namespace GeographyGame.Client.Accounts;

/// <summary>What the sign-in dialog does.</summary>
public enum AuthMode { Login, Register, Password }

/// <summary>The account page's dialogs. The last three are the sign-in dialog, in each of its modes.</summary>
public enum AccountDialogKind { Name, Forget, Logout, Login, Register, Password }

/// <summary>The tabs of the account page. A friend's page has them all but Friends.</summary>
public enum AccountTab { Overview, Stamps, Achievements, Games, Friends }
