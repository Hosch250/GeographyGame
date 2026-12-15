import { MAX_PLAYERS } from "../../api/types";

export default function SeatMeter({ playerCount }: { playerCount: number }) {
  return (
    <span className="seat-meter" role="img" aria-label={`${playerCount} of ${MAX_PLAYERS} players`}>
      {Array.from({ length: MAX_PLAYERS }, (_, i) => (
        <i key={i} className={i < playerCount ? "on" : undefined} />
      ))}
    </span>
  );
}
