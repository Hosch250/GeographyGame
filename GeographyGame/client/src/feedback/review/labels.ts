import type { FeedbackKind } from "../../api/feedback";

export const KIND_LABELS: Record<FeedbackKind, string> = {
  Bug: "🐞 Bug",
  WrongFact: "📍 Wrong fact",
  Idea: "💡 Idea",
  Other: "💬 Other",
};

export const when = (date: Date) => date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
