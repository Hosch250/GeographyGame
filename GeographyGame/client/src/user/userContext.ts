import { createContext, useContext } from "react";
import type { Me } from "../api/types";

export type UserContextValue = {
  /** Undefined until the user has been loaded from the cookie or `/api/me`. */
  me: Me | undefined;
  setName(newName: string): void;
  setColor(color: string): void;
  /** Play as this account from now on (after signing up or logging in). */
  switchTo(account: Me): void;
  /** Log out, or forget a guest: this browser starts over as a new guest. */
  forget(): void;
};

const missing = () => {
  throw new Error("UserProvider is missing");
};

export const userContext = createContext<UserContextValue>({
  me: undefined,
  setName: missing,
  setColor: missing,
  switchTo: missing,
  forget: missing,
});

export const useUser = () => useContext(userContext);
