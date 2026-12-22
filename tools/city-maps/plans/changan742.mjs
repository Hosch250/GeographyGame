// Chang'an in 742, the Tang capital in Xuanzong's census year: the largest city in the world, a walled rectangle of
// 108 walled wards on a grid of avenues, the Palace and Imperial cities in the north, and the East and West Markets.
const [W, E, S, N] = [108.8855, 108.9910, 34.2065, 34.2835];
const ns = [108.9010, 108.9130, 108.9255, 108.9395, 108.9535, 108.9660, 108.9780];
const ew = [34.2600, 34.2535, 34.2460, 34.2385, 34.2305, 34.2225, 34.2145];
const main = new Set([108.9130, 108.9395, 108.9660, 34.2535, 34.2305]);
const line = (pts) => pts.map(([a, b]) => `${a},${b}`).join(' ');
export default {
  sources: 'the Tang city survey of the Chinese Academy of Social Sciences (1963); the pagodas and the Daming and Xingqing palace sites (OpenStreetMap); the ward grid schematic',
  water: [
    // the Qujiang pool in the south-east corner, and the Dragon Pool of the Xingqing Palace
    '34.2155,108.9720 34.2165,108.9830 34.2085,108.9870 34.2070,108.9760',
    '34.2640,108.9790 34.2640,108.9860 34.2605,108.9860 34.2605,108.9790',
  ],
  built: [`${N},${W} ${N},${E} ${S},${E} ${S},${W}`],
  green: [
    // the Forbidden Park north of the walls, and the Lotus Garden by the pool
    '34.3150,108.8855 34.3150,108.9450 34.2860,108.9450 34.2860,108.8855',
    '34.2200,108.9800 34.2200,108.9900 34.2090,108.9900 34.2100,108.9810',
  ],
  squares: [
    // the East and West Markets
    '34.2635,108.9660 34.2635,108.9775 34.2545,108.9775 34.2545,108.9660',
    '34.2635,108.9010 34.2635,108.9125 34.2545,108.9125 34.2545,108.9010',
  ],
  buildings: [
    // the Palace City (the Taiji palace), the Imperial City of the ministries below it, the Daming Palace outside the north-east
    '34.2835,108.9220 34.2835,108.9570 34.2740,108.9570 34.2740,108.9220',
    '34.2740,108.9255 34.2740,108.9535 34.2620,108.9535 34.2620,108.9255',
    '34.3020,108.9480 34.3020,108.9660 34.2840,108.9640 34.2840,108.9490',
    // the Xingqing Palace, Xuanzong's own; the Great and Small Wild Goose pagodas
    '34.2680,108.9750 34.2680,108.9895 34.2600,108.9895 34.2600,108.9750',
    '34.21960,108.96340 34.21960,108.96410 34.21890,108.96410 34.21890,108.96340',
    '34.23960,108.94080 34.23960,108.94140 34.23900,108.94140 34.23900,108.94080',
  ],
  streets: [
    ...ns.filter((x) => main.has(x)).map((x) => line([[x === 108.9395 ? 34.2620 : N, x], [S, x]])),
    ...ew.filter((y) => main.has(y)).map((y) => line([[y, W], [y, E]])),
  ],
  lanes: [
    ...ns.filter((x) => !main.has(x)).map((x) => line([[x > 108.92 && x < 108.96 ? 34.2620 : N, x], [S, x]])),
    ...ew.filter((y) => !main.has(y)).map((y) => line([[y, W], [y, E]])),
  ],
  walls: [
    `${N},${W} ${N},${E} ${S},${E} ${S},${W} ${N},${W}`,
  ],
  labels: [
    [34.2440, 108.9395, 'Vermilion Bird Avenue', 'street', -90],
    [34.2590, 108.9718, 'East Market', 'place'],
    [34.2590, 108.9068, 'West Market', 'place'],
    [34.2788, 108.9395, 'Palace City', 'place'],
    [34.2680, 108.9395, 'Imperial City', 'place'],
    [34.2930, 108.9570, 'Daming Palace', 'place'],
    [34.2640, 108.9822, 'Xingqing Palace', 'place'],
    [34.2120, 108.9790, 'Qujiang', 'water'],
    [34.3000, 108.9100, 'Forbidden Park', 'quarter'],
  ],
};
