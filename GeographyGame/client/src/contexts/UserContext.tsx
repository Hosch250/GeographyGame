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
    const fetchData = async () => {
      const response = await fetch(`${env.apiServer}/api/me`);
      const me = await response.json()
      setMe(me);
      
      document.cookie = `user=${encodeURIComponent(
        JSON.stringify(me)
      )}; path=/`;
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
