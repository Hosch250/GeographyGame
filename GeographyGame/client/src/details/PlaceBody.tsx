import type { ReactNode } from "react";
import { AtAGlance } from "./AtAGlance";
import { ClimateSection } from "./Climate";
import { ConnectionsSection } from "./Connections";
import { CultureSection } from "./Culture";
import { HistorySection } from "./History";
import { LandSection } from "./Land";
import { PopulationSection } from "./Population";
import { SourceRef } from "./SourceRef";
import { SourcesSection } from "./Sources";
import { TradeSection } from "./Trade";
import type { CountryFacts, DeckFacts, TransportFacts } from "./types";

type Props = {
  /** The tile's code, as in the deck. */
  code: string;
  facts: CountryFacts | TransportFacts;
  deckFacts: DeckFacts;
  routeIsos?: string[];
  onSelectPlace?: (code: string) => void;
  connections?: string[];
  connectionsNote?: ReactNode;
};

/** The blurb at the top: the deck's own, else a transport link's summary. */
function Blurb({ facts }: { facts: CountryFacts | TransportFacts }) {
  if (facts.blurb) {
    return (
      <p className="pd-blurb">
        {facts.blurb.text}
        <SourceRef index={facts.blurb.source} sources={facts.sources} />
      </p>
    );
  }
  if (facts.transport && facts.about) {
    return (
      <p className="pd-blurb plain">
        {facts.about.summary}
        <SourceRef index={facts.about.source} sources={facts.sources} />
      </p>
    );
  }
  return null;
}

/** A country's sections: at a glance, people, trade, land, climate, history and culture. */
function CountryBody({ code, facts, onSelectPlace }: { code: string; facts: CountryFacts; onSelectPlace?: (code: string) => void }) {
  const { profile } = facts;
  return (
    <>
      {profile && <AtAGlance facts={facts} profile={profile} onSelectPlace={onSelectPlace} />}
      <PopulationSection facts={facts} />
      <TradeSection facts={facts} />
      {profile && <LandSection facts={facts} profile={profile} />}
      <ClimateSection climate={facts.climate} name={facts.name} sources={facts.sources} />
      {profile && <HistorySection code={code} facts={facts} profile={profile} />}
      <CultureSection facts={facts} hasBlurb={!!facts.blurb} />
    </>
  );
}

/** Everything under the sheet's header, once the facts have loaded: the blurb, the place's borders or links, then the facts. */
export function PlaceBody({ code, facts, deckFacts, routeIsos, onSelectPlace, connections, connectionsNote }: Props) {
  const nameOf = (iso: string) => deckFacts.tiles[iso]?.name ?? iso;
  return (
    <>
      <Blurb facts={facts} />
      {/* what a player looks for most, so straight under the blurb */}
      {connections && (
        <ConnectionsSection
          heading={facts.transport ? "Connects" : "Borders in this deck"}
          connections={connections}
          routeIsos={routeIsos}
          nameOf={nameOf}
          onSelectPlace={onSelectPlace}
          note={connectionsNote}
        />
      )}
      {!facts.transport && <CountryBody code={code} facts={facts} onSelectPlace={onSelectPlace} />}
      {facts.transport && facts.article && (
        <section className="pd-sec">
          <h4>Read more</h4>
          <a className="pd-chip" href={facts.article.url} target="_blank" rel="noopener noreferrer">
            {facts.article.title} on Wikipedia ↗
          </a>
        </section>
      )}
      <SourcesSection sources={facts.sources} />
    </>
  );
}
