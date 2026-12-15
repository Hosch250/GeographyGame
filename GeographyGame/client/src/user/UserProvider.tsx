import { useCallback, useEffect, useState, type ReactNode } from "react";
import { request } from "../api/http";
import type { Me } from "../api/types";
import { userContext } from "./userContext";

const COOKIE = "user";

function readUserCookie(): Me | undefined {
  const entry = document.cookie
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${COOKIE}=`));
  if (!entry) return undefined;

  try {
    const me = JSON.parse(decodeURIComponent(entry.substring(COOKIE.length + 1)));
    return typeof me?.userId === "string" ? { userId: me.userId, name: me.name ?? "" } : undefined;
  } catch {
    return undefined;
  }
}

function writeUserCookie(me: Me) {
  document.cookie = `${COOKIE}=${encodeURIComponent(JSON.stringify(me))}; path=/`;
}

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

  const setName = useCallback((newName: string) => {
    setMe((current) => {
      if (!current) return current;
      const next = { ...current, name: newName };
      writeUserCookie(next);
      return next;
    });
  }, []);

  return <userContext.Provider value={{ me, setName }}>{children}</userContext.Provider>;
}
