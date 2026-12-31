import type { BrowserContext, Route } from "@playwright/test";
import { FakeFriends } from "./fakeFriends";
import type { AccountGame, AccountStamp } from "./api/account";
import type { RawAchievements } from "./api/account";
import type { FeedbackItem } from "./api/account";
import type { Destination, Game, GameActivity, GameMode, Goal, GoalProgress, PlayerHand, Route as TripRoute, Tile, Weather } from "./api/types";
import { passwordProblem } from "./api/credentialRules";
import { HISTORY_TREE } from "./historyTree";
import { TOUR_TREE } from "./tourTree";

/**
 * A stand-in for the GeographyGame API, answering the client's requests inside the browser. It keeps just enough state
 * for the pages under test, and answers with the shapes and messages of the real endpoints (AccountEndpoints.cs,
 * FeedbackEndpoints.cs, Program.cs). Tests seed it, drive the page, then check what it was sent through `calls`.
 *
 * Like the real API it answers on the page's own origin and knows the player by the `session` cookie (Sessions.cs): a
 * random token it keeps in `sessions`, set by /api/me for a new guest and by signing up or in, and cleared on logging out.
 */
export const SESSION_COOKIE = "session";

/** A new id as the server writes them: a Guid in 22 characters. The client refuses other text in an address. */
export const tinyUuid = () => Buffer.from(crypto.getRandomValues(new Uint8Array(16))).toString("base64url");

export type FakeUser = {
  userId: string;
  name: string;
  color: string;
  username?: string;
  password?: string;
  since: string;
  played: number;
  won: number;
  stamps: AccountStamp[];
  games: (Omit<AccountGame, "lastActiveOn"> & { lastActiveOn: string })[];
  /** As AchievementEndpoints sends them: earned in order, progress on the rest. */
  achievements: RawAchievements;
};

/** Where the trip achievements can be earned: a small stand-in for the deck data. */
export const FAKE_HINTS = {
  earlyBird: [24, 10],
  nightOwl: [24],
  dawnToDusk: [{ tileSet: 24, morning: "Lion's Head sunrise hike", evening: "Signal Hill at sunset" }],
};

export type Seat = { userId: string; name: string; template: number | null };

/** A game as the fake keeps it: seats know their user ids, which the API never shows. */
export type FakeGame = {
  id: string;
  tileSet: number;
  gameState: number;
  seats: Seat[];
  currentPlayerIndex: number;
  discards: Tile[][];
  /** Each player's own tiles, by user id; only that player is sent theirs. */
  hands: Record<string, PlayerHand>;
  winningPlayerIndex: number | null;
  activity: GameActivity[];
  destination: Destination | null;
  routeLength: number;
  /** Trails and journeys: the route's rules. */
  route?: TripRoute | null;
  /** Trails and journeys: the weather in play. */
  weather?: Weather | null;
  /** 0 Grand Tour, 1 Free play. */
  mode: GameMode;
  /** Kept off the open games list. */
  isPrivate?: boolean;
  /** People the host took out of the waiting room; they can't join again. */
  removed?: string[];
  /** Goal cards are on. A player's offer and kept goal are in their hand (`goalOffer`, `goal`). */
  goalsOn?: boolean;
  /** Goal games: the progress a goal shows once kept, by card id (the server works it out from the route). */
  goalProgress?: Record<string, GoalProgress>;
  /** Goal games, once won: each player's goal and progress, by user id, sent to everyone. */
  revealed?: Record<string, Goal>;
  /** Draw, play and discard (action types 4 to 6): the test scripts what each does to the game. */
  onMove?(type: number, body: Record<string, unknown>, userId: string, game: FakeGame): void;
};

export type Call = { method: string; path: string; userId?: string; body?: Record<string, unknown> };

type Reply = { status: number; body: unknown };

const problem = (status: number, detail: string): Reply => ({ status, body: { status, title: detail, detail } });
const ok = (body: unknown): Reply => ({ status: 200, body });

const COLORS = ["#f5b13d", "#34c18a", "#4f7fd1", "#d65a5a", "#8a6bd1", "#e8823a"];
const USERNAME = /^[A-Za-z0-9_.-]+$/;
const ActionType = { Join: 2, Leave: 3, Draw: 4, Play: 5, Discard: 6, Rename: 7, Start: 8, Template: 9, SetPrivacy: 11, SetGoals: 12, ChooseGoal: 13 };

