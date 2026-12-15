/** Short code for a game, taken from the start of its id. */
export const roomCode = (id: string) => id.slice(0, 4).toUpperCase();

/** "just now", "12 min ago", "3 h ago", "2 d ago". */
export function activeAgo(date: Date, now = Date.now()) {
  const minutes = Math.max(0, Math.floor((now - date.getTime()) / 60_000));
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  return `${Math.floor(hours / 24)} d ago`;
}
