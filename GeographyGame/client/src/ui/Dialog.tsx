import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";

type Props = {
  /** Shown while true; defaults to true, for a dialog that's mounted only while open. */
  open?: boolean;
  /** Called on Escape, a click on the backdrop, or the dialog closing itself. */
  onClose(): void;
  /** Called once the dialog is showing, e.g. to focus or select a field. */
  onOpen?(): void;
  className?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  /** Render into the body, so the panel that opened it doesn't clip or restyle it. */
  portal?: boolean;
  children: ReactNode;
};

/** A modal on the native `<dialog>`: Escape and a click on the backdrop close it. */
export function Dialog({ open = true, onClose, onOpen, className, portal = false, children, ...aria }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  // the latest onOpen, without reopening the dialog when it changes
  const onOpenRef = useRef(onOpen);
  useEffect(() => {
    onOpenRef.current = onOpen;
  });

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      onOpenRef.current?.();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const dialog = (
    <dialog
      ref={ref}
      className={className}
      {...aria}
      onClose={onClose}
      onClick={(ev) => {
        // a click on the backdrop lands on the dialog element itself
        if (ev.target === ref.current) onClose();
      }}
    >
      {children}
    </dialog>
  );
  return portal ? createPortal(dialog, document.body) : dialog;
}
