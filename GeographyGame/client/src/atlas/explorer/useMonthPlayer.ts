import { useEffect, useState } from "react";

/** The month the monthly modes show, starting at this one; while playing, it steps through the year. */
export function useMonthPlayer(monthly: boolean) {
  const [month, setMonth] = useState(() => new Date().getMonth());
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing || !monthly) return;
    const id = window.setInterval(() => setMonth((m) => (m + 1) % 12), 1100);
    return () => window.clearInterval(id);
  }, [playing, monthly]);
  return { month, setMonth, playing, setPlaying };
}