/** The server sends UTC times without an offset. */
export const utc = (date: Date) => date.toISOString().replace("Z", "");

export class FakeApi {
  readonly users = new Map<string, FakeUser>();
  readonly games = new Map<string, FakeGame>();
  /** Friendships, requests and friend links: see FakeFriends. */
  readonly friends = new FakeFriends(this.users, this.games);
  /** Won games' replays, as the given player is sent them. A game without one is still being played. */
  readonly replays = new Map<string, (userId: string | undefined) => unknown>();
  /** /api/decks/<tileSet>: a deck's tiles and rules, by tile set. A tile set without one is not found. */
  readonly decks = new Map<number, unknown>();
  joinable: { id: string; region: number; playerCount: number; lastActiveOn: string; mode: GameMode }[] = [];
  readonly feedback: (Omit<FeedbackItem, "createdOn" | "resolvedOn"> & { createdOn: string; resolvedOn: string | null })[] = [];
  /** Every request the page made, oldest first. */
  readonly calls: Call[] = [];
  /** Session token to player id, as the Sessions table keeps them (hashed there). */
  readonly sessions = new Map<string, string>();
  private context?: BrowserContext;
  private origin = "";
  reviewKey = "review-key";
  private failures: { method: string; path: RegExp; reply: Reply }[] = [];
  private nextFeedbackId = 1;

  /** A guest this test plays as, or another player. */
  guest(name = "", extra: Partial<FakeUser> = {}): FakeUser {
    const user: FakeUser = {
      userId: tinyUuid(),
      name,
      color: COLORS[0],
      since: utc(new Date()),
      played: 0,
      won: 0,
      stamps: [],
      games: [],
      achievements: { earned: [], progress: [], hints: FAKE_HINTS },
      ...extra,
    };
    this.users.set(user.userId, user);
    return user;
  }

  /** A signed-up player with a username and password. */
  member(username: string, password: string, extra: Partial<FakeUser> = {}): FakeUser {
    return this.guest(extra.name ?? username, { username, password, ...extra });
  }

  /** Every request matching `method` and `path` gets this problem response from now on. */
  fail(method: string, path: RegExp, status: number, detail: string) {
    this.failures.push({ method, path, reply: problem(status, detail) });
  }

  callsTo(method: string, path: string | RegExp) {
    return this.calls.filter((c) => c.method === method && (typeof path === "string" ? c.path === path : path.test(c.path)));
  }

  /** A game waiting for players, hosted by the first of `seats`. */
  waitingGame(tileSet: number, seats: Seat[], extra: Partial<FakeGame> = {}): FakeGame {
    return this.addGame({
      id: tinyUuid(),
      tileSet,
      gameState: 0,
      seats,
      currentPlayerIndex: 0,
      discards: [[], [], []],
      hands: {},
      winningPlayerIndex: null,
      activity: [],
      destination: null,
      routeLength: 10,
      mode: 0,
      ...extra,
    });
  }

  addGame(game: FakeGame) {
    this.games.set(game.id, game);
    return game;
  }

  /** The game as `userId` is sent it. */
  view(game: FakeGame, userId: string | undefined): Game {
    const hand = userId ? game.hands[userId] : undefined;
    const winner = game.winningPlayerIndex == null ? null : game.hands[game.seats[game.winningPlayerIndex]?.userId];
    return {
      id: game.id,
      tileSet: game.tileSet,
      maxPlayers: 4,
      minPlayers: 2,
      gameState: game.gameState,
      players: game.seats.map((s) => ({
        name: s.name,
        isMe: s.userId === userId,
        template: s.template,
        goal: game.gameState === 2 ? (game.revealed?.[s.userId] ?? null) : null,
      })),
      currentPlayerIndex: game.currentPlayerIndex,
      discards: game.discards,
      me: hand ?? null,
      winningPlayer: winner ? { tileSet: winner.tileSet, tileInHand: winner.tileInHand, slots: winner.slots } : null,
      winningPlayerIndex: game.winningPlayerIndex,
      activity: game.activity,
      destination: game.destination,
      routeLength: game.routeLength,
      mode: game.mode,
      isPrivate: !!game.isPrivate,
      removedMe: !!userId && !!game.removed?.includes(userId),
      goalsOn: !!game.goalsOn,
      route: game.route ?? null,
      weather: game.weather ?? null,
    };
  }

