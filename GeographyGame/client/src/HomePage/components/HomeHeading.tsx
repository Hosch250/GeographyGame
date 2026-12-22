import { Link } from "react-router-dom";
import FeedbackLink from "../../feedback/FeedbackLink";
import type { Era, TourMode } from "../tour/model";
import NewPlayerNudge from "./NewPlayerNudge";

const HEADINGS: Record<TourMode, { title: string; lead: string }> = {
  tour: {
    title: "The Grand Tour.",
    lead: "Win a game on a deck to earn visas for the decks inside it: Europe opens Spain, Iceland, Berlin and Rome. Every game you finish stamps your passport. 2 to 4 players.",
  },
  free: {
    title: "Free play.",
    lead: "Every deck is open and anyone can join. Free play games don't earn passport stamps, visas or achievements. 2 to 4 players.",
  },
};

/** The past (design/historical-geography.md): its own tree, which takes no visas from today's decks. */
const THEN_HEADINGS: Record<TourMode, { title: string; lead: string }> = {
  tour: {
    title: "The Grand Tour, in the past.",
    lead: "Decks set in one year of the past: empires as they were, old cities, trails and journeys. Today's visas don't count here. Every empire, and every deck with no empire above it, is open to start; a win on an empire opens the decks inside it.",
  },
  free: {
    title: "Free play, in the past.",
    lead: "Every deck of the past is open and anyone can join. Free play games don't earn passport stamps, visas or achievements. 2 to 4 players.",
  },
};

/** The home page's title and lead for the mode, with links to the guide, the atlas and to send feedback. */
export default function HomeHeading({ mode, era = "now" }: { mode: TourMode; era?: Era }) {
  const heading = (era === "then" ? THEN_HEADINGS : HEADINGS)[mode];
  return (
    <>
      <div className="start-head">
        <h1>{heading.title}</h1>
        <div className="start-links">
          <Link to="/guide" className="atlas-link" title="How to play: the goal, a turn and the kinds of deck.">
            📖 How to play
          </Link>
          <Link to="/atlas" className="atlas-link" title="Explore every deck on a map. No account or game needed.">
            🧭 Atlas
          </Link>
          <FeedbackLink className="atlas-link" />
        </div>
      </div>
      <p className="lead">{heading.lead}</p>
      <NewPlayerNudge />
    </>
  );
}
