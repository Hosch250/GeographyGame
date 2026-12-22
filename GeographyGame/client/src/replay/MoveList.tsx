import { Fragment, useEffect, useMemo, useRef } from "react";
import type { Replay } from "../api/replay";
import { Avatar } from "../game/primitives/Avatar";
import { moveText, type Move, type View } from "./model";

const turnName = (turn: number) => (turn === 0 ? "Dealing the routes" : `Turn ${turn}`);

/** Every move, grouped by turn. The ones at the frame shown are marked; clicking one jumps to it. */
export function MoveList({ replay, moves, at, view, onGo }: { replay: Replay; moves: Move[]; at: number; view: View; onGo(frame: number): void }) {
  const list = useRef<HTMLOListElement>(null);
  const texts = useMemo(() => moves.map((m) => moveText(replay, m, view)), [replay, moves, view]);

  // keep the current move in the middle of the list, without scrolling the page
  useEffect(() => {
    const ol = list.current;
    const current = ol?.querySelector<HTMLElement>("li.cur");
    if (ol && current) {
      ol.scrollTop = current.offsetTop - ol.offsetTop - ol.clientHeight / 2 + current.offsetHeight / 2;
    }
  }, [at]);

  return (
    <ol className="rpl-moves" ref={list}>
      {moves.map((move, i) => {
        const turn = replay.frames[move.frame].turn;
        const heading = i === 0 || replay.frames[moves[i - 1].frame].turn !== turn;
        const state = move.frame < at ? "past" : move.frame === at ? "cur" : "";
        const seat = move.entry.player;
        return (
          <Fragment key={move.entry.seq}>
            {heading && <li className="rpl-turn">{turnName(turn)}</li>}
            <li className={state}>
              <button type="button" onClick={() => onGo(move.frame)}>
                {seat != null ? (
                  <Avatar name={replay.players[seat]?.name ?? "?"} index={seat} size="sm" />
                ) : (
                  <span className="av sm rpl-sys" aria-hidden="true">
                    ★
                  </span>
                )}
                <span>{texts[i]}</span>
                <small>{move.frame + 1}</small>
              </button>
            </li>
          </Fragment>
        );
      })}
    </ol>
  );
}
