import type { CSSProperties, ReactNode } from "react";
import type { AchievementHints } from "../api/achievements";
import { categoryOf, TIERS, TRIPLE_CROWN } from "./catalog";
import Medal from "./Medal";
import { deckLabel, formatDay, type AchievementItem } from "./model";
import { Dialog } from "../ui/Dialog";

/** A note over a row of chips. */
function NoteChips({ note, children }: { note: string; children: ReactNode }) {
  return (
    <>
      <p className="note">{note}</p>
      <div className="chips">{children}</div>
    </>
  );
}

/** A Home turf tier: the ladder of tiers, the decks it was earned for, and the current run. */
function HomeTurf({ item, items }: { item: AchievementItem; items: AchievementItem[] }) {
  const { def, progress } = item;
  return (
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
        <NoteChips note="Earned for:">
          {item.decks.map((e) => (
            <span key={e.gameId}>
              <b>{deckLabel(e.deck!)}</b> · {formatDay(e.on)}
            </span>
          ))}
        </NoteChips>
      )}
      {progress?.deck != null && (
        <p className="run">
          Current run: {deckLabel(progress.deck)}, {progress.have} in a row
        </p>
      )}
    </>
  );
}

/** What else there is to know about one achievement, if anything. */
function Extra({ item, items, hints }: { item: AchievementItem; items: AchievementItem[]; hints: AchievementHints }) {
  const { def, earned, progress } = item;
  if (def.need) return <HomeTurf item={item} items={items} />;
  if (def.perDeck && item.decks.length > 0) {
    return (
      <NoteChips note="Earned for:">
        {item.decks.map((e) => (
          <span key={e.gameId}>
            <b>{deckLabel(e.deck!)}</b> · {e.why ?? formatDay(e.on)}
          </span>
        ))}
      </NoteChips>
    );
  }
  if (def.id === "triple") {
    return (
      <NoteChips note="The three trails:">
        {TRIPLE_CROWN.map((t) => (
          <span key={t.id}>
            {t.icon} <b>{t.name}</b> · {progress?.done?.includes(t.id) || earned ? "won" : "coming later"}
          </span>
        ))}
      </NoteChips>
    );
  }
  if (def.id === "early" || def.id === "owl") {
    return (
      <NoteChips note="Possible in these decks:">
        {(def.id === "early" ? hints.earlyBird : hints.nightOwl).map((t) => (
          <span key={t}>{deckLabel(t)}</span>
        ))}
      </NoteChips>
    );
  }
  if (def.id === "dawn") {
    return (
      <NoteChips note="Pairs that border each other:">
        {hints.dawnToDusk.map((p) => (
          <span key={p.tileSet}>
            <b>{deckLabel(p.tileSet)}</b> · {p.morning} → {p.evening}
          </span>
        ))}
      </NoteChips>
    );
  }
  if (def.id === "tmpl" && progress?.done?.length) return <p className="note">Won with template {progress.done.join(" and ")} so far.</p>;
  return null;
}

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
  const { def, earned, progress } = item;
  const locked = !earned;
  const hidden = def.secret && locked;
  const cat = categoryOf(def);

  return (
    <Dialog className="ach-detail" aria-labelledby="ach-detail-title" onClose={onClose}>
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
            {earned.why && !def.need && !def.perDeck ? `: ${earned.why}` : ""}
          </p>
        ) : progress && !def.need ? (
          <p className="earned-on so-far">
            {progress.have} of {progress.need} so far
          </p>
        ) : null}
        <p className="how">
          {hidden ? "It's a surprise. It turns up when you do something unusual in a game." : def.how}
        </p>
        {!hidden && <Extra item={item} items={items} hints={hints} />}
        <div className="acts">
          <button type="button" autoFocus onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </Dialog>
  );
}
