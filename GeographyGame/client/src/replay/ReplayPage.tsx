import { useCallback, useEffect, useMemo, useState, type CSSProperties } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ApiError } from "../api/http";
import { getReplay, type Replay } from "../api/replay";
import { ActivityType, GameMode } from "../api/types";
import { GamePlaceSheet } from "../details/GamePlaceSheet";
import { GameSessionContext } from "../game/hooks/GameSessionContext";
import { HoverIsoProvider } from "../game/hooks/useHoverIso";
import { useViewState } from "../game/hooks/useViewState";
import { playerColor } from "../game/players/colors";
import { Brand } from "../game/primitives/Brand";
import { GlassPanel } from "../game/primitives/GlassPanel";
import { useUser } from "../user/userContext";
import { MoveList } from "./MoveList";
import { finishedText, frameGame, idleSession, linksByFrame, marksOf, moveText, movesOf, publicHands, titleOf, turnStep, type View } from "./model";
import { ReplayRows } from "./ReplayRows";
import { ReplayTable } from "./ReplayTable";
import { Timeline } from "./Timeline";
import "../game/game.css";
import "./replay.css";

const SPEEDS = [1, 2, 4] as const;
const STEP_MS = 700;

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
      <div className="gg rpl-page">
        <GlassPanel className="center-card">
          <Brand />
          <div>
            <h2>{error ? (error.status === 404 ? "Game not found" : "Could not load the replay") : "Loading the replay…"}</h2>
            <p>{error ? (error.status === 404 ? "Check the link, or start a new game from the lobby." : error.message) : "Fetching every move."}</p>
          </div>
        </GlassPanel>
      </div>
    );
  }

  return <ReplayScreen replay={replay} />;
}

