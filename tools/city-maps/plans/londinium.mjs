// Londinium in AD 120, before the city wall: the forum and great basilica on Cornhill, the new fort at the north-west
// corner, the amphitheatre, the governor's palace and the timber bridge, with the Thames wider than today.
export default {
  sources: 'MOLA, Londinium: a new map and guide to Roman London (reconstruction); the amphitheatre after the Guildhall excavations',
  water: [
    // the tidal Thames reached Thames Street: the waterfront has crept south a hundred metres since
    '51.5103,-0.1035 51.5108,-0.0960 51.5104,-0.0880 51.5099,-0.0800 51.5092,-0.0755 51.5080,-0.0755 51.5080,-0.1035',
    // the creeks and islands of the Southwark shore
    '51.5068,-0.0985 51.5064,-0.0935 51.5052,-0.0920 51.5042,-0.0945 51.5050,-0.0990',
  ],
  rivers: [
    ['51.5195,-0.0878 51.5165,-0.0885 51.5135,-0.0895 51.5115,-0.0912 51.5100,-0.0925', 12],
    ['51.5250,-0.1080 51.5190,-0.1050 51.5150,-0.1042 51.5110,-0.1040', 30],
  ],
  built: [
    '51.5170,-0.1030 51.5178,-0.0960 51.5175,-0.0880 51.5165,-0.0800 51.5145,-0.0770 51.5110,-0.0765 51.5103,-0.0880 51.5106,-0.1030',
    '51.5068,-0.0930 51.5065,-0.0845 51.5010,-0.0860 51.5010,-0.0935',
  ],
  green: [
    '51.5230,-0.1000 51.5230,-0.0850 51.5185,-0.0850 51.5185,-0.1000',
  ],
  squares: [
    // the forum's courtyard
    '51.51340,-0.08610 51.51320,-0.08350 51.51210,-0.08370 51.51230,-0.08630',
  ],
  buildings: [
    // the basilica along the forum's north side, the largest building north of the Alps
    '51.51385,-0.08640 51.51365,-0.08320 51.51340,-0.08325 51.51358,-0.08645',
    // the amphitheatre, and the fort's barracks square
    '51.51595,-0.09270 51.51590,-0.09150 51.51530,-0.09145 51.51525,-0.09265',
    '51.51900,-0.09620 51.51880,-0.09250 51.51650,-0.09270 51.51670,-0.09640',
    // the governor's palace above the river, and the baths at Huggin Hill
    '51.51120,-0.09140 51.51110,-0.08960 51.51040,-0.08970 51.51050,-0.09150',
    '51.51110,-0.09600 51.51105,-0.09480 51.51070,-0.09485 51.51075,-0.09605',
  ],
  streets: [
    // the main east–west road, Cheapside to Aldgate, through the forum's north side
    '51.5148,-0.1035 51.5150,-0.0990 51.5144,-0.0940 51.5140,-0.0895 51.5138,-0.0865 51.5140,-0.0820 51.5137,-0.0770',
    // the road up from the bridge to the forum, and on north as Ermine Street
    '51.5085,-0.0868 51.5100,-0.0862 51.5121,-0.0852',
    '51.5138,-0.0838 51.5165,-0.0822 51.5195,-0.0812 51.5250,-0.0800',
    // the bridge, and Stane Street on through Southwark
    '51.5085,-0.0868 51.5066,-0.0880',
    '51.5066,-0.0880 51.5040,-0.0895 51.5010,-0.0915 51.4970,-0.0960',
    // the road west past the fort to the Fleet crossing and Watling Street
    '51.5150,-0.0990 51.5162,-0.1010 51.5165,-0.1042 51.5162,-0.1100',
    // the waterfront street along the quays
    '51.5106,-0.1020 51.5110,-0.0960 51.5106,-0.0880 51.5102,-0.0800',
  ],
  lanes: [
    '51.5144,-0.0940 51.5158,-0.0921 51.5170,-0.0925',
    '51.5140,-0.0895 51.5125,-0.0900 51.5110,-0.0905',
    '51.5138,-0.0865 51.5125,-0.0870 51.5110,-0.0870',
    '51.5140,-0.0820 51.5120,-0.0810 51.5105,-0.0805',
  ],
  walls: [
    // the fort, built about 120, later the wall's north-west corner
    '51.51960,-0.09700 51.51930,-0.09180 51.51600,-0.09210 51.51630,-0.09730 51.51960,-0.09700',
  ],
  labels: [
    [51.5128, -0.0849, 'Forum', 'place'],
    [51.5180, -0.0945, 'the fort', 'place'],
    [51.5150, -0.0920, 'amphitheatre', 'place'],
    [51.5150, -0.0893, 'Walbrook', 'water', -70],
    [51.5170, -0.1046, 'Fleet', 'water', -85],
    [51.5088, -0.0970, 'Tamesis', 'water'],
    [51.5035, -0.0900, 'Southwark', 'quarter'],
    [51.5143, -0.0965, 'Cheapside road', 'street'],
    [51.5205, -0.0925, 'fields and burials', 'quarter'],
  ],
};
