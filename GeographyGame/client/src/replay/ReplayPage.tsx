import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ApiError } from "../api/http";
import { getReplay, type Replay } from "../api/replay";
import { GamePlaceSheet } from "../details/GamePlaceSheet";
import { GameSessionContext } from "../game/hooks/GameSessionContext";
import { HoverIsoProvider } from "../game/hooks/useHoverIso";
import { useViewState } from "../game/hooks/useViewState";
import { playerColor } from "../game/players/colors";
import { Brand } from "../game/primitives/Brand";
import { GlassPanel } from "../game/primitives/GlassPanel";
import { useUser } from "../user/userContext";
import { frameGame, idleSession, linksByFrame, marksOf, movesOf, publicHands, type View } from "./model";
import { MoveList } from "./MoveList";
import { NowLine } from "./NowLine";
import { PlayControls, ReplayControls, ReplayPlayBar } from "./ReplayControls";
import { ReplayHeader } from "./ReplayHeader";
import { ReplayRows } from "./ReplayRows";
import { ReplayTable } from "./ReplayTable";
import { useReplayPlayback } from "./useReplayPlayback";
import "../game/game.css";
import "./replay.css";

/** `#move=150&view=all`: the move (1-based) and view a link opens on. */
function readHash(frames: number, seats: number): { at: number; view: View } {
  const hash = new URLSearchParams(window.location.hash.slice(1));
  const move = Number(hash.get("move"));
  const seat = Number(hash.get("view"));
  return {
    at: Number.isInteger(move) && move >= 1 ? Math.min(move, frames) - 1 : frames - 1,
    view: hash.has("view") && Number.isInteger(seat) && seat >= 0 && seat < seats ? seat : "all",
  };
}

/** The replay of a won game, at `/<game>/replay`. A game that isn't won yet goes back to the game itself. */
export default function ReplayPage() {
  const { gameId } = useParams();
  const userId = useUser().me?.userId;
  const navigate = useNavigate();
  const [replay, setReplay] = useState<Replay>();
  const [error, setError] = useState<ApiError>();

  useEffect(() => {
    if (!userId) return;
    let live = true;
    getReplay(gameId!).then(
      (loaded) => live && setReplay(loaded),
      (e) => {
        if (!live) return;
        if (e instanceof ApiError && e.status === 400) navigate(`/${gameId}`, { replace: true });
        else setError(e instanceof ApiError ? e : new ApiError(0, String(e)));
      },
    );
    return () => {
      live = false;
    };
  }, [gameId, userId, navigate]);

  if (!replay) {
    return (
      <main className="gg rpl-page">
        <GlassPanel className="center-card">
          <Brand />
          <div>
            <h2>{error ? (error.status === 404 ? "Game not found" : "Could not load the replay") : "Loading the replay…"}</h2>
            <p>{error ? (error.status === 404 ? "Check the link, or start a new game from the lobby." : error.message) : "Fetching every move."}</p>
          </div>
        </GlassPanel>
      </main>
    );
  }

  return <ReplayScreen replay={replay} />;
}

function ReplayScreen({ replay }: { replay: Replay }) {
  const frames = replay.frames;
  const [start] = useState(() => readHash(frames.length, replay.players.length));
  const playback = useReplayPlayback(frames, start.at);
  const { at, go } = playback;
  const [view, setView] = useState<View>(start.view);
  const layout = useViewState();

  const moves = useMemo(() => movesOf(replay), [replay]);
  const links = useMemo(() => linksByFrame(replay), [replay]);
  const marks = useMemo(() => marksOf(replay, links), [replay, links]);
  const hands = useMemo(() => publicHands(replay), [replay]);
  // the place sheet draws on every tile of the game, so it can list a place's links in full
  const pageGame = useMemo(
    () => ({ ...frameGame(replay, frames[at], null), winningPlayer: { tileSet: replay.tiles, tileInHand: null, slots: null } }),
    [replay, frames, at],
  );

  const views: { value: View; label: string }[] = [
    { value: "all", label: "Everything" },
    ...replay.players.map((p, seat) => ({ value: seat as View, label: p.isMe ? "As you saw it" : `As ${p.name} saw it` })),
  ];

  return (
    <GameSessionContext.Provider value={{ ...idleSession, game: pageGame }}>
      <HoverIsoProvider>
        <div className="gg rpl-page">
          <div className="rpl">
            <ReplayHeader
              replay={replay}
              moves={moves}
              marks={marks}
              at={at}
              view={view}
              controls={layout !== "mobile" ? <PlayControls replay={replay} playback={playback} /> : undefined}
              row={layout === "half"}
            />

            <main className="rpl-main">
              <section className="glass rpl-panel">
                <div className="rpl-h rpl-h-views">
                  <span>
                    Every route {view !== "all" && <small>as {replay.players[view]?.isMe ? "you" : replay.players[view]?.name} saw it during play</small>}
                  </span>
                  <span className="rpl-views">
                    <span className="rpl-seg-label">Show</span>
                    <span className="seg" role="group" aria-label="Show">
                      {views.map((v) => (
                        <button key={String(v.value)} type="button" className={view === v.value ? "on" : ""} aria-pressed={view === v.value} onClick={() => setView(v.value)}>
                          {v.value === "all" ? "👁" : <i className="rpl-dot" style={{ background: playerColor(v.value) }} />}
                          {v.label}
                        </button>
                      ))}
                    </span>
                  </span>
                </div>
                <ReplayRows replay={replay} at={at} view={view} links={links} publicHands={hands} />
                <NowLine replay={replay} moves={moves} at={at} view={view} />
              </section>
              <aside className="rpl-side">
                <section className="glass rpl-panel">
                  <div className="rpl-h">
                    The table <small>{view === "all" ? "the deck in draw order, next tile first" : "as it was in play"}</small>
                  </div>
                  <ReplayTable replay={replay} at={at} view={view} />
                </section>
                <section className="glass rpl-panel rpl-log">
                  <div className="rpl-h">
                    Every move <small>click one to jump to it</small>
                  </div>
                  <MoveList replay={replay} moves={moves} at={at} view={view} onGo={go} />
                </section>
              </aside>
            </main>

            <ReplayControls replay={replay} links={links} marks={marks} view={view} playback={playback} />
            {layout === "mobile" && <ReplayPlayBar replay={replay} playback={playback} />}
          </div>
          <GamePlaceSheet view={layout} />
        </div>
      </HoverIsoProvider>
    </GameSessionContext.Provider>
  );
}
