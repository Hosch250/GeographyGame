// Chichén Itzá in 1000, at its height as the capital of the northern Maya lowlands: the Great Platform with El Castillo,
// the Great Ball Court and the Temple of the Warriors, the causeway to the Sacred Cenote, and the older city to the
// south round the Caracol and the Nunnery.
export default {
  sources: 'the excavated buildings and cenotes (OpenStreetMap); the platform walls and causeways after the Carnegie Institution map (Ruppert, 1952)',
  water: [
    // the Sacred Cenote and the Xtoloc cenote
    '20.68830,-88.56860 20.68830,-88.56800 20.68770,-88.56800 20.68770,-88.56860',
    '20.68030,-88.57030 20.68030,-88.56980 20.67980,-88.56980 20.67980,-88.57030',
  ],
  built: ['20.6900,-88.5760 20.6900,-88.5600 20.6750,-88.5600 20.6750,-88.5760'],
  squares: [
    // the Great Platform, the Plaza of a Thousand Columns, the Caracol group's plaza
    '20.68650,-88.57400 20.68650,-88.56650 20.68100,-88.56650 20.68100,-88.57400',
    '20.68440,-88.56620 20.68440,-88.56420 20.68280,-88.56420 20.68280,-88.56620',
    '20.67960,-88.57080 20.67960,-88.56930 20.67840,-88.56930 20.67840,-88.57080',
  ],
  buildings: [
    // El Castillo, the Great Ball Court, the Temple of the Warriors, the Tzompantli, the Venus platform
    '20.68320,-88.56890 20.68320,-88.56830 20.68260,-88.56830 20.68260,-88.56890',
    '20.68470,-88.57330 20.68470,-88.57230 20.68330,-88.57230 20.68330,-88.57330',
    '20.68480,-88.56660 20.68480,-88.56580 20.68420,-88.56580 20.68420,-88.56660',
    '20.68440,-88.57080 20.68440,-88.57020 20.68400,-88.57020 20.68400,-88.57080',
    '20.68395,-88.56865 20.68395,-88.56835 20.68365,-88.56835 20.68365,-88.56865',
    // the Osario, the Caracol, the Nunnery, the Akab Dzib
    '20.68070,-88.56920 20.68070,-88.56880 20.68030,-88.56880 20.68030,-88.56920',
    '20.67920,-88.57030 20.67920,-88.56990 20.67880,-88.56990 20.67880,-88.57030',
    '20.67730,-88.57030 20.67730,-88.56950 20.67670,-88.56950 20.67670,-88.57030',
    '20.67770,-88.56780 20.67770,-88.56720 20.67730,-88.56720 20.67730,-88.56780',
  ],
  streets: [
    // sacbe 1, from the Great Platform north to the Sacred Cenote
    '20.6865,-88.5685 20.6878,-88.5684',
    // the causeway south to the Osario and the Xtoloc cenote, and on to the old city
    '20.6810,-88.5690 20.6800,-88.5695 20.6790,-88.5700 20.6772,-88.5700',
    // the causeway east to the market and the eastern groups
    '20.6830,-88.5665 20.6815,-88.5650 20.6805,-88.5620',
  ],
  walls: [
    // the wall round the Great Platform
    '20.68650,-88.57400 20.68650,-88.56650 20.68100,-88.56650 20.68100,-88.57400 20.68650,-88.57400',
  ],
  labels: [
    [20.6822, -88.5686, 'El Castillo', 'place'],
    [20.6850, -88.5728, 'Great Ball Court', 'place'],
    [20.6886, -88.5675, 'Sacred Cenote', 'water'],
    [20.6850, -88.5650, 'Temple of the Warriors', 'place'],
    [20.6795, -88.5715, 'Caracol', 'place'],
    [20.6765, -88.5710, 'Nunnery', 'place'],
    [20.6805, -88.5620, 'market', 'place'],
  ],
};
