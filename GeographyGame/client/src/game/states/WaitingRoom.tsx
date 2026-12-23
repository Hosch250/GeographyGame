import { useState, type ComponentProps } from "react";
import { GamePlaceSheet } from "../../details/GamePlaceSheet";
import { gameRegionFor } from "../../HomePage/destinations";
import { useUser } from "../../user/userContext";
import { useGame, useGameSessionContext } from "../hooks/GameSessionContext";
import { useViewState } from "../hooks/useViewState";
import { GameBackdrop } from "../map/GameMap";
import { Brand } from "../primitives/Brand";
import { DeckChip } from "../primitives/DeckChip";
import { GlassPanel } from "../primitives/GlassPanel";
import { TemplatePicker } from "./TemplatePicker";
import { SeatControls } from "./waiting/SeatControls";
import { SeatList } from "./waiting/SeatList";
import { ExploreLinks, GameSettings } from "./waiting/WaitingOptions";

/**
 * Before the game starts: seats, join or leave, change your name, and (host only) start. In a destination game each
 * player also picks an itinerary template.
 */
export function WaitingRoom() {
  const game = useGame();
  const { run, busy } = useGameSessionContext();
  const { me: user } = useUser();
  const view = useViewState();

  const meIndex = game.players.findIndex((p) => p.isMe);
  const inGame = meIndex !== -1;
  const isHost = meIndex === 0;
  const full = game.players.length >= game.maxPlayers;
  const removed = !inGame && !!game.removedMe;

  // destination games: the template a visitor picks before joining; a seated player changes theirs
  const [joinTemplate, setJoinTemplate] = useState<number | null>(null);
  const pickTemplate = inGame ? (template: number) => run((api) => api.chooseTemplate(game.id, template)) : full || !user || removed ? null : setJoinTemplate;

  const hostSeats: ComponentProps<typeof SeatList>["host"] = !isHost ? undefined : {
    busy,
    onAddBot: (bot) => run((api) => api.addBot(game.id, bot)),
    onRemoveBot: (botId) => run((api) => api.removeBot(game.id, botId)),
    onRemovePlayer: (seat, name) => run((api) => api.removePlayer(game.id, seat, name)),
  };

  const { destination } = game;
  const deckName = destination?.title ?? gameRegionFor(game.tileSet).name;

  return (
    <>
      <GameBackdrop />
      <GlassPanel className={`center-card ${destination ? "wide" : ""}`}>
        <Brand />
        <div>
          <h2>{deckName}: waiting for players</h2>
          <DeckChip />
          <p>
            {game.players.length} of {game.maxPlayers} seats taken. The host starts the game once at least {game.minPlayers} players have
            joined{isHost ? ", and can fill any open seat with a bot" : ""}.
            {game.isPrivate && !isHost && " This game is private: it isn't listed on the home page."}
          </p>
        </div>
        <SeatList game={game} host={hostSeats} />
        <GameSettings />
        {destination && (
          <TemplatePicker game={game} destination={destination} busy={busy} onPick={pickTemplate} joining={inGame || full || removed ? undefined : { template: joinTemplate }} />
        )}
        <SeatControls joinTemplate={joinTemplate} />
        <ExploreLinks tileSet={game.tileSet} />
      </GlassPanel>
      <GamePlaceSheet view={view} />
    </>
  );
}
