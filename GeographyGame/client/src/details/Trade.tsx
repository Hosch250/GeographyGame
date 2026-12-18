import { fmtMoney } from "./format";
import { Missing, YearTag } from "./Missing";
import { SourceRef } from "./SourceRef";
import type { CountryFacts, Figure, Goods, Source } from "./types";

function TradeTotal({ label, figure, sources }: { label: string; figure: Figure | null; sources: Source[] }) {
  if (!figure) {
    return <div className="pd-stat pd-meta">{label} not listed</div>;
  }
  return (
    <div className="pd-stat">
      <div className="pd-meta">
        {label}
        {figure.year != null && ` · ${figure.year}`}
        <SourceRef index={figure.source} sources={sources} />
      </div>
      <div className="v">{fmtMoney(figure.value)}</div>
    </div>
  );
}

/** The main goods traded, as bars by share when the source gives shares, else as a list. */
function GoodsBlock({ label, goods, facts }: { label: string; goods: Goods | null; facts: CountryFacts }) {
  if (!goods || goods.items.length === 0) {
    return (
      <>
        <div className="pd-subh">{label}</div>
        <Missing facts={facts} name={facts.name}>
          Not listed by an allowed source.
        </Missing>
      </>
    );
  }
  const maxShare = Math.max(0, ...goods.items.map((item) => item.share ?? 0));
  return (
    <>
      <div className="pd-subh">
        {label} <YearTag year={goods.year} />
        <SourceRef index={goods.source} sources={facts.sources} />
      </div>
      {maxShare > 0 ? (
        <div className="pd-goods">
          {goods.items.map((item) => (
            <div className="pd-good" key={item.name}>
              <span>{item.name}</span>
              <b>{item.share != null ? `${item.share}%` : ""}</b>
              <div className="pd-gbar">
                <i style={{ width: `${((item.share ?? 0) / maxShare) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <ul className="pd-list">
          {goods.items.map((item) => (
            <li key={item.name}>{item.name}</li>
          ))}
        </ul>
      )}
    </>
  );
}

/** Export and import totals, then the main goods each way. */
export function TradeSection({ facts }: { facts: CountryFacts }) {
  return (
    <section className="pd-sec">
      <h4>Trade</h4>
      {facts.exports || facts.imports ? (
        <div className="pd-stats">
          <TradeTotal label="Exports" figure={facts.exports} sources={facts.sources} />
          <TradeTotal label="Imports" figure={facts.imports} sources={facts.sources} />
        </div>
      ) : (
        <Missing facts={facts} name={facts.name}>
          Trade totals not available.
        </Missing>
      )}
      <GoodsBlock label="Main exports" goods={facts.exportGoods} facts={facts} />
      <GoodsBlock label="Main imports" goods={facts.importGoods} facts={facts} />
    </section>
  );
}
