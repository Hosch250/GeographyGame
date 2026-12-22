// Rapa Nui at Easter 1722, when Roggeveen's ships became the first from outside to reach it: the island, not a town.
// The people lived in houses along the coasts by the ahu, the stone platforms where the moai still stood facing inland;
// the quarry in the crater of Rano Raraku with its half-carved statues, the roads the moai were walked along from it,
// the red topknot quarry of Puna Pau, the bird-man village of Orongo on the rim of Rano Kau, the stone-mulch gardens
// of the interior, and the Poike ditch. The ahu stand where they stand today; the settlements are drawn as coastal bands.
const box = (lat, lon, h, w) => {
  const a = h / 2 / 111320, b = w / 2 / (111320 * Math.cos((lat * Math.PI) / 180));
  return `${lat + a},${lon - b} ${lat + a},${lon + b} ${lat - a},${lon + b} ${lat - a},${lon - b}`;
};
export default {
  sources: 'the ahu, quarries and craters (OpenStreetMap); the moai roads after Lipo and Hunt (2005); settlement and gardens after Stevenson and Haoa, and Roggeveen\'s journal (reconstruction)',
  built: [
    // the houses along the south coast, from Vinapu to Tongariki
    '-27.1700,-109.4100 -27.1630,-109.4000 -27.1450,-109.3700 -27.1320,-109.3400 -27.1260,-109.3000 -27.1210,-109.2760 -27.1290,-109.2740 -27.1360,-109.3000 -27.1420,-109.3400 -27.1530,-109.3700 -27.1730,-109.4020',
    // round Anakena and La Pérouse Bay on the north coast, and Tahai and Hanga Roa on the west
    '-27.0700,-109.3290 -27.0700,-109.3100 -27.0830,-109.2800 -27.0910,-109.2800 -27.0800,-109.3150 -27.0790,-109.3290',
    '-27.1330,-109.4320 -27.1330,-109.4220 -27.1560,-109.4200 -27.1560,-109.4330',
  ],
  green: [
    // the stone-mulch gardens of the interior
    '-27.1050,-109.4100 -27.1000,-109.3500 -27.1150,-109.3100 -27.1300,-109.3150 -27.1400,-109.3600 -27.1450,-109.4100',
  ],
  squares: [
    // the quarry on the slopes of Rano Raraku, with the moai left in it
    '-27.1205,-109.2905 -27.1205,-109.2865 -27.1235,-109.2865 -27.1235,-109.2905',
  ],
  buildings: [
    // the ahu: Tongariki, Nau Nau at Anakena, Te Pito Kura, Akivi, Vinapu, Tahai, Hanga Te'e at Vaihu
    box(-27.1258, -109.2768, 60, 220), box(-27.0735, -109.3225, 30, 60), box(-27.0880, -109.2800, 30, 60),
    box(-27.1150, -109.3950, 30, 90), box(-27.1760, -109.4060, 30, 80), box(-27.1400, -109.4290, 30, 60),
    box(-27.1365, -109.3555, 30, 80),
    // the red scoria quarry of Puna Pau, and Orongo's stone houses on the crater rim
    box(-27.1539, -109.3965, 80, 80), box(-27.1900, -109.4420, 60, 120),
  ],
  streets: [
    // the moai roads out of Rano Raraku: south-west along the coast, west across the island, north to Anakena
    '-27.1240,-109.2900 -27.1300,-109.3100 -27.1360,-109.3400 -27.1400,-109.3600 -27.1550,-109.3850 -27.1700,-109.4000',
    '-27.1220,-109.2920 -27.1200,-109.3200 -27.1180,-109.3500 -27.1160,-109.3800 -27.1150,-109.3950',
    '-27.1200,-109.2900 -27.1050,-109.3000 -27.0900,-109.3150 -27.0760,-109.3220',
  ],
  lanes: [
    // the Poike ditch, Ko te Ava o Iko, across the foot of the Poike peninsula
    '-27.1000,-109.2660 -27.1080,-109.2670 -27.1160,-109.2690 -27.1230,-109.2700',
    // the path up to Orongo
    '-27.1560,-109.4300 -27.1750,-109.4380 -27.1900,-109.4420',
  ],
  labels: [
    [-27.1220, -109.2885, 'Rano Raraku', 'place'],
    [-27.1300, -109.2768, 'Tongariki', 'place'],
    [-27.0710, -109.3225, 'Anakena', 'place'],
    [-27.1150, -109.3990, 'Akivi', 'place'],
    [-27.1790, -109.4060, 'Vinapu', 'place'],
    [-27.1400, -109.4250, 'Tahai', 'place'],
    [-27.1930, -109.4420, 'Orongo', 'place'],
    [-27.1539, -109.3935, 'Puna Pau', 'place'],
    [-27.0850, -109.3800, 'Terevaka', 'place'],
    [-27.1110, -109.2620, 'Poike ditch', 'quarter', 80],
    [-27.1200, -109.3550, 'gardens', 'quarter'],
    [-27.1180, -109.3400, 'moai road', 'street'],
  ],
};
