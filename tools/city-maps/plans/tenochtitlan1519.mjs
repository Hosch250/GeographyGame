// Tenochtitlan in November 1519, when Cortés's party first saw it from the causeway: the island city in Lake Texcoco,
// the walled sacred precinct round the Templo Mayor, Moctezuma's palace, Tlatelolco's great market to the north, the
// three causeways to the shore, the Chapultepec aqueduct and Nezahualcoyotl's dike holding back the salt water.
export default {
  sources: 'the Templo Mayor and Tlatelolco (OpenStreetMap); the lake shore, causeways and dike after the Uppsala map (about 1550) and Calnek (reconstruction)',
  water: [
    // Lake Texcoco, drained since: the lake ring, then the island wound the other way, a hole in it
    '19.5000,-99.1720 19.5000,-99.0000 19.3700,-99.0000 19.3700,-99.1200 19.3900,-99.1500 19.4100,-99.1720 19.4400,-99.1680 19.4700,-99.1720',
    '19.4680,-99.1420 19.4560,-99.1500 19.4400,-99.1480 19.4250,-99.1470 19.4160,-99.1400 19.4140,-99.1250 19.4220,-99.1150 19.4380,-99.1120 19.4560,-99.1180 19.4660,-99.1290',
  ],
  canals: [
    // the canals through the city, and the moat along the precinct's south side
    '19.4560,-99.1450 19.4450,-99.1400 19.4340,-99.1360 19.4250,-99.1300',
    '19.4430,-99.1250 19.4360,-99.1290 19.4280,-99.1340 19.4200,-99.1380',
    '19.4500,-99.1220 19.4480,-99.1350 19.4470,-99.1460',
  ],
  built: [
    '19.4680,-99.1420 19.4560,-99.1500 19.4400,-99.1480 19.4250,-99.1470 19.4160,-99.1400 19.4140,-99.1250 19.4220,-99.1150 19.4380,-99.1120 19.4560,-99.1180 19.4660,-99.1290',
  ],
  green: [
    // the chinampa gardens on the island's edges
    '19.4250,-99.1470 19.4160,-99.1400 19.4140,-99.1300 19.4200,-99.1350 19.4260,-99.1420',
  ],
  squares: [
    // the sacred precinct, and the Tlatelolco market square
    '19.43700,-99.13450 19.43700,-99.12950 19.43250,-99.12950 19.43250,-99.13450',
    '19.45250,-99.13850 19.45250,-99.13550 19.44950,-99.13550 19.44950,-99.13850',
  ],
  buildings: [
    // the Templo Mayor with its twin shrines, the Temple of Ehecatl, the tzompantli, the ballcourt
    '19.43500,-99.13230 19.43500,-99.13110 19.43420,-99.13110 19.43420,-99.13230',
    '19.43380,-99.13260 19.43380,-99.13180 19.43330,-99.13180 19.43330,-99.13260',
    '19.43440,-99.13290 19.43440,-99.13250 19.43400,-99.13250 19.43400,-99.13290',
    '19.43420,-99.13360 19.43420,-99.13280 19.43380,-99.13280 19.43380,-99.13360',
    // Moctezuma's new palace, Axayacatl's palace where the Spaniards were lodged, the Tlatelolco temple
    '19.43320,-99.13230 19.43320,-99.12950 19.43160,-99.12950 19.43160,-99.13230',
    '19.43420,-99.13560 19.43420,-99.13400 19.43260,-99.13400 19.43260,-99.13560',
    '19.45180,-99.13780 19.45180,-99.13680 19.45080,-99.13680 19.45080,-99.13780',
  ],
  streets: [
    // the Iztapalapa causeway south, the Tlacopan causeway west, the Tepeyac causeway north
    '19.4325,-99.1330 19.4200,-99.1340 19.4100,-99.1330 19.3900,-99.1300 19.3700,-99.1200',
    '19.4350,-99.1345 19.4380,-99.1450 19.4400,-99.1600 19.4420,-99.1720',
    '19.4370,-99.1320 19.4500,-99.1300 19.4650,-99.1260 19.4850,-99.1180',
    // the Chapultepec aqueduct to the city
    '19.4204,-99.1817 19.4250,-99.1700 19.4280,-99.1600 19.4320,-99.1480',
  ],
  walls: [
    // the snake wall round the sacred precinct, and Nezahualcoyotl's dike
    '19.43700,-99.13450 19.43700,-99.12950 19.43250,-99.12950 19.43250,-99.13450 19.43700,-99.13450',
    '19.4900,-99.0800 19.4600,-99.0790 19.4400,-99.0800 19.4100,-99.0780 19.3800,-99.0750',
  ],
  labels: [
    [19.4346, -99.1317, 'Templo Mayor', 'place'],
    [19.4510, -99.1370, 'Tlatelolco', 'place'],
    [19.4310, -99.1300, "Moctezuma's palace", 'place'],
    [19.4400, -99.1000, 'Lake Texcoco', 'water'],
    [19.4000, -99.1345, 'Iztapalapa causeway', 'street', -85],
    [19.4410, -99.1580, 'Tlacopan causeway', 'street', -10],
    [19.4500, -99.0795, "Nezahualcoyotl's dike", 'street', -88],
    [19.4250, -99.1650, 'aqueduct', 'street', -20],
    [19.4440, -99.1300, 'Cuepopan', 'quarter'],
    [19.4250, -99.1380, 'Moyotlan', 'quarter'],
  ],
};
