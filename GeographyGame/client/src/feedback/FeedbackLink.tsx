import { useState, type ReactNode } from "react";
import type { FeedbackContext } from "../api/feedback";
import FeedbackDialog from "./FeedbackDialog";

/** A button that opens the feedback form; `context` ties the note to a place when it's in a details sheet. */
export default function FeedbackLink({
  className,
  context,
  children = "💬 Feedback",
}: {
  className?: string;
  context?: FeedbackContext;
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {children}
      </button>
      {/* keyed on the place so a sheet that moves to another place starts a fresh note */}
      <FeedbackDialog key={context?.place} open={open} context={context} onClose={() => setOpen(false)} />
    </>
  );
}
