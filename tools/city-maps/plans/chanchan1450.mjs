// Chan Chan in 1450, the adobe capital of the Chimú kingdom on Peru's north coast twenty years before the Incas took
// it: ten walled royal compounds, the ciudadelas, each a king's palace, storehouses and burial platform, with the
// barrios of craftsmen between them, sunken-garden wells, and temple mounds outside.
const box = (lat, lon, h, w) => `${lat + h},${lon - w} ${lat + h},${lon + w} ${lat - h},${lon + w} ${lat - h},${lon - w}`;
const ciudadelas = [
  // [lat, lon, half-height, half-width, name]
  [-8.1110, -79.0750, 0.0022, 0.0012, 'Tschudi (Nik An)'],
  [-8.1050, -79.0700, 0.0018, 0.0011, 'Rivero'],
  [-8.1080, -79.0790, 0.0025, 0.0018, 'Gran Chimú'],
  [-8.1105, -79.0680, 0.0020, 0.0012, 'Laberinto'],
  [-8.1060, -79.0760, 0.0017, 0.0010, 'Velarde'],
  [-8.1040, -79.0830, 0.0016, 0.0011, 'Squier'],
  [-8.1080, -79.0720, 0.0016, 0.0009, 'Bandelier'],
  [-8.1120, -79.0640, 0.0018, 0.0010, 'Tello'],
  [-8.1140, -79.0700, 0.0016, 0.0009, 'Uhle'],
  [-8.1160, -79.0620, 0.0015, 0.0010, 'Chayhuac'],
];
export default {
  sources: 'Tschudi, the Huaca Arco Iris and the Huaca Esmeralda (OpenStreetMap); the compounds after Moseley and Day, Chan Chan: Andean Desert City (1982) (reconstruction)',
  water: [
    // the walk-in wells and sunken gardens (huachaques) between the compounds and the sea
    '-8.1145,-79.0670 -8.1145,-79.0640 -8.1160,-79.0640 -8.1160,-79.0670',
    '-8.1175,-79.0760 -8.1175,-79.0720 -8.1190,-79.0720 -8.1190,-79.0760',
  ],
  built: ['-8.1000,-79.0880 -8.1000,-79.0580 -8.1190,-79.0580 -8.1190,-79.0880'],
  green: [
    // the irrigated fields fed by the Moche canals
    '-8.0950,-79.0880 -8.0950,-79.0450 -8.1000,-79.0450 -8.1000,-79.0880',
  ],
  squares: ciudadelas.map(([a, b, h, w]) => box(a, b, h, w)),
  buildings: [
    // each compound's burial platform and audience courts (shown for Tschudi and Rivero)
    box(-8.1122, -79.0750, 0.0003, 0.0004),
    box(-8.1102, -79.0748, 0.0002, 0.0003),
    box(-8.1060, -79.0700, 0.0003, 0.0004),
    // the Huaca Arco Iris (the Dragon) and the Huaca Esmeralda
    box(-8.0851, -79.0500, 0.0002, 0.0002),
    box(-8.1040, -79.0480, 0.0002, 0.0003),
  ],
  walls: ciudadelas.map(([a, b, h, w]) => { const s = box(a, b, h, w); return `${s} ${s.split(' ')[0]}`; }),
  lanes: [
    // the lanes of the craftsmen's barrios between the compounds
    '-8.1020,-79.0730 -8.1180,-79.0730',
    '-8.1020,-79.0660 -8.1180,-79.0660',
    '-8.1095,-79.0870 -8.1095,-79.0600',
  ],
  labels: [
    ...ciudadelas.map(([a, b, h, , n]) => [a + h + 0.0004, b, n, 'place']),
    [-8.1170, -79.0790, 'sunken gardens', 'quarter'],
    [-8.1170, -79.0690, "craftsmen's barrios", 'quarter'],
    [-8.0975, -79.0700, 'irrigated fields', 'quarter'],
    [-8.0860, -79.0500, 'Huaca Arco Iris', 'place'],
  ],
};
