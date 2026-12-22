// Teotihuacan in 450, at its height, the largest city in the Americas: the Avenue of the Dead from the Pyramid of the
// Moon past the Pyramid of the Sun to the Ciudadela, the apartment compounds on the city's grid, and the barrios of
// the Oaxacan and Maya merchants.
export default {
  sources: 'the pyramids and compounds (OpenStreetMap); the grid and barrios after Millon\'s Teotihuacan Mapping Project (1973)',
  built: ['19.7150,-98.8650 19.7150,-98.8250 19.6750,-98.8250 19.6700,-98.8650'],
  green: [
    // the fields and orchards on the city's southern edge
    '19.6750,-98.8650 19.6750,-98.8250 19.6650,-98.8250 19.6650,-98.8650',
  ],
  canals: [
    // the San Juan, straightened to run on the grid past the Ciudadela
    '19.7000,-98.8700 19.6900,-98.8560 19.6850,-98.8480 19.6830,-98.8400 19.6820,-98.8300',
  ],
  squares: [
    // the Plaza of the Moon, the Sun's platform, the Ciudadela's sunken court, the Great Compound market
    '19.69930,-98.84470 19.69900,-98.84300 19.69760,-98.84310 19.69790,-98.84480',
    '19.69400,-98.84470 19.69380,-98.84220 19.69120,-98.84240 19.69140,-98.84490',
    '19.68380,-98.84650 19.68380,-98.84300 19.68020,-98.84300 19.68020,-98.84650',
    '19.68380,-98.85150 19.68380,-98.84780 19.68020,-98.84780 19.68020,-98.85150',
  ],
  buildings: [
    // the Pyramid of the Moon, the Pyramid of the Sun, the Feathered Serpent Pyramid
    '19.70000,-98.84420 19.69990,-98.84320 19.69910,-98.84330 19.69920,-98.84430',
    '19.69350,-98.84440 19.69340,-98.84250 19.69160,-98.84260 19.69170,-98.84450',
    '19.68250,-98.84530 19.68250,-98.84440 19.68160,-98.84440 19.68160,-98.84530',
    // the Quetzalpapalotl palace, the apartment compounds at Tetitla, Atetelco, Zacuala and Tepantitla
    '19.69860,-98.84500 19.69860,-98.84460 19.69820,-98.84460 19.69820,-98.84500',
    '19.69330,-98.85230 19.69330,-98.85170 19.69270,-98.85170 19.69270,-98.85230',
    '19.69230,-98.85630 19.69230,-98.85570 19.69170,-98.85570 19.69170,-98.85630',
    '19.69130,-98.85330 19.69130,-98.85270 19.69070,-98.85270 19.69070,-98.85330',
    '19.69730,-98.83930 19.69730,-98.83870 19.69670,-98.83870 19.69670,-98.83930',
  ],
  streets: [
    // the Avenue of the Dead, 15.5° east of north
    '19.6985,-98.8440 19.6950,-98.8445 19.6900,-98.8452 19.6850,-98.8462 19.6820,-98.8468 19.6750,-98.8478 19.6700,-98.8485',
    // the East and West avenues meeting it at the Ciudadela
    '19.6820,-98.8468 19.6825,-98.8600 19.6830,-98.8650',
    '19.6820,-98.8430 19.6815,-98.8300 19.6812,-98.8250',
  ],
  lanes: [
    // the city grid, set out in 57-metre modules
    '19.7050,-98.8600 19.6750,-98.8650',
    '19.7080,-98.8550 19.6750,-98.8600',
    '19.7100,-98.8380 19.6750,-98.8420',
    '19.7100,-98.8320 19.6750,-98.8360',
    '19.7000,-98.8600 19.7020,-98.8300',
    '19.6950,-98.8600 19.6960,-98.8300',
    '19.6880,-98.8600 19.6890,-98.8300',
  ],
  labels: [
    [19.7008, -98.8437, 'Pyramid of the Moon', 'place'],
    [19.6925, -98.8420, 'Pyramid of the Sun', 'place'],
    [19.6820, -98.8430, 'Ciudadela', 'place'],
    [19.6880, -98.8462, 'Avenue of the Dead', 'street', -82],
    [19.6850, -98.8600, 'Oaxaca barrio', 'quarter'],
    [19.6950, -98.8340, "merchants' barrio", 'quarter'],
    [19.6930, -98.8540, 'apartment compounds', 'quarter'],
  ],
};
