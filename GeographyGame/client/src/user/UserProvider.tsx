import { useCallback, useEffect, useState, type ReactNode } from "react";
import { accountApi } from "../api/account";
import { request } from "../api/http";
import type { Me } from "../api/types";
import { userContext } from "./userContext";

const COOKIE = "user";
/** A year: the cookie is the player's identity, so it outlives the browser session. */
const MAX_AGE = 60 * 60 * 24 * 365;

function readUserCookie(): Me | undefined {
  const entry = document.cookie
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${COOKIE}=`));
  if (!entry) return undefined;

  try {
    const me = JSON.parse(decodeURIComponent(entry.substring(COOKIE.length + 1)));
    if (typeof me?.userId !== "string") return undefined;
    return {
      userId: me.userId,
      name: me.name ?? "",
      ...(typeof me.color === "string" ? { color: me.color } : {}),
      ...(typeof me.username === "string" ? { username: me.username } : {}),
    };
  } catch {
    return undefined;
  }
}

function writeUserCookie(me: Me) {
  document.cookie = `${COOKIE}=${encodeURIComponent(JSON.stringify(me))}; path=/; max-age=${MAX_AGE}; samesite=lax`;
}

function clearUserCookie() {
  document.cookie = `${COOKIE}=; path=/; max-age=0`;
}

/**
 * The player playing in this browser. Anyone can play without doing anything: a new player gets a user id from the
 * server, kept in a cookie. Signing up or logging in only changes which user id that cookie holds. Name and colour
 * changes are also saved to the player's account, so they follow the player to browsers they log in on; that save is
 * best effort and never blocks play.
 */
export default function UserProvider({ children }: { children: ReactNode }) {
  const [me, setMe] = useState<Me | undefined>(readUserCookie);

  useEffect(() => {
    if (me) return;
    let cancelled = false;
    request<Me>("GET", "api/me").then((fetched) => {
      if (cancelled) return;
      writeUserCookie(fetched);
      setMe(fetched);
    });
    return () => {
      cancelled = true;
    };
  }, [me]);

  const update = useCallback(
    (change: Partial<Me>) => {
      if (!me) return;
      const next = { ...me, ...change };
      writeUserCookie(next);
      setMe(next);
      accountApi(me.userId)
        .saveProfile({ name: change.name, color: change.color })
        .catch(() => {
          // the cookie already has it; the account catches up the next time it's saved
        });
    },
    [me],
  );

  // a name can't be blank: the account refuses one, so the cookie mustn't take it either
  const setName = useCallback(
    (name: string) => {
      const trimmed = name.trim();
      if (trimmed) update({ name: trimmed });
    },
    [update],
  );
  const setColor = useCallback((color: string) => update({ color }), [update]);

  const switchTo = useCallback((account: Me) => {
    writeUserCookie(account);
    setMe(account);
  }, []);

  const forget = useCallback(() => {
    clearUserCookie();
    setMe(undefined);
  }, []);

  return <userContext.Provider value={{ me, setName, setColor, switchTo, forget }}>{children}</userContext.Provider>;
}
