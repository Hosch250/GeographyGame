import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AchievementsSection from "../achievements/AchievementsSection";
import { ACCOUNT_COLORS } from "../api/account";
import { Toast } from "../ui/Toast";
import { useUser } from "../user/userContext";
import { AccountDialogs, type AccountDialogKind } from "./AccountDialogs";
import { AccountStats } from "./AccountStats";
import { FriendsSection, FriendsSignUp } from "../friends/FriendsSection";
import { useFriends } from "../friends/useFriends";
import { AccountTabs, type AccountTab } from "./AccountTabs";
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
  const navigate = useNavigate();
  const friends = useFriends(!!account?.username);
  // the open tab is in the address, so a friend's page can link back to /account#friends
  const tab: AccountTab = hash === "#friends" ? "friends" : "passport";
  const onTab = (next: AccountTab) => navigate({ hash: next === "friends" ? "#friends" : "" }, { replace: true });

  // the end-of-game card links to #achievements, which only exists once the account has loaded
  const loaded = !!account;
  useEffect(() => {
    if (loaded && hash === "#achievements") document.getElementById("achievements")?.scrollIntoView({ block: "start" });
  }, [loaded, hash]);

  const dismissToast = useCallback(() => setToast(undefined), []);

  if (error) {
    return (
      <main id="main" className="acct">
        <p className="acct-error" role="alert">
          {error}
        </p>
      </main>
    );
  }
  if (!account || !me) {
    return (
      <main id="main" className="acct">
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
    <main id="main" className="acct">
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
        <AccountTabs tab={tab} onTab={onTab} requests={friends.friends?.incoming.length ?? 0}>
          {tab === "passport" ? (
            <>
              <AccountStats account={account} />
              <div className="acct-cols">
                <StampBook stamps={account.stamps} achievements={account.achievements} />
                <RecentGames games={account.games} />
              </div>
              <AchievementsSection achievements={account.achievements} />
            </>
          ) : account.username ? (
            <FriendsSection state={friends} />
          ) : (
            <FriendsSignUp onSignUp={() => setDialog("register")} />
          )}
        </AccountTabs>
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
      <Toast message={toast} onDismiss={dismissToast} ms={2400} />
    </main>
  );
}
