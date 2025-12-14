import { createContext, useCallback, useEffect, useState, type ReactNode } from "react";
import type { Me } from "../types/types";
import env from "../environment";

export type userContextType = {
  me: Me;
  setName(newName: string): void;
};

const notImplemented = () => {
  throw new Error("Not Implemented");
};

// eslint-disable-next-line react-refresh/only-export-components
export const userContext = createContext<userContextType>({
  me: undefined!,
  setName: notImplemented,
});

export default function UserProvider({ children }: { children: ReactNode }) {
  const get = async <T,>(path: string) => {
    const response = await fetch(`${env.apiServer}/${path}`);

    if (response.status < 200 || response.status >= 300) {
      throw response;
    }

    if (response.headers.get("Content-Type")?.startsWith("text/plain")) {
      return response.text() as T;
    }

    if (response.headers.get("Content-Type")?.startsWith("application/zip")) {
      return response.blob() as T;
    }

    return (await response.json()) as T;
  };

  const [me, setMe] = useState<Me>(undefined!);

  useEffect(() => {
    const fetchData = async () => {
      setMe(await get<Me>(`api/me`));
    };

    fetchData();
  }, [setMe]);

  const setName = useCallback((newName: string) => {
    const newMe = { ...me, name: newName };

    setMe(newMe);
    document.cookie = `userId=${encodeURIComponent(JSON.stringify(newMe))}; path=/`;
  }, [me])

  return <userContext.Provider value={{ me, setName }}>{children}</userContext.Provider>;
}
