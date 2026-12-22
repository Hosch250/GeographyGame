// Karakorum in 1254, Möngke Khan's capital the year William of Rubruck stayed there: a small walled town on the Orkhon
// plain with a Muslim market quarter and a Chinese craftsmen's quarter, temples, two mosques and a church, and the
// khan's palace by the south-west wall.
export default {
  sources: 'the palace site and Erdene Zuu (OpenStreetMap); the wall and streets after the German–Mongolian excavations (Bonn, 2000–) (reconstruction)',
  built: [
    '47.2240,102.8420 47.2225,102.8545 47.2045,102.8560 47.2060,102.8395',
  ],
  green: [
    // the herds' pasture and the camps outside the walls
    '47.2300,102.8300 47.2300,102.8420 47.2050,102.8395 47.2000,102.8300',
  ],
  squares: [
    // the market at the crossroads
    '47.21560,102.84700 47.21560,102.84860 47.21440,102.84860 47.21440,102.84700',
  ],
  buildings: [
    // the khan's palace, the Hall of Ten Thousand Peaces, with the silver tree fountain
    '47.20900,102.83960 47.20900,102.84300 47.20620,102.84300 47.20620,102.83960',
    // the great Buddhist temple, a mosque in the Muslim quarter, the Nestorian church
    '47.21300,102.85000 47.21300,102.85150 47.21200,102.85150 47.21200,102.85000',
    '47.21800,102.84500 47.21800,102.84580 47.21740,102.84580 47.21740,102.84500',
    '47.21100,102.84650 47.21100,102.84710 47.21060,102.84710 47.21060,102.84650',
  ],
  streets: [
    // the two main streets crossing at the market
    '47.2235,102.8478 47.2150,102.8478 47.2050,102.8478',
    '47.2155,102.8410 47.2150,102.8478 47.2140,102.8550',
  ],
  lanes: [
    '47.2200,102.8420 47.2195,102.8540',
    '47.2100,102.8430 47.2095,102.8555',
    '47.2235,102.8445 47.2060,102.8440',
    '47.2230,102.8515 47.2050,102.8520',
  ],
  walls: [
    '47.2240,102.8420 47.2225,102.8545 47.2045,102.8560 47.2060,102.8395 47.2240,102.8420',
    // the palace's own wall
    '47.20900,102.83960 47.20900,102.84300 47.20620,102.84300 47.20620,102.83960 47.20900,102.83960',
  ],
  labels: [
    [47.2075, 102.8413, "Möngke's palace", 'place'],
    [47.2190, 102.8460, 'Muslim quarter', 'quarter'],
    [47.2110, 102.8510, 'Chinese quarter', 'quarter'],
    [47.2155, 102.8478, 'market', 'place'],
    [47.2120, 102.8330, 'camps and pasture', 'quarter'],
    [47.2046, 102.7952, 'Orkhon', 'water', -85],
  ],
};
