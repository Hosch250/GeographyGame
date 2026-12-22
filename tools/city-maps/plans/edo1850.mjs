// Edo in 1850, three years before Perry: the shogun's castle in its spiral of moats, the daimyo mansions round it,
// the merchant town from Nihonbashi down the Tōkaidō, and the bay coming up to Tsukiji before the landfills.
export default {
  sources: 'the castle moats, temples and bridges that survive (OpenStreetMap); the shore and roads after the Owariya Kiyoemon maps of the 1850s (reconstruction)',
  water: [
    // Tokyo Bay over Tsukishima, Harumi, Kachidoki and Toyosu, all landfill since 1887
    '35.6700,139.7800 35.6690,139.7900 35.6660,139.8000 35.6500,139.8050 35.6420,139.7900 35.6450,139.7800 35.6550,139.7700 35.6620,139.7760',
    // and over Shibaura and the Takeshiba piers
    '35.6560,139.7600 35.6560,139.7680 35.6450,139.7640 35.6300,139.7520 35.6300,139.7440 35.6450,139.7520',
    // the outer moat (Sotobori), mostly filled since
    '35.6990,139.7400 35.6980,139.7420 35.6860,139.7320 35.6780,139.7380 35.6760,139.7360 35.6850,139.7290',
  ],
  canals: [
    '35.6780,139.7380 35.6720,139.7480 35.6700,139.7600 35.6740,139.7680',
  ],
  built: [
    '35.7300,139.7400 35.7300,139.8100 35.6600,139.8100 35.6550,139.7700 35.6300,139.7420 35.6650,139.7200 35.7000,139.7150',
  ],
  green: [
    // the castle's western enclosure and Fukiage gardens, Ueno's Kan'ei-ji hills, Zōjō-ji's grounds
    '35.6880,139.7450 35.6880,139.7520 35.6800,139.7520 35.6800,139.7450',
    '35.7230,139.7700 35.7230,139.7790 35.7140,139.7790 35.7140,139.7700',
    '35.6600,139.7440 35.6600,139.7520 35.6540,139.7520 35.6540,139.7440',
  ],
  buildings: [
    // the castle's honmaru and ninomaru
    '35.6900,139.7510 35.6900,139.7580 35.6850,139.7580 35.6850,139.7510',
    // Sensō-ji, Kan'ei-ji, Zōjō-ji, the Yoshiwara, Hama palace
    '35.71520,139.79600 35.71520,139.79740 35.71420,139.79740 35.71420,139.79600',
    '35.71880,139.77300 35.71880,139.77480 35.71750,139.77480 35.71750,139.77300',
    '35.65800,139.74760 35.65800,139.74920 35.65680,139.74920 35.65680,139.74760',
    '35.72400,139.79200 35.72400,139.79400 35.72220,139.79400 35.72220,139.79200',
    '35.66200,139.76150 35.66200,139.76550 35.65800,139.76550 35.65800,139.76150',
  ],
  streets: [
    // the Tōkaidō south from Nihonbashi past Kyōbashi, Shiba and Takanawa to Shinagawa
    '35.6840,139.7745 35.6770,139.7700 35.6700,139.7640 35.6660,139.7590 35.6550,139.7520 35.6450,139.7460 35.6380,139.7400 35.6200,139.7400',
    // the Nakasendō north through Kanda and Hongō
    '35.6840,139.7745 35.6920,139.7720 35.6990,139.7680 35.7080,139.7600 35.7200,139.7500 35.7330,139.7390',
    // the Ōshū road north-east to Asakusa and Senju
    '35.6840,139.7745 35.6930,139.7830 35.7020,139.7900 35.7110,139.7960 35.7300,139.8000',
    // the Kōshū road west from the Hanzō gate through Yotsuya to Shinjuku
    '35.6850,139.7430 35.6860,139.7360 35.6870,139.7300 35.6880,139.7200 35.6900,139.7050',
    // the Ryōgoku bridge road east across the Sumida
    '35.6940,139.7800 35.6940,139.7880 35.6950,139.7960',
  ],
  labels: [
    [35.6875, 139.7545, 'Edo Castle', 'place'],
    [35.6845, 139.7765, 'Nihonbashi', 'place'],
    [35.6800, 139.7620, 'daimyo mansions', 'quarter'],
    [35.6760, 139.7760, 'merchant town', 'quarter'],
    [35.7148, 139.8000, 'Asakusa', 'quarter'],
    [35.6600, 139.7850, 'Edo Bay', 'water'],
    [35.6640, 139.7720, 'Tsukiji', 'quarter'],
    [35.6950, 139.8000, 'Fukagawa', 'quarter'],
    [35.6700, 139.7620, 'Tōkaidō', 'street', 40],
  ],
};
