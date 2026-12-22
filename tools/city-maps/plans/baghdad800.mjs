// Baghdad in 800, Harun al-Rashid's city: al-Mansur's Round City on the west bank with its four gates and the caliph's
// Green Dome at the centre, the Karkh markets to the south, and al-Rusafa across the Tigris. The Round City's walls
// are long gone and its exact site is lost under modern Baghdad: this plan follows the written descriptions, placed
// where most scholars put it.
const ring = (lat, lon, r, n = 36) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI; return `${(lat + (r / 111) * Math.sin(a)).toFixed(5)},${(lon + (r / (111 * Math.cos((lat * Math.PI) / 180))) * Math.cos(a)).toFixed(5)}`; }).join(' ');
const closed = (s) => `${s} ${s.split(' ')[0]}`;
const [C0, C1] = [33.3390, 44.3700];
export default {
  sources: 'al-Yaʿqubi and al-Khatib al-Baghdadi, after Lassner, The Topography of Baghdad in the Early Middle Ages (reconstruction; the site is conjectural)',
  built: [
    ring(C0, C1, 0.72),
    // al-Karkh, the market suburb, and al-Harbiyya to the north
    '33.3330,44.3600 33.3330,44.3800 33.3220,44.3780 33.3220,44.3620',
    '33.3620,44.3550 33.3600,44.3700 33.3480,44.3720 33.3500,44.3560',
    // al-Rusafa and al-Shammasiyya on the east bank
    '33.3560,44.3880 33.3560,44.4020 33.3420,44.4000 33.3430,44.3880',
  ],
  green: [
    // the gardens of the caliph's Khuld palace by the river
    '33.3500,44.3780 33.3500,44.3850 33.3430,44.3850 33.3430,44.3790',
  ],
  canals: [
    // the Sarat canal round the south of the city, the ʿIsa canal through al-Karkh
    '33.3300,44.3450 33.3320,44.3600 33.3330,44.3780 33.3350,44.3860',
    '33.3250,44.3500 33.3245,44.3650 33.3250,44.3800 33.3270,44.3870',
  ],
  squares: [ring(C0, C1, 0.38)],
  buildings: [
    // the Palace of the Golden Gate under the Green Dome, and the great mosque beside it
    '33.33960,44.36930 33.33960,44.37070 33.33840,44.37070 33.33840,44.36930',
    '33.33980,44.37070 33.33980,44.37150 33.33900,44.37150 33.33900,44.37070',
    // the Khuld palace, al-Mahdi's palace at al-Rusafa
    '33.34650,44.38250 33.34650,44.38400 33.34550,44.38400 33.34550,44.38250',
    '33.35050,44.39400 33.35050,44.39600 33.34950,44.39600 33.34950,44.39400',
  ],
  streets: [
    // the four arcaded roads from the gates to the central court
    '33.3436,44.3755 33.3414,44.3729',
    '33.3344,44.3755 33.3366,44.3729',
    '33.3344,44.3645 33.3366,44.3671',
    '33.3436,44.3645 33.3414,44.3671',
    // out of the Basra gate into al-Karkh, out of the Khurasan gate to the bridge of boats and al-Rusafa
    '33.3344,44.3755 33.3300,44.3720 33.3250,44.3700',
    '33.3436,44.3755 33.3420,44.3860 33.3420,44.3880',
    '33.3420,44.3880 33.3470,44.3950 33.3500,44.3950',
    // out of the Syria gate north to al-Harbiyya
    '33.3436,44.3645 33.3520,44.3620 33.3600,44.3600',
  ],
  walls: [closed(ring(C0, C1, 0.72)), closed(ring(C0, C1, 0.78))],
  labels: [
    [33.3390, 44.3700, 'Green Dome', 'place'],
    [33.3428, 44.3685, 'Round City', 'quarter'],
    [33.3265, 44.3700, 'al-Karkh', 'quarter'],
    [33.3490, 44.3960, 'al-Rusafa', 'quarter'],
    [33.3565, 44.3630, 'al-Harbiyya', 'quarter'],
    [33.3446, 44.3768, 'Khurasan gate', 'place'],
    [33.3334, 44.3632, 'Kufa gate', 'place'],
  ],
};
