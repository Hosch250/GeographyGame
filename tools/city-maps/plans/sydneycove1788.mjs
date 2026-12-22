// Sydney Cove in 1788, Warrane on Gadigal country, the year the First Fleet landed: the tents of the convicts on the
// west side, the marines and officers on the east, the governor's portable house above the head of the cove, the Tank
// Stream running down to it, the first farm at Farm Cove, and the Gadigal's harbour beyond.
export default {
  sources: 'the cove, the Tank Stream and the first sites (OpenStreetMap); after the 1788 plan of Sydney Cove by William Bradley and Francis Fowkes',
  water: [
    // the head of the cove, at Bridge Street before Circular Quay was built out
    '-33.8605,151.2072 -33.8625,151.2082 -33.8633,151.2095 -33.8622,151.2112 -33.8605,151.2125 -33.8595,151.2125 -33.8595,151.2072',
  ],
  rivers: [
    // the Tank Stream, the colony's water supply
    ['-33.8700,151.2075 -33.8670,151.2080 -33.8640,151.2085 -33.8625,151.2088', 4],
  ],
  built: [
    // the convicts' huts and tents on the west side, the marines' lines on the east
    '-33.8570,151.2060 -33.8570,151.2085 -33.8620,151.2085 -33.8625,151.2060',
    '-33.8600,151.2105 -33.8600,151.2125 -33.8640,151.2125 -33.8640,151.2100',
  ],
  green: [
    // the government farm at Farm Cove, and the gardens on the slope
    '-33.8625,151.2145 -33.8625,151.2190 -33.8675,151.2190 -33.8675,151.2145',
    '-33.8640,151.2100 -33.8640,151.2130 -33.8660,151.2130 -33.8660,151.2100',
  ],
  squares: [
    // the parade ground of the marines
    '-33.86100,151.21080 -33.86100,151.21150 -33.86150,151.21150 -33.86150,151.21080',
  ],
  buildings: [
    // the governor's house, the hospital, the stores, the observatory at Dawes Point
    '-33.86350,151.21140 -33.86350,151.21200 -33.86390,151.21200 -33.86390,151.21140',
    '-33.86030,151.20720 -33.86030,151.20780 -33.86070,151.20780 -33.86070,151.20720',
    '-33.86080,151.21080 -33.86080,151.21120 -33.86110,151.21120 -33.86110,151.21080',
    '-33.85480,151.20770 -33.85480,151.20820 -33.85520,151.20820 -33.85520,151.20820',
  ],
  streets: [
    // the track up the west side along the stream (George Street), and the path to the governor's house
    '-33.8600,151.2085 -33.8625,151.2080 -33.8650,151.2072 -33.8700,151.2065',
    '-33.8625,151.2088 -33.8630,151.2100 -33.8635,151.2115',
    // the paths to the farm and to Dawes Point
    '-33.8620,151.2125 -33.8615,151.2150 -33.8610,151.2175',
    '-33.8600,151.2075 -33.8580,151.2075 -33.8552,151.2080',
  ],
  labels: [
    [-33.8590, 151.2100, 'Sydney Cove', 'water'],
    [-33.8650, 151.2082, 'Tank Stream', 'water', -80],
    [-33.8595, 151.2065, "convicts' tents", 'quarter'],
    [-33.8625, 151.2125, "marines' lines", 'quarter'],
    [-33.8640, 151.2117, "governor's house", 'place'],
    [-33.8650, 151.2167, 'the farm', 'quarter'],
    [-33.8570, 151.2155, 'Tubowgule', 'place'],
  ],
};
