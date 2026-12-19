/* The moon's phases, for the festivals on the Hindu and Buddhist lunar calendars, which browsers don't have.
   Meeus, Astronomical Algorithms, ch. 49, with the main periodic terms: good to a few minutes, plenty for a date. */

const rad = (deg: number) => (deg * Math.PI) / 180;
const MS_DAY = 864e5;
const JD_UNIX = 2440587.5;

/** The instant of new moon number k after January 2000, or the full moon with k + 0.5. */
export function moonPhase(k: number): Date {
  const full = k % 1 !== 0;
  const T = k / 1236.85;
  const E = 1 - 0.002516 * T - 0.0000074 * T * T;
  const M = rad(2.5534 + 29.1053567 * k - 0.0000014 * T * T);
  const Mp = rad(201.5643 + 385.81693528 * k + 0.0107582 * T * T);
  const F = rad(160.7108 + 390.67050284 * k - 0.0016118 * T * T);
  const Om = rad(124.7746 - 1.56375588 * k + 0.0020672 * T * T);
  let jde = 2451550.09766 + 29.530588861 * k + 0.00015437 * T * T;
  const [a, b] = full ? [-0.40614, 0.17302] : [-0.4072, 0.17241];
  jde +=
    a * Math.sin(Mp) +
    b * E * Math.sin(M) +
    (full ? 0.01614 : 0.01608) * Math.sin(2 * Mp) +
    (full ? 0.01043 : 0.01039) * Math.sin(2 * F) +
    (full ? 0.00734 : 0.00739) * E * Math.sin(Mp - M) -
    0.00514 * E * Math.sin(Mp + M) +
    0.00208 * E * E * Math.sin(2 * M) -
    0.00111 * Math.sin(Mp - 2 * F) -
    0.00057 * Math.sin(Mp + 2 * F) +
    0.00056 * E * Math.sin(2 * Mp + M) -
    0.00042 * Math.sin(3 * Mp) +
    0.00042 * E * Math.sin(M + 2 * F) +
    0.00038 * E * Math.sin(M - 2 * F) -
    0.00024 * E * Math.sin(2 * Mp - M) -
    0.00017 * Math.sin(Om);
  return new Date((jde - JD_UNIX) * MS_DAY);
}

/** The number of the first new moon on or after this instant. */
export function newMoonFrom(t: Date): number {
  let k = Math.floor((t.getTime() / MS_DAY + JD_UNIX - 2451550.09766) / 29.530588861) - 1;
  while (moonPhase(k) < t) k++;
  return k;
}
