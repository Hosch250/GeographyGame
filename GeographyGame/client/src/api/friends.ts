import { parseAccount, parseUtc, type Account, type RawAccount } from "./account";
import { request } from "./http";

/** Where the player stands with another player (FriendContracts.cs). */
export type FriendState = "None" | "Friends" | "Sent" | "Received" | "Self";

/** Another player in the friends list: never their username or user id, only the friendship's handle. */
export type Friend = { id: string; name: string; color: string; since: Date };

export type Friends = { friends: Friend[]; incoming: Friend[]; outgoing: Friend[]; inviteCode: string };

/** Whose friend link this is. */
export type FriendInvite = { name: string; color: string; state: FriendState; friendId: string | null };

/** A signed-up player in a game the player was in. */
export type GameFriend = { seat: number; name: string; state: FriendState; friendId: string | null };

export type GameFriends = { signedUp: boolean; players: GameFriend[] };

export type FriendResult = { state: FriendState; friendId: string | null };

type RawFriend = Omit<Friend, "since"> & { since: string };
const parseFriends = (raw: Omit<Friends, "friends" | "incoming" | "outgoing"> & Record<"friends" | "incoming" | "outgoing", RawFriend[]>): Friends => ({
  ...raw,
  friends: raw.friends.map((f) => ({ ...f, since: parseUtc(f.since) })),
  incoming: raw.incoming.map((f) => ({ ...f, since: parseUtc(f.since) })),
  outgoing: raw.outgoing.map((f) => ({ ...f, since: parseUtc(f.since) })),
});

/** The address a friend link opens. */
export const inviteUrl = (code: string) => `${window.location.origin}/invite/${code}`;

/** The signed-up player's friends; the session cookie says who that is. A guest gets a 403. */
export const friendsApi = {
  list: async () => parseFriends(await request("GET", "api/friends")),
  /** A new friend link; the old one stops working. */
  newInvite: () => request<{ inviteCode: string }>("POST", "api/friends/invite", {}),
  invite: (code: string) => request<FriendInvite>("GET", `api/friends/invite/${encodeURIComponent(code)}`),
  askByInvite: (code: string) => request<FriendResult>("POST", `api/friends/invite/${encodeURIComponent(code)}`, {}),
  accept: (id: string) => request<FriendResult>("POST", `api/friends/${encodeURIComponent(id)}/accept`, {}),
  /** Removes a friend, declines their request, or takes back one sent. */
  remove: (id: string) => request<FriendResult>("DELETE", `api/friends/${encodeURIComponent(id)}`),
  profile: async (id: string): Promise<Account> => parseAccount(await request<RawAccount>("GET", `api/friends/${encodeURIComponent(id)}/profile`)),
  inGame: (gameId: string) => request<GameFriends>("GET", `api/games/${encodeURIComponent(gameId)}/friends`),
  askFromGame: (gameId: string, seat: number) => request<FriendResult>("POST", `api/games/${encodeURIComponent(gameId)}/friends/${seat}`, {}),
};
