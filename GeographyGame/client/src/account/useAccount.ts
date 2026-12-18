import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { accountApi, type Account } from "../api/account";
import { useUser } from "../user/userContext";

/**
 * Loads the player's account and keeps it in step with this browser: an older browser's name is saved to the account,
 * and a browser signed up before it remembered usernames learns its own.
 */
export function useAccount() {
  const { me, switchTo } = useUser();
  const userId = me?.userId;
  const api = useMemo(() => (userId ? accountApi(userId) : undefined), [userId]);
  const [account, setAccount] = useState<Account>();
  const [error, setError] = useState<string>();
  // bumped to load the account again: signing up keeps the player id, so `api` alone wouldn't change
  const [loads, setLoads] = useState(0);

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

  // names were once kept only in the browser: give the account this browser's name, once per load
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

  /** Drops the loaded account, as when this browser becomes someone else. */
  const clear = useCallback(() => setAccount(undefined), []);
  /** Drops the loaded account and fetches it again. */
  const reload = useCallback(() => {
    setAccount(undefined);
    setLoads((n) => n + 1);
  }, []);

  return { account, setAccount, error, clear, reload };
}
