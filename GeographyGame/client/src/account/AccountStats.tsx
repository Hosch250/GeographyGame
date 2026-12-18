import type { ReactNode } from "react";
import { ACHIEVEMENTS } from "../achievements/catalog";
import type { Account } from "../api/account";
import { STAMP_DECKS } from "./stamps/stampPages";

function StatTile({ value, of, label, highlight }: { value: ReactNode; of?: number; label: string; highlight?: boolean }) {
  return (
    <div className={highlight ? "stat hl" : "stat"}>
      <b>
        {value}
        {of !== undefined && <span className="of"> / {of}</span>}
      </b>
      <span>{label}</span>
    </div>
  );
}

/** The player's totals: games, wins, win rate, stamps and achievements. */
export function AccountStats({ account }: { account: Account }) {
  const winRate = account.played ? `${Math.round((100 * account.won) / account.played)}%` : "–";
  const achievements = new Set(account.achievements.earned.map((e) => e.id)).size;
  return (
    <div className="acct-stats">
      <StatTile value={account.played} label="Games played" />
      <StatTile value={account.won} label="Wins" highlight />
      <StatTile value={winRate} label="Win rate" />
      <StatTile value={account.stamps.length} of={STAMP_DECKS.length} label="Stamps collected" />
      <StatTile value={achievements} of={ACHIEVEMENTS.length} label="Achievements" />
    </div>
  );
}
