import type { CSSProperties } from "react";
import type { Region } from "../regions";
import RegionArt from "./RegionArt";

export default function RegionTile({
  region,
  disabled,
  pending,
  onCreate,
}: {
  region: Region;
  disabled: boolean;
  pending: boolean;
  onCreate(tileSet: number): void;
}) {
  const unavailable = !region.available;

  return (
    <button
      type="button"
      className="region-tile"
      style={{ "--band": region.color } as CSSProperties}
      disabled={disabled || unavailable}
      onClick={() => onCreate(region.tileSet)}
      aria-label={unavailable ? `${region.name}: coming soon` : `Create a ${region.name} game`}
    >
      <span className="band">{region.name}</span>
      <span className="art">
        <RegionArt region={region} tone="light" />
      </span>
      <span className="meta">
        <b>{region.name}</b>
        <span>{region.blurb}</span>
      </span>
      <span className="cta">{unavailable ? "Coming soon" : pending ? "Creating…" : "Create game"}</span>
    </button>
  );
}
