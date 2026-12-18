import type { ReactNode } from "react";

/** A titled row of chips in the deck panel. */
export function ChipSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="p-sec" aria-label={title}>
      <h3>{title}</h3>
      <div className="chips">{children}</div>
    </section>
  );
}
