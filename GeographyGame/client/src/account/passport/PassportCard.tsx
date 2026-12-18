import type { CSSProperties, ReactNode } from "react";
import type { Account } from "../../api/account";
import { ColorPicker } from "./ColorPicker";

const sinceText = (since: Date) =>
  Date.now() - since.getTime() < 86_400_000
    ? "today"
    : since.toLocaleDateString(undefined, { month: "long", year: "numeric" });

type Props = {
  account: Account;
  name: string;
  color: string;
  onEditName(): void;
  onPickColor(color: string): void;
  /** The visa panel, shown in the card on desktop. */
  visa: ReactNode;
};

/** The passport's ID page: photo initial, name, issue date, colour and the machine-readable lines. */
export function PassportCard({ account, name, color, onEditName, onPickColor, visa }: Props) {
  const mrzName = name.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 12) || "PLAYER";
  const mrzId = (account.username ?? "guest").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10);

  return (
    <section className="paper acct-id" aria-label="Your passport">
      <h2>
        <span>Geo.Games · Passport</span>
        <span>{account.username ? `No. ${account.username}` : "Guest"}</span>
      </h2>
      <div className="idrow">
        <div className="photo" style={{ "--c": color } as CSSProperties} aria-hidden="true">
          <b>{(name[0] ?? "?").toUpperCase()}</b>
        </div>
        <div className="fields">
          <div className="name">
            <small>Name</small>
            <b>
              {name || "No name yet"}
              <button type="button" className="edit" onClick={onEditName}>
                Edit
              </button>
            </b>
          </div>
          <div>
            <small>Issued</small>
            <b>{sinceText(account.since)}</b>
          </div>
          <div>
            <small>Colour</small>
            <ColorPicker color={color} onPick={onPickColor} />
          </div>
        </div>
      </div>
      <div className="mrz" aria-hidden="true">
        P&lt;GEO{mrzName}&lt;&lt;{"<".repeat(Math.max(2, 22 - mrzName.length))}
        <br />
        {mrzId}&lt;{account.played}W{account.won}&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;
      </div>
      <div className="visa-desk">{visa}</div>
    </section>
  );
}
