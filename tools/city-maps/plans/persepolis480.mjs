// Persepolis in 480 BC, the year Xerxes marched on Greece: the terrace below the Mountain of Mercy with Darius's
// Apadana and palace, Xerxes's new Gate of All Nations and his palace rising, and the town of Parsa on the plain.
export default {
  sources: 'the excavated terrace (OpenStreetMap; Schmidt, Persepolis I); the town on the plain after Sumner\'s survey (reconstruction)',
  built: [
    // the town of Parsa below the terrace, and the lesser palaces south of it
    '29.9420,52.8800 29.9420,52.8880 29.9330,52.8880 29.9300,52.8840 29.9320,52.8790',
    '29.9310,52.8850 29.9310,52.8920 29.9270,52.8920 29.9270,52.8850',
  ],
  green: [
    // the royal gardens and the irrigated plain of the Pulvar
    '29.9450,52.8700 29.9450,52.8790 29.9360,52.8790 29.9360,52.8700',
    '29.9280,52.8760 29.9280,52.8840 29.9220,52.8840 29.9220,52.8760',
  ],
  squares: [
    // the terrace itself
    '29.93720,52.88830 29.93720,52.89160 29.93600,52.89260 29.93310,52.89240 29.93310,52.88830',
  ],
  buildings: [
    // the Gate of All Nations, the Apadana, Darius's palace (the Tachara), Xerxes's palace (the Hadish), the treasury
    '29.93700,52.88930 29.93700,52.88980 29.93660,52.88980 29.93660,52.88930',
    '29.93660,52.88850 29.93660,52.89010 29.93520,52.89010 29.93520,52.88850',
    '29.93470,52.88920 29.93470,52.88970 29.93430,52.88970 29.93430,52.88920',
    '29.93410,52.88960 29.93410,52.89030 29.93360,52.89030 29.93360,52.88960',
    '29.93400,52.89100 29.93400,52.89220 29.93330,52.89220 29.93330,52.89100',
    // the Hall of a Hundred Columns, begun under Xerxes
    '29.93560,52.89100 29.93560,52.89200 29.93460,52.89200 29.93460,52.89100',
  ],
  streets: [
    // the grand double stair up to the gate, and the processional way across the terrace
    '29.9369,52.8875 29.9369,52.8883',
    '29.9368,52.8895 29.9368,52.8915 29.9350,52.8915',
    // the road down to the town and the royal road north to Pasargadae
    '29.9360,52.8880 29.9370,52.8840 29.9390,52.8800 29.9430,52.8760',
    '29.9430,52.8760 29.9550,52.8790 29.9664,52.8869 29.9800,52.8800',
  ],
  walls: [
    // the fortification wall along the mountain's foot behind the terrace
    '29.93720,52.89160 29.93780,52.89250 29.93700,52.89320 29.93450,52.89330 29.93250,52.89280 29.93310,52.89240',
  ],
  labels: [
    [29.9359, 52.8893, 'Apadana', 'place'],
    [29.9376, 52.8920, 'Gate of All Nations', 'place'],
    [29.9340, 52.8950, 'Mountain of Mercy', 'quarter'],
    [29.9375, 52.8830, 'Parsa', 'quarter'],
    [29.9405, 52.8740, 'royal gardens', 'quarter'],
    [29.9600, 52.8820, 'road to Pasargadae', 'street', 60],
  ],
};
