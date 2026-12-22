// Babylon in 570 BC, under Nebuchadnezzar II: the inner city astride the Euphrates, which ran through it then, the
// Ishtar Gate and the Processional Way, the Etemenanki ziggurat and the Esagila, and the outer wall to the east.
export default {
  sources: 'the excavated mounds and the outer wall (OpenStreetMap); the inner city, palaces and temples after Koldewey\'s plan (reconstruction)',
  rivers: [
    // the Euphrates' old bed through the city, east of today's Shatt al-Hilla
    ['32.5580,44.4195 32.5500,44.4187 32.5440,44.4182 32.5370,44.4180 32.5300,44.4175 32.5200,44.4168', 120],
  ],
  canals: [
    // the moat round the inner city
    '32.5482,44.4185 32.5462,44.4322 32.5282,44.4310 32.5292,44.4175',
    '32.5478,44.4185 32.5466,44.4050 32.5292,44.4052 32.5292,44.4175',
  ],
  built: [
    '32.5475,44.4190 32.5455,44.4310 32.5290,44.4300 32.5300,44.4185',
    '32.5470,44.4175 32.5460,44.4060 32.5300,44.4060 32.5300,44.4170',
    // the new quarter inside the outer wall
    '32.5600,44.4290 32.5470,44.4400 32.5380,44.4460 32.5330,44.4310 32.5455,44.4310',
  ],
  green: [
    '32.5580,44.4200 32.5500,44.4280 32.5470,44.4240 32.5490,44.4200',
  ],
  squares: [
    // the Etemenanki's walled precinct
    '32.53750,44.42010 32.53750,44.42180 32.53560,44.42180 32.53560,44.42010',
  ],
  buildings: [
    // the Ishtar Gate, the Southern Palace (the Kasr) and the Northern Palace beside it
    '32.54360,44.42080 32.54360,44.42130 32.54320,44.42130 32.54320,44.42080',
    '32.54440,44.41860 32.54430,44.42050 32.54230,44.42050 32.54240,44.41860',
    '32.54620,44.41900 32.54610,44.42070 32.54480,44.42070 32.54490,44.41900',
    // the Etemenanki, ninety metres square, and the Esagila, Marduk's temple
    '32.53670,44.42060 32.53670,44.42140 32.53590,44.42140 32.53590,44.42060',
    '32.53480,44.42000 32.53480,44.42100 32.53400,44.42100 32.53400,44.42000',
    // the temple of Ninmah by the gate, and the Summer Palace at Babil
    '32.54350,44.42310 32.54350,44.42370 32.54310,44.42370 32.54310,44.42310',
    '32.55760,44.42450 32.55760,44.42640 32.55620,44.42640 32.55620,44.42450',
  ],
  streets: [
    // the Processional Way, from the Ishtar Gate south past the ziggurat, then west to the bridge over the Euphrates
    '32.5475,44.4215 32.5436,44.4210 32.5400,44.4214 32.5378,44.4216 32.5352,44.4210 32.5350,44.4195 32.5352,44.4185',
    '32.5352,44.4185 32.5355,44.4170',
    // the streets from the Marduk, Enlil and Zababa gates
    '32.5410,44.4214 32.5408,44.4260 32.5402,44.4305',
    '32.5340,44.4210 32.5330,44.4260 32.5325,44.4300',
    '32.5355,44.4170 32.5360,44.4110 32.5365,44.4060',
  ],
  lanes: [
    // the Merkes houses east of the Processional Way
    '32.5420,44.4230 32.5385,44.4232 32.5350,44.4228',
    '32.5440,44.4250 32.5380,44.4255 32.5320,44.4250',
    '32.5430,44.4280 32.5360,44.4280',
  ],
  walls: [
    // the inner city's double wall, both halves
    '32.5475,44.4190 32.5455,44.4310 32.5290,44.4300 32.5300,44.4185',
    '32.5470,44.4175 32.5460,44.4060 32.5300,44.4060 32.5300,44.4170',
    // Nebuchadnezzar's outer wall, east of the river
    '32.5656,44.4264 32.5600,44.4300 32.5486,44.4387 32.5400,44.4450 32.5316,44.4510 32.5250,44.4400 32.5220,44.4260 32.5210,44.4170',
  ],
  labels: [
    [32.5445, 44.4218, 'Ishtar Gate', 'place'],
    [32.5363, 44.4226, 'Etemenanki', 'place'],
    [32.5345, 44.4195, 'Esagila', 'place'],
    [32.5395, 44.4245, 'Merkes', 'quarter'],
    [32.5390, 44.4110, 'west city', 'quarter'],
    [32.5250, 44.4172, 'Euphrates', 'water', -85],
    [32.5568, 44.4255, 'Summer Palace', 'place'],
    [32.5395, 44.4380, 'outer city', 'quarter'],
  ],
};
