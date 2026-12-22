// Aksum about 350, under Ezana, the first Christian king: the Northern Stelae Field where the kings were buried under
// carved granite towers, the Mai Shum reservoir, the great palace of Ta'akha Maryam and the mansions of Enda Mikael and
// Enda Semon, the first church of Maryam Tsion, and the roads east to Yeha and the port of Adulis. The town between the
// mansions is not excavated: only its great buildings are known, so the houses round them are drawn as one district.
const box = (lat, lon, h, w) => {
  const a = h / 2 / 111320, b = w / 2 / (111320 * Math.cos((lat * Math.PI) / 180));
  return `${lat + a},${lon - b} ${lat + a},${lon + b} ${lat - a},${lon + b} ${lat - a},${lon - b}`;
};
export default {
  sources: 'the stelae, reservoir and churches (OpenStreetMap); Ta\'akha Maryam, Enda Mikael and Enda Semon after Littmann\'s Deutsche Aksum-Expedition (1906) and Phillipson, Ancient Ethiopia (reconstruction)',
  water: [
    // Mai Shum, the reservoir cut into the rock below Mai Qoho
    '14.1347,38.7209 14.1347,38.7221 14.1337,38.7221 14.1337,38.7209',
  ],
  built: [
    // the town on the plain, from the stelae field to Ta'akha Maryam
    '14.1345,38.7140 14.1350,38.7212 14.1305,38.7225 14.1268,38.7212 14.1270,38.7140',
  ],
  green: [
    // the fields on the plain south and west of the town
    '14.1265,38.7100 14.1265,38.7240 14.1220,38.7240 14.1220,38.7100',
    '14.1300,38.7060 14.1300,38.7105 14.1250,38.7105 14.1250,38.7060',
  ],
  squares: [
    // the terrace of the Northern Stelae Field, and the court before the church
    '14.13330,38.71820 14.13330,38.72060 14.13130,38.72060 14.13130,38.71820',
    box(14.1291, 38.7194, 40, 40),
  ],
  buildings: [
    // the stelae: Stele 1, fallen as it was raised; Stele 2 and Stele 3, still standing
    box(14.1318, 38.7189, 34, 8), box(14.1319, 38.7192, 8, 8), box(14.1321, 38.7193, 8, 8),
    // the Mausoleum and the Tomb of the False Door
    box(14.1324, 38.7196, 20, 30), box(14.1328, 38.7202, 14, 14),
    // Ta'akha Maryam, the great palace, and the mansions of Enda Mikael and Enda Semon
    box(14.1296, 38.7122, 80, 120), box(14.1326, 38.7166, 30, 30), box(14.1320, 38.7152, 40, 40),
    // the first church of Maryam Tsion
    box(14.1297, 38.7195, 20, 40),
  ],
  streets: [
    // the road east past Mai Shum towards Yeha and Adulis, and west to the palace and the Gudit field
    '14.1318,38.7205 14.1340,38.7225 14.1378,38.7229 14.1420,38.7290 14.1450,38.7400',
    '14.1312,38.7182 14.1305,38.7150 14.1298,38.7135 14.1285,38.7095 14.1260,38.7065',
    // the road south across the plain to the Takkaze
    '14.1290,38.7195 14.1260,38.7200 14.1220,38.7205 14.1180,38.7210',
  ],
  lanes: [
    '14.1330,38.7166 14.1318,38.7175 14.1312,38.7182',
    '14.1298,38.7135 14.1290,38.7160 14.1290,38.7195',
    '14.1290,38.7195 14.1300,38.7215 14.1318,38.7205',
  ],
  labels: [
    [14.1336, 38.7193, 'Northern Stelae Field', 'place'],
    [14.1350, 38.7215, 'Mai Shum', 'water'],
    [14.1287, 38.7122, "Ta'akha Maryam", 'place'],
    [14.1332, 38.7160, 'Enda Mikael', 'place'],
    [14.1286, 38.7195, 'Maryam Tsion', 'place'],
    [14.1257, 38.7065, 'Gudit Stelae Field', 'place'],
    [14.1378, 38.7235, "Ezana's stone", 'place'],
    [14.1420, 38.7090, 'Beta Giyorgis', 'place'],
    [14.1370, 38.7260, 'Mai Qoho', 'place'],
    [14.1430, 38.7340, 'road to Adulis', 'street', -30],
  ],
};
