import {
  createContext,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";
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
  const [me, setMe] = useState<Me>(undefined!);

  useEffect(() => {
    function getCookie() {
      const name = "user=";
      const decodedCookie = decodeURIComponent(document.cookie);
      const ca = decodedCookie.split(";");
      for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) == " ") {
          c = c.substring(1);
        }
        if (c.indexOf(name) == 0) {
          return c.substring(name.length, c.length);
        }
      }
      return undefined;
    }

    const fetchData = async () => {
      const cookie = getCookie();
      if (!cookie) {
        const response = await fetch(`${env.apiServer}/api/me`);
        const me = await response.json();
        setMe(me);

        document.cookie = `user=${encodeURIComponent(
          JSON.stringify(me)
        )}; path=/`;
      } else {
        setMe(JSON.parse(decodeURIComponent(cookie)))
      }
    };

    fetchData();
  }, [setMe]);

  const setName = useCallback(
    (newName: string) => {
      const newMe = { ...me, name: newName };

      setMe(newMe);
      document.cookie = `user=${encodeURIComponent(
        JSON.stringify(newMe)
      )}; path=/`;
    },
    [me]
  );

  return (
    <userContext.Provider value={{ me, setName }}>
      {children}
    </userContext.Provider>
  );
}
