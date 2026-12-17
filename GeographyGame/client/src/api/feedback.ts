import { request } from "./http";

/** Matches the backend's FeedbackKind. */
export type FeedbackKind = "Bug" | "WrongFact" | "Idea" | "Other";

/** Where a note was sent from: the page, and the place when it came from a details sheet. */
export type FeedbackContext = {
  deck?: string;
  place?: string;
  placeName?: string;
};

export type FeedbackItem = {
  id: number;
  createdOn: Date;
  userId: string;
  name: string;
  kind: FeedbackKind;
  message: string;
  page: string | null;
  deck: string | null;
  place: string | null;
  placeName: string | null;
  resolvedOn: Date | null;
};

export type FeedbackStatus = "open" | "resolved" | "all";

/** The server sends UTC timestamps without an offset; without a "Z" the browser would read them as local time. */
const parseUtc = (value: string) => new Date(/(Z|[+-]\d\d:\d\d)$/.test(value) ? value : `${value}Z`);

export const sendFeedback = (
  userId: string,
  note: { kind: FeedbackKind; message: string; name: string; page: string } & FeedbackContext,
) => request<{ id: number }>("POST", "api/feedback", userId, note);

/** The review calls, authorised by the review key (Feedback:ReviewKey on the server). */
export function feedbackReviewApi(key: string) {
  const headers = { "X-Review-Key": key };
  const act = (id: number, action: "resolve" | "reopen" | "delete") =>
    request<object>("POST", `api/feedback/review/${id}/${action}`, undefined, {}, headers);

  return {
    async list(status: FeedbackStatus) {
      type Raw = Omit<FeedbackItem, "createdOn" | "resolvedOn"> & { createdOn: string; resolvedOn: string | null };
      const result = await request<{ items: Raw[]; open: number; resolved: number }>(
        "GET",
        `api/feedback/review?status=${status}`,
        undefined,
        undefined,
        headers,
      );
      return {
        ...result,
        items: result.items.map(
          (item): FeedbackItem => ({
            ...item,
            createdOn: parseUtc(item.createdOn),
            resolvedOn: item.resolvedOn ? parseUtc(item.resolvedOn) : null,
          }),
        ),
      };
    },
    resolve: (id: number) => act(id, "resolve"),
    reopen: (id: number) => act(id, "reopen"),
    remove: (id: number) => act(id, "delete"),
  };
}
