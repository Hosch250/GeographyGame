import { useEffect } from "react";
import "./toast.css";

type Props = {
  /** Nothing is shown while undefined. */
  message: string | undefined;
  onDismiss(): void;
  /** An error is dark and announced as an alert; a notice is light. */
  tone?: "error" | "notice";
  /** Dismissed by itself after this long; without it, it stays until clicked. */
  ms?: number;
  className?: string;
};

/** A short message at the bottom of the screen; a click dismisses it. */
export function Toast({ message, onDismiss, tone = "notice", ms, className }: Props) {
  useEffect(() => {
    if (!message || !ms) return;
    const timer = setTimeout(onDismiss, ms);
    return () => clearTimeout(timer);
  }, [message, ms, onDismiss]);

  if (!message) return null;
  return (
    <div
      className={`toast ${tone}${className ? ` ${className}` : ""}`}
      role={tone === "error" ? "alert" : "status"}
      onClick={onDismiss}
    >
      {message}
    </div>
  );
}
