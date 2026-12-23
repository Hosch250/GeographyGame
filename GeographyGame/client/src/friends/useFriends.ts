import { useCallback, useEffect, useState } from "react";
import { friendsApi, type Friends } from "../api/friends";

/**
 * The signed-up player's friends, requests and friend link, loaded once the player is known to have signed up:
 * the account page counts the requests on its Friends tab before the tab is opened.
 */
export function useFriends(signedUp: boolean) {
  const [friends, setFriends] = useState<Friends>();
  const [error, setError] = useState<string>();

  const reload = useCallback(
    () =>
      friendsApi.list().then(
        (f) => {
          setFriends(f);
          setError(undefined);
        },
        (e: Error) => setError(e.message),
      ),
    [],
  );

  useEffect(() => {
    if (signedUp) reload();
  }, [signedUp, reload]);

  return { friends, error, reload };
}

export type FriendsState = ReturnType<typeof useFriends>;
