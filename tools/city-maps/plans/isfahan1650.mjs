// Isfahan in 1650, "half the world" under Shah Abbas II: the Naqsh-e Jahan square with its mosques and the Ali Qapu,
// the palace gardens and the new Chehel Sotun, the Chahar Bagh avenue down to the Zayandeh, and the bridges.
export default {
  sources: 'the Safavid monuments (OpenStreetMap); gardens and avenues after Kaempfer\'s plan of 1684 and Blake, Half the World (reconstruction)',
  built: [
    // the old city round the Jameh Mosque and the bazaar
    '32.6780,51.6780 32.6760,51.6950 32.6640,51.6950 32.6600,51.6800 32.6640,51.6740 32.6720,51.6730',
    // the quarters west of the square
    '32.6640,51.6640 32.6640,51.6740 32.6600,51.6760 32.6560,51.6700 32.6560,51.6620',
    // New Julfa across the river, the Armenian quarter
    '32.6390,51.6480 32.6390,51.6640 32.6300,51.6640 32.6300,51.6480',
  ],
  green: [
    // the palace gardens between the square and the Chahar Bagh, and the gardens along the avenue
    '32.6600,51.6700 32.6600,51.6760 32.6520,51.6760 32.6520,51.6700',
    '32.6560,51.6640 32.6560,51.6690 32.6460,51.6690 32.6460,51.6640',
    '32.6560,51.6695 32.6560,51.6730 32.6460,51.6730 32.6460,51.6695',
    // the Hezar Jarib garden south of the river
    '32.6380,51.6620 32.6380,51.6730 32.6280,51.6730 32.6280,51.6620',
  ],
  squares: [
    // the Naqsh-e Jahan square, and the old Atiq square by the Jameh Mosque
    '32.66020,51.67660 32.66020,51.67860 32.65530,51.67860 32.65530,51.67660',
    '32.66760,51.68320 32.66760,51.68480 32.66620,51.68480 32.66620,51.68320',
  ],
  buildings: [
    // the Shah Mosque, the Sheikh Lotfollah Mosque, the Ali Qapu, the Qeysarie gate
    '32.65520,51.67660 32.65520,51.67880 32.65380,51.67880 32.65380,51.67660',
    '32.65770,51.67860 32.65770,51.67920 32.65700,51.67920 32.65700,51.67860',
    '32.65750,51.67600 32.65750,51.67660 32.65680,51.67660 32.65680,51.67600',
    '32.66080,51.67720 32.66080,51.67790 32.66020,51.67790 32.66020,51.67720',
    // the Chehel Sotun pavilion (1647), the Jameh Mosque
    '32.65760,51.67140 32.65760,51.67260 32.65710,51.67260 32.65710,51.67140',
    '32.67100,51.68440 32.67100,51.68660 32.66900,51.68660 32.66900,51.68440',
  ],
  streets: [
    // the Chahar Bagh from the palace gardens down to the Allahverdi Khan bridge, and on to Hezar Jarib
    '32.6600,51.6693 32.6530,51.6690 32.6470,51.6683 32.6443,51.6676',
    '32.6443,51.6676 32.6420,51.6672 32.6380,51.6670',
    // the bazaar from the Qeysarie gate to the Jameh Mosque
    '32.6605,51.6775 32.6630,51.6785 32.6650,51.6805 32.6669,51.6830 32.6690,51.6850',
    // the Khaju bridge (about 1650) and the road from it to the square
    '32.6366,51.6820 32.6380,51.6825',
    '32.6380,51.6825 32.6450,51.6800 32.6520,51.6785 32.6553,51.6775',
  ],
  labels: [
    [32.6578, 51.6776, 'Naqsh-e Jahan', 'place'],
    [32.6510, 51.6688, 'Chahar Bagh', 'street', -85],
    [32.6699, 51.6855, 'Jameh Mosque', 'place'],
    [32.6640, 51.6810, 'bazaar', 'street', 40],
    [32.6345, 51.6560, 'New Julfa', 'quarter'],
    [32.6410, 51.6740, 'Zayandeh', 'water', 15],
    [32.6560, 51.6730, 'palace gardens', 'quarter'],
  ],
};
