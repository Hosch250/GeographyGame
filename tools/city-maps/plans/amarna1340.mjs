// Amarna in 1340 BC: Akhetaten, Akhenaten's new city for the Aten on the east bank of the Nile, built in a few years
// and left soon after he died: the Royal Road through the Central City with its open-air temples, palaces and bridge,
// the suburbs north and south, and the workmen's village out towards the tombs in the cliffs.
export default {
  sources: 'the excavated city (OpenStreetMap; the Amarna Project, Kemp, The City of Akhenaten and Nefertiti)',
  built: [
    // the Central City, the Main City (south suburb) and the North Suburb
    '27.6530,30.8930 27.6530,30.9080 27.6440,30.9080 27.6440,30.8930',
    '27.6440,30.8920 27.6440,30.9050 27.6300,30.9030 27.6300,30.8920',
    '27.6600,30.8970 27.6600,30.9060 27.6540,30.9060 27.6540,30.8970',
  ],
  green: [
    // the riverside fields, and the Maru-Aten's garden lake to the south
    '27.6700,30.8880 27.6700,30.8960 27.6280,30.8910 27.6280,30.8850',
    '27.6205,30.8874 27.6205,30.8900 27.6175,30.8900 27.6175,30.8874',
  ],
  squares: [
    // the Great Aten Temple's long enclosure, and the Small Aten Temple
    '27.65200,30.89750 27.65200,30.90600 27.64900,30.90600 27.64900,30.89750',
    '27.64620,30.89880 27.64620,30.90080 27.64480,30.90080 27.64480,30.89880',
  ],
  buildings: [
    // the Great Aten Temple's sanctuary and the Long Temple at its front
    '27.65100,30.90350 27.65100,30.90480 27.65000,30.90480 27.65000,30.90350',
    '27.65100,30.89850 27.65100,30.90050 27.65000,30.90050 27.65000,30.89850',
    // the Great Palace by the river, the King's House across the bridge, the North Palace, the North Riverside Palace
    '27.64800,30.89300 27.64800,30.89580 27.64430,30.89580 27.64430,30.89300',
    '27.64760,30.89640 27.64760,30.89760 27.64640,30.89760 27.64640,30.89640',
    '27.66250,30.90150 27.66250,30.90350 27.66100,30.90350 27.66100,30.90150',
    '27.67850,30.90300 27.67850,30.90500 27.67700,30.90500 27.67700,30.90300',
    // the workmen's walled village
    '27.64780,30.92200 27.64780,30.92380 27.64620,30.92380 27.64620,30.92200',
  ],
  streets: [
    // the Royal Road along the river, from the North Riverside Palace to the south suburb, and the bridge over it
    '27.6800,30.9030 27.6700,30.9020 27.6600,30.9000 27.6520,30.8965 27.6469,30.8960 27.6400,30.8955 27.6300,30.8950',
    '27.6469,30.8956 27.6470,30.8966',
    // the West and High streets through the south suburb
    '27.6440,30.8990 27.6370,30.8985 27.6300,30.8980',
    '27.6440,30.9020 27.6370,30.9015 27.6300,30.9010',
    // the desert road east to the workmen's village and the Royal Wadi
    '27.6460,30.9070 27.6465,30.9150 27.6470,30.9220',
  ],
  lanes: [
    '27.6400,30.8955 27.6405,30.9030',
    '27.6350,30.8955 27.6352,30.9020',
    '27.6580,30.9000 27.6580,30.9050',
  ],
  labels: [
    [27.6530, 30.9020, 'Great Aten Temple', 'place'],
    [27.6460, 30.8925, 'Great Palace', 'place'],
    [27.6600, 30.8998, 'Royal Road', 'street', -75],
    [27.6370, 30.9000, 'south suburb', 'quarter'],
    [27.6575, 30.9030, 'north suburb', 'quarter'],
    [27.6455, 30.9230, "workmen's village", 'place'],
    [27.6200, 30.8890, 'Maru-Aten', 'place'],
    [27.6500, 30.8860, 'Nile', 'water', -85],
  ],
};
