/**
 * Vehicles for the transport tiles that are routes rather than water: a flat, outlined side view of the typical way to
 * travel it, on its road, track or water. Static SVG markup (no user data) drawn in an 80×50 box, the shape of a tile's
 * map area. Seas and oceans show their outline on the map instead (deckGeo `waters`).
 */

export const VEHICLE_VIEWBOX = "0 0 80 50";

export type Vehicle = "jet" | "seaplane" | "cruise" | "freighter" | "riverboat" | "steam" | "diesel" | "highspeed" | "car" | "truck" | "offroad";

/** By tile code: a code means the same kind of route in every deck. */
const VEHICLE_BY_CODE: Record<string, Vehicle> = {
  $FL: "jet", // Low-cost, Gulf Hub, Pan-African and Pacific Flights
  $IH: "seaplane", // Island Hopper Flights
  $CR: "cruise", // Caribbean Cruise, Island Cruise
  $SL: "freighter", // St. Lawrence Seaway
  $AM: "riverboat", // Amazon
  $DR: "riverboat", // Danube
  $MK: "riverboat", // Mekong
  $NL: "riverboat", // Nile
  $RR: "steam", // Transcontinental Railroad
  $OE: "steam", // Orient Express
  $EU: "highspeed", // Eurostar
  $TR: "diesel", // Trans-Siberian Railway
  $BR: "diesel", // Benguela Railway
  $TA: "diesel", // Trans-Andean Railway
  $PH: "car", // Pan-American Highway
  $OH: "truck", // Interoceanic Highway
  $SR: "truck", // Silk Road Highway
  $TH: "truck", // Trans-Sahara Highway
  $CC: "offroad", // Cape to Cairo Road
};

export const vehicleFor = (iso: string): Vehicle | undefined => VEHICLE_BY_CODE[iso];

const INK = "#59637a";
const WHITE = "#f6f7f9";
const GLASS = "#d5dee9";
const BLUE = "#7d98b8";
const NAVY = "#66809f";
const CORAL = "#c98f7d";
const AMBER = "#d9bf86";
const GREEN = "#7fa794";
const STEEL = "#b9c4d1";

/** Every vehicle shares one outline style. */
const outlined = (body: string) =>
  `<g stroke="${INK}" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round">${body}</g>`;

const row = (n: number, x0: number, step: number, draw: (x: number) => string) =>
  Array.from({ length: n }, (_, i) => draw(x0 + i * step)).join("");

const water = `<path d="M0 41.5q5-2.2 10 0t10 0 10 0 10 0 10 0 10 0 10 0 10 0V50H0z" fill="#8ea9c7" stroke="none"/>`
  + `<path d="M6 46.5h7M30 47.5h9M58 46.5h8" stroke="${BLUE}" stroke-width="1.2" fill="none"/>`;
const road = `<rect y="40" width="80" height="10" fill="#a2a9b5" stroke="none"/>`
  + `<path d="M3 45h9M23 45h9M43 45h9M63 45h9" stroke="${WHITE}" stroke-width="1.3"/>`;
const dirt = `<path d="M0 41q40-3.5 80 0V50H0z" fill="#d8ccb2" stroke="none"/>`
  + `<path d="M8 46.5h6M30 47.5h8M55 46h7" stroke="#b9a88a" stroke-width="1.2"/>`;
const track = row(14, 2, 6, (x) => `<path d="M${x} 42.5v4" stroke="#a08977" stroke-width="1.6"/>`)
  + `<path d="M0 43.5h80" stroke="${INK}" stroke-width="1.6"/>`;
const wheel = (x: number, y: number, r: number, hub = STEEL) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x}" cy="${y}" r="${(r * 0.4).toFixed(1)}" fill="${hub}" stroke="none"/>`;

