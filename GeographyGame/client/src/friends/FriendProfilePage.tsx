import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import AchievementsSection from "../achievements/AchievementsSection";
import type { Account } from "../api/account";
import { friendsApi } from "../api/friends";
import { AccountStats } from "../account/AccountStats";
import { RecentGames } from "../account/games/RecentGames";
import { StampBook } from "../account/stamps/StampBook";
import { FriendDot } from "./FriendDot";
import { dayText } from "./format";
import "../account/account.css";
import "./friends.css";

/** A friend's passport, as only their friends can see it: stats, stamps, achievements and recent finished games. */
export default function FriendProfilePage() {
  const id = useParams().friendId ?? "";
  const [friend, setFriend] = useState<Account>();
  const [error, setError] = useState<string>();

  useEffect(() => {
    let live = true;
    friendsApi.profile(id).then(
      (f) => live && setFriend(f),
      (e: Error) => live && setError(e.message),
    );
    return () => {
      live = false;
    };
  }, [id]);

  useEffect(() => {
    document.title = friend ? `${friend.name}'s passport · Geo.Games` : "A friend's passport · Geo.Games";
  }, [friend]);

  if (error || !friend) {
    return (
      <main id="main" className="acct">
        <p className={error ? "acct-error" : "acct-loading"} role={error ? "alert" : undefined}>
          {error ?? "Loading your friend's passport…"}
        </p>
      </main>
    );
  }

  return (
    <main id="main" className="acct">
      <div className="acct-side">
        <Link className="fr-back" to="/account#friends">
          ← Your friends
        </Link>
        <section className="paper fr-card" aria-label={`${friend.name}'s passport`}>
          <div className="fr-head">
            <FriendDot name={friend.name} color={friend.color} />
            <div className="fr-name">{friend.name}</div>
          </div>
          <p>Playing since {dayText(friend.since)}.</p>
        </section>
      </div>

      <div className="acct-main">
        <h1>{friend.name}'s passport</h1>
        <AccountStats account={friend} />
        <div className="acct-cols">
          <StampBook stamps={friend.stamps} achievements={friend.achievements} />
          <RecentGames games={friend.games} empty={`${friend.name} hasn't finished a game yet.`} />
        </div>
        <AchievementsSection achievements={friend.achievements} />
      </div>
    </main>
  );
}
