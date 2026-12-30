namespace GeographyGame.Client.Accounts;

/// <summary>What the sign-in dialog does.</summary>
public enum AuthMode { Login, Register, Password }

/// <summary>The account page's dialogs. The last three are the sign-in dialog, in each of its modes.</summary>
public enum AccountDialogKind { Name, Forget, Logout, Login, Register, Password }

/// <summary>The account page's tabs.</summary>
public enum AccountTab { Passport, Friends }
