import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Me } from "../types/types";
import { httpContext } from "./HttpContext";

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
  const { get } = useContext(httpContext);

  const [me, setMe] = useState<Me>(undefined!);

  useEffect(() => {
    const fetchData = async () => {
      setMe(await get<Me>(`api/me`));
    };

    fetchData();
  }, [setMe]);

  const setName = useCallback(
    (newName: string) => {
      const newMe = { ...me, name: newName };

      setMe(newMe);
      document.cookie = `userId=${encodeURIComponent(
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