  /**
   * Answers the API paths of the page's own origin (`baseURL`), and refuses every other outside host so nothing leaves
   * the machine.
   */
  async attach(context: BrowserContext, baseURL: string) {
    this.context = context;
    this.origin = new URL(baseURL).origin;
    await context.route(
      (url) => url.hostname !== "127.0.0.1",
      (route) => route.abort(),
    );
    await context.route(
      (url) => url.origin === this.origin && (url.pathname.startsWith("/api/") || url.pathname.startsWith("/gameHub")),
      (route) => this.handle(route),
    );
  }

  /** Signs this browser in as `user`, as if it had been here before: a session of theirs in the cookie. */
  async signIn(user: FakeUser) {
    const token = crypto.randomUUID();
    this.sessions.set(token, user.userId);
    await this.context!.addCookies([{ name: SESSION_COOKIE, value: token, url: this.origin, httpOnly: true, sameSite: "Strict" }]);
  }

  /** The player this browser's session cookie belongs to, if it has a live one. */
  async signedIn(): Promise<FakeUser | undefined> {
    const cookie = (await this.context!.cookies(this.origin)).find((c) => c.name === SESSION_COOKIE);
    const userId = cookie && this.sessions.get(cookie.value);
    return userId ? this.users.get(userId) : undefined;
  }

  private async signOut(token: string | undefined) {
    if (token) this.sessions.delete(token);
    await this.context!.clearCookies({ name: SESSION_COOKIE });
  }

  private async handle(route: Route) {
    const request = route.request();
    const url = new URL(request.url());
    const path = url.pathname.slice(1);
    const headers = await request.allHeaders();
    const token = headers["cookie"]
      ?.split(";")
      .map((c) => c.trim().split("="))
      .find(([name]) => name === SESSION_COOKIE)?.[1];
    const userId = token ? this.sessions.get(token) : undefined;
    const body = request.postData() ? (JSON.parse(request.postData()!) as Record<string, unknown>) : undefined;
    this.calls.push({ method: request.method(), path, userId, body });

    const failure = this.failures.find((f) => f.method === request.method() && f.path.test(path));
    const reply = failure?.reply ?? (await this.answer(request.method(), path, url.searchParams, token, userId, body ?? {}, headers["x-review-key"]));
    await route.fulfill({ status: reply.status, contentType: "application/json", body: JSON.stringify(reply.body) });
  }

