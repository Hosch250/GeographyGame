import type { FakeGame, FakeUser } from "./fakeApi";

type Reply = { status: number; body: unknown };
const problem = (status: number, detail: string): Reply => ({ status, body: { status, title: detail, detail } });
const ok = (body: unknown): Reply => ({ status: 200, body });
const utc = (date: Date) => date.toISOString().replace("Z", "");

/** One side of a friendship or a request, as the Friends table keeps them. */
type Row = { from: string; to: string; accepted: boolean; since: string };

/**
 * Friends, as FriendEndpoints answers: signed-up players ask from a game they shared or by a friend link, the other
 * accepts, and friends see each other's profile. The friendship's handle is simply the other player's user id here.
 */
export class FakeFriends {
  readonly rows: Row[] = [];
  readonly codes = new Map<string, string>();

  private readonly users: Map<string, FakeUser>;
  private readonly games: Map<string, FakeGame>;

  constructor(users: Map<string, FakeUser>, games: Map<string, FakeGame>) {
    this.users = users;
    this.games = games;
  }

  /** Makes `a` and `b` friends, as if one had asked and the other accepted. */
  befriend(a: FakeUser, b: FakeUser) {
    const since = utc(new Date());
    this.rows.push({ from: a.userId, to: b.userId, accepted: true, since }, { from: b.userId, to: a.userId, accepted: true, since });
  }

  /** A request from `from` to `to`, waiting for an answer. */
  ask(from: FakeUser, to: FakeUser) {
    this.rows.push({ from: from.userId, to: to.userId, accepted: false, since: utc(new Date()) });
  }

  answer(method: string, path: string, me: FakeUser): Reply {
    const inGame = path.match(/^api\/games\/([^/]+)\/friends(?:\/(\d+))?$/);
    if (inGame) return this.game(method, inGame[1], inGame[2], me);

    if (method === "GET" && path === "api/friends/invite") return problem(405, "Method not allowed");
    const invite = path.match(/^api\/friends\/invite\/([^/]+)$/);
    if (invite) {
      const owner = [...this.codes].find(([, code]) => code === invite[1])?.[0];
      const user = owner ? this.users.get(owner) : undefined;
      if (!user) return problem(404, "This friend link doesn't work any more. Ask for a new one.");
      if (method === "GET") return ok({ name: user.name, color: user.color, ...this.state(me, user) });
      if (!me.username) return problem(403, "Sign up to add friends.");
      return this.request(me, user);
    }

    if (!me.username) return problem(403, "Sign up to add friends.");

    if (method === "GET" && path === "api/friends") {
      const view = (id: string, since: string) => {
        const u = this.users.get(id)!;
        return { id, name: u.name, color: u.color, since };
      };
      return ok({
        friends: this.rows.filter((r) => r.from === me.userId && r.accepted).map((r) => view(r.to, r.since)),
        incoming: this.rows.filter((r) => r.to === me.userId && !r.accepted).map((r) => view(r.from, r.since)),
        outgoing: this.rows.filter((r) => r.from === me.userId && !r.accepted).map((r) => view(r.to, r.since)),
        inviteCode: this.code(me),
      });
    }
    if (method === "POST" && path === "api/friends/invite") {
      this.codes.delete(me.userId);
      return ok({ inviteCode: this.code(me) });
    }

    const one = path.match(/^api\/friends\/([^/]+)(\/accept|\/profile)?$/);
    if (!one) return problem(404, "Not found");
    const [, id, action] = one;
    const other = this.users.get(id);
    if (method === "POST" && action === "/accept") {
      const request = this.rows.find((r) => r.from === id && r.to === me.userId && !r.accepted);
      if (!request || !other) return problem(404, "That friend request isn't waiting any more.");
      this.remove(me.userId, id);
      this.befriend(me, other);
      return ok({ state: "Friends", friendId: id });
    }
    if (method === "DELETE" && !action) {
      this.remove(me.userId, id);
      return ok({ state: "None", friendId: null });
    }
    if (method === "GET" && action === "/profile") {
      if (!other || !this.rows.some((r) => r.from === me.userId && r.to === id && r.accepted)) {
        return problem(404, "Only friends can see each other's profiles.");
      }
      const games = other.games.filter((g) => g.result === "Won" || g.result === "Lost").slice(0, 10);
      return ok({ name: other.name, color: other.color, since: other.since, username: null, played: other.played, won: other.won, stamps: other.stamps, games, achievements: other.achievements });
    }
    return problem(404, "Not found");
  }

  private game(method: string, gameId: string, seat: string | undefined, me: FakeUser): Reply {
    const game = this.games.get(gameId);
    if (!game || !game.seats.some((s) => s.userId === me.userId)) return problem(404, "Game not found");
    if (method === "GET" && seat === undefined) {
      const players = game.seats
        .map((s, index) => ({ seat: index, user: this.users.get(s.userId), name: s.name }))
        .filter((p) => p.user?.username && p.user.userId !== me.userId)
        .map((p) => ({ seat: p.seat, name: p.name, ...(me.username ? this.state(me, p.user!) : { state: "None", friendId: null }) }));
      return ok({ signedUp: !!me.username, players });
    }
    if (method === "POST" && seat !== undefined) {
      if (!me.username) return problem(403, "Sign up to add friends.");
      const other = this.users.get(game.seats[Number(seat)]?.userId ?? "");
      if (!other) return problem(404, "There's no player in that seat to add.");
      return this.request(me, other);
    }
    return problem(404, "Not found");
  }

  private request(me: FakeUser, other: FakeUser): Reply {
    if (other.userId === me.userId) return problem(400, "That's you.");
    const { state } = this.state(me, other);
    if (state === "Friends" || state === "Sent") return ok({ state, friendId: other.userId });
    if (state === "Received") {
      this.remove(me.userId, other.userId);
      this.befriend(me, other);
      return ok({ state: "Friends", friendId: other.userId });
    }
    this.ask(me, other);
    return ok({ state: "Sent", friendId: other.userId });
  }

  private state(me: FakeUser, other: FakeUser) {
    if (me.userId === other.userId) return { state: "Self", friendId: null };
    const mine = this.rows.find((r) => r.from === me.userId && r.to === other.userId);
    if (mine) return { state: mine.accepted ? "Friends" : "Sent", friendId: other.userId };
    if (this.rows.some((r) => r.from === other.userId && r.to === me.userId)) return { state: "Received", friendId: other.userId };
    return { state: "None", friendId: null };
  }

  private remove(a: string, b: string) {
    for (let i = this.rows.length - 1; i >= 0; i--) {
      const r = this.rows[i];
      if ((r.from === a && r.to === b) || (r.from === b && r.to === a)) this.rows.splice(i, 1);
    }
  }

  private code(me: FakeUser) {
    if (!this.codes.has(me.userId)) this.codes.set(me.userId, `code${me.userId.replaceAll("-", "").slice(0, 12)}`);
    return this.codes.get(me.userId)!;
  }
}
