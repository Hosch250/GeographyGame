import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Link, useLocation } from "react-router-dom";
import AchievementsSection from "../achievements/AchievementsSection";
import { ACHIEVEMENTS } from "../achievements/catalog";
import { tierOn } from "../achievements/model";
import { accountApi, ACCOUNT_COLORS, type Account, type AccountGame } from "../api/account";
import { ALL_DECKS, deckColor, deckName, deckTileSet, type Deck } from "../HomePage/decks";
import { destinationFor, gameRegionFor } from "../HomePage/destinations";
import { activeAgo } from "../HomePage/utils/format";
import NameDialog from "../SiteHeader/NameDialog";
import { useUser } from "../user/userContext";
import AccountDialog from "./AccountDialog";
import AuthDialog, { type AuthMode } from "./AuthDialog";
import "./account.css";

type Filter = "all" | "chain" | "trip";
type Dialog = "name" | "forget" | "logout" | AuthMode;

const RESULT_LABELS: Record<AccountGame["result"], string> = {
  Waiting: "Waiting",
  Playing: "In progress",
  Won: "Won",
  Lost: "Lost",
  Left: "Left",
};

const shortName = (name: string) =>
  name.replace("North ", "N. ").replace("South ", "S. ").replace("New Zealand", "N. Zealand");

const sinceText = (since: Date) =>
  Date.now() - since.getTime() < 86_400_000
    ? "today"
    : since.toLocaleDateString(undefined, { month: "long", year: "numeric" });

const gameNote = (game: AccountGame) => {
  const turns = `${game.turns} turn${game.turns === 1 ? "" : "s"}`;
  switch (game.result) {
    case "Waiting":
      return "Waiting for players";
    case "Playing":
      return `${turns} so far`;
    case "Left":
      return game.turns ? `Left after ${turns}` : "Left before starting";
    default:
      return turns;
  }
};

/**
 * The player's account: a passport-style ID card with their name and colour, their stats, a stamp for every deck
 * they've finished a game on, and their recent games. Works for guests too, who can sign up from here to keep it all.
 */