  private async answer(
    method: string,
    path: string,
    query: URLSearchParams,
    token: string | undefined,
    userId: string | undefined,
    body: Record<string, unknown>,
    reviewKey: string | undefined,
  ): Promise<Reply> {
    // the SignalR hub isn't faked: the page falls back to its own requests
    if (path.startsWith("gameHub")) return problem(404, "Not found");

    // a cookie whose session has ended is refused, as SessionAuthenticationHandler does
    if (token && !userId && path !== "api/me" && path !== "api/account/logout") return problem(401, "Unauthorized");

    if (method === "GET" && path === "api/me") {
      const known = userId ? this.users.get(userId) : undefined;
      if (known) return ok({ userId: known.userId, name: known.name, color: known.color, ...(known.username ? { username: known.username } : {}) });
      const user = this.guest();
      await this.signIn(user);
      return ok({ userId: user.userId, name: "" });
    }

    if (method === "POST" && path === "api/account/logout") {
      await this.signOut(token);
      return ok({});
    }

    if (path.startsWith("api/feedback/review")) return this.review(method, path, query, reviewKey);

    if (!userId) return problem(401, "Unauthorized");
    // like the server, an account row is made the first time a player id is seen
    const user = this.users.get(userId) ?? this.guest("", { userId });
    this.users.set(userId, user);

    if (path.startsWith("api/account")) return this.account(method, path, token, user, body);
    if (path.startsWith("api/friends") || /^api\/games\/[^/]+\/friends/.test(path)) return this.friends.answer(method, path, user);

    if (method === "POST" && path === "api/feedback") {
      const id = this.nextFeedbackId++;
      this.feedback.push({
        id,
        createdOn: utc(new Date()),
        userId,
        name: String(body.name ?? ""),
        kind: body.kind as FeedbackItem["kind"],
        message: String(body.message),
        page: (body.page as string) ?? null,
        deck: (body.deck as string) ?? null,
        place: (body.place as string) ?? null,
        placeName: (body.placeName as string) ?? null,
        resolvedOn: null,
      });
      return ok({ id });
    }

    if (method === "GET" && path === "api/games/joinable") return ok(this.joinable);

    const deck = path.match(/^api\/decks\/(\d+)$/);
    if (method === "GET" && deck) {
      const found = this.decks.get(Number(deck[1]));
      return found ? ok(found) : problem(404, "Not Found");
    }

    if (method === "GET" && path === "api/tour") return ok({ decks: this.tour(user), then: this.history(user) });

    const create = path.match(/^api\/games\/create\/(\d+)$/);
    if (method === "POST" && create) {
      const tileSet = Number(create[1]);
      const mode = Number(query.get("mode") ?? 0) as GameMode;
      const closed = mode === 0 ? this.visaNeeded(user, tileSet) : null;
      if (closed) return problem(400, closed);
      const isPrivate = query.get("private") === "true";
      const game = this.waitingGame(tileSet, [{ userId, name: user.name, template: null }], { mode, isPrivate });
      return ok(this.view(game, userId));
    }

    const earned = path.match(/^api\/games\/([^/]+)\/achievements$/);
    if (method === "GET" && earned) {
      const { earned: all, progress } = user.achievements;
      const nearly = progress.filter((p) => p.have > 0 && p.have < p.need).sort((a, b) => b.have / b.need - a.have / a.need)[0] ?? null;
      return ok({ earned: all.filter((e) => e.gameId === earned[1]), nearly });
    }

    const replay = path.match(/^api\/games\/([^/]+)\/replay$/);
    if (method === "GET" && replay) {
      const won = this.replays.get(replay[1]);
      if (won) return ok(won(userId));
      return this.games.has(replay[1]) ? problem(400, "The replay opens once the game is won") : problem(404, "Game not found");
    }

    const read = path.match(/^api\/games\/([^/]+)$/);
    if (method === "GET" && read) {
      const game = this.games.get(read[1]);
      return game ? ok(this.view(game, userId)) : problem(404, "Game not found");
    }

    const act = path.match(/^api\/games\/([^/]+)\/act\/(\d+)$/);
    if (method === "POST" && act) {
      const game = this.games.get(act[1]);
      if (!game) return problem(404, "Game not found");
      const error = this.act(game, Number(act[2]), body, userId);
      return error ?? ok(this.view(game, userId));
    }

    return problem(404, `The fake API has no ${method} ${path}`);
  }

