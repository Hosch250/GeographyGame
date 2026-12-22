// Machu Picchu in 1500, the royal estate of the emperor Pachacuti's lineage on its saddle above the Urubamba: the
// agricultural terraces, the main gate, the royal sector round the Temple of the Sun, the Intihuatana hill across the
// main plaza, and the Inca road up from the Sun Gate.
export default {
  sources: 'the excavated buildings and terraces (OpenStreetMap); after Wright and Valencia Zegarra, Machu Picchu: A Civil Engineering Marvel (2000)',
  canals: [
    // the stone water channel from the spring on the mountain to the sixteen fountains
    '-13.1680,-72.5430 -13.1660,-72.5440 -13.1645,-72.5447 -13.1638,-72.5450 -13.1634,-72.5452',
  ],
  green: [
    // the agricultural terraces to the south and east, and the terraces below the urban sector
    '-13.1640,-72.5450 -13.1640,-72.5432 -13.1668,-72.5432 -13.1668,-72.5455',
    '-13.1620,-72.5440 -13.1620,-72.5432 -13.1640,-72.5432 -13.1640,-72.5440',
  ],
  squares: [
    // the main plaza, terraced lawns between the two halves of the town
    '-13.16250,-72.54580 -13.16250,-72.54500 -13.16330,-72.54500 -13.16330,-72.54580',
  ],
  built: [
    // the urban sector, east of the plaza, and the royal and sacred sector, west of it
    '-13.1618,-72.5450 -13.1618,-72.5440 -13.1636,-72.5440 -13.1636,-72.5450',
    '-13.1626,-72.5468 -13.1626,-72.5458 -13.1640,-72.5450 -13.1640,-72.5460',
  ],
  buildings: [
    // the Temple of the Sun (the Torreón), the royal residence, the Temple of the Three Windows, the Intihuatana
    '-13.16330,-72.54540 -13.16330,-72.54515 -13.16350,-72.54515 -13.16350,-72.54540',
    '-13.16350,-72.54530 -13.16350,-72.54500 -13.16380,-72.54500 -13.16380,-72.54530',
    '-13.16310,-72.54610 -13.16310,-72.54590 -13.16330,-72.54590 -13.16330,-72.54610',
    '-13.16290,-72.54660 -13.16290,-72.54640 -13.16310,-72.54640 -13.16310,-72.54660',
    // the Temple of the Condor, the guardhouse on the funerary rock
    '-13.16220,-72.54460 -13.16220,-72.54440 -13.16240,-72.54440 -13.16240,-72.54460',
    '-13.16540,-72.54460 -13.16540,-72.54440 -13.16560,-72.54440 -13.16560,-72.54460',
  ],
  streets: [
    // the Inca road from the Sun Gate down to the guardhouse and the main gate
    '-13.1700,-72.5370 -13.1690,-72.5390 -13.1675,-72.5410 -13.1660,-72.5435 -13.1655,-72.5445 -13.1645,-72.5445',
    // the long stairway through the town, and the path to Huayna Picchu
    '-13.1645,-72.5445 -13.1636,-72.5450 -13.1628,-72.5455 -13.1620,-72.5458',
    '-13.1620,-72.5458 -13.1600,-72.5465 -13.1580,-72.5470 -13.1560,-72.5470',
    // the path to the Inca bridge on the west cliff
    '-13.1640,-72.5460 -13.1640,-72.5475 -13.1640,-72.5490',
  ],
  walls: [
    // the town wall and dry moat between the town and the agricultural sector
    '-13.1638,-72.5468 -13.1642,-72.5455 -13.1645,-72.5445 -13.1640,-72.5432',
  ],
  labels: [
    [-13.1629, -72.5454, 'main plaza', 'place'],
    [-13.1636, -72.5458, 'Temple of the Sun', 'place'],
    [-13.1627, -72.5470, 'Intihuatana', 'place'],
    [-13.1655, -72.5440, 'terraces', 'quarter'],
    [-13.1622, -72.5440, 'urban sector', 'quarter'],
    [-13.1700, -72.5372, 'Sun Gate', 'place'],
    [-13.1560, -72.5470, 'Huayna Picchu', 'place'],
  ],
};
