// London in 1666, the summer before the Great Fire: the walled City of timber houses round Old St Paul's, the old
// bridge with its houses, the Fleet still open, and the Thames lapping the Strand's palaces before the Embankment.
export default {
  sources: 'the wall line, churches and streets that survive (OpenStreetMap); the City after Hollar\'s plan and the Agas map (reconstruction)',
  water: [
    // the river's north shore before the Victoria Embankment (1860s)
    '51.5022,-0.1252 51.5080,-0.1237 51.5106,-0.1166 51.5113,-0.1100 51.5118,-0.1045 51.5108,-0.1040 51.5098,-0.1100 51.5090,-0.1160 51.5066,-0.1220 51.5012,-0.1235',
  ],
  rivers: [
    // the Fleet, open to the Thames below Holborn
    ['51.5185,-0.1065 51.5160,-0.1052 51.5135,-0.1045 51.5116,-0.1043', 25],
  ],
  built: [
    '51.5185,-0.0935 51.5180,-0.0885 51.5160,-0.0816 51.5136,-0.0765 51.5085,-0.0760 51.5095,-0.0880 51.5110,-0.1040 51.5138,-0.1035 51.5155,-0.1015 51.5170,-0.0975',
    '51.5145,-0.1040 51.5140,-0.1200 51.5095,-0.1270 51.5070,-0.1270 51.5100,-0.1160 51.5115,-0.1045',
    '51.5062,-0.0960 51.5062,-0.0800 51.5010,-0.0850 51.5010,-0.0940',
  ],
  green: [
    // Moorfields, and Lincoln's Inn Fields
    '51.5215,-0.0905 51.5215,-0.0850 51.5185,-0.0850 51.5185,-0.0905',
    '51.5170,-0.1190 51.5170,-0.1150 51.5150,-0.1150 51.5150,-0.1190',
  ],
  buildings: [
    // Old St Paul's, its nave longer than Wren's church
    '51.51400,-0.10120 51.51395,-0.09650 51.51340,-0.09650 51.51345,-0.10120',
    // the Royal Exchange, the Guildhall, the Tower
    '51.51375,-0.08910 51.51375,-0.08820 51.51330,-0.08820 51.51330,-0.08910',
    '51.51600,-0.09230 51.51600,-0.09130 51.51550,-0.09130 51.51550,-0.09230',
    '51.50900,-0.07780 51.50900,-0.07420 51.50710,-0.07420 51.50710,-0.07780',
    // Whitehall Palace
    '51.50520,-0.12720 51.50520,-0.12500 51.50330,-0.12500 51.50330,-0.12720',
    // Westminster Abbey and Hall
    '51.49970,-0.12850 51.49970,-0.12680 51.49900,-0.12680 51.49900,-0.12850',
  ],
  streets: [
    // the old London Bridge, a little east of today's
    '51.5097,-0.0866 51.5060,-0.0884',
    // Cheapside, Poultry, Cornhill and Leadenhall to Aldgate
    '51.5145,-0.0960 51.5142,-0.0920 51.5136,-0.0895 51.5135,-0.0870 51.5134,-0.0830 51.5136,-0.0765',
    // Fish Street Hill and Gracechurch Street up from the bridge; Bishopsgate
    '51.5097,-0.0866 51.5115,-0.0855 51.5134,-0.0845 51.5160,-0.0816',
    // Ludgate Hill, Fleet Street and the Strand to Charing Cross; Whitehall to Westminster
    '51.5138,-0.0985 51.5139,-0.1035 51.5140,-0.1060 51.5138,-0.1115 51.5125,-0.1170 51.5095,-0.1235 51.5077,-0.1277',
    '51.5077,-0.1277 51.5040,-0.1265 51.5005,-0.1260',
    // Thames Street along the wharves
    '51.5112,-0.1035 51.5105,-0.0960 51.5098,-0.0880 51.5092,-0.0800',
    // Newgate Street and Holborn; Aldersgate; Moorgate
    '51.5145,-0.0960 51.5152,-0.1000 51.5155,-0.1015 51.5170,-0.1080 51.5175,-0.1150',
    '51.5148,-0.0975 51.5170,-0.0975 51.5200,-0.0975',
    '51.5142,-0.0900 51.5180,-0.0885',
  ],
  lanes: [
    // Pudding Lane, where the fire started on 2 September
    '51.5112,-0.0857 51.5098,-0.0860',
    '51.5134,-0.0830 51.5110,-0.0820 51.5095,-0.0810',
    '51.5142,-0.0920 51.5125,-0.0930 51.5108,-0.0935',
    '51.5136,-0.0895 51.5120,-0.0900',
  ],
  walls: [
    // the City wall on its Roman line, Tower to Blackfriars
    '51.5085,-0.0760 51.5136,-0.0765 51.5160,-0.0816 51.5170,-0.0850 51.5180,-0.0885 51.5185,-0.0935 51.5170,-0.0975 51.5155,-0.1015 51.5138,-0.1035 51.5115,-0.1040',
  ],
  labels: [
    [51.5126, -0.0990, "St Paul's", 'place'],
    [51.5080, -0.0760, 'Tower', 'place'],
    [51.5155, -0.0880, 'the City', 'quarter'],
    [51.5103, -0.0858, 'Pudding Lane', 'street', -80],
    [51.5125, -0.1150, 'the Strand', 'street', -25],
    [51.5200, -0.0878, 'Moorfields', 'quarter'],
    [51.5035, -0.0880, 'Southwark', 'quarter'],
    [51.5043, -0.1263, 'Whitehall', 'place'],
    [51.5080, -0.1000, 'Thames', 'water'],
  ],
};