function ReplayScreen({ replay }: { replay: Replay }) {
  const frames = replay.frames;
  const last = frames.length - 1;
  const [start] = useState(() => readHash(frames.length, replay.players.length));
  const [at, setAt] = useState(start.at);
  const [view, setView] = useState<View>(start.view);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<(typeof SPEEDS)[number]>(1);
  const [copied, setCopied] = useState(false);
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

  const go = useCallback((i: number) => setAt(Math.max(0, Math.min(last, i))), [last]);
  // playback stops by itself on the winning move; playing from there starts again from the deal
  const running = playing && at < last;
  const togglePlay = useCallback(() => {
    if (running) {
      setPlaying(false);
      return;
    }
    if (at >= last) setAt(0);
    setPlaying(true);
  }, [running, at, last]);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setAt((i) => i + 1), STEP_MS / speed);
    return () => clearTimeout(timer);
  }, [running, at, speed]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select")) return;
      if (e.key === "ArrowRight") go(e.shiftKey ? turnStep(frames, at, 1) : at + 1);
      else if (e.key === "ArrowLeft") go(e.shiftKey ? turnStep(frames, at, -1) : at - 1);
      else if (e.key === " " && !target?.closest("button, a")) togglePlay();
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(last);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, togglePlay, frames, at, last]);

  const copyLink = async () => {
    const url = `${window.location.origin}/${replay.id}/replay#move=${at + 1}&view=${view}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copy the replay link", url);
    }
  };

  const frame = frames[at];
  const winner = replay.players[replay.winningPlayerIndex];
  // a round is a turn for everyone, so it matches the turns each player counts on their account page
  const rounds = Math.ceil(replay.turns / replay.players.length);
  const reshuffles = marks.filter((m) => m.icon === "↻").length;
  const taken = moves.filter((m) => m.entry.type === ActivityType.TookFromDiscard).length;
  const now = moves.filter((m) => m.frame === at);
  const won = at === last;
  const nextSeat = frame.player != null ? (frame.player + 1) % replay.players.length : null;
  const views: { value: View; label: string }[] = [
    { value: "all", label: "Everything" },
    ...replay.players.map((p, seat) => ({ value: seat as View, label: p.isMe ? "As you saw it" : p.name })),
  ];

  return (
    <GameSessionContext.Provider value={{ ...idleSession, game: pageGame }}>
      <HoverIsoProvider>
        <div className="gg rpl-page">
          <div className="rpl">
            <header className="glass rpl-head">
              <Brand />
              <span className="rpl-pill">Replay</span>
              <div className="rpl-title">
                <strong>
                  {titleOf(replay)} · {replay.mode === GameMode.FreePlay ? "Free play" : "Grand Tour"}
                </strong>
                <span>
                  {winner?.isMe ? "You won" : `Won by ${winner?.name}`} in {rounds} {rounds === 1 ? "round" : "rounds"} · {reshuffles} {reshuffles === 1 ? "reshuffle" : "reshuffles"} · {taken} {taken === 1 ? "discard" : "discards"} taken
                </span>
              </div>
              <div className="rpl-spacer" />
              <button type="button" className="rpl-btn" onClick={copyLink}>
                {copied ? "Copied" : "Copy replay link"}
              </button>
              <Link className="rpl-btn" to={`/${replay.id}`}>
                Back to results
              </Link>
            </header>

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
                <div className={`rpl-now ${won ? "won" : ""}`} role="status">
                  <div className="rpl-now-icon">{won ? "🏆" : "▸"}</div>
                  <div>
                    <div className="rpl-now-text">{now.map((m) => moveText(replay, m, view)).join(" ") || "The game begins."}</div>
                    <small>
                      {frame.turn === 0 ? "Dealing the routes" : `Turn ${frame.turn} of ${replay.turns}`} · move {at + 1} of {frames.length}
                      {won ? ` · ${winner?.isMe ? "You" : winner?.name} ${finishedText(replay)}.` : nextSeat != null && now.some((m) => m.entry.type === ActivityType.Discarded || m.entry.type === ActivityType.ReturnedTile) ? ` · ${replay.players[nextSeat]?.name} is up next.` : ""}
                    </small>
                  </div>
                </div>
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

            <footer className="glass rpl-foot">
              <div className="rpl-ctls">
                <button type="button" className="rpl-ctl" title="Start (Home)" aria-label="Start" onClick={() => go(0)}>⏮</button>
                <button type="button" className="rpl-ctl" title="Previous turn (Shift+←)" aria-label="Previous turn" onClick={() => go(turnStep(frames, at, -1))}>⏪</button>
                <button type="button" className="rpl-ctl" title="Previous move (←)" aria-label="Previous move" onClick={() => go(at - 1)}>◀</button>
                <button type="button" className="rpl-ctl play" title="Play or pause (Space)" aria-label={running ? "Pause" : "Play"} onClick={togglePlay}>{running ? "⏸" : "▶"}</button>
                <button type="button" className="rpl-ctl" title="Next move (→)" aria-label="Next move" onClick={() => go(at + 1)}>▶</button>
                <button type="button" className="rpl-ctl" title="Next turn (Shift+→)" aria-label="Next turn" onClick={() => go(turnStep(frames, at, 1))}>⏩</button>
                <button type="button" className="rpl-ctl" title="The winning move (End)" aria-label="The winning move" onClick={() => go(last)}>⏭</button>
              </div>
              <div className="rpl-scrub-wrap">
                <Timeline replay={replay} links={links} marks={marks} at={at} view={view} onGo={go} />
                <div className="rpl-scrub-foot">
                  <span>
                    {frame.turn === 0 ? "Dealing" : `Turn ${frame.turn} of ${replay.turns}`} · move {at + 1} of {frames.length}
                  </span>
                  <span className="rpl-legend">
                    {replay.players.map((p, seat) => (
                      <span key={seat} style={{ "--pc": playerColor(seat) } as CSSProperties}>
                        <i />
                        {p.name}
                      </span>
                    ))}
                  </span>
                </div>
              </div>
              <div className="rpl-speed">
                <div className="seg" role="group" aria-label="Speed">
                  {SPEEDS.map((s) => (
                    <button key={s} type="button" className={speed === s ? "on" : ""} aria-pressed={speed === s} onClick={() => setSpeed(s)}>
                      {s}×
                    </button>
                  ))}
                </div>
                <small>{replay.destination || replay.route ? "Links" : "Borders"} in each route, move by move</small>
              </div>
            </footer>
          </div>
          <GamePlaceSheet view={layout} />
        </div>
      </HoverIsoProvider>
    </GameSessionContext.Provider>
  );
}
