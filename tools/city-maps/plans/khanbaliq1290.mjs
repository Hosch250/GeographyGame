// Khanbaliq in 1290, Kublai Khan's Dadu as Marco Polo described it: a near-square of earth walls with eleven gates,
// wide avenues on a grid, the palace beside the Taiye lake, and the Jishuitan harbour where the Grand Canal ended.
export default {
  sources: 'the surviving north wall (the Tucheng), the White Dagoba and the lakes (OpenStreetMap); the plan after the Yuan Dadu excavations of 1964–74 (reconstruction)',
  water: [
    // the Jishuitan, wider than today's Shichahai, and the Taiye lake (Beihai and Zhonghai)
    '39.9480,116.3700 39.9470,116.3880 39.9420,116.3990 39.9370,116.3950 39.9400,116.3820 39.9440,116.3700',
  ],
  built: [
    '39.9890,116.3450 39.9890,116.4380 39.9070,116.4330 39.9070,116.3450',
  ],
  green: [
    // the open northern third, gardens and fields inside the walls
    '39.9880,116.3460 39.9880,116.4370 39.9650,116.4360 39.9650,116.3460',
  ],
  buildings: [
    // the Palace City, the Xingsheng and Longfu palaces west of the lake
    '39.92900,116.39100 39.92900,116.40250 39.91300,116.40250 39.91300,116.39100',
    '39.93000,116.37800 39.93000,116.38600 39.92300,116.38600 39.92300,116.37800',
    '39.92000,116.37800 39.92000,116.38600 39.91300,116.38600 39.91300,116.37800',
    // the Drum Tower at the city's centre, the White Dagoba of the Dasheng Shou Wan'an temple (1279)
    '39.94250,116.39300 39.94250,116.39420 39.94170,116.39420 39.94170,116.39300',
    '39.92490,116.35570 39.92490,116.35640 39.92420,116.35640 39.92420,116.35570',
  ],
  streets: [
    // the central axis from the Lizheng gate north
    '39.9070,116.3972 39.9130,116.3972',
    '39.9290,116.3972 39.9420,116.3940',
    // the great avenues from the gates
    '39.9890,116.3740 39.9070,116.3740',
    '39.9890,116.4180 39.9070,116.4180',
    '39.9240,116.3450 39.9240,116.3780',
    '39.9240,116.4025 39.9240,116.4330',
    '39.9405,116.3450 39.9405,116.3700',
    '39.9410,116.3990 39.9410,116.4340',
    '39.9650,116.3450 39.9650,116.4360',
    '39.9890,116.4080 39.9420,116.4080',
    '39.9890,116.3880 39.9480,116.3880',
  ],
  lanes: [
    // the hutong between the avenues
    '39.9600,116.3740 39.9600,116.4180',
    '39.9550,116.3740 39.9550,116.4180',
    '39.9500,116.3880 39.9500,116.4180',
    '39.9350,116.4025 39.9350,116.4330',
    '39.9300,116.4025 39.9300,116.4330',
    '39.9180,116.4025 39.9180,116.4330',
    '39.9350,116.3450 39.9350,116.3740',
    '39.9180,116.3450 39.9180,116.3740',
  ],
  walls: [
    '39.9890,116.3450 39.9890,116.4380 39.9070,116.4330 39.9070,116.3450 39.9890,116.3450',
    // the Imperial City wall round the palaces and the lake
    '39.9330,116.3760 39.9330,116.4060 39.9100,116.4060 39.9100,116.3760 39.9330,116.3760',
  ],
  labels: [
    [39.9210, 116.3970, 'Palace City', 'place'],
    [39.9430, 116.3800, 'Jishuitan', 'water'],
    [39.9200, 116.3895, 'Taiye lake', 'water', -90],
    [39.9770, 116.3900, 'gardens and fields', 'quarter'],
    [39.9430, 116.3950, 'Drum Tower', 'place'],
    [39.9890, 116.3900, 'the Tucheng', 'street'],
    [39.9245, 116.3600, 'White Dagoba', 'place'],
  ],
};