export default function AccountPage() {
  const { me, setName, setColor, switchTo, forget } = useUser();
  const userId = me?.userId;
  const api = useMemo(() => (userId ? accountApi(userId) : undefined), [userId]);
  const [account, setAccount] = useState<Account>();
  const [error, setError] = useState<string>();
  const [filter, setFilter] = useState<Filter>("all");
  const [dialog, setDialog] = useState<Dialog>();
  const [toast, setToast] = useState<string>();
  // bumped to load the account again: signing up keeps the player id, so `api` alone wouldn't change
  const [loads, setLoads] = useState(0);
  const { hash } = useLocation();

  useEffect(() => {
    if (!api) return;
    let cancelled = false;
    api.get().then(
      (loaded) => {
        if (cancelled) return;
        setAccount(loaded);
        setError(undefined);
      },
      (e) => !cancelled && setError(e instanceof Error ? e.message : "Couldn't load your account"),
    );
    return () => {
      cancelled = true;
    };
  }, [api, loads]);

  // names were once kept only in the browser: give the account this browser's name, once per load; and a browser
  // signed up before it remembered usernames learns its own
  const synced = useRef<Account>(undefined);
  useEffect(() => {
    if (!api || !account || !me || synced.current === account) return;
    synced.current = account;
    const name = me.name.trim();
    if (name && account.name !== name) {
      api.saveProfile({ name }).catch(() => {
        // tried again the next time the page opens
      });
    }
    if ((account.username ?? undefined) !== me.username) {
      switchTo({ ...me, username: account.username ?? undefined });
    }
  }, [api, account, me, switchTo]);

  // the end-of-game card links to #achievements, which only exists once the account has loaded
  const loaded = !!account;
  useEffect(() => {
    if (loaded && hash === "#achievements") document.getElementById("achievements")?.scrollIntoView({ block: "start" });
  }, [loaded, hash]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(undefined), 2400);
    return () => clearTimeout(timer);
  }, [toast]);

  const name = me?.name.trim() ?? "";
  const color = me?.color ?? account?.color ?? ACCOUNT_COLORS[0];
  const initial = (name[0] ?? "?").toUpperCase();

  const pickColor = (c: string) => {
    setColor(c);
    setAccount((a) => (a ? { ...a, color: c } : a));
  };

  if (error) {
    return (
      <main className="acct">
        <p className="acct-error" role="alert">
          {error}
        </p>
      </main>
    );
  }
  if (!account || !me) {
    return (
      <main className="acct">
        <p className="acct-loading">Loading your account…</p>
      </main>
    );
  }

  // border chains first, then trips, as in the design
  const stampDecks: Deck[] = [...ALL_DECKS.filter((d) => d.kind === "chain"), ...ALL_DECKS.filter((d) => d.kind === "trip")];
  const stampOf = (tileSet: number) => account.stamps.find((s) => s.tileSet === tileSet);
  const collected = account.stamps.length;
  const winRate = account.played ? `${Math.round((100 * account.won) / account.played)}%` : "–";
  const games = account.games.filter(
    (g) => filter === "all" || (filter === "trip") === !!destinationFor(g.tileSet),
  );
  const mrzName = name.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 12) || "PLAYER";
  const mrzId = (account.username ?? "guest").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10);

  const visa = account.username ? (
    <div className="acct-visa">
      <div className="t">
        <b>Signed in as {account.username}</b>
        Log in with your username and password on any device to play as this account.
      </div>
      <button type="button" className="pbtn" onClick={() => setDialog("logout")}>
        Log out
      </button>
      <button type="button" className="pbtn alt" onClick={() => setDialog("password")}>
        Change password
      </button>
    </div>
  ) : (
    <div className="acct-visa">
      <div className="t">
        <b>Visa: keep your passport</b>
        You're playing as a guest. Create an account to keep your stamps and play on any device; your games so far come
        with you.
      </div>
      <button type="button" className="pbtn" onClick={() => setDialog("register")}>
        Create account
      </button>
      <button type="button" className="pbtn alt" onClick={() => setDialog("login")}>
        Log in
      </button>
    </div>
  );

  return (
    <main className="acct">
      <div className="acct-side">
        <section className="paper acct-id" aria-label="Your passport">
          <h2>
            <span>Geo.Games · Passport</span>
            <span>{account.username ? `No. ${account.username}` : "Guest"}</span>
          </h2>
          <div className="idrow">
            <div className="photo" style={{ "--c": color } as CSSProperties} aria-hidden="true">
              <b>{initial}</b>
            </div>
            <div className="fields">
              <div className="name">
                <small>Name</small>
                <b>
                  {name || "No name yet"}
                  <button type="button" className="edit" onClick={() => setDialog("name")}>
                    Edit
                  </button>
                </b>
              </div>
              <div>
                <small>Issued</small>
                <b>{sinceText(account.since)}</b>
              </div>
              <div>
                <small>Colour</small>
                <span className="swatches" role="radiogroup" aria-label="Your colour">
                  {ACCOUNT_COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      role="radio"
                      aria-checked={color === c}
                      aria-label={`Colour ${ACCOUNT_COLORS.indexOf(c) + 1}`}
                      className="sw"
                      style={{ "--c": c } as CSSProperties}
                      onClick={() => pickColor(c)}
                    />
                  ))}
                </span>
              </div>
            </div>
          </div>
          <div className="mrz" aria-hidden="true">
            P&lt;GEO{mrzName}&lt;&lt;{"<".repeat(Math.max(2, 22 - mrzName.length))}
            <br />
            {mrzId}&lt;{account.played}W{account.won}&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;
          </div>
          <div className="visa-desk">{visa}</div>
        </section>
        {!account.username && (
          <button type="button" className="acct-forget desk-only" onClick={() => setDialog("forget")}>
            Forget me on this device
          </button>
        )}
      </div>

      <div className="acct-main">
        <h1>Your account</h1>
        <div className="acct-stats">
          <div className="stat">
            <b>{account.played}</b>
            <span>Games played</span>
          </div>
          <div className="stat hl">
            <b>{account.won}</b>
            <span>Wins</span>
          </div>
          <div className="stat">
            <b>{winRate}</b>
            <span>Win rate</span>
          </div>
          <div className="stat">
            <b>
              {collected}
              <span className="of"> / {stampDecks.length}</span>
            </b>
            <span>Stamps collected</span>
          </div>
          <div className="stat">
            <b>
              {new Set(account.achievements.earned.map((e) => e.id)).size}
              <span className="of"> / {ACHIEVEMENTS.length}</span>
            </b>
            <span>Achievements</span>
          </div>
        </div>
        <div className="acct-cols">
          <section className="paper acct-stamps" aria-labelledby="stamps-title">
            <h2 id="stamps-title">
              <span>Stamps</span>
              <span>{collected ? `${collected} of ${stampDecks.length}` : "Finish any game to earn one"}</span>
            </h2>
            <ul className="stamps">
              {stampDecks.map((deck) => {
                const tileSet = deckTileSet(deck);
                const stamp = stampOf(tileSet);
                const deckLabel = deckName(deck);
                const tier = stamp ? tierOn(account.achievements, tileSet) : undefined;
                return (
                  <li
                    key={tileSet}
                    className={`stamp${deck.kind === "trip" ? " sq" : ""}${stamp ? "" : " off"}`}
                    style={{ "--c": deckColor(deck) } as CSSProperties}
                    title={
                      stamp
                        ? `${deckLabel}: ${stamp.played} played, ${stamp.won} won${tier ? `, ${tier.name} (${tier.need} in a row)` : ""}`
                        : `${deckLabel}: not finished yet`
                    }
                  >
                    <div>
                      <b>{shortName(deckLabel)}</b>
                      <small>{stamp ? `×${stamp.played}` : "—"}</small>
                    </div>
                    {tier && (
                      <span className="tier-mark" aria-label={tier.name}>
                        {tier.icon}
                      </span>
                    )}
                    {stamp && stamp.won > 0 && (
                      <span className="star" aria-label="won">
                        ★
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="stamp-key">
              <span>○ Border chain</span>
              <span>□ Trip</span>
              <span>★ Won there</span>
              <span>Dashed: not finished yet</span>
              <span>🏡 🗝️ 🏛️ Local, Resident, Native: 3, 5 or 10 in a row</span>
            </div>
          </section>

          <section className="acct-card acct-games" aria-labelledby="games-title">
            <div className="hist-head">
              <h2 id="games-title">Recent games</h2>
              <div className="gseg" role="group" aria-label="Game type">
                {(
                  [
                    ["all", "All"],
                    ["chain", "Border chain"],
                    ["trip", "Trips"],
                  ] as const
                ).map(([id, label]) => (
                  <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
            {games.length ? (
              <ul className="grows">
                {games.map((g) => {
                  const deck = gameRegionFor(g.tileSet);
                  const live = g.result === "Playing" || g.result === "Waiting";
                  return (
                    <li key={g.id} className="grow" style={{ "--band": deck.color } as CSSProperties}>
                      <div className="gi">
                        <b>
                          {deck.name}{" "}
                          <span className={`rpill ${g.result.toLowerCase()}`}>{RESULT_LABELS[g.result]}</span>
                        </b>
                        <small>
                          {destinationFor(g.tileSet) ? "Trip" : "Border chain"} · {g.players} player
                          {g.players === 1 ? "" : "s"} · {activeAgo(g.lastActiveOn)} · {gameNote(g)}
                        </small>
                      </div>
                      <Link to={`/${g.id}`} className={live ? "abtn gold" : "abtn"}>
                        {live ? "Resume" : "View"}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="acct-empty">
                {account.games.length ? "No games of this type yet." : "No games yet. Your games show up here."}
              </p>
            )}
          </section>
        </div>
        <AchievementsSection achievements={account.achievements} />
      </div>

      <section className="paper acct-id mob-only" aria-label={account.username ? "Signed in" : "Sign up"}>
        {visa}
      </section>
      {!account.username && (
        <button type="button" className="acct-forget mob-only" onClick={() => setDialog("forget")}>
          Forget me on this device
        </button>
      )}

      <NameDialog
        key={dialog === "name" ? "open" : "closed"}
        open={dialog === "name"}
        name={me.name}
        onSave={setName}
        onClose={() => setDialog(undefined)}
      />
      <AccountDialog
        open={dialog === "forget"}
        title="Forget me on this device?"
        text={
          <>
            This browser starts over as a new guest, and this guest's games and stamps can't be brought back.{" "}
            <b className="acct-accent">Create an account first</b> to keep them.
          </>
        }
        confirm="Forget me"
        danger
        onConfirm={async () => {
          setAccount(undefined);
          forget();
          setToast("This browser is a new player now");
        }}
        onClose={() => setDialog(undefined)}
      />
      <AccountDialog
        open={dialog === "logout"}
        title={`Log out of ${account.username ?? "your account"}?`}
        text="This browser plays as a new guest until you log in again. Your account keeps everything."
        confirm="Log out"
        onConfirm={async () => {
          setAccount(undefined);
          forget();
          setToast("Logged out");
        }}
        onClose={() => setDialog(undefined)}
      />
      <AuthDialog
        key={dialog === "login" || dialog === "register" || dialog === "password" ? dialog : "auth-closed"}
        open={dialog === "login" || dialog === "register" || dialog === "password"}
        mode={dialog === "login" || dialog === "password" ? dialog : "register"}
        onDone={(message) => {
          if (dialog !== "password") {
            setAccount(undefined);
            setLoads((n) => n + 1);
          }
          setDialog(undefined);
          setToast(message);
        }}
        onClose={() => setDialog(undefined)}
      />
      {toast && (
        <div className="acct-toast" role="status">
          {toast}
        </div>
      )}
    </main>
  );
}
