// Istanbul in 1683, the year the army marched on Vienna: Topkapı on the old acropolis, the imperial mosques on the
// seven hills, the Grand Bazaar, Theodosius's walls still the city's edge, Galata across the Golden Horn.
export default {
  sources: 'the mosques, palace and walls that survive (OpenStreetMap); streets and quarters after Kauffer\'s plan of 1776 and Müller-Wiener (reconstruction)',
  water: [
    // the Langa harbour at Yenikapı, still a garden basin, filled since
    '41.0048,28.9480 41.0052,28.9565 41.0022,28.9575 41.0012,28.9490',
  ],
  built: [
    '41.0170,28.9850 41.0230,28.9700 41.0275,28.9570 41.0300,28.9420 41.0350,28.9380 41.0280,28.9300 41.0185,28.9215 41.0030,28.9205 40.9935,28.9225 40.9990,28.9410 41.0030,28.9800 41.0080,28.9850',
    // Galata and Pera, Üsküdar
    '41.0330,28.9700 41.0330,28.9800 41.0240,28.9830 41.0220,28.9720',
    '41.0300,29.0100 41.0300,29.0250 41.0200,29.0250 41.0200,29.0100',
  ],
  green: [
    // Topkapı's outer gardens, and the market gardens inside the land walls
    '41.0150,28.9810 41.0140,28.9880 41.0090,28.9880 41.0100,28.9800',
    '41.0250,28.9260 41.0230,28.9380 41.0120,28.9360 41.0060,28.9260 41.0110,28.9210',
  ],
  squares: [
    // the Atmeydanı (the old Hippodrome), the Beyazıt square
    '41.00700,28.97500 41.00660,28.97600 41.00390,28.97430 41.00420,28.97330',
    '41.01060,28.96320 41.01040,28.96480 41.00960,28.96460 41.00980,28.96310',
  ],
  buildings: [
    // Topkapı Palace's courts
    '41.01350,28.98100 41.01250,28.98600 41.01000,28.98500 41.01050,28.98050',
    // Ayasofya, the Sultan Ahmed mosque, the Süleymaniye, the Fatih mosque, the Yeni Cami (1665)
    '41.00920,28.97920 41.00910,28.98110 41.00800,28.98100 41.00810,28.97910',
    '41.00600,28.97580 41.00590,28.97790 41.00480,28.97780 41.00490,28.97570',
    '41.01700,28.96280 41.01690,28.96500 41.01550,28.96490 41.01560,28.96270',
    '41.02000,28.94880 41.01990,28.95070 41.01890,28.95060 41.01900,28.94870',
    '41.01720,28.97060 41.01720,28.97150 41.01640,28.97150 41.01640,28.97060',
    // the Grand Bazaar, the Spice Bazaar, the Galata Tower
    '41.01170,28.96650 41.01160,28.96980 41.00960,28.96960 41.00980,28.96640',
    '41.01680,28.96990 41.01680,28.97120 41.01620,28.97120 41.01620,28.96990',
    '41.02575,28.97390 41.02575,28.97430 41.02545,28.97430 41.02545,28.97390',
  ],
  streets: [
    // the Divanyolu, the old Mese, from Ayasofya past the bazaar to Beyazıt and on to the Edirne gate
    '41.0084,28.9780 41.0086,28.9713 41.0100,28.9640 41.0125,28.9590 41.0160,28.9545 41.0193,28.9496 41.0230,28.9420 41.0280,28.9300',
    // the road south-west to the Golden Gate and the Yedikule fortress
    '41.0125,28.9590 41.0085,28.9530 41.0035,28.9420 40.9990,28.9320 40.9935,28.9225',
    // the road down to the Golden Horn quays and the Eminönü ferry
    '41.0100,28.9680 41.0140,28.9700 41.0165,28.9707 41.0175,28.9730',
    // the Grande Rue of Pera
    '41.0256,28.9741 41.0300,28.9760 41.0340,28.9780',
  ],
  walls: [
    // the land walls
    '40.9918,28.9238 40.9935,28.9225 41.0030,28.9205 41.0102,28.9190 41.0185,28.9215 41.0215,28.9255 41.0280,28.9300 41.0320,28.9340 41.0360,28.9390 41.0405,28.9435',
    // the Yedikule fortress, the walls of Galata
    '40.99460,28.92200 40.99460,28.92400 40.99270,28.92400 40.99270,28.92200 40.99460,28.92200',
    '41.0220,28.9720 41.0280,28.9700 41.0300,28.9750 41.0270,28.9820 41.0240,28.9830',
  ],
  labels: [
    [41.0115, 28.9833, 'Topkapı', 'place'],
    [41.0162, 28.9639, 'Süleymaniye', 'place'],
    [41.0107, 28.9681, 'Grand Bazaar', 'place'],
    [41.0102, 28.9620, 'Divanyolu', 'street', -20],
    [41.0270, 28.9760, 'Galata', 'quarter'],
    [41.0250, 29.0170, 'Üsküdar', 'quarter'],
    [41.0250, 28.9650, 'Golden Horn', 'water', -30],
    [41.0195, 28.9480, 'Fatih', 'quarter'],
    [41.0300, 28.9400, 'Fener and Balat', 'quarter'],
  ],
};
