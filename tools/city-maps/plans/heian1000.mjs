// Heian-kyō in 1000, in Michinaga's day and Murasaki Shikibu's: the grid capital between the Kamo and Katsura rivers,
// the Greater Palace at the head of Suzaku Avenue, the east half thriving and the west half gone back to marsh.
const jo = [35.0300, 35.0122, 35.0085, 35.0037, 34.9965, 34.9910, 34.9870, 34.9830, 34.9800];
const [W, E, N, S] = [135.7175, 135.7680, 35.0300, 34.9800];
const line = (pts) => pts.map(([a, b]) => `${a},${b}`).join(' ');
export default {
  sources: 'Tō-ji, the Shinsen-en and the old avenues that survive as streets (OpenStreetMap); the grid after the Kyoto City Archaeological Research Institute',
  built: [`${N},135.7425 ${N},${E} ${S},${E} ${S},135.7425`],
  green: [
    // the western capital, half abandoned by 1000, and the Shinsen-en garden south of the palace
    `${N},${W} ${N},135.7340 ${S},135.7340 ${S},${W}`,
    '35.0130,135.7465 35.0130,135.7500 35.0085,135.7500 35.0085,135.7465',
  ],
  water: ['35.0118,135.7470 35.0118,135.7492 35.0095,135.7492 35.0095,135.7470'],
  squares: [
    '34.9890,135.7540 34.9890,135.7580 34.9860,135.7580 34.9860,135.7540',
    '34.9890,135.7270 34.9890,135.7310 34.9860,135.7310 34.9860,135.7270',
  ],
  buildings: [
    // the Greater Palace enclosure, and the Hall of State in it
    '35.0300,135.7340 35.0300,135.7510 35.0122,135.7510 35.0122,135.7340',
    '35.0175,135.7405 35.0175,135.7445 35.0150,135.7445 35.0150,135.7405',
    // Michinaga's Tsuchimikado mansion, Tō-ji and the lost Sai-ji
    '35.0245,135.7635 35.0245,135.7665 35.0215,135.7665 35.0215,135.7635',
    '34.98200,135.74650 34.98200,135.74900 34.97960,135.74900 34.97960,135.74650',
    '34.98200,135.73560 34.98200,135.73810 34.97960,135.73810 34.97960,135.73560',
  ],
  streets: [
    // Suzaku Avenue, from the palace's Suzaku gate to the Rashōmon
    line([[35.0122, 135.7425], [S, 135.7425]]),
    line([[35.0122, W], [35.0122, E]]),
    line([[35.0037, W], [35.0037, E]]),
    line([[34.9965, W], [34.9965, E]]),
    line([[N, 135.7510], [S, 135.7510]]),
    line([[N, 135.7595], [S, 135.7595]]),
  ],
  lanes: [
    ...[35.0265, 35.0210, 35.0085, 34.9910, 34.9870, 34.9830].map((y) => line([[y, y > 35.012 ? 135.7510 : W], [y, E]])),
    ...[35.0265, 35.0210].map((y) => line([[y, W], [y, 135.7340]])),
    ...[135.7255, 135.7300, 135.7370, 135.7550, 135.7640].map((x) => line([[x > 135.733 && x < 135.752 ? 35.0122 : N, x], [S, x]])),
  ],
  walls: [line([[S, W], [S, E]])],
  labels: [
    [35.0230, 135.7425, 'Greater Palace', 'place'],
    [34.9930, 135.7425, 'Suzaku Avenue', 'street', -90],
    [35.0000, 135.7600, 'Sakyō', 'quarter'],
    [35.0000, 135.7260, 'Ukyō, gone to marsh', 'quarter'],
    [34.9790, 135.7425, 'Rashōmon', 'place'],
    [34.9790, 135.7478, 'Tō-ji', 'place'],
    [35.0230, 135.7690, 'Kamo', 'water', -85],
    [35.0262, 135.7650, 'Tsuchimikado', 'place'],
  ],
};
