// Constantinople in 537, the year Hagia Sophia was dedicated: Justinian's city five years after the Nika riots,
// inside Theodosius's land walls, with the Mese running from the Milion through the forums to the Golden Gate.
export default {
  sources: 'the standing monuments and the Theodosian walls (OpenStreetMap); streets, forums and harbours after Müller-Wiener and Berger (reconstruction)',
  water: [
    // the Harbour of Theodosius at Yenikapı, and the Harbour of Julian (Sophia) at Kumkapı, silted and built over since
    '41.0048,28.9480 41.0052,28.9565 41.0022,28.9575 41.0012,28.9490',
    '41.0038,28.9635 41.0040,28.9700 41.0018,28.9705 41.0016,28.9640',
  ],
  green: [
    // gardens and cisterns between the walls, open ground in the sixth century
    '41.0250,28.9260 41.0230,28.9400 41.0120,28.9380 41.0060,28.9260 41.0110,28.9200',
  ],
  built: [
    '41.0170,28.9850 41.0230,28.9700 41.0275,28.9570 41.0230,28.9480 41.0150,28.9420 41.0060,28.9400 40.9990,28.9410 41.0010,28.9600 41.0030,28.9800 41.0080,28.9850',
  ],
  squares: [
    // the Augustaion, the Forum of Constantine (oval), and the Forum of Theodosius
    '41.00830,28.97790 41.00820,28.97900 41.00760,28.97880 41.00770,28.97780',
    '41.00905,28.97080 41.00890,28.97190 41.00830,28.97190 41.00815,28.97090 41.00860,28.97040',
    '41.01060,28.96320 41.01040,28.96480 41.00960,28.96460 41.00980,28.96310',
  ],
  buildings: [
    // Hagia Sophia, Hagia Irene
    '41.00920,28.97920 41.00910,28.98110 41.00800,28.98100 41.00810,28.97910',
    '41.01000,28.98100 41.00995,28.98180 41.00955,28.98175 41.00960,28.98095',
    // the Hippodrome
    '41.00700,28.97500 41.00660,28.97600 41.00390,28.97430 41.00420,28.97330',
    // the Great Palace terraces running down to the sea
    '41.00680,28.97700 41.00620,28.98000 41.00420,28.97900 41.00480,28.97600',
    // the Basilica cistern, the Holy Apostles, the Golden Gate
    '41.00860,28.97740 41.00860,28.97830 41.00820,28.97830 41.00820,28.97740',
    '41.01980,28.94900 41.01970,28.95040 41.01890,28.95030 41.01900,28.94890',
    '40.99370,28.92190 40.99360,28.92320 40.99310,28.92310 40.99320,28.92180',
  ],
  streets: [
    // the Mese: Milion, Forum of Constantine, Forum of Theodosius, the Philadelphion
    '41.0084,28.9765 41.0086,28.9713 41.0100,28.9640 41.0125,28.9590',
    // its northern branch past the Holy Apostles to the Charisius gate
    '41.0125,28.9590 41.0160,28.9545 41.0193,28.9496 41.0230,28.9420 41.0280,28.9300',
    // its southern branch through the Forum Bovis and the Forum of Arcadius to the Golden Gate
    '41.0125,28.9590 41.0085,28.9530 41.0035,28.9420 40.9990,28.9320 40.9935,28.9225',
    // the road to the Gate of St Romanus, and the street down to the Golden Horn harbours
    '41.0160,28.9545 41.0175,28.9400 41.0185,28.9215',
    '41.0100,28.9640 41.0150,28.9660 41.0190,28.9680',
  ],
  lanes: [
    '41.0086,28.9713 41.0060,28.9700 41.0040,28.9670',
    '41.0084,28.9765 41.0110,28.9760 41.0140,28.9750',
    '41.0100,28.9640 41.0070,28.9600 41.0050,28.9560',
    '41.0085,28.9530 41.0130,28.9480 41.0170,28.9470',
  ],
  walls: [
    // the Theodosian land walls, from the Sea of Marmara to the Golden Horn
    '40.9918,28.9238 40.9935,28.9225 41.0030,28.9205 41.0102,28.9190 41.0185,28.9215 41.0215,28.9255 41.0280,28.9300 41.0320,28.9340 41.0360,28.9390 41.0405,28.9435',
    // the old wall of Constantine, inside them, still standing in 537
    '40.9988,28.9415 41.0080,28.9360 41.0180,28.9400 41.0250,28.9500 41.0290,28.9580',
  ],
  labels: [
    [41.0086, 28.9805, 'Hagia Sophia', 'place'],
    [41.0055, 28.9745, 'Hippodrome', 'place'],
    [41.0050, 28.9800, 'Great Palace', 'place'],
    [41.0102, 28.9620, 'Mese', 'street', -20],
    [41.0060, 28.9270, 'Theodosian walls', 'street', -80],
    [41.0250, 28.9650, 'Golden Horn', 'water', -30],
    [40.9990, 28.9550, 'Propontis', 'water'],
    [41.0130, 28.9420, 'gardens and cisterns', 'quarter'],
  ],
};
