// Mesa Verde about 1250, at its height a generation before it was left: the cliff dwellings built into the alcoves of
// the canyons, Cliff Palace, Balcony House, Spruce Tree House, Square Tower House, Long House and Step House, the
// unfinished Sun Temple above Fewkes Canyon, the Far View villages and the Mummy Lake reservoir on the mesa top, and
// the maize, bean and squash fields on the mesas between them, joined by footpaths and toeholds.
const box = (lat, lon, h, w) => {
  const a = h / 2 / 111320, b = w / 2 / (111320 * Math.cos((lat * Math.PI) / 180));
  return `${lat + a},${lon - b} ${lat + a},${lon + b} ${lat - a},${lon + b} ${lat - a},${lon - b}`;
};
export default {
  sources: 'the sites and canyons (OpenStreetMap, National Park Service); after the Mesa Verde Archeological Survey and Crow Canyon\'s village database (reconstruction)',
  water: [
    // Mummy Lake, the reservoir fed by a ditch from the mesa above
    box(37.2238, -108.4902, 30, 30),
  ],
  canals: [
    // the feeder ditch to Mummy Lake
    '37.2400,-108.4870 37.2330,-108.4885 37.2280,-108.4895 37.2240,-108.4902',
  ],
  green: [
    // the fields on Chapin Mesa, Park Mesa and Wetherill Mesa
    '37.2350,-108.4980 37.2350,-108.4820 37.2050,-108.4830 37.2050,-108.4970',
    '37.2020,-108.4950 37.2020,-108.4840 37.1880,-108.4850 37.1880,-108.4930',
    '37.2150,-108.4760 37.2150,-108.4650 37.1950,-108.4680 37.1950,-108.4760',
    '37.2050,-108.5430 37.2050,-108.5330 37.1850,-108.5340 37.1850,-108.5400',
  ],
  built: [
    // the Far View group of mesa-top villages
    '37.2320,-108.4910 37.2320,-108.4860 37.2270,-108.4860 37.2270,-108.4910',
  ],
  buildings: [
    // the cliff dwellings
    box(37.1677, -108.4731, 40, 90), box(37.1625, -108.4640, 25, 40), box(37.1838, -108.4888, 30, 65),
    box(37.1900, -108.4950, 20, 30), box(37.1810, -108.5372, 30, 90), box(37.1962, -108.5340, 20, 30),
    box(37.1765, -108.4828, 15, 25), box(37.1756, -108.4810, 15, 20),
    // Sun Temple, Far View House, Pipe Shrine House, Cedar Tree Tower
    box(37.1712, -108.4767, 40, 40), box(37.2300, -108.4888, 30, 40), box(37.2290, -108.4875, 20, 20),
    box(37.1990, -108.4912, 15, 15),
  ],
  streets: [
    // the path down Chapin Mesa from Far View to Cliff Palace and Balcony House
    '37.2290,-108.4890 37.2150,-108.4885 37.2000,-108.4890 37.1900,-108.4880 37.1840,-108.4870 37.1760,-108.4800 37.1712,-108.4767 37.1685,-108.4735',
    '37.1712,-108.4767 37.1690,-108.4700 37.1650,-108.4660 37.1628,-108.4643',
    // Wetherill Mesa, from Step House to Long House
    '37.1962,-108.5340 37.1900,-108.5360 37.1815,-108.5370',
  ],
  lanes: [
    // toeholds down into the alcoves
    '37.1900,-108.4880 37.1900,-108.4945',
    '37.1840,-108.4870 37.1838,-108.4885',
    '37.1760,-108.4800 37.1758,-108.4812',
  ],
  labels: [
    [37.1670, -108.4731, 'Cliff Palace', 'place'],
    [37.1618, -108.4640, 'Balcony House', 'place'],
    [37.1830, -108.4888, 'Spruce Tree House', 'place'],
    [37.1908, -108.4960, 'Square Tower House', 'place'],
    [37.1720, -108.4767, 'Sun Temple', 'place'],
    [37.1803, -108.5372, 'Long House', 'place'],
    [37.1970, -108.5340, 'Step House', 'place'],
    [37.2310, -108.4888, 'Far View', 'place'],
    [37.2230, -108.4902, 'Mummy Lake', 'water'],
    [37.2100, -108.4900, 'Chapin Mesa', 'quarter'],
    [37.1950, -108.5380, 'Wetherill Mesa', 'quarter'],
    [37.1720, -108.4690, 'Cliff Canyon', 'quarter', -60],
    [37.1850, -108.4930, 'Spruce Canyon', 'quarter', -75],
    [37.1900, -108.5100, 'Navajo Canyon', 'quarter', -70],
  ],
};
