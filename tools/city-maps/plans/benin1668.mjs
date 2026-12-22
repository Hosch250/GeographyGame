// Benin City in 1668, as Olfert Dapper's description of that year has it: the Oba's palace compound with its bronze
// plaques, the broad straight avenue, the guild wards of the bronze-casters and ivory carvers, and the great inner
// moat and earth wall round the city.
const ring = (lat, lon, r, n = 40) => { const p = Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI; return `${(lat + (r / 111) * Math.sin(a)).toFixed(5)},${(lon + (r / 111) * Math.cos(a)).toFixed(5)}`; }); return [...p, p[0]].join(' '); };
export default {
  sources: 'the palace site and the surviving moat (OpenStreetMap); the walls after Darling\'s survey of the Benin earthworks; the avenue and wards after Dapper (1668) (reconstruction)',
  built: [ring(6.3350, 5.6205, 1.6)],
  green: [
    // farms and the forest beyond the moat
    '6.3700,5.5900 6.3700,5.6500 6.3550,5.6500 6.3550,5.5900',
  ],
  squares: [
    // the open ground before the palace, where the avenue met it
    '6.33680,5.61950 6.33680,5.62150 6.33560,5.62150 6.33560,5.61950',
  ],
  buildings: [
    // the Oba's palace compound, its courts roofed with shingles and turrets topped with bronze birds
    '6.33560,5.61800 6.33560,5.62250 6.33300,5.62250 6.33300,5.61800',
    // the bronze-casters' (Igun) and the ivory carvers' (Igbesanmwan) guild houses
    '6.33420,5.62280 6.33420,5.62340 6.33380,5.62340 6.33380,5.62280',
    '6.33470,5.62180 6.33470,5.62230 6.33430,5.62230 6.33430,5.62180',
  ],
  streets: [
    // Dapper's broad avenue, straight north from the palace
    '6.3356,5.6205 6.3420,5.6203 6.3500,5.6200',
    // the roads out to the city gates
    '6.3343,5.6225 6.3360,5.6300 6.3400,5.6350',
    '6.3330,5.6205 6.3260,5.6200 6.3200,5.6200',
    '6.3343,5.6180 6.3330,5.6120 6.3290,5.6080',
    '6.3356,5.6190 6.3390,5.6150 6.3440,5.6080',
  ],
  lanes: [
    '6.3340,5.6230 6.3335,5.6260 6.3320,5.6280',
    '6.3380,5.6200 6.3385,5.6170 6.3390,5.6140',
    '6.3400,5.6203 6.3405,5.6240',
  ],
  walls: [ring(6.3350, 5.6205, 1.6), ring(6.3350, 5.6205, 1.7)],
  labels: [
    [6.3343, 5.6203, "Oba's palace", 'place'],
    [6.3430, 5.6210, 'the broad street', 'street', -88],
    [6.3335, 5.6250, 'Igun Street', 'street'],
    [6.3200, 5.6150, 'the moat', 'water', 30],
    [6.3620, 5.6200, 'farms and forest', 'quarter'],
    [6.3400, 5.6280, "chiefs' town", 'quarter'],
    [6.3300, 5.6150, "palace wards", 'quarter'],
  ],
};
