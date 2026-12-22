// Cusco in 1532, the navel of Tawantinsuyu in the last year of Inca rule: the great plaza of Haukaypata and Kusipata
// astride the channelled Saphy, the royal palaces round it, the Coricancha where the two rivers meet, the city laid
// out as a puma with Sacsayhuaman as its head, and the four roads to the four quarters of the empire.
export default {
  sources: 'the Inca walls that survive (OpenStreetMap); the plan after Hyslop, Inka Settlement Planning, and Bauer, Ancient Cuzco (reconstruction)',
  rivers: [
    // the Saphy and the Tullumayo, channelled in stone, meeting at the puma's tail (Pumaqchupan)
    ['-13.5080,-71.9850 -13.5130,-71.9815 -13.5160,-71.9795 -13.5185,-71.9770 -13.5215,-71.9742 -13.5260,-71.9700', 8],
    ['-13.5100,-71.9720 -13.5140,-71.9730 -13.5180,-71.9738 -13.5215,-71.9742', 6],
  ],
  built: [
    // the royal city between the rivers, and the outer districts
    '-13.5140,-71.9810 -13.5130,-71.9750 -13.5160,-71.9728 -13.5215,-71.9742 -13.5185,-71.9770 -13.5160,-71.9795',
    '-13.5110,-71.9900 -13.5110,-71.9810 -13.5180,-71.9800 -13.5240,-71.9760 -13.5260,-71.9850',
  ],
  green: [
    // the terraced fields under Sacsayhuaman, and the Sapantiana gardens
    '-13.5080,-71.9850 -13.5080,-71.9770 -13.5120,-71.9770 -13.5120,-71.9850',
  ],
  squares: [
    // Haukaypata (today's Plaza de Armas) and Kusipata (Plaza Regocijo) across the Saphy
    '-13.51560,-71.97920 -13.51540,-71.97790 -13.51720,-71.97780 -13.51740,-71.97910',
    '-13.51660,-71.98070 -13.51650,-71.97970 -13.51770,-71.97960 -13.51780,-71.98060',
  ],
  buildings: [
    // the Coricancha with its gold garden, the Aqllawasi, the Amarukancha (Huayna Capac's palace), the Kasana
    '-13.51960,-71.97540 -13.51960,-71.97440 -13.52050,-71.97440 -13.52050,-71.97540',
    '-13.51650,-71.97700 -13.51650,-71.97600 -13.51750,-71.97600 -13.51750,-71.97700',
    '-13.51720,-71.97830 -13.51720,-71.97760 -13.51800,-71.97760 -13.51800,-71.97830',
    '-13.51530,-71.97960 -13.51530,-71.97880 -13.51580,-71.97880 -13.51580,-71.97960',
    // Hatunrumiyoq (Inca Roca's palace), the Suntur Wasi
    '-13.51520,-71.97640 -13.51520,-71.97580 -13.51570,-71.97580 -13.51570,-71.97640',
    // Sacsayhuaman's zigzag terraces and towers
    '-13.50880,-71.98270 -13.50820,-71.98150 -13.50940,-71.98110 -13.51000,-71.98230',
  ],
  streets: [
    // the roads of the four quarters from the plaza: Chinchaysuyu, Antisuyu, Collasuyu, Cuntisuyu
    '-13.5160,-71.9800 -13.5150,-71.9830 -13.5130,-71.9870 -13.5100,-71.9920',
    '-13.5157,-71.9772 -13.5150,-71.9760 -13.5140,-71.9735 -13.5120,-71.9700',
    '-13.5172,-71.9778 -13.5195,-71.9755 -13.5225,-71.9730 -13.5300,-71.9650',
    '-13.5175,-71.9800 -13.5200,-71.9820 -13.5230,-71.9850 -13.5260,-71.9890',
    // the street of the twelve-angled stone, and the way up to Sacsayhuaman
    '-13.5155,-71.9775 -13.5150,-71.9760 -13.5160,-71.9740',
    '-13.5150,-71.9790 -13.5120,-71.9800 -13.5095,-71.9815',
  ],
  lanes: [
    '-13.5165,-71.9765 -13.5185,-71.9750 -13.5200,-71.9748',
    '-13.5145,-71.9790 -13.5135,-71.9760',
    '-13.5175,-71.9755 -13.5170,-71.9735',
  ],
  labels: [
    [-13.5163, -71.9785, 'Haukaypata', 'place'],
    [-13.5200, -71.9760, 'Coricancha', 'place'],
    [-13.5088, -71.9840, 'Sacsayhuaman', 'place'],
    [-13.5230, -71.9725, 'Pumaqchupan', 'place'],
    [-13.5150, -71.9830, 'road to Chinchaysuyu', 'street', 35],
    [-13.5250, -71.9680, 'road to Collasuyu', 'street', 40],
    [-13.5140, -71.9730, 'Tullumayo', 'water', 80],
    [-13.5200, -71.9860, 'Hurin Cusco', 'quarter'],
    [-13.5125, -71.9760, 'Hanan Cusco', 'quarter'],
  ],
};