const SVG: Record<Vehicle, string> = {
  jet: outlined(
    `<path d="M3 40l13-5M9 46l12-5" stroke="${STEEL}" stroke-dasharray="3 3" fill="none"/>`
      + `<g transform="rotate(-9 40 27)">`
      + `<path d="M41 24.5L34 13h5l13 11.5z" fill="${STEEL}"/>`
      + `<path d="M15 25L10 11h6l10 12.5z" fill="${CORAL}"/>`
      + `<path d="M11 27c0-3 3-4.5 7-4.5h44c7 0 12 2 13.5 4.5-1.5 2.5-6.5 4.5-13.5 4.5H18c-4 0-7-1.5-7-4.5z" fill="${WHITE}"/>`
      + `<path d="M66.5 24.6c3 .2 5.3 1 6.6 2.1h-6.6z" fill="${INK}"/>`
      + row(8, 25, 5, (x) => `<circle cx="${x}" cy="25.8" r="1" fill="${BLUE}" stroke="none"/>`)
      + `<path d="M13 29h56" stroke="${BLUE}" stroke-width="1.2"/>`
      + `<path d="M39 29.5L28 43h6.5l17-13.5z" fill="${GLASS}"/>`
      + `<rect x="37" y="31.5" width="9" height="4.4" rx="2.2" fill="${STEEL}"/>`
      + `</g>`,
  ),
  seaplane: outlined(
    water
      + `<path d="M28 33.5l-1.5 5M52 33.5l1.5 5" fill="none"/>`
      + `<path d="M21 38.5h40l-3.5 3.5H24z" fill="${AMBER}"/>`
      + `<path d="M17 24l-5-11h6l8 10z" fill="${GREEN}"/>`
      + `<path d="M15 26c0-2.5 3-4 7-4h37c5 0 8.5 2 8.5 5.5S64 33 59 33H22c-4 0-7-1.5-7-4z" fill="${WHITE}"/>`
      + row(5, 32, 5.5, (x) => `<rect x="${x}" y="24.5" width="3.6" height="3" rx=".8" fill="${BLUE}" stroke="none"/>`)
      + `<path d="M58.5 24.5h4.5l2.5 3h-7z" fill="${INK}"/>`
      + `<rect x="27" y="16.5" width="30" height="4" rx="2" fill="${GREEN}"/>`
      + `<path d="M42 20.5l4 12" fill="none"/>`
      + `<circle cx="68.5" cy="27.5" r="2" fill="${AMBER}"/>`
      + `<ellipse cx="70" cy="27.5" rx="1.5" ry="10" fill="${STEEL}" opacity=".65" stroke="none"/>`,
  ),
  cruise: outlined(
    water
      + `<path d="M5 30h72l-7 12H12z" fill="${NAVY}"/>`
      + `<path d="M8.5 35h65" stroke="${WHITE}" stroke-width="1.3"/>`
      + `<rect x="12" y="23" width="56" height="7" fill="${WHITE}"/>`
      + `<rect x="17" y="17" width="44" height="6" fill="${WHITE}"/>`
      + `<rect x="45" y="12" width="15" height="5" fill="${WHITE}"/>`
      + `<path d="M26 17l1.2-9h8l-1.2 9z" fill="${CORAL}"/>`
      + `<path d="M27.2 8h8l-.35 2.6h-8z" fill="${INK}" stroke="none"/>`
      + row(13, 15.5, 4, (x) => `<circle cx="${x}" cy="26.5" r="1" fill="${BLUE}" stroke="none"/>`)
      + row(9, 21, 4.5, (x) => `<circle cx="${x}" cy="20" r="1" fill="${BLUE}" stroke="none"/>`)
      + `<rect x="47.5" y="13.6" width="10" height="1.8" fill="${BLUE}" stroke="none"/>`,
  ),
  freighter: outlined(
    water
      + `<path d="M4 31h72l-4 11H9z" fill="#a97f76"/>`
      + `<path d="M4.6 31H76l-1 3H5.6z" fill="${INK}"/>`
      + `<rect x="8" y="14" width="11" height="17" fill="${WHITE}"/>`
      + `<rect x="9.6" y="16.5" width="7.8" height="2.6" fill="${BLUE}" stroke="none"/>`
      + `<rect x="11" y="9" width="4" height="5" fill="${AMBER}"/>`
      + [AMBER, CORAL, GREEN, BLUE, CORAL, AMBER].map((c, i) => `<rect x="${22 + i * 8}" y="25" width="8" height="6" fill="${c}"/>`).join("")
      + [BLUE, AMBER, GREEN, CORAL].map((c, i) => `<rect x="${30 + i * 8}" y="19" width="8" height="6" fill="${c}"/>`).join(""),
  ),
  riverboat: outlined(
    `<path d="M0 33q8-6 17-2.5V38H0zM80 32q-9-5-16-1v7h16z" fill="#bccab0" stroke="none"/>`
      + `<path d="M5 31.5v-5M8 31v-6.5M74 30.5v-5M71 30.5v-4" stroke="${GREEN}" stroke-width="1.2" fill="none"/>`
      + water
      + `<path d="M9 34h63l-6 7.5H15z" fill="#a08977"/>`
      + `<rect x="18" y="26" width="40" height="8" fill="${WHITE}"/>`
      + row(6, 21, 6.2, (x) => `<rect x="${x}" y="28" width="3.8" height="3.2" rx=".6" fill="${BLUE}" stroke="none"/>`)
      + `<path d="M14 26h48l-3-5H17z" fill="${GREEN}"/>`
      + `<path d="M61.5 26v8" fill="none"/>`
      + `<path d="M17 21v-7l6 2.2-6 2.2" fill="${AMBER}"/>`,
  ),
  steam: outlined(
    track
      + `<circle cx="60" cy="9" r="3" fill="${WHITE}" stroke="${STEEL}"/><circle cx="66.5" cy="5.5" r="4" fill="${WHITE}" stroke="${STEEL}"/><circle cx="74.5" cy="4.5" r="3.2" fill="${WHITE}" stroke="${STEEL}"/>`
      + `<rect x="4" y="21" width="16" height="13" fill="${CORAL}"/>`
      + `<rect x="22" y="14" width="13" height="20" fill="${CORAL}"/>`
      + `<path d="M20 14h17v-2.5H20z" fill="${INK}"/>`
      + `<rect x="25" y="17" width="7" height="6" fill="${GLASS}"/>`
      + `<path d="M35 21h27q3 0 3 3v10H35z" fill="#6f7889"/>`
      + `<path d="M44 21v13M53 21v13" stroke="${AMBER}" stroke-width="1.2"/>`
      + `<path d="M56 21l-1-8h7l-1 8z" fill="#6f7889"/>`
      + `<path d="M45.5 21q0-4 3-4t3 4z" fill="${AMBER}"/>`
      + `<path d="M65 34l7 6h-7z" fill="${CORAL}"/>`
      + `<rect x="4" y="34" width="62" height="3" fill="${INK}"/>`
      + wheel(40, 38.5, 4.5, CORAL) + wheel(51, 38.5, 4.5, CORAL)
      + wheel(60.5, 40.5, 2.5) + wheel(29, 40.5, 2.5) + wheel(9, 40.5, 2.5) + wheel(16, 40.5, 2.5),
  ),
  diesel: outlined(
    track
      + `<rect x="3" y="16" width="38" height="21" rx="2" fill="${BLUE}"/>`
      + row(4, 7, 8.5, (x) => `<rect x="${x}" y="20" width="6" height="6" rx="1" fill="${GLASS}"/>`)
      + `<path d="M3 30h38" stroke="${WHITE}" stroke-width="1.3"/>`
      + `<path d="M44 16h24q7 0 8.5 8l.5 13H44z" fill="${AMBER}"/>`
      + `<path d="M66 19h5q3 0 3.6 5H66z" fill="${INK}"/>`
      + `<rect x="44" y="29" width="33" height="3" fill="${CORAL}" stroke="none"/>`
      + `<rect x="41" y="27" width="3" height="5" fill="${INK}"/>`
      + [9, 15, 29, 35, 50, 56, 66, 72].map((x) => wheel(x, 40.5, 2.5)).join(""),
  ),
  highspeed: outlined(
    track
      + `<path d="M30 17.5l4-6h5" fill="none"/>`
      + `<path d="M-2 18h50c12 0 22 6 29 16v3H-2z" fill="${WHITE}"/>`
      + `<path d="M52 19.6c7 .5 13 3.4 17 7.4H55z" fill="${INK}"/>`
      + `<path d="M-2 30h74l3 3H-2z" fill="${AMBER}" stroke="none"/>`
      + `<path d="M-2 33h77" stroke="${NAVY}" stroke-width="1.4"/>`
      + row(6, 4, 7.5, (x) => `<rect x="${x}" y="22" width="5" height="4" rx="1" fill="${BLUE}" stroke="none"/>`)
      + `<rect x="8" y="37" width="14" height="3.5" rx="1" fill="${INK}"/><rect x="50" y="37" width="14" height="3.5" rx="1" fill="${INK}"/>`,
  ),
  car: outlined(
    road
      + `<path d="M12 38v-7q0-3 4-3.5l10-1.5 7-7q2-1.5 5-1.5h14q3 0 5 2l6 6.5 6 1q4 1 4 4v7z" fill="${CORAL}"/>`
      + `<path d="M28.5 26l6-5.8h9V26zM46.5 26v-5.8H53q1.5 0 2.5 1.3l4 4.5z" fill="${GLASS}"/>`
      + `<rect x="70" y="29.5" width="3" height="2" fill="${AMBER}" stroke="none"/>`
      + wheel(24, 38.5, 5) + wheel(61, 38.5, 5),
  ),
  truck: outlined(
    road
      + `<rect x="5" y="15" width="44" height="22" rx="1.5" fill="${AMBER}"/>`
      + `<path d="M9 20h36" stroke="${CORAL}" stroke-width="1.6"/>`
      + `<path d="M51 37V21q0-2 2-2h10q3 0 4.5 3l4.5 7q2 1 2 4v4z" fill="${BLUE}"/>`
      + `<path d="M56 22h7.5l4 6.5H56z" fill="${GLASS}"/>`
      + `<rect x="5" y="37" width="69" height="2.5" fill="${INK}"/>`
      + wheel(14, 40, 4) + wheel(24, 40, 4) + wheel(63, 40, 4),
  ),
  offroad: outlined(
    dirt
      + `<circle cx="9" cy="28" r="4.2" fill="${INK}"/>`
      + `<path d="M14 18v-3h34v3" fill="none"/>`
      + `<rect x="18" y="10.5" width="7" height="4.5" fill="${CORAL}"/><rect x="28" y="10.5" width="11" height="4.5" fill="${AMBER}"/>`
      + `<path d="M10 37V22q0-4 4-4h36l6 7h10q4 0 4 4v8z" fill="${GREEN}"/>`
      + `<path d="M15 21h12v6H15zM30 21h15v6H30zM48 21h2l4.5 6H48z" fill="${GLASS}"/>`
      + `<rect x="66" y="28" width="4" height="2.5" fill="${AMBER}" stroke="none"/>`
      + wheel(22, 38.5, 5) + wheel(58, 38.5, 5),
  ),
};

export const vehicleSvg = (vehicle: Vehicle) => SVG[vehicle];
