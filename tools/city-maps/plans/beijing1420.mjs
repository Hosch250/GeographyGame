// Beijing in 1420, the year the Yongle emperor's new capital was finished: the Forbidden City inside the Imperial
// City, the inner walls on the line of today's Second Ring Road, and the new Temple of Heaven outside them to the south.
export default {
  sources: 'the Forbidden City, the gates and the Temple of Heaven (OpenStreetMap); the walls on the line of the Second Ring Road; the outer city came only in 1553',
  built: [
    '39.9490,116.3600 39.9490,116.4330 39.8990,116.4330 39.8990,116.3490 39.9405,116.3490',
  ],
  green: [
    // the Temple of Heaven's park and the Altar of Agriculture, both outside the walls in 1420; Jingshan behind the palace
    '39.8900,116.3990 39.8900,116.4170 39.8740,116.4170 39.8740,116.3990',
    '39.8850,116.3850 39.8850,116.3960 39.8730,116.3960 39.8730,116.3850',
    '39.9280,116.3940 39.9280,116.4000 39.9230,116.4000 39.9230,116.3940',
  ],
  squares: [
    // the T-shaped square before the Chengtian gate (Tiananmen)
    '39.9070,116.3940 39.9070,116.4000 39.9000,116.3990 39.9000,116.3950',
  ],
  buildings: [
    // the Forbidden City
    '39.92280,116.39140 39.92280,116.40280 39.91200,116.40280 39.91200,116.39140',
    // the Hall of Prayer at the Temple of Heaven, the Drum and Bell towers
    '39.88300,116.40620 39.88300,116.40720 39.88200,116.40720 39.88200,116.40620',
    '39.94020,116.39490 39.94020,116.39580 39.93970,116.39580 39.93970,116.39490',
    '39.94200,116.39480 39.94200,116.39550 39.94160,116.39550 39.94160,116.39480',
  ],
  streets: [
    // the central axis, Zhengyangmen to the Drum Tower
    '39.8990,116.3976 39.9070,116.3975 39.9285,116.3972 39.9400,116.3955',
    // the road south past the Temple of Heaven
    '39.8990,116.3976 39.8850,116.3975 39.8740,116.3975',
    // Chaoyangmen–Fuchengmen and Dongzhimen–Xizhimen streets
    '39.9240,116.3490 39.9240,116.3800',
    '39.9240,116.4110 39.9240,116.4330',
    '39.9405,116.3520 39.9405,116.3800',
    '39.9410,116.4110 39.9410,116.4340',
    // Dongdan and Xidan; the Deshengmen and Andingmen streets
    '39.8990,116.4180 39.9490,116.4180',
    '39.8990,116.3740 39.9405,116.3740',
    '39.9490,116.3790 39.9330,116.3790',
    '39.9490,116.4080 39.9330,116.4080',
  ],
  walls: [
    // the inner city wall with its cut north-west corner
    '39.9490,116.3600 39.9490,116.4330 39.8990,116.4330 39.8990,116.3490 39.9405,116.3490 39.9490,116.3600',
    // the Imperial City wall, and the Forbidden City's moated wall
    '39.9330,116.3800 39.9330,116.4110 39.9050,116.4110 39.9050,116.3800 39.9330,116.3800',
  ],
  canals: [
    '39.92330,116.39090 39.92330,116.40330 39.91150,116.40330 39.91150,116.39090 39.92330,116.39090',
  ],
  labels: [
    [39.9175, 116.3972, 'Forbidden City', 'place'],
    [39.8822, 116.4066, 'Temple of Heaven', 'place'],
    [39.9250, 116.3900, 'Imperial City', 'quarter'],
    [39.9300, 116.4250, 'east city', 'quarter'],
    [39.9300, 116.3650, 'west city', 'quarter'],
    [39.9190, 116.3880, 'Taiye lake', 'water'],
    [39.9310, 116.3965, 'Jingshan', 'place'],
  ],
};
