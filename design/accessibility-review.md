# Accessibility review (2026-12-23)

A scan of the whole client against WCAG 2.2 AA, as a list of what to fix. Nothing here has been fixed yet.

## How it was scanned

- 32 screens, each at desktop (1440×900) and phone (390×844) size, driven through the e2e fake API:
  - the lobby: signed out, signed in, at Europe, and in the Then era;
  - the atlas, the guide, the account page and the not-found page;
  - the waiting room, for a continent and for Peru;
  - a Europe game in play, the goal picker, a finished game;
  - a trail (the Camino) and a journey (the Silk Road), each in play.
- axe-core 4.14.1 with the wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa and best-practice rules.
- Three checks of our own:
  - visible text under 12 px;
  - interactive elements under 24×24 px;
  - 30 Tab presses per screen, noting where focus went and whether it showed.

**Not covered:**
- The deck explorer: the fake API had no deck data, so it showed "Deck not found".
- The replay, the feedback review page, the sign-up and log-in dialogs, and the expanded guidebook sheet.
- Screen-reader announcements and 200% zoom. These need a person.

## Serious

### 1. Colour contrast (1.4.3)

axe confirmed 34 failures. It couldn't judge another 1,627 elements because they sit over the map or a gradient, so expect more.

| Where | Ratio | Source |
| --- | --- | --- |
| Account: the active passport tab (`.stamp-tab.on`), cream on orange | 2.5:1 | `client/src/account/account.css:261` |
| Account: the active tab's count (`.stamp-tab small`, "0/38") | 2.0:1 | `client/src/account/account.css:276` |
| "Log in" and "Next ›" (`.pbtn.alt`), white on khaki `#8a7f66` | 3.95:1 | `client/src/account/account.css:196` |
| Board stop labels ("1 Start", "1 Walk", in `TilePill`), `#6b7a8f` on cream at 9.5 px | 4.05:1 | `client/src/game/pieces/TilePill.tsx` |
| Empty stop labels on the phone strip ("1 Camp"), `#485971` on navy | 2.2:1 | `client/src/game/pieces/TilePill.tsx` |

The finished-game screen fails 10 times and the guide page once.

### 2. Tiny text

42 kinds of visible text are under 11 px.

- **Scaled-down tiles:** names and footers on discard piles and the phone strip shrink with the tile (`.t-name`, `.t-foot` at `.55em`, `client/src/game/game.css:66-67`).
  - "Flight via Tashkent" renders at 4.5 px.
  - "Links 14 places" renders at 8 px.
- **Trail band names:** "1 · The Pyrenees" at 6.8 px.
- **Atlas city labels:** 7–10 px.
- **Small headings at about 10.5 px:** the board's day headings (`.db-day`), "In hand" (`.hd-kicker`), "Continent" (`.p-kicker`) and the "0 of 4 stamped" sums.

### 3. Touch targets under 24 px (2.5.8)

| Target | Size | Source |
| --- | --- | --- |
| ⓘ guidebook buttons (`.pd-info`), on every game screen | 18–23 px | `client/src/details/details.css:5` |
| Phone sheet handle (`.grab`), game and atlas | 18 px tall | `client/src/game/game.css:315`, `client/src/atlas/atlas.css:218` |
| Waiting room checkboxes (private, goal cards) | 14 px | `client/src/game/states/waiting/WaitingOptions.tsx:17,25` |
| Account: "Edit" name, colour swatches | 22×16, 22 px | `client/src/account/account.css:119,137` |
| Lobby: guide nudge "Dismiss" | 22 px wide | `client/src/HomePage/lobby.css:400` |
| Lobby: "Explore every tile →", "See … on the atlas →" | 17 px tall | `client/src/HomePage/tour/tour.css:125` |
| Hand panel: "Links", "Guidebook" | 15–21 px tall | `client/src/details/details.css:17` |

### 4. Buttons inside buttons (4.1.2)

Each discard pile tile is a `role="button"` with the ⓘ `<button>` inside it. Screen readers and keyboards get two nested controls. This shows on trails and journeys, and on every deck with an ⓘ on its piles.

### 5. Scrolling areas you can't reach by keyboard (2.1.1)

These scroll, but nothing in them can take focus:

- the hand panel's "Places it links" list (`.hd-chips`, `client/src/game/game.css:227`);
- the phone's route strip (`.mob-peek .strip`, `.gp-route .strip`).

### 6. Atlas tab list (1.3.1)

`client/src/atlas/explorer/AtlasPanel.tsx:25` has `role="tablist"`, but its children are plain buttons rather than `role="tab"`. Screen readers announce it wrongly.

### 7. Pager name doesn't match its text (2.5.3)

The account pager's "‹ Back" button is labelled "Previous page" (`client/src/account/stamps/StampPager.tsx:7`). Voice-control users who say "Back" won't hit it.

## Moderate

- **Landmarks:** game screens, the atlas and the error pages put most content outside landmarks (246 elements). There's no skip link anywhere.
- **Goal picker:** it's a `role="dialog"` that doesn't take focus when it opens. Tab reaches its goals only on the ninth press, and focus can move behind it. There's no keyboard trap (checked by hand).
- **Lobby heading order:** "🌍 Open to everyone" and "⏳ Open to everyone" are `h4`s that skip a level (`client/src/HomePage/tour/panel/DeckStatus.tsx:39,44`).
- **Atlas search box:** it removes its outline (`client/src/atlas/atlas.css:90`). It only widens on focus; check that this reads as focus.
- **Reduced motion:** 5 `prefers-reduced-motion` rules cover 45 animations and transitions. Some motion likely ignores the system setting.

## Already fine

- `<html lang="en">` is set, and zoom isn't blocked.
- Turn messages and errors use status and alert regions.
- The ⓘ buttons show focus with a filled background, though they have no outline.
