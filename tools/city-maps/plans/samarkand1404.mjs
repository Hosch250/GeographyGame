// Samarkand in 1404, Timur's last autumn, when the Castilian envoy Clavijo saw it: the walled city south of the empty
// mound of old Afrasiab, the Bibi-Khanym mosque going up, the Gur-e Amir, the Shah-i Zinda tombs, and garden palaces.
export default {
  sources: 'the Timurid monuments (OpenStreetMap); the walls and gardens after Clavijo\'s account and the Samarkand archaeological map (reconstruction)',
  built: [
    '39.6650,66.9650 39.6655,66.9850 39.6580,66.9930 39.6480,66.9890 39.6440,66.9740 39.6480,66.9600 39.6570,66.9590',
  ],
  green: [
    // old Afrasiab, empty since the Mongols; the garden palaces outside the walls
    '39.6760,66.9780 39.6760,66.9950 39.6660,66.9960 39.6655,66.9800',
    '39.6700,66.9400 39.6700,66.9560 39.6600,66.9560 39.6600,66.9400',
    '39.6500,66.9950 39.6500,67.0150 39.6400,67.0150 39.6400,66.9950',
    '39.6400,66.9550 39.6400,66.9700 39.6320,66.9700 39.6320,66.9550',
  ],
  squares: [
    // the Registan, then a market square at the meeting of six roads
    '39.65530,66.97500 39.65530,66.97680 39.65410,66.97680 39.65410,66.97500',
  ],
  buildings: [
    // the Bibi-Khanym mosque, rising since 1399
    '39.66180,66.97830 39.66180,66.98030 39.65980,66.98030 39.65980,66.97830',
    // the Gur-e Amir, built for Muhammad Sultan
    '39.64880,66.96860 39.64880,66.96960 39.64810,66.96960 39.64810,66.96860',
    // the Kok Saray citadel, and the Shah-i Zinda tombs
    '39.65300,66.96000 39.65300,66.96400 39.64950,66.96400 39.64950,66.96000',
    '39.66380,66.98680 39.66380,66.98820 39.66240,66.98820 39.66240,66.98680',
  ],
  streets: [
    // the street of shops Timur cut through the city in 1404, from the Registan to Bibi-Khanym
    '39.6547,66.9759 39.6560,66.9770 39.6585,66.9782 39.6605,66.9790 39.6650,66.9800',
    // the roads to the gates
    '39.6547,66.9759 39.6530,66.9700 39.6510,66.9640',
    '39.6547,66.9759 39.6520,66.9800 39.6480,66.9850',
    '39.6547,66.9759 39.6500,66.9760 39.6440,66.9740',
    '39.6605,66.9790 39.6620,66.9850 39.6630,66.9876',
  ],
  walls: [
    '39.6650,66.9650 39.6655,66.9850 39.6580,66.9930 39.6480,66.9890 39.6440,66.9740 39.6480,66.9600 39.6570,66.9590 39.6650,66.9650',
  ],
  labels: [
    [39.6540, 66.9740, 'Registan', 'place'],
    [39.6608, 66.9810, 'Bibi-Khanym', 'place'],
    [39.6478, 66.9692, 'Gur-e Amir', 'place'],
    [39.6710, 66.9873, 'Afrasiab', 'quarter'],
    [39.6640, 66.9895, 'Shah-i Zinda', 'place'],
    [39.6650, 66.9480, 'garden palaces', 'quarter'],
    [39.6512, 66.9620, 'Kok Saray', 'place'],
  ],
};
