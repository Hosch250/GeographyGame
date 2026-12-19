# Security review

A review of the code, not a test of the live site. It found no injection holes, no secrets in the repo and no known-vulnerable packages. The real weakness is how players are identified.

Findings, most serious first.

## 1. High: a player's user id is their only credential, and it never changes

The server trusts `Authorization: Basic <user id>` and checks nothing else. The id lives in a cookie the page's own JavaScript can read, kept for a year. Anyone who has it *is* that player, including a signed-up account.

The password only guards logging in on a new browser. It can't revoke a leaked id, and changing the password doesn't change the id.

How an id could leak:

- Someone with access to the browser, or a browser extension.
- Any future cross-site scripting bug.
- Anything that logs request headers.
- The feedback review page, which shows each sender's user id (Feedback/FeedbackContracts.cs).

**Fix:** give each browser a separate, secret session token in an `HttpOnly; Secure` cookie, and keep the user id as an identifier only. Changing the password or logging out then cancels old sessions. This touches sign-in, the client and SignalR, so it needs planning.

## 2. Medium: player names in games have no length limit

Joining a game and renaming in a game accept a name of any length (GeographyGame.Games/Game.Lobby.cs). Account names are cut to 40 characters, but game names aren't. A script could store huge names in the database and in every game view.

**Fix:** cap them at 40, like account names.

## 3. Medium: no limits on creating games or user ids

- Anyone can call `/api/me` repeatedly for fresh user ids, and create unlimited games.
- That also gets around the 10-messages-an-hour feedback limit, which counts per user id.
- The feedback review key is compared in constant time, but guesses aren't rate-limited. That is only safe if the key is long and random.

**Fix:** per-address rate limits on game creation, new ids, feedback and the review endpoints.

## 4. Medium, to verify: the login rate limit may not see real client addresses

The limit counts per `RemoteIpAddress`, and the app has no forwarded-headers setup. Behind a hosting proxy, that address may be the proxy's. Then every player shares one bucket of 20 tries per 10 minutes, and one person could lock out everyone.

It depends on how the host passes on client addresses; the deploy workflow doesn't say.

## 5. Low: no browser security headers

There's HSTS, but none of:

- Content-Security-Policy.
- `frame-ancestors` or `X-Frame-Options` (the site can be framed for clickjacking).
- `X-Content-Type-Options`.
- `Referrer-Policy`.

These are cheap to add and also reduce the damage from finding 1.

## Already solid

- Passwords use ASP.NET's password hasher, and a wrong username takes as long as a wrong password, so timing doesn't reveal real usernames.
- Login, sign-up and password changes are rate-limited. Changing a password needs the current one.
- Game moves always act as the caller. The server overrides any player id or deck order sent in a request body.
- Other players' user ids are never sent to the client (only an `IsMe` flag).
- React escapes everything players type. The only raw HTML is the app's own SVG drawings.
- No secrets in the config files.
- `dotnet list package --vulnerable` and `npm audit` both report 0 known vulnerabilities.
