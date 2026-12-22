import { useCallback, useEffect, useState, type ReactNode } from "react";
import { accountApi } from "../api/account";
import { request } from "../api/http";
import type { Me } from "../api/types";
import { userContext } from "./userContext";

/**
 * The player playing in this browser. Anyone can play without doing anything: on a first visit the server makes a
 * guest with a new user id and signs the browser in with a session cookie, which is HttpOnly so no script here can
 * read it. The user id is only an identifier. Signing up or logging in gives the browser the account's session;
 * logging out ends it. Name and colour changes are saved to the player's account, which is where `/api/me` reads them
 * from; that save is best effort and never blocks play.
 */
export default function UserProvider({ children }: { children: ReactNode }) {
  const [me, setMe] = useState<Me>();

  useEffect(() => {
    if (me) return;
    let cancelled = false;
    request<Me>("GET", "api/me").then(
      (fetched) => !cancelled && setMe(fetched),
      () => {
        // the API is down: the pages say so as their own calls fail, and a reload asks again
      },
    );
    return () => {
      cancelled = true;
    };
  }, [me]);

  const update = useCallback(
    (change: Partial<Me>) => {
      if (!me) return;
      setMe({ ...me, ...change });
      accountApi()
        .saveProfile({ name: change.name, color: change.color })
        .catch(() => {
          // this page keeps it; the account catches up the next time it's saved
        });
    },
    [me],
  );

  // a name can't be blank: the account refuses one, so this page mustn't take it either
  const setName = useCallback(
    (name: string) => {
      const trimmed = name.trim();
      if (trimmed) update({ name: trimmed });
    },
    [update],
  );
  const setColor = useCallback((color: string) => update({ color }), [update]);

  // the server has already given the browser the account's session
  const switchTo = useCallback((account: Me) => setMe(account), []);

  // once the session has ended, /api/me makes the browser a new guest
  const forget = useCallback(() => {
    accountApi()
      .logout()
      .catch(() => {
        // the session may already be gone; starting over as a guest is still right
      })
      .finally(() => setMe(undefined));
  }, []);

  return <userContext.Provider value={{ me, setName, setColor, switchTo, forget }}>{children}</userContext.Provider>;
}
