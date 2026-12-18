import { useCallback, useEffect, useMemo, useState } from "react";
import { feedbackReviewApi, type FeedbackItem, type FeedbackStatus } from "../../api/feedback";
import { ApiError } from "../../api/http";

/** The review key is kept in this browser so the page opens straight to the list next time. */
const KEY_STORAGE = "feedback-review-key";

export type FeedbackAction = "resolve" | "reopen" | "remove";

/** The feedback list for a status, loaded with the review key, and the actions on its items. */
export function useFeedbackReview(status: FeedbackStatus) {
  const [key, setKey] = useState(() => localStorage.getItem(KEY_STORAGE) ?? "");
  const api = useMemo(() => (key ? feedbackReviewApi(key) : undefined), [key]);
  const [data, setData] = useState<{ items: FeedbackItem[]; open: number; resolved: number }>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();
  /** The item an action is running on. */
  const [busy, setBusy] = useState<number>();

  const saveKey = useCallback((k: string) => {
    localStorage.setItem(KEY_STORAGE, k);
    setKey(k);
  }, []);

  const forgetKey = useCallback((message?: string) => {
    localStorage.removeItem(KEY_STORAGE);
    setKey("");
    setData(undefined);
    setError(message);
  }, []);

  const load = useCallback(async () => {
    if (!api) return;
    setLoading(true);
    try {
      setData(await api.list(status));
      setError(undefined);
    } catch (e) {
      if (e instanceof ApiError && (e.status === 401 || e.status === 404)) {
        forgetKey(e.status === 404 ? "Feedback review isn't set up on the server: set Feedback:ReviewKey." : e.message);
      } else {
        setError(e instanceof Error ? e.message : "Couldn't load feedback");
      }
    } finally {
      setLoading(false);
    }
  }, [api, status, forgetKey]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetches external data
    load();
  }, [load]);

  const act = async (item: FeedbackItem, action: FeedbackAction) => {
    if (!api) return;
    if (action === "remove" && !confirm("Delete this feedback for good?")) return;
    setBusy(item.id);
    try {
      await api[action](item.id);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "That didn't work");
    } finally {
      setBusy(undefined);
    }
  };

  return { hasKey: !!api, data, loading, error, busy, load, act, saveKey, forgetKey };
}