  private act(game: FakeGame, type: number, body: Record<string, unknown>, userId: string): Reply | undefined {
    const seat = game.seats.findIndex((s) => s.userId === userId);
    switch (type) {
      case ActionType.Join: {
        if (seat !== -1) return problem(400, "You are already in the game");
        if (game.removed?.includes(userId)) return problem(400, "The host removed you from this game");
        const closed = game.mode === 0 ? this.visaNeeded(this.users.get(userId)!, game.tileSet) : null;
        if (closed) return problem(400, closed);
        if (game.seats.length >= 4) return problem(400, "Player limit hit");
        if (game.destination && body.template == null) return problem(400, "Pick a template to join");
        game.seats.push({ userId, name: String(body.name ?? ""), template: (body.template as number) ?? null });
        return;
      }
      case ActionType.Leave: {
        if (typeof body.seat !== "number") {
          game.seats.splice(seat, 1);
          return;
        }
        // the host removes someone by the seat and name they saw, as the server does
        if (seat !== 0) return problem(400, "Only the host can remove players");
        const target = game.seats[body.seat];
        if (body.seat === 0 || target?.name !== body.name) return problem(400, "The seats changed; look again before removing anyone");
        game.seats.splice(body.seat, 1);
        game.removed = [...(game.removed ?? []), target.userId];
        return;
      }
      case ActionType.SetPrivacy:
        if (seat !== 0) return problem(400, "Only the host can make the game private");
        game.isPrivate = !!body.private;
        return;
      case ActionType.SetGoals:
        if (seat !== 0) return problem(400, "Only the host can turn goal cards on or off");
        game.goalsOn = !!body.on;
        return;
      case ActionType.ChooseGoal: {
        const mine = game.hands[userId];
        const chosen = mine?.goalOffer?.find((g) => g.id === body.goal);
        if (!mine || !chosen) return problem(400, "Choose one of the three goals you were dealt");
        mine.goal = { ...chosen, progress: game.goalProgress?.[chosen.id] ?? { met: false, have: 0, need: 1, counting: [] } };
        mine.goalOffer = null;
        mine.nextActionTypes = game.currentPlayerIndex === seat ? [ActionType.Draw] : [];
        game.activity.push({
          seq: game.activity.length + 1, at: null, type: 17, player: seat, name: game.seats[seat].name, pile: null, tile: null,
          swappedOut: null, stop: null, previousName: null, region: null, template: null, goal: chosen.id,
        });
        return;
      }
      case ActionType.Rename:
        game.seats[seat].name = String(body.newName);
        return;
      case ActionType.Template:
        game.seats[seat].template = body.template as number;
        return;
      case ActionType.Start:
        if (seat !== 0) return problem(400, "Only the host can start the game");
        game.gameState = 1;
        return;
      default:
        if (!game.onMove) return problem(400, "Not your turn");
        game.onMove(type, body, userId, game);
        return;
    }
  }

  /** /api/tour for `user`: the tree with their stamps, and visas worked out as GrandTour.cs does. */
  tour(user: FakeUser) {
    const won = (tileSet: number | null) => tileSet !== null && (user.stamps.find((s) => s.tileSet === tileSet)?.won ?? 0) > 0;
    const byId = new Map(TOUR_TREE.map((row) => [row[0], row]));
    const visa = (id: string): boolean => {
      const [, , kind, parents] = byId.get(id)!;
      return kind === 0 || parents.every((p) => won(byId.get(p)![4]));
    };
    return TOUR_TREE.map(([id, name, kind, parents, tileSet]) => {
      const stamp = user.stamps.find((s) => s.tileSet === tileSet);
      return { id, name, kind, parents, tileSet, played: stamp?.played ?? 0, won: stamp?.won ?? 0, visa: visa(id) };
    });
  }

  /**
   * The past's tree for `user`, as GrandTour.cs works it out: regions give no visa, a deck with no history deck above it
   * is open to everyone, and the rest need a win on each parent.
   */
  history(user: FakeUser) {
    const won = (tileSet: number | null) => tileSet !== null && (user.stamps.find((s) => s.tileSet === tileSet)?.won ?? 0) > 0;
    const byId = new Map(HISTORY_TREE.map((row) => [row[0], row]));
    const visa = (id: string): boolean => {
      const [, , kind, parents] = byId.get(id)!;
      return kind === 6 || parents.filter((p) => byId.get(p)![2] !== 6).every((p) => won(byId.get(p)![4]));
    };
    return HISTORY_TREE.map(([id, name, kind, parents, tileSet, year]) => {
      const stamp = user.stamps.find((s) => s.tileSet === tileSet);
      return { id, name, kind, parents, tileSet, played: stamp?.played ?? 0, won: stamp?.won ?? 0, visa: visa(id), year };
    });
  }

  /** Why `user` can't play a Grand Tour game on `tileSet`, as the server words it, or null if they can. */
  private visaNeeded(user: FakeUser, tileSet: number) {
    const decks = this.tour(user);
    const deck = decks.find((d) => d.tileSet === tileSet);
    if (!deck || deck.visa || deck.played > 0) return null;
    const byId = new Map(decks.map((d) => [d.id, d]));
    const missing = deck.parents.map((p) => byId.get(p)!).filter((d) => d.won === 0).map((d) => d.name);
    const names = missing.length > 1 ? `${missing.slice(0, -1).join(", ")} and ${missing[missing.length - 1]}` : missing[0];
    return `Win a game on ${names} to get a visa for ${deck.name}.`;
  }

