import { useEffect, useRef, type CSSProperties } from "react";
import type { AchievementHints } from "../api/achievements";
import { categoryOf, TIERS, TRIPLE_CROWN } from "./catalog";
import Medal from "./Medal";
import { deckLabel, formatDay, type AchievementItem } from "./model";

/** How to earn an achievement, when it was earned, and what's done so far, in a dialog. */
export default function AchievementDetail({
  item,
  items,
  hints,
  onClose,
}: {
  item: AchievementItem;
  /** Every achievement, for the Home turf ladder. */
  items: AchievementItem[];
  hints: AchievementHints;
  onClose(): void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const { def, earned, progress } = item;
  const locked = !earned;
  const hidden = def.secret && locked;
  const cat = categoryOf(def);

  let extra = null;
  if (def.need) {
    extra = (
      <>
        <div className="ladder">
          {TIERS.map((t, i) => {
            const got = items.find((x) => x.def.id === t.id)?.earned;
            return (
              <span key={t.id} className="ladder-step">
                {i > 0 && (
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                )}
                <span className={`rung${got ? " got" : ""}${t.id === def.id ? " here" : ""}`}>
                  {t.icon} {t.name}
                  <small>{t.need} in a row</small>
                </span>
              </span>
            );
          })}
        </div>
        {item.decks.length > 0 && (
          <>
            <p className="note">Earned for:</p>
            <div className="chips">
              {item.decks.map((e) => (
                <span key={e.gameId}>
                  <b>{deckLabel(e.deck!)}</b> · {formatDay(e.on)}
                </span>
              ))}
            </div>
          </>
        )}
        {progress?.deck != null && (
          <p className="run">
            Current run: {deckLabel(progress.deck)}, {progress.have} in a row
          </p>
        )}
      </>
    );
  } else if (def.id === "triple") {
    extra = (
      <>
        <p className="note">The three trails:</p>
        <div className="chips">
          {TRIPLE_CROWN.map((t) => (
            <span key={t.id}>
              {t.icon} <b>{t.name}</b> · {progress?.done?.includes(t.id) || earned ? "won" : "coming later"}
            </span>
          ))}
        </div>
      </>
    );
  } else if (def.id === "early" || def.id === "owl") {
    const decks = def.id === "early" ? hints.earlyBird : hints.nightOwl;
    extra = (
      <>
        <p className="note">Possible in these decks:</p>
        <div className="chips">
          {decks.map((t) => (
            <span key={t}>{deckLabel(t)}</span>
          ))}
        </div>
      </>
    );
  } else if (def.id === "dawn") {
    extra = (
      <>
        <p className="note">Pairs that border each other:</p>
        <div className="chips">
          {hints.dawnToDusk.map((p) => (
            <span key={p.tileSet}>
              <b>{deckLabel(p.tileSet)}</b> · {p.morning} → {p.evening}
            </span>
          ))}
        </div>
      </>
    );
  } else if (def.id === "tmpl" && progress?.done?.length) {
    extra = <p className="note">Won with template {progress.done.join(" and ")} so far.</p>;
  }

  return (
    <dialog
      ref={ref}
      className="ach-detail"
      aria-labelledby="ach-detail-title"
      onClose={onClose}
      onClick={(ev) => {
        // a click on the backdrop lands on the dialog element itself
        if (ev.target === ref.current) ref.current?.close();
      }}
    >
      <div className="detail" style={{ "--c": cat.color } as CSSProperties}>
        <div className="detail-top">
          <Medal def={def} locked={locked} />
          <div>
            <div className="cat">{cat.name}</div>
            <h3 id="ach-detail-title">{hidden ? "A secret achievement" : def.name}</h3>
          </div>
        </div>
        {earned ? (
          <p className="earned-on">
            ✓ Earned {formatDay(earned.on)}
            {earned.why && !def.need ? `: ${earned.why}` : ""}
          </p>
        ) : progress && !def.need ? (
          <p className="earned-on so-far">
            {progress.have} of {progress.need} so far
          </p>
        ) : null}
        <p className="how">
          {hidden ? "It's a surprise. It turns up when you do something unusual in a game." : def.how}
        </p>
        {!hidden && extra}
        <div className="acts">
          <button type="button" autoFocus onClick={() => ref.current?.close()}>
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}
