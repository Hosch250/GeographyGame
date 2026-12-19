import { MONTHS } from "../../../atlas/climate";

/** Picks the month the temperature, rain and holiday modes show. */
export function MonthSlider({ month, setMonth }: { month: number; setMonth: (m: number) => void }) {
  return (
    <label className="mm-month">
      <input type="range" min={0} max={11} step={1} value={month} aria-label="Month" aria-valuetext={MONTHS[month]} onChange={(e) => setMonth(+e.target.value)} />
      <span>{MONTHS[month]}</span>
    </label>
  );
}
