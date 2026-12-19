import type { BrowserContext, Route } from "@playwright/test";
import { FAKE_API } from "../playwright.config";
import type { AccountGame, AccountStamp } from "../src/api/account";
import type { RawAchievements } from "../src/api/achievements";
import type { FeedbackItem } from "../src/api/feedback";
import type { Destination, Game, GameActivity, GameMode, PlayerHand, Tile } from "../src/api/types";
import { passwordProblem } from "../src/account/credentialRules";
import { TOUR_TREE } from "./tourTree";

/**
 * A stand-in for the GeographyGame API, answering the client's requests inside the browser. It keeps just enough state
 * for the pages under test, and answers with the shapes and messages of the real endpoints (AccountEndpoints.cs,
 * FeedbackEndpoints.cs, Program.cs). Tests seed it, drive the page, then check what it was sent through `calls`.
 */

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
  /** 0 Grand Tour, 1 Free play. */
  mode: GameMode;
  /** Draw, play and discard (action types 4 to 6): the test scripts what each does to the game. */
  onMove?(type: number, body: Record<string, unknown>, userId: string, game: FakeGame): void;
};

export type Call = { method: string; path: string; userId?: string; body?: Record<string, unknown> };

type Reply = { status: number; body: unknown };

const problem = (status: number, detail: string): Reply => ({ status, body: { status, title: detail, detail } });
const ok = (body: unknown): Reply => ({ status: 200, body });

const COLORS = ["#f5b13d", "#34c18a", "#4f7fd1", "#d65a5a", "#8a6bd1", "#e8823a"];
const USERNAME = /^[A-Za-z0-9_.-]+$/;
const ActionType = { Join: 2, Leave: 3, Draw: 4, Play: 5, Discard: 6, Rename: 7, Start: 8, Template: 9 };

/** The server sends UTC times without an offset. */
export const utc = (date: Date) => date.toISOString().replace("Z", "");

export class FakeApi {
  readonly users = new Map<string, FakeUser>();
  readonly games = new Map<string, FakeGame>();
  joinable: { id: string; region: number; playerCount: number; lastActiveOn: string; mode: GameMode }[] = [];
  readonly feedback: (Omit<FeedbackItem, "createdOn" | "resolvedOn"> & { createdOn: string; resolvedOn: string | null })[] = [];
  /** Every request the page made, oldest first. */
  readonly calls: Call[] = [];
  reviewKey = "review-key";
  private failures: { method: string; path: RegExp; reply: Reply }[] = [];
  private nextFeedbackId = 1;

  /** A guest this test plays as, or another player. */
  guest(name = "", extra: Partial<FakeUser> = {}): FakeUser {
    const user: FakeUser = {
      userId: crypto.randomUUID(),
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
      id: crypto.randomUUID().replaceAll("-", "").slice(0, 22),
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
      players: game.seats.map((s) => ({ name: s.name, isMe: s.userId === userId, template: s.template })),
      currentPlayerIndex: game.currentPlayerIndex,
      discards: game.discards,
      me: hand ?? null,
      winningPlayer: winner ? { tileSet: winner.tileSet, tileInHand: winner.tileInHand, slots: winner.slots } : null,
      winningPlayerIndex: game.winningPlayerIndex,
      activity: game.activity,
      destination: game.destination,
      routeLength: game.routeLength,
      mode: game.mode,
    };
  }

  /** Answers every request to the fake API host, and refuses every other outside host so nothing leaves the machine. */
  async attach(context: BrowserContext) {
    await context.route(
      (url) => url.hostname !== "127.0.0.1" && url.origin !== FAKE_API,
      (route) => route.abort(),
    );
    await context.route(`${FAKE_API}/**`, (route) => this.handle(route));
  }

  private async handle(route: Route) {
    const request = route.request();
    const headers = {
      "Access-Control-Allow-Origin": request.headers()["origin"] ?? "*",
      "Access-Control-Allow-Headers": "Authorization, Content-Type, X-Review-Key",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Credentials": "true",
    };
    if (request.method() === "OPTIONS") {
      await route.fulfill({ status: 204, headers });
      return;
    }

    const url = new URL(request.url());
    const path = url.pathname.slice(1);
    const auth = request.headers()["authorization"];
    const userId = auth?.startsWith("Basic ") ? auth.slice(6) : undefined;
    const body = request.postData() ? (JSON.parse(request.postData()!) as Record<string, unknown>) : undefined;
    this.calls.push({ method: request.method(), path, userId, body });

    const failure = this.failures.find((f) => f.method === request.method() && f.path.test(path));
    const reply =
      failure?.reply ??
      this.answer(request.method(), path, url.searchParams, userId, body ?? {}, request.headers()["x-review-key"]);
    await route.fulfill({ status: reply.status, headers, contentType: "application/json", body: JSON.stringify(reply.body) });
  }

