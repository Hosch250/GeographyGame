/**
 * Fills the area behind the panels. Every shell renders it in the same slot,
 * so the real map can replace it later without touching the shells.
 */
export function MapPlaceholder() {
  return (
    <div className="map" aria-hidden="true">
      <span>Map</span>
    </div>
  );
}
