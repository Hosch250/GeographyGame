// Timbuktu about 1510, under the Askia of Songhay, the year Leo Africanus came: the Djinguereber mosque and the royal
// residence beside it, the Sankore mosque and its scholars, Sidi Yahia, the market of salt, gold and books between
// them, the quarters of mud-brick houses with no wall, the flood channel to the river port of Kabara, and the dunes
// where the caravans came in from Taghaza. Only the three mosques stand from then; the quarters keep their old names.
const box = (lat, lon, h, w) => {
  const a = h / 2 / 111320, b = w / 2 / (111320 * Math.cos((lat * Math.PI) / 180));
  return `${lat + a},${lon - b} ${lat + a},${lon + b} ${lat - a},${lon + b} ${lat - a},${lon - b}`;
};
export default {
  sources: 'the mosques and quarters (OpenStreetMap); after Leo Africanus, Description of Africa (1526), and Barth\'s plan of 1853 (reconstruction)',
  water: [
    // the pool at the head of the flood channel, full after the Niger's flood
    '16.7705,-3.0090 16.7708,-3.0070 16.7697,-3.0062 16.7690,-3.0080',
  ],
  canals: [
    // the channel the flood followed from Kabara to the town
    '16.7411,-3.0170 16.7500,-3.0148 16.7572,-3.0117 16.7650,-3.0095 16.7690,-3.0080',
  ],
  built: [
    // the town of mud houses, unwalled
    '16.7792,-3.0115 16.7795,-3.0050 16.7760,-3.0035 16.7712,-3.0040 16.7703,-3.0125 16.7745,-3.0135',
  ],
  green: [
    // the gardens watered from the pool
    '16.7697,-3.0115 16.7697,-3.0050 16.7678,-3.0050 16.7678,-3.0115',
  ],
  squares: [
    // the great market, and the square before Djinguereber
    '16.77450,-3.00900 16.77450,-3.00740 16.77330,-3.00740 16.77330,-3.00900',
    box(16.7722, -3.0094, 40, 30),
  ],
  buildings: [
    // Djinguereber, built for Mansa Musa, and the royal residence (the Ma-dugu) beside it
    box(16.7716, -3.0101, 70, 55), box(16.7712, -3.0086, 40, 40),
    // the Sankore mosque, Sidi Yahia
    box(16.7768, -3.0066, 40, 30), box(16.7723, -3.0071, 30, 30),
  ],
  streets: [
    // the street from Djinguereber through the market to Sankore, and the way to Sidi Yahia
    '16.7720,-3.0098 16.7730,-3.0090 16.7739,-3.0082 16.7752,-3.0075 16.7765,-3.0068',
    '16.7739,-3.0082 16.7730,-3.0075 16.7725,-3.0072',
    // the road to Kabara, and the caravan road north to Taghaza
    '16.7703,-3.0095 16.7600,-3.0125 16.7411,-3.0175 16.7250,-3.0190 16.7130,-3.0200',
    '16.7790,-3.0065 16.7850,-3.0040 16.7950,-3.0010',
  ],
  lanes: [
    '16.7790,-3.0105 16.7765,-3.0100 16.7745,-3.0090',
    '16.7782,-3.0050 16.7765,-3.0068',
    '16.7745,-3.0074 16.7740,-3.0050 16.7730,-3.0040',
    '16.7720,-3.0098 16.7712,-3.0115',
    '16.7760,-3.0120 16.7752,-3.0075',
  ],
  labels: [
    [16.7728, -3.0105, 'Djinguereber', 'place'],
    [16.7775, -3.0066, 'Sankore', 'place'],
    [16.7718, -3.0062, 'Sidi Yahia', 'place'],
    [16.7748, -3.0082, 'the market', 'place'],
    [16.7760, -3.0105, 'Badjindé', 'quarter'],
    [16.7725, -3.0045, 'Sareikeina', 'quarter'],
    [16.7560, -3.0140, 'road to Kabara', 'street', 70],
    [16.7860, -3.0085, 'the dunes', 'place'],
    [16.7920, -3.0000, 'to Taghaza', 'street', -25],
  ],
};