  private answer(
    method: string,
    path: string,
    query: URLSearchParams,
    userId: string | undefined,
    body: Record<string, unknown>,
    reviewKey: string | undefined,
  ): Reply {
    // the SignalR hub isn't faked: the page falls back to its own requests
    if (path.startsWith("gameHub")) return problem(404, "Not found");

    if (method === "GET" && path === "api/me") {
      const user = this.guest();
      return ok({ userId: user.userId, name: user.name });
    }

    if (path.startsWith("api/feedback/review")) return this.review(method, path, query, reviewKey);

    if (!userId) return problem(401, "Unauthorized");
    // like the server, an account row is made the first time a player id is seen
    const user = this.users.get(userId) ?? this.guest("", { userId });
    this.users.set(userId, user);

    if (path.startsWith("api/account")) return this.account(method, path, user, body);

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

    if (method === "GET" && path === "api/tour") return ok({ decks: this.tour(user) });

    const create = path.match(/^api\/games\/create\/(\d+)$/);
    if (method === "POST" && create) {
      const tileSet = Number(create[1]);
      const mode = Number(query.get("mode") ?? 0) as GameMode;
      const closed = mode === 0 ? this.visaNeeded(user, tileSet) : null;
      if (closed) return problem(400, closed);
      const game = this.waitingGame(tileSet, [{ userId, name: user.name, template: null }], { mode });
      return ok(this.view(game, userId));
    }

    const earned = path.match(/^api\/games\/([^/]+)\/achievements$/);
    if (method === "GET" && earned) {
      const { earned: all, progress } = user.achievements;
      const nearly = progress.filter((p) => p.have > 0 && p.have < p.need).sort((a, b) => b.have / b.need - a.have / a.need)[0] ?? null;
      return ok({ earned: all.filter((e) => e.gameId === earned[1]), nearly });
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
        const closed = game.mode === 0 ? this.visaNeeded(this.users.get(userId)!, game.tileSet) : null;
        if (closed) return problem(400, closed);
        if (game.seats.length >= 4) return problem(400, "Player limit hit");
        if (game.destination && body.template == null) return problem(400, "Pick a template to join");
        game.seats.push({ userId, name: String(body.name ?? ""), template: (body.template as number) ?? null });
        return;
      }
      case ActionType.Leave:
        game.seats.splice(seat, 1);
        return;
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
      return kind === 0 || parents.every((p) => (byId.get(p)![4] === null ? visa(p) : won(byId.get(p)![4])));
    };
    return TOUR_TREE.map(([id, name, kind, parents, tileSet]) => {
      const stamp = user.stamps.find((s) => s.tileSet === tileSet);
      return { id, name, kind, parents, tileSet, played: stamp?.played ?? 0, won: stamp?.won ?? 0, visa: visa(id) };
    });
  }

  /** Why `user` can't play a Grand Tour game on `tileSet`, as the server words it, or null if they can. */
  private visaNeeded(user: FakeUser, tileSet: number) {
    const decks = this.tour(user);
    const deck = decks.find((d) => d.tileSet === tileSet);
    if (!deck || deck.visa || deck.played > 0) return null;
    const byId = new Map(decks.map((d) => [d.id, d]));
    const needs = (id: string): typeof decks => byId.get(id)!.parents.flatMap((p) => (byId.get(p)!.tileSet === null ? needs(p) : [byId.get(p)!]));
    const missing = [...new Set(needs(deck.id).filter((d) => d.won === 0).map((d) => d.name))];
    const names = missing.length > 1 ? `${missing.slice(0, -1).join(", ")} and ${missing[missing.length - 1]}` : missing[0];
    return `Win a game on ${names} to get a visa for ${deck.name}.`;
  }

  private account(method: string, path: string, user: FakeUser, body: Record<string, unknown>): Reply {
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
      return ok(signedIn(user));
    }

    if (method === "POST" && path === "api/account/login") {
      const account = this.byUsername(String(body.username ?? "").trim());
      if (!account || account.password !== password) return problem(401, "Wrong username or password.");
      return ok(signedIn(account));
    }

    if (method === "POST" && path === "api/account/password") {
      if (!user.username) return problem(400, "Sign up first to set a password.");
      if (body.current !== user.password) return problem(400, "Your current password isn't right.");
      const weak = newPasswordProblem(password, user.username);
      if (weak) return problem(400, weak);
      user.password = password;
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
