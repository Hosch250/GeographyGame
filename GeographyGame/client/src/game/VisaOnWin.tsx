import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getTour } from "../api/tour";
import { GameMode, GameState, type Game } from "../api/types";
import { buildTour, visasFromWin, type Tour, type TourNode } from "../HomePage/tour/model";
import VisaGranted from "../HomePage/tour/VisaGranted";
import { useUser } from "../user/userContext";

const SEEN_KEY = (gameId: string) => `visa-seen-${gameId}`;

/**
 * When the player wins a Grand Tour game that opens new decks, shows the Visa granted card, once per game. "See the
 * tour" goes home to the level the new decks are on, where they pulse; for a history deck, in the past's tree.
 */
export default function VisaOnWin({ game }: { game: Game }) {
  const { me } = useUser();
  const navigate = useNavigate();
  const [card, setCard] = useState<{ tour: Tour; from: TourNode; decks: TourNode[] }>();
  const asked = useRef(false);

  const won =
    game.gameState === GameState.Finished &&
    game.mode === GameMode.GrandTour &&
    game.winningPlayerIndex !== null &&
    game.players[game.winningPlayerIndex]?.isMe === true;

  useEffect(() => {
    if (!won || !me || asked.current || localStorage.getItem(SEEN_KEY(game.id))) return;
    asked.current = true;
    getTour().then(
      ({ decks, then }) => {
        localStorage.setItem(SEEN_KEY(game.id), "1");
        // a history deck's win opens decks in the past's tree
        const past = !!then?.some((d) => d.tileSet === game.tileSet);
        const tour = past ? buildTour(then!, "then") : buildTour(decks);
        const from = tour.nodes.find((n) => n.tileSet === game.tileSet);
        const granted = visasFromWin(tour, game.tileSet);
        if (from && granted.length) setCard({ tour, from, decks: granted });
      },
      () => {
        // no card is better than an error over the winning board; the home page shows the new visas anyway
      },
    );
  }, [won, me, game.id, game.tileSet]);

  if (!card) return null;
  const { tour, from, decks } = card;
  const level = tour.childrenOf(from.id).length ? from.id : (from.parents[0] ?? "world");
  return (
    <VisaGranted
      tour={tour}
      from={from}
      decks={decks}
      onClose={() => setCard(undefined)}
      onSeeTour={() => navigate(`/?at=${encodeURIComponent(level)}&fresh=${decks.map((d) => encodeURIComponent(d.id)).join(",")}${tour.era === "then" ? "&era=then" : ""}`)}
    />
  );
}
