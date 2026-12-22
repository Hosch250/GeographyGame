// Nara (Heijō-kyō) in 752, the year the Great Buddha's eyes were painted in at Tōdai-ji: a grid capital on the Chang'an
// model, the palace at the head of Suzaku Avenue, and the Outer Capital to the east with its temples.
const jo = [34.6975, 34.6927, 34.6879, 34.6831, 34.6783, 34.6735, 34.6688, 34.6640, 34.6592, 34.6544];
const bo = [135.7722, 135.7780, 135.7839, 135.7897, 135.7955, 135.8013, 135.8072, 135.8130, 135.8188];
const [W, E, N, S] = [bo[0], bo[8], jo[0], jo[9]];
const GE = 135.8362; // the Outer Capital's east edge, from Ichijō to Gojō
const line = (pts) => pts.map(([a, b]) => `${a},${b}`).join(' ');
export default {
  sources: 'the Heijō Palace site and the temples (OpenStreetMap); the grid after the Nara National Research Institute\'s reconstruction',
  built: [`${N},${W} ${N},${GE} ${jo[4]},${GE} ${jo[4]},${E} ${S},${E} ${S},${W}`],
  squares: [
    // the East and West Markets
    '34.6610,135.8013 34.6610,135.8072 34.6575,135.8072 34.6575,135.8013',
    '34.6610,135.7839 34.6610,135.7897 34.6575,135.7897 34.6575,135.7839',
  ],
  buildings: [
    // the Heijō Palace and its eastern annexe
    '34.6975,135.7897 34.6975,135.8013 34.6879,135.8013 34.6879,135.7897',
    '34.6975,135.8013 34.6975,135.8045 34.6910,135.8045 34.6910,135.8013',
    // Tōdai-ji's Great Buddha Hall and its precinct, Kōfuku-ji, Yakushi-ji, Daian-ji
    '34.68960,135.83920 34.68960,135.84060 34.68850,135.84060 34.68850,135.83920',
    '34.69300,135.83600 34.69300,135.84400 34.68500,135.84400 34.68500,135.83600',
    '34.68380,135.83000 34.68380,135.83200 34.68220,135.83200 34.68220,135.83000',
    '34.66900,135.78350 34.66900,135.78520 34.66780,135.78520 34.66780,135.78350',
    '34.67350,135.81400 34.67350,135.81600 34.67180,135.81600 34.67180,135.81400',
  ],
  green: [
    // Kasuga's sacred forest and the deer park east of the Outer Capital
    '34.6930,135.8420 34.6930,135.8560 34.6760,135.8560 34.6760,135.8440',
  ],
  streets: [
    // Suzaku Avenue from the palace's Suzaku gate to the Rajōmon
    line([[jo[2], 135.7955], [S, 135.7955]]),
    line([[jo[2], W], [jo[2], E]]),
    line([[jo[4], W], [jo[4], GE]]),
    line([[N, E], [S, E]]),
  ],
  lanes: [
    ...jo.slice(1, 9).filter((y) => y !== jo[2] && y !== jo[4]).map((y) => line([[y, W], [y, y > jo[4] ? GE : E]])),
    ...bo.slice(1, 8).filter((x) => x !== 135.7955).map((x) => line([[x > 135.789 && x < 135.802 ? jo[2] : N, x], [S, x]])),
    line([[N, 135.8275], [jo[4], 135.8275]]),
  ],
  walls: [line([[S, W], [S, E]])],
  labels: [
    [34.6927, 135.7955, 'Heijō Palace', 'place'],
    [34.6700, 135.7955, 'Suzaku Avenue', 'street', -90],
    [34.6892, 135.8399, 'Tōdai-ji', 'place'],
    [34.6830, 135.8310, 'Kōfuku-ji', 'place'],
    [34.6860, 135.8270, 'Outer Capital', 'quarter'],
    [34.6750, 135.8100, 'Sakyō', 'quarter'],
    [34.6750, 135.7810, 'Ukyō', 'quarter'],
    [34.6820, 135.8500, 'Kasuga', 'quarter'],
  ],
};
