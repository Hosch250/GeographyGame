import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { markGuideSeen } from "./guideSeen";
import "./guide.css";

/** The page's sections, in order: the contents list and each section's heading. */
const SECTIONS = {
  goal: "The goal",
  start: "Your first turns",
  turn: "A turn",
  decks: "Kinds of deck",
  tour: "Grand Tour and Free play",
  tips: "Tips",
} as const;

function Section({ id, children }: { id: keyof typeof SECTIONS; children: ReactNode }) {
  return (
    <section id={id}>
      <h2>{SECTIONS[id]}</h2>
      {children}
    </section>
  );
}

/** A stop in an example route; `linked` says whether it links to the stop before it. */
type DemoStop = { name: string; linked?: boolean; transport?: boolean };

/** A row of stops with the links between them: a tick where two stops join up, a cross where they don't. */
function RouteDemo({ stops, caption }: { stops: DemoStop[]; caption: string }) {
  return (
    <figure className="gd-demo">
      <ol aria-label={caption}>
        {stops.map((s, i) => (
          <li key={s.name}>
            {i > 0 && (
              <span className={s.linked ? "gd-link ok" : "gd-link no"} aria-label={s.linked ? "links" : "doesn't link"}>
                {s.linked ? "✓" : "✗"}
              </span>
            )}
            <span className={s.transport ? "gd-stop transport" : "gd-stop"}>{s.name}</span>
          </li>
        ))}
      </ol>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

const FINISHED: DemoStop[] = [
  { name: "Portugal" },
  { name: "Spain", linked: true },
  { name: "France", linked: true },
  { name: "Germany", linked: true },
  { name: "Baltic Sea", linked: true, transport: true },
  { name: "Sweden", linked: true },
];
const BROKEN: DemoStop[] = [{ name: "Portugal" }, { name: "France", linked: false }, { name: "Germany", linked: true }];

/** The contents list, with a way back to the games. */
function Contents() {
  return (
    <nav className="gd-toc" aria-label="On this page">
      <h2>On this page</h2>
      <ol>
        {Object.entries(SECTIONS).map(([id, title]) => (
          <li key={id}>
            <a href={`#${id}`}>{title}</a>
          </li>
        ))}
      </ol>
      <Link to="/" className="gd-play">
        Find a game →
      </Link>
    </nav>
  );
}

/** The goal: a route of stops that each link to the next. */
function GoalSection() {
  return (
    <Section id="goal">
      <p>
        Your route is a row of stops: ten on a continent deck. It's finished when every stop is filled and each one links to the next.
        Two places link when they share a border.
      </p>
      <RouteDemo stops={FINISHED} caption="Every stop links to the next: a finished stretch of route." />
      <p>
        Transport links are tiles too: seas, rivers, roads, railways, flights and cruises. The Baltic Sea links every country on its
        shore, so it can sit between Germany and Sweden. A route can't start or end on a transport link.
      </p>
      <RouteDemo stops={BROKEN} caption="Portugal doesn't border France: this route needs Spain between them." />
    </Section>
  );
}

/** The first turns, filling an empty route. */
function StartSection() {
  return (
    <Section id="start">
      <p>
        Routes start empty. On each of your first turns, draw a tile and put it in any empty stop. It doesn't have to link to anything
        yet. Once every player's route is full, the discard piles open and the race begins.
      </p>
    </Section>
  );
}

/** What a turn is. */
function TurnSection() {
  return (
    <Section id="turn">
      <ol className="gd-steps">
        <li>
          <b>Draw one tile:</b> the top of the deck, or the top tile of one of the three discard piles.
        </li>
        <li>
          <b>Swap it into one of your stops,</b> and discard the tile that was there onto a pile. Or keep your route as it is and discard
          the tile you drew.
        </li>
        <li>
          <b>Play passes on</b> to the next player.
        </li>
      </ol>
      <p>
        The first player to finish their route wins. The discard piles are open to everyone, so watch what the others throw away and
        what they pick up. The line at the top of the game screen always says what to do next.
      </p>
    </Section>
  );
}

/** How continents, countries and cities, and trails and journeys play. */
function DecksSection() {
  return (
    <Section id="decks">
      <h3>Continents: border chains</h3>
      <p>Ten stops, each bordering the next, as above.</p>

      <h3>Countries and cities: trips of days</h3>
      <p>
        In decks like Spain, Iceland, Berlin and Rome, your route is a trip of days. Before the start you pick a plan: which days are
        full days, and which split into a morning and an afternoon.
      </p>
      <ul>
        <li>A full-day place fills a full day.</li>
        <li>A half-day place fills a morning or an afternoon. Some are mornings only or afternoons only.</li>
        <li>Each stop still has to link to the next.</li>
      </ul>
      <p>On your first turns you only draw tiles that fit an empty slot. Lit slots show where the tile in your hand can go.</p>

      <h3>Trails and journeys</h3>
      <p>Here your route fills as you go, and a tile you place stays there for good.</p>
      <ul>
        <li>A trail climbs through its stages in order: the start, walks, camps and the finish.</li>
        <li>
          A journey visits several cities with travel days between them. The stop before a travel day needs a gateway: an airport,
          station or port.
        </li>
        <li>Draw a weather tile and it closes its day to everyone until your next turn.</li>
        <li>If your route can no longer be finished, you can put one of your placed tiles back on a pile instead of taking your turn.</li>
      </ul>
    </Section>
  );
}

/** The Grand Tour and Free play. */
function TourSection() {
  return (
    <Section id="tour">
      <p>
        <b>Grand Tour</b> games build your passport. The six continents are open to everyone. Win a game on a deck to earn visas for
        the decks inside it: Europe opens Spain, Iceland, Berlin and Rome. Every game you finish stamps your passport, and some earn
        achievements.
      </p>
      <p>
        <b>Free play</b> opens every deck to anyone, but its games don't earn stamps, visas or achievements.
      </p>
    </Section>
  );
}

/** Tips for new players. */
function TipsSection() {
  return (
    <Section id="tips">
      <ul>
        <li>
          Explore a deck in the <Link to="/atlas">Atlas</Link> before you play, to see which places border which. No account or game
          needed.
        </li>
        <li>In a game, click a place on the map to open its Guidebook: its borders in the deck, and facts about it.</li>
        <li>The Map menu colours the map by landscape, altitude, climate, rain or holidays. It's there to explore, not for points.</li>
        <li>A tile in the middle of your route needs two neighbours, so places with many borders are easier to fit.</li>
      </ul>
      <Link to="/" className="gd-play">
        Find a game →
      </Link>
    </Section>
  );
}

/** How to play, for new players: the goal, a turn, the kinds of deck, the Grand Tour and some tips. */
export default function GuidePage() {
  useEffect(() => markGuideSeen(), []);

  return (
    <main id="main" className="guide">
      <Contents />

      <article className="gd-body">
        <h1>How to play</h1>
        <p className="gd-lead">
          Geo.Games is a race to plan a trip. Everyone builds a route across the same map one tile at a time, and the first to finish a
          route that joins up wins. 2 to 4 players.
        </p>

        <GoalSection />
        <StartSection />
        <TurnSection />
        <DecksSection />
        <TourSection />
        <TipsSection />
      </article>
    </main>
  );
}
