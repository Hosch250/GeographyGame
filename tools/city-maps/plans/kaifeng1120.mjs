// Kaifeng in 1120, the Northern Song capital Bianjing seven years before the Jurchen took it: three nested walls, the
// palace in the middle, the Imperial Way south, and the Bian canal bringing the grain fleets through the city.
export default {
  sources: 'the Iron Pagoda, the Xiangguo temple and the palace site (OpenStreetMap); the walls and canals after the Kaifeng excavation reports and Meng Yuanlao\'s Dongjing Meng Hua Lu (reconstruction)',
  rivers: [
    // the Bian canal from the west through the inner city to the south-east gate; the Cai river in the south; the Wuzhang in the north-east
    ['34.7980,114.2800 34.7950,114.3100 34.7925,114.3300 34.7915,114.3410 34.7880,114.3550 34.7820,114.3700 34.7760,114.3900 34.7700,114.4100', 40],
    ['34.7700,114.2950 34.7660,114.3200 34.7650,114.3410 34.7680,114.3700 34.7720,114.4000', 30],
    ['34.8350,114.3600 34.8200,114.3720 34.8100,114.3850 34.8000,114.4050', 25],
  ],
  built: [
    '34.8330,114.3010 34.8330,114.3990 34.7560,114.3990 34.7560,114.3010',
  ],
  squares: [
    // the Xiangguo temple's fair, the Song's great market
    '34.79600,114.34850 34.79600,114.35150 34.79420,114.35150 34.79420,114.34850',
  ],
  buildings: [
    // the palace city
    '34.81000,114.33600 34.81000,114.34600 34.80300,114.34600 34.80300,114.33600',
    // the Iron Pagoda and the Fan Pagoda
    '34.80980,114.35970 34.80980,114.36030 34.80920,114.36030 34.80920,114.35970',
    '34.77730,114.37170 34.77730,114.37230 34.77670,114.37230 34.77670,114.37170',
    // the Xiangguo temple halls
    '34.79560,114.34950 34.79560,114.35050 34.79470,114.35050 34.79470,114.34950',
  ],
  streets: [
    // the Imperial Way, from the palace's Xuande gate south through the inner city's Zhuque gate to the Nanxun gate
    '34.8030,114.3410 34.7915,114.3410 34.7870,114.3410 34.7560,114.3410',
    // the east–west avenues through the inner city and out of the outer gates
    '34.7960,114.3010 34.7960,114.3990',
    '34.8150,114.3010 34.8150,114.3990',
    // the north–south avenues east and west of the palace
    '34.8330,114.3250 34.7560,114.3250',
    '34.8330,114.3600 34.7560,114.3600',
  ],
  lanes: [
    '34.8060,114.3010 34.8060,114.3360',
    '34.8060,114.3460 34.8060,114.3990',
    '34.7850,114.3010 34.7850,114.3990',
    '34.7700,114.3010 34.7700,114.3990',
    '34.8330,114.3800 34.7560,114.3800',
    '34.8330,114.3120 34.7560,114.3120',
  ],
  walls: [
    // the outer city wall, the inner (old Tang) wall, and the palace wall
    '34.8330,114.3010 34.8330,114.3990 34.7560,114.3990 34.7560,114.3010 34.8330,114.3010',
    '34.8150,114.3230 34.8150,114.3620 34.7870,114.3620 34.7870,114.3230 34.8150,114.3230',
  ],
  labels: [
    [34.8065, 114.3410, 'palace', 'place'],
    [34.7951, 114.3500, 'Xiangguo temple', 'place'],
    [34.7740, 114.3410, 'Imperial Way', 'street', -90],
    [34.7840, 114.3640, 'Bian canal', 'water', -25],
    [34.8000, 114.3100, 'outer city', 'quarter'],
    [34.8010, 114.3300, 'inner city', 'quarter'],
    [34.8108, 114.3600, 'Iron Pagoda', 'place'],
  ],
};
