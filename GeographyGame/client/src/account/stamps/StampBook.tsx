import { useMemo, useState } from "react";
import type { Achievements } from "../../api/achievements";
import type { AccountStamp } from "../../api/account";
import { StampKey } from "./StampKey";
import { StampPage } from "./StampPage";
import { StampPager } from "./StampPager";
import { stampPages, STAMP_DECKS } from "./stampPages";
import { StampTabs } from "./StampTabs";

type Props = { stamps: AccountStamp[]; achievements: Achievements };

/** The passport's stamp book: a stamp for every deck, a page at a time, with a tab for each continent. */
export function StampBook({ stamps, achievements }: Props) {
  const pages = useMemo(() => stampPages(stamps), [stamps]);
  /** The page picked; until one is, the first page with a stamp. */
  const [page, setPage] = useState<number | null>(null);
  const at = Math.min(page ?? Math.max(0, pages.findIndex((p) => p.got > 0)), pages.length - 1);
  const collected = stamps.length;

  return (
    <section className="paper acct-stamps" aria-labelledby="stamps-title">
      <h2 id="stamps-title">
        <span>Stamps</span>
        <span>{collected ? `${collected} of ${STAMP_DECKS.length}` : "Finish any game to earn one"}</span>
      </h2>
      <StampTabs pages={pages} at={at} onPage={setPage} />
      <div className="stamp-page">
        <StampPage page={pages[at]} stamps={stamps} achievements={achievements} />
        <StampPager at={at} count={pages.length} onPage={setPage} />
      </div>
      <StampKey />
    </section>
  );
}
