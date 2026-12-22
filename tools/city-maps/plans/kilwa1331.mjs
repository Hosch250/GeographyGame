// Kilwa Kisiwani in 1331, the year Ibn Battuta stayed with Sultan al-Hasan ibn Sulaiman: the stone town on the island's
// north shore round the Great Mosque, newly enlarged with its domed hall, the sultan's new palace of Husuni Kubwa on the
// cliff to the east with its bathing pool and courts, the warehouses of Husuni Ndogo, the harbour where the dhows from
// Aden and Sofala anchored, and the gardens inland. The Gereza fort is Portuguese, from 1505, and not drawn.
const box = (lat, lon, h, w) => {
  const a = h / 2 / 111320, b = w / 2 / (111320 * Math.cos((lat * Math.PI) / 180));
  return `${lat + a},${lon - b} ${lat + a},${lon + b} ${lat - a},${lon + b} ${lat - a},${lon - b}`;
};
export default {
  sources: 'the ruins (OpenStreetMap); after Chittick, Kilwa: an Islamic Trading City on the East African Coast (1974), and Ibn Battuta\'s Rihla (reconstruction)',
  built: [
    // the stone town and the coral-rag houses round it
    '-8.9575,39.4930 -8.9572,39.5010 -8.9605,39.5015 -8.9625,39.4990 -8.9620,39.4930',
  ],
  green: [
    // the gardens and fields inland, and the sultan's gardens behind Husuni Kubwa
    '-8.9630,39.4930 -8.9630,39.5100 -8.9690,39.5100 -8.9690,39.4930',
    '-8.9612,39.5105 -8.9612,39.5150 -8.9640,39.5150 -8.9640,39.5105',
  ],
  squares: [
    // the open ground before the Great Mosque, where the sultan came to Friday prayer
    box(-8.9596, 39.4972, 30, 40),
  ],
  buildings: [
    // the Great Mosque: the old prayer hall and al-Hasan's domed extension to the south
    box(-8.9598, 39.4963, 25, 30), box(-8.9603, 39.4963, 20, 30),
    // Husuni Kubwa: the palace courts, the audience court and the pool, and the trading court to the south
    box(-8.9597, 39.5134, 50, 80), box(-8.9603, 39.5128, 15, 15), box(-8.9604, 39.5140, 25, 60),
    // Husuni Ndogo, the walled enclosure beside it
    box(-8.9603, 39.5117, 60, 60),
    // the stone houses of the merchants by the harbour
    box(-8.9585, 39.4985, 20, 25), box(-8.9590, 39.4950, 20, 25), box(-8.9583, 39.4970, 15, 20),
  ],
  walls: [
    // the wall round Husuni Ndogo
    `${box(-8.9603, 39.5117, 66, 66)} ${box(-8.9603, 39.5117, 66, 66).split(' ')[0]}`,
  ],
  streets: [
    // the path along the shore from the town to the sultan's palace
    '-8.9590,39.4990 -8.9585,39.5020 -8.9590,39.5060 -8.9595,39.5100 -8.9597,39.5125',
    // the lane from the landing to the mosque
    '-8.9578,39.4985 -8.9590,39.4975 -8.9596,39.4972',
  ],
  lanes: [
    '-8.9596,39.4972 -8.9610,39.4955 -8.9615,39.4935',
    '-8.9596,39.4972 -8.9605,39.4995 -8.9615,39.5005',
    '-8.9590,39.4950 -8.9600,39.4940',
  ],
  labels: [
    [-8.9608, 39.4963, 'Great Mosque', 'place'],
    [-8.9590, 39.5134, 'Husuni Kubwa', 'place'],
    [-8.9612, 39.5115, 'Husuni Ndogo', 'place'],
    [-8.9550, 39.4990, 'the harbour', 'water'],
    [-8.9612, 39.4985, 'stone town', 'quarter'],
    [-8.9660, 39.5020, 'gardens', 'quarter'],
  ],
};
