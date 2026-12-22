// Vijayanagara in 1520, Krishnadevaraya's capital at its height, as large as Rome to its Portuguese visitors: the
// sacred centre by the Tungabhadra with its temple bazaars, the royal centre to the south, and the walled urban core.
export default {
  sources: 'the temples, gates and royal centre (OpenStreetMap); the walls and roads after the Vijayanagara Research Project (Fritz and Michell) (reconstruction)',
  water: [
    // the Kamalapura tank, and the irrigation tank south of the royal centre
    '15.3020,76.4590 15.3020,76.4720 15.2945,76.4720 15.2945,76.4590',
  ],
  canals: [
    // the channel that fed the royal centre's tanks and the Queen's Bath
    '15.3465,76.4532 15.3380,76.4550 15.3280,76.4620 15.3200,76.4680 15.3134,76.4728',
  ],
  built: [
    '15.3240,76.4580 15.3240,76.4800 15.3100,76.4800 15.3100,76.4580',
    '15.3400,76.4560 15.3400,76.4720 15.3290,76.4720 15.3290,76.4560',
  ],
  green: [
    // the irrigated valley between the sacred and royal centres
    '15.3290,76.4580 15.3290,76.4780 15.3240,76.4780 15.3240,76.4580',
  ],
  squares: [
    // the royal enclosure's open court round the Mahanavami platform
    '15.31950,76.46850 15.31950,76.47100 15.31750,76.47100 15.31750,76.46850',
  ],
  buildings: [
    // the Virupaksha temple, the Krishna temple (finished 1515), the Vitthala temple
    '15.33560,76.45780 15.33560,76.45960 15.33480,76.45960 15.33480,76.45780',
    '15.33060,76.45990 15.33060,76.46100 15.32980,76.46100 15.32980,76.45990',
    '15.34270,76.47480 15.34270,76.47620 15.34190,76.47620 15.34190,76.47480',
    // the Mahanavami platform, the Hazara Rama temple, the elephant stables, the zenana with the Lotus Mahal
    '15.31890,76.46940 15.31890,76.47010 15.31840,76.47010 15.31840,76.46940',
    '15.31810,76.46860 15.31810,76.46930 15.31750,76.46930 15.31750,76.46860',
    '15.32140,76.47200 15.32140,76.47360 15.32080,76.47360 15.32080,76.47200',
    '15.32450,76.47450 15.32450,76.47650 15.32300,76.47650 15.32300,76.47450',
  ],
  streets: [
    // the Virupaksha bazaar east to the Matanga hill, and the Vitthala bazaar
    '15.3352,76.4596 15.3356,76.4640 15.3360,76.4670',
    '15.3423,76.4762 15.3417,76.4797 15.3405,76.4830',
    // the Krishna bazaar, and the road from the sacred centre south to the royal centre
    '15.3302,76.4610 15.3302,76.4660',
    '15.3302,76.4604 15.3270,76.4630 15.3230,76.4660 15.3190,76.4690',
    // the river path to the Vitthala temple and on to the Talarigatta gate
    '15.3360,76.4670 15.3380,76.4710 15.3400,76.4740 15.3423,76.4755 15.3380,76.4830 15.3366,76.4863',
    // the road south to Kamalapura and the royal centre's east gate
    '15.3190,76.4690 15.3134,76.4728 15.3080,76.4750 15.3045,76.4756',
  ],
  walls: [
    // the urban core's inner walls round the royal centre
    '15.3240,76.4580 15.3260,76.4700 15.3240,76.4800 15.3150,76.4830 15.3080,76.4770 15.3090,76.4620 15.3160,76.4570 15.3240,76.4580',
  ],
  labels: [
    [15.3352, 76.4580, 'Virupaksha', 'place'],
    [15.3430, 76.4755, 'Vitthala', 'place'],
    [15.3200, 76.4697, 'royal centre', 'quarter'],
    [15.3360, 76.4640, 'sacred centre', 'quarter'],
    [15.3302, 76.4635, 'Krishna bazaar', 'street'],
    [15.3316, 76.4684, 'Matanga hill', 'place'],
    [15.3480, 76.4650, 'Tungabhadra', 'water', -10],
    [15.2980, 76.4655, 'Kamalapura tank', 'water'],
  ],
};
