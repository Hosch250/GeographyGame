import type { Region } from "../regions";

/** The region's silhouette. Covers are black; `tone="dark"` inverts them for dark backgrounds. */
export default function RegionArt({ region, tone, className = "" }: { region: Region; tone: "dark" | "light"; className?: string }) {
  if (!region.cover) return <span className={`region-art ${className}`} aria-hidden="true" />;
  return <img className={`region-art region-art-${tone} ${className}`} src={region.cover} alt="" aria-hidden="true" />;
}
