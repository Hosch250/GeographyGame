// Samarra in 850, under al-Mutawakkil: the caliphs' new capital strung along the Tigris for tens of kilometres, the
// Dar al-Khilafa above the river, the Great Mosque with its spiral minaret, and the Great Avenue running north to
// al-Mutawakkil's new city of al-Jaʿfariyya.
export default {
  sources: 'the Great Mosque and Malwiya (OpenStreetMap); the avenues, palaces and racecourses after Northedge, The Historical Topography of Samarra (reconstruction)',
  built: [
    '34.2250,43.8530 34.2230,43.8700 34.2080,43.8850 34.1900,43.8900 34.1700,43.8980 34.1680,43.8880 34.1880,43.8760 34.2050,43.8640 34.2150,43.8550',
  ],
  green: [
    // the Dar al-Khilafa's gardens and game park, and the hunting ground across the river
    '34.2200,43.8590 34.2200,43.8700 34.2140,43.8720 34.2140,43.8630',
    '34.2150,43.8400 34.2150,43.8500 34.2050,43.8500 34.2050,43.8400',
  ],
  squares: [
    // the Great Mosque's walled courtyard
    '34.20860,43.87730 34.20860,43.88260 34.20380,43.88260 34.20380,43.87730',
  ],
  buildings: [
    // the Great Mosque's prayer hall, and the Malwiya beyond its north wall
    '34.20860,43.87730 34.20860,43.88260 34.20780,43.88260 34.20780,43.87730',
    '34.20800,43.87940 34.20800,43.88000 34.20720,43.88000 34.20720,43.87940',
    // the Dar al-Khilafa: the Bab al-ʿAmma on its terrace, the throne halls and the harem
    '34.21500,43.86000 34.21500,43.86450 34.21250,43.86450 34.21250,43.86000',
    // the palace over the Tigris, the racecourse north of the palace
    '34.21650,43.85900 34.21650,43.86050 34.21550,43.86050 34.21550,43.85900',
    '34.22600,43.85400 34.22600,43.85600 34.21900,43.85600 34.21900,43.85400',
  ],
  streets: [
    // the Great Avenue, the spine of the city, from the south through the markets to the north
    '34.1600,43.9000 34.1800,43.8920 34.1980,43.8790 34.2060,43.8740 34.2140,43.8660 34.2300,43.8560 34.2600,43.8500',
    // the parallel Second Avenue inland, and the road from the Bab al-ʿAmma
    '34.1700,43.9050 34.1950,43.8920 34.2100,43.8820 34.2250,43.8700',
    '34.2142,43.8640 34.2120,43.8700 34.2100,43.8780',
  ],
  lanes: [
    '34.1980,43.8790 34.1960,43.8740 34.1950,43.8700',
    '34.2060,43.8740 34.2058,43.8797',
    '34.1900,43.8840 34.1860,43.8780',
    '34.2000,43.8840 34.2030,43.8900',
  ],
  walls: [
    // the Dar al-Khilafa's enclosure
    '34.2200,43.8580 34.2200,43.8700 34.2100,43.8700 34.2100,43.8580 34.2200,43.8580',
  ],
  labels: [
    [34.2058, 43.8810, 'Great Mosque', 'place'],
    [34.2075, 43.8797, 'Malwiya', 'place'],
    [34.2140, 43.8620, 'Dar al-Khilafa', 'place'],
    [34.1980, 43.8800, 'markets', 'quarter'],
    [34.1940, 43.8900, 'Great Avenue', 'street', -40],
    [34.2100, 43.8450, 'hunting ground', 'quarter'],
    [34.1985, 43.8738, 'Askari quarter', 'quarter'],
  ],
};
