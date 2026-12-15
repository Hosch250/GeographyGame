import { createContext, useContext } from "react";
import type { Me } from "../api/types";

export type UserContextValue = {
  /** Undefined until the user has been loaded from the cookie or `/api/me`. */
  me: Me | undefined;
  setName(newName: string): void;
};

export const userContext = createContext<UserContextValue>({
  me: undefined,
  setName: () => {
    throw new Error("UserProvider is missing");
  },
});

export const useUser = () => useContext(userContext);
