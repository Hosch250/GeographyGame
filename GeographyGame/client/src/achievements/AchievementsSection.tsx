import { useMemo, useState, type CSSProperties } from "react";
import type { Achievements } from "../api/achievements";
import AchievementDetail from "./AchievementDetail";
import { CATEGORIES } from "./catalog";
import Medal from "./Medal";
import { achievementItems, deckLabel, formatDay, type AchievementItem } from "./model";
import "./achievements.css";

type Filter = "all" | "earned" | "locked";

/** The account page's achievements: every one by category, earned or not, with a dialog on how to get each. */
export default function AchievementsSection({ achievements }: { achievements: Achievements }) {
  const items = useMemo(() => achievementItems(achievements), [achievements]);
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<AchievementItem>();
  const earnedCount = items.filter((i) => i.earned).length;

  return (
    <section className="paper ach-section" id="achievements" aria-labelledby="ach-title">
      <div className="ach-head">
        <div>
          <h2 id="ach-title">
            <span>Achievements</span>
          </h2>
          <span className="count">
            <b>{earnedCount}</b> of {items.length} earned · from Grand Tour games. Tap one to see how to get it.
          </span>
        </div>
        <div className="gseg" role="group" aria-label="Show">
          {(
            [
              ["all", "All"],
              ["earned", "Earned"],
              ["locked", "Not yet"],
            ] as const
          ).map(([id, label]) => (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      {CATEGORIES.map((cat) => {
        const list = items.filter((i) => i.def.cat === cat.id && (filter === "all" || (filter === "earned") === !!i.earned));
        if (!list.length) return null;
        return (
          <section key={cat.id} className="ach-group" style={{ "--c": cat.color } as CSSProperties} aria-label={cat.name}>
            <h3>
              <i aria-hidden="true" />
              {cat.name}
            </h3>
            <div className="ach-grid">
              {list.map((item) => (
                <AchievementButton key={item.def.id} item={item} onOpen={() => setOpen(item)} />
              ))}
            </div>
          </section>
        );
      })}
      {open && <AchievementDetail item={open} items={items} hints={achievements.hints} onClose={() => setOpen(undefined)} />}
    </section>
  );
}

function AchievementButton({ item, onOpen }: { item: AchievementItem; onOpen(): void }) {
  const { def, earned, progress, decks } = item;
  const locked = !earned;
  const hidden = def.secret && locked;

  let line;
  if (decks.length) {
    // newest first; a long list shortens to the latest two (the details have them all)
    const names = decks.map((e) => deckLabel(e.deck!));
    line = (
      <small>
        {names.slice(0, 2).join(", ")}
        {names.length > 2 ? ` +${names.length - 2}` : ""}
      </small>
    );
  } else if (locked && progress && progress.have > 0) {
    line = (
      <>
        <span className="prog" aria-hidden="true">
          <i style={{ width: `${(100 * progress.have) / progress.need}%` }} />
        </span>
        <small>
          {progress.deck != null ? `${deckLabel(progress.deck)}: ` : ""}
          {progress.have} / {progress.need}
        </small>
      </>
    );
  } else {
    line = <small>{hidden ? "Keep playing to find it" : earned ? `Earned ${formatDay(earned.on)}` : def.short}</small>;
  }

  return (
    <button type="button" className={`ach${locked ? " locked" : ""}`} onClick={onOpen}>
      <span className="medal-wrap">
        <Medal def={def} locked={locked} />
        {decks.length > 1 && <span className="times" aria-hidden="true">×{decks.length}</span>}
      </span>
      <b>
        {hidden ? "Secret" : def.name}
        {def.need ? <span className="tier">{def.need} in a row</span> : null}
      </b>
      {line}
    </button>
  );
}
