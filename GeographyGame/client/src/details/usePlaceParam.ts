import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

/**
 * The place whose details are open, kept in the URL as `?place=<code>` so a link to it can be shared. Setting it keeps
 * every other query parameter. Opening a sheet adds a history entry (Back closes it); switching or closing replaces it.
 */
export function usePlaceParam(): [string | null, (code: string | null) => void] {
  const [params, setParams] = useSearchParams();
  const place = params.get("place");

  const setPlace = useCallback(
    (code: string | null) => {
      setParams(
        (current) => {
          const next = new URLSearchParams(current);
          if (code) {
            next.set("place", code);
          } else {
            next.delete("place");
          }
          return next;
        },
        { replace: !!place || !code },
      );
    },
    [setParams, place],
  );

  return [place || null, setPlace];
}
