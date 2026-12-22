// Great Zimbabwe in 1400, at its height: the Hill Complex above the valley, the Great Enclosure with its conical tower,
// and the valley enclosures and houses between them, the capital of a gold-trading kingdom of perhaps 18,000 people.
export default {
  sources: 'the stone enclosures (OpenStreetMap; Garlake, Great Zimbabwe; the Zimbabwe National Museums site plan)',
  built: [
    // the valley's houses of daga clay, round the enclosures
    '-20.2740,30.9300 -20.2740,30.9360 -20.2800,30.9370 -20.2810,30.9320 -20.2770,30.9300',
  ],
  green: [
    // cattle kraals and fields beyond
    '-20.2700,30.9370 -20.2700,30.9450 -20.2760,30.9450 -20.2760,30.9370',
    '-20.2820,30.9250 -20.2820,30.9310 -20.2860,30.9310 -20.2860,30.9250',
  ],
  squares: [
    // the Hill Complex's Western and Eastern enclosures
    '-20.27270,30.93000 -20.27270,30.93100 -20.27340,30.93100 -20.27340,30.93000',
    '-20.27280,30.93130 -20.27280,30.93210 -20.27360,30.93210 -20.27360,30.93130',
    // the Great Enclosure's interior
    '-20.27740,30.93330 -20.27720,30.93430 -20.27800,30.93500 -20.27880,30.93440 -20.27870,30.93330 -20.27800,30.93290',
  ],
  buildings: [
    // the conical tower, the Great Enclosure's platform, the valley enclosures
    '-20.27810,30.93430 -20.27810,30.93450 -20.27830,30.93450 -20.27830,30.93430',
    '-20.27620,30.93220 -20.27620,30.93260 -20.27650,30.93260 -20.27650,30.93220',
    '-20.27650,30.93300 -20.27650,30.93340 -20.27680,30.93340 -20.27680,30.93300',
    '-20.27700,30.93180 -20.27700,30.93230 -20.27730,30.93230 -20.27730,30.93180',
  ],
  streets: [
    // the Ancient Ascent and the Terrace path up the hill; the path along the valley to the Great Enclosure
    '-20.2760,30.9320 -20.2748,30.9315 -20.2738,30.9312',
    '-20.2765,30.9330 -20.2770,30.9335 -20.2775,30.9340',
  ],
  walls: [
    // the Great Enclosure's outer wall, 250 metres round and up to 11 metres high, with its parallel passage
    '-20.27740,30.93320 -20.27710,30.93430 -20.27800,30.93510 -20.27890,30.93450 -20.27880,30.93320 -20.27800,30.93280 -20.27740,30.93320',
    '-20.27760,30.93440 -20.27820,30.93480',
    // the Hill Complex's walls along the cliff edge
    '-20.27250,30.92990 -20.27250,30.93220 -20.27370,30.93220 -20.27380,30.92990 -20.27250,30.92990',
  ],
  labels: [
    [-20.2722, 30.9310, 'Hill Complex', 'place'],
    [-20.2792, 30.9340, 'Great Enclosure', 'place'],
    [-20.2765, 30.9290, 'valley enclosures', 'quarter'],
    [-20.2730, 30.9410, 'kraals', 'quarter'],
  ],
};
