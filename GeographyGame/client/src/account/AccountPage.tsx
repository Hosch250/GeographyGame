import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import AchievementsSection from "../achievements/AchievementsSection";
import { ACCOUNT_COLORS } from "../api/account";
import { useUser } from "../user/userContext";
import { AccountDialogs, type AccountDialogKind } from "./AccountDialogs";
import { AccountStats } from "./AccountStats";
import { RecentGames } from "./games/RecentGames";
import { PassportCard } from "./passport/PassportCard";
import { VisaPanel } from "./passport/VisaPanel";
import { StampBook } from "./stamps/StampBook";
import { useAccount } from "./useAccount";
import "./account.css";

/**
 * The player's account: a passport-style ID card with their name and colour, their stats, a stamp for every deck
 * they've finished a game on, and their recent games. Works for guests too, who can sign up from here to keep it all.
 */
export default function AccountPage() {
  const { me, setName, setColor, forget } = useUser();
  const { account, setAccount, error, clear, reload } = useAccount();
  const [dialog, setDialog] = useState<AccountDialogKind>();
  const [toast, setToast] = useState<string>();
  const { hash } = useLocation();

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

  const name = me.name.trim();
  const color = me.color ?? account.color ?? ACCOUNT_COLORS[0];
  const pickColor = (c: string) => {
    setColor(c);
    setAccount((a) => (a ? { ...a, color: c } : a));
  };
  const visa = <VisaPanel username={account.username} onOpen={setDialog} />;
  const forgetButton = (where: string) =>
    !account.username && (
      <button type="button" className={`acct-forget ${where}`} onClick={() => setDialog("forget")}>
        Forget me on this device
      </button>
    );

  return (
    <main className="acct">
      <div className="acct-side">
        <PassportCard
          account={account}
          name={name}
          color={color}
          onEditName={() => setDialog("name")}
          onPickColor={pickColor}
          visa={visa}
        />
        {forgetButton("desk-only")}
      </div>

      <div className="acct-main">
        <h1>Your account</h1>
        <AccountStats account={account} />
        <div className="acct-cols">
          <StampBook stamps={account.stamps} achievements={account.achievements} />
          <RecentGames games={account.games} />
        </div>
        <AchievementsSection achievements={account.achievements} />
      </div>

      <section className="paper acct-id mob-only" aria-label={account.username ? "Signed in" : "Sign up"}>
        {visa}
      </section>
      {forgetButton("mob-only")}

      <AccountDialogs
        open={dialog}
        name={me.name}
        username={account.username}
        onSaveName={setName}
        onLeave={(message) => {
          clear();
          forget();
          setToast(message);
        }}
        onAuthDone={(mode, message) => {
          // a new sign-in is a different account; a changed password isn't
          if (mode !== "password") reload();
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
