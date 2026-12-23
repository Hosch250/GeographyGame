import { useEffect, useState, type ReactNode } from "react";
import { draggedHeight, useSheetDrag } from "../../ui/useSheetDrag";

/** A deck's details as a phone's bottom sheet, which drags up to fill the screen and down (or Escape) to close. */
export function TourMobileSheet({ children, onClose }: { children: ReactNode; onClose(): void }) {
  const [full, setFull] = useState(false);
  const { offset, dragging, handle } = useSheetDrag({
    stops: ["closed", "open", "full"] as const,
    stop: full ? "full" : "open",
    onStop: (s) => (s === "closed" ? onClose() : setFull(s === "full")),
    onTap: () => setFull(!full),
    label: full ? "Shrink the details" : "Expand the details",
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <>
      <div className="m-sheet-scrim" onClick={onClose} />
      <div
        className={`m-sheet${full ? " full" : ""}${dragging ? " dragging" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Deck details"
        style={dragging ? { height: draggedHeight(full ? "100dvh" : "82dvh", offset), maxHeight: "none" } : undefined}
      >
        <div className="grab" {...handle} />
        <div className="panel">{children}</div>
      </div>
    </>
  );
}