  private async account(method: string, path: string, token: string | undefined, user: FakeUser, body: Record<string, unknown>): Promise<Reply> {
    const signedIn = (u: FakeUser) => ({ userId: u.userId, name: u.name, color: u.color, username: u.username });
    const password = typeof body.password === "string" ? body.password : "";
    // the server's rules; of its common passwords, only "password" itself and its decorations
    const newPasswordProblem = (p: string, username: string | undefined) =>
      passwordProblem(p, username) ??
      (/^[^a-z]*p[a@]ssw[o0]rd[^a-z]*$/i.test(p) ? "That password is too common. A few unrelated words together work well." : null);

    if (method === "GET" && path === "api/account") {
      return ok({
        name: user.name,
        color: user.color,
        since: user.since,
        username: user.username ?? null,
        played: user.played,
        won: user.won,
        stamps: user.stamps,
        games: user.games,
        achievements: user.achievements,
      });
    }

    if (method === "POST" && path === "api/account/profile") {
      if (typeof body.color === "string") {
        if (!COLORS.includes(body.color)) return problem(400, "Pick one of the offered colours.");
        user.color = body.color;
      }
      if (typeof body.name === "string") user.name = body.name.trim().slice(0, 40);
      return ok({ name: user.name, color: user.color });
    }

    if (method === "POST" && path === "api/account/register") {
      const username = String(body.username ?? "").trim();
      if (username.length < 3 || username.length > 20) return problem(400, "Usernames are 3 to 20 characters.");
      if (!USERNAME.test(username)) return problem(400, "Usernames can use letters, numbers, dots, dashes and underscores.");
      const weak = newPasswordProblem(password, username);
      if (weak) return problem(400, weak);
      if (user.username) return problem(409, `You're already signed up as ${user.username}.`);
      if (this.byUsername(username)) return problem(409, "That username is taken. Try another.");
      user.username = username;
      user.password = password;
      if (!user.name) user.name = username;
      // a new session for the same player, as Sessions.SwitchAsync does
      await this.signOut(token);
      await this.signIn(user);
      return ok(signedIn(user));
    }

    if (method === "POST" && path === "api/account/login") {
      const account = this.byUsername(String(body.username ?? "").trim());
      if (!account || account.password !== password) return problem(401, "Wrong username or password.");
      await this.signOut(token);
      await this.signIn(account);
      return ok(signedIn(account));
    }

    if (method === "POST" && path === "api/account/password") {
      if (!user.username) return problem(400, "Sign up first to set a password.");
      if (body.current !== user.password) return problem(400, "Your current password isn't right.");
      const weak = newPasswordProblem(password, user.username);
      if (weak) return problem(400, weak);
      user.password = password;
      // other browsers' sessions end
      for (const [other, id] of this.sessions) if (id === user.userId && other !== token) this.sessions.delete(other);
      return ok({});
    }

    return problem(404, `The fake API has no ${method} ${path}`);
  }

  private byUsername(username: string) {
    const wanted = username.toUpperCase();
    return [...this.users.values()].find((u) => u.username?.toUpperCase() === wanted);
  }

  private review(method: string, path: string, query: URLSearchParams, key: string | undefined): Reply {
    if (key !== this.reviewKey) return problem(401, "Wrong review key.");
    if (method === "GET") {
      const status = query.get("status") ?? "open";
      const items = this.feedback
        .filter((f) => status === "all" || (status === "resolved") === !!f.resolvedOn)
        .sort((a, b) => b.id - a.id);
      const resolved = this.feedback.filter((f) => f.resolvedOn).length;
      return ok({ items, open: this.feedback.length - resolved, resolved });
    }
    const [, id, action] = path.match(/review\/(\d+)\/(\w+)$/) ?? [];
    const index = this.feedback.findIndex((f) => f.id === Number(id));
    if (index === -1) return problem(404, "Not found");
    if (action === "resolve") this.feedback[index].resolvedOn = utc(new Date());
    if (action === "reopen") this.feedback[index].resolvedOn = null;
    if (action === "delete") this.feedback.splice(index, 1);
    return ok({});
  }
}
