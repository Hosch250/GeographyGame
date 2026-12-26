import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Replay } from "../api/replay";
import { ActivityType, GameMode } from "../api/types";
import { AddFriends } from "../friends/AddFriends";
import { Brand } from "../game/primitives/Brand";
import ThemeToggle from "../ui/ThemeToggle";
import { titleOf, type Mark, type Move, type View } from "./model";

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

type Props = {
  replay: Replay;
  moves: Move[];
  marks: Mark[];
  at: number;
  view: View;
  /** The play controls, centred in the bar; `row` puts them on a row of their own and keeps the bar in view on scroll. */
  controls?: ReactNode;
  row?: boolean;
};

/** The replay's title bar: the deck, who won and how, the play controls, a link to this move and view, and the way back. */
export function ReplayHeader({ replay, moves, marks, at, view, controls, row }: Props) {
  const [copied, setCopied] = useState(false);
  const winner = replay.players[replay.winningPlayerIndex];
  // a round is a turn for everyone, so it matches the turns each player counts on their account page
  const rounds = Math.ceil(replay.turns / replay.players.length);
  const reshuffles = marks.filter((m) => m.icon === "↻").length;
  const taken = moves.filter((m) => m.entry.type === ActivityType.TookFromDiscard).length;
  const summary = [count(rounds, "round", "rounds"), count(reshuffles, "reshuffle", "reshuffles"), `${count(taken, "discard", "discards")} taken`].join(" · ");

  const copyLink = async () => {
    const url = `${window.location.origin}/${replay.id}/replay#move=${at + 1}&view=${view}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copy the replay link", url);
    }
  };

  return (
    <header className={`glass rpl-head${controls ? " with-ctl" : ""}${row ? " ctl-row" : ""}`}>
      <Brand />
      <span className="rpl-pill">Replay</span>
      <div className="rpl-title">
        <strong>
          {titleOf(replay)} · {replay.mode === GameMode.FreePlay ? "Free play" : "Grand Tour"}
        </strong>
        <span>
          {winner?.isMe ? "You won" : `Won by ${winner?.name}`} in {summary}
        </span>
      </div>
      <div className="rpl-spacer" />
      {controls}
      {controls && <div className="rpl-spacer" />}
      <ThemeToggle />
      <button type="button" className="rpl-btn" onClick={copyLink}>
        {copied ? "Copied" : "Copy replay link"}
      </button>
      <Link className="rpl-btn" to={`/${replay.id}`}>
        Back to results
      </Link>
      {replay.players.some((p) => p.isMe) && <AddFriends gameId={replay.id} />}
    </header>
  );
}
