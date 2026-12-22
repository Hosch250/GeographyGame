// Thebes in 1250 BC, under Ramesses II: Karnak and Luxor on the east bank joined by the processional way, the city
// round them, and across the Nile the temples of the kings' cults, the Ramesseum new, and the Valley of the Kings.
export default {
  sources: 'the temples and tombs (OpenStreetMap); the city and the Malqata harbour after Kemp and the Theban Mapping Project (reconstruction)',
  water: [
    // the Birket Habu, Amenhotep III's harbour lake by the Malqata palace; Karnak's sacred lake
    '25.7150,32.5950 25.7150,32.6050 25.7020,32.6050 25.7020,32.5950',
    '25.71850,32.65930 25.71850,32.66110 25.71760,32.66110 25.71760,32.65930',
  ],
  built: [
    // the east-bank city between the two temples, the workmen's village at Deir el-Medina
    '25.7230,32.6480 25.7230,32.6650 25.7100,32.6660 25.7000,32.6450 25.6970,32.6380 25.7040,32.6380',
    '25.72900,32.60100 25.72900,32.60200 25.72780,32.60200 25.72780,32.60100',
  ],
  green: [
    // the West Bank fields along the river
    '25.7300,32.6150 25.7300,32.6300 25.7050,32.6250 25.7050,32.6100',
  ],
  squares: [
    // the Amun precinct at Karnak, the Mut precinct
    '25.72280,32.65330 25.72280,32.66250 25.71500,32.66250 25.71500,32.65330',
    '25.71400,32.65650 25.71400,32.66150 25.71000,32.66150 25.71000,32.65650',
  ],
  buildings: [
    // Karnak's hypostyle hall and temple axis, Luxor temple
    '25.71920,32.65500 25.71920,32.66100 25.71820,32.66100 25.71820,32.65500',
    '25.70090,32.63800 25.70090,32.64070 25.69830,32.64070 25.69830,32.63800',
    // the Ramesseum, Deir el-Bahari, the Colossi and Amenhotep III's temple, the Malqata palace, Seti I's temple at Qurna
    '25.72900,32.60950 25.72900,32.61200 25.72700,32.61200 25.72700,32.60950',
    '25.73900,32.60550 25.73900,32.60780 25.73760,32.60780 25.73760,32.60550',
    '25.72150,32.60700 25.72150,32.61080 25.71950,32.61080 25.71950,32.60700',
    '25.70900,32.59400 25.70900,32.59700 25.70650,32.59700 25.70650,32.59400',
    '25.73350,32.62700 25.73350,32.62900 25.73250,32.62900 25.73250,32.62700',
  ],
  streets: [
    // the processional way from Karnak's southern pylons to Luxor
    '25.7150,32.6570 25.7100,32.6510 25.7050,32.6440 25.7010,32.6400',
    // from the ferry landing on the West Bank to the Ramesseum
    '25.7220,32.6380 25.7230,32.6250 25.7240,32.6150 25.7279,32.6107',
    // the path over the hills from Deir el-Medina to the Valley of the Kings
    '25.7285,32.6015 25.7340,32.6000 25.7402,32.6014',
    // the road along the desert edge, from Deir el-Bahari to Medinet Habu
    '25.7383,32.6066 25.7330,32.6090 25.7279,32.6107 25.7206,32.6060 25.7196,32.6007',
  ],
  labels: [
    [25.7188, 32.6573, 'Karnak', 'place'],
    [25.6995, 32.6380, 'Luxor', 'place'],
    [25.7279, 32.6125, 'Ramesseum', 'place'],
    [25.7402, 32.5990, 'Valley of the Kings', 'place'],
    [25.7383, 32.6080, 'Deir el-Bahari', 'place'],
    [25.7085, 32.6000, 'Malqata', 'place'],
    [25.7130, 32.6330, 'Nile', 'water', -60],
    [25.7100, 32.6560, 'Waset', 'quarter'],
    [25.7200, 32.6200, 'West Bank', 'quarter'],
  ],
};
