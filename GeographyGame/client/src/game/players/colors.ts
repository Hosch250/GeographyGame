export const PLAYER_COLORS = ["#ffb547", "#4fd1c5", "#f687b3", "#9f7aea"];
export const playerColor = (index: number) => PLAYER_COLORS[index % PLAYER_COLORS.length];

/** First letter of the name; unnamed players ("<Player 2>") fall back to their seat number. */
export function initialOf(name: string, index: number): string {
  const letter = name.match(/\p{L}/u);
  return letter ? letter[0].toUpperCase() : String(index + 1);
}
