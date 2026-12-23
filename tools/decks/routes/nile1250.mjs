// The Nile of the pharaohs (1250 BC) journey deck: a history deck in the Grand Tour's past
// (design/historical-geography.md). A journey under Egypt of the Pharaohs.
// Upriver under Ramesses II, the way the royal barges went: Memphis, Abydos, Thebes and the new temples at Abu Simbel.
// The current carried boats north, the wind carried them south.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'NileOfThePharaohsDeck',
  title: 'The Nile of the pharaohs',
  kind: 'journey',
  countries: ['EGY'],
  tileSet: 'NileOfThePharaohs',
  era: 'then',
  year: -1250,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.71); a game averages 32 rounds and 18.4 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Memphis', days: 2, full: [], places: [
      p('PTH', 'The temple of Ptah'), p('COL', 'The colossus of Ramesses'), p('SQR', 'The step pyramid at Saqqara'),
      p('GZA', 'The pyramids of Giza'), p('SPX', 'The Sphinx'), p('SRP', 'The Apis burials'),
      p('ABS', 'The pyramids of Abusir'), p('WSH', 'The royal workshops'), g('PRU', 'Peru-nefer harbour'), g('QAY', 'The quay of Ptah'),
      p('WWL', 'The White Walls'), p('DHS', 'The pyramids of Dahshur'), p('HAT', 'The temple of Hathor'),
    ],
  },
  {
    name: 'Abydos', days: 2, full: [], places: [
      p('SET', 'The temple of Seti I'), p('LST', 'The king list'), p('OSR', 'The tomb of Osiris'),
      p('OSI', 'The Osireion'), p('RMT', 'Ramesses II\'s temple'), p('MYS', 'The mysteries of Osiris', 'pm'),
      p('STL', 'Pilgrims\' stelae'), p('UMQ', 'The first kings\' tombs'), g('LND', 'The landing'), g('CNL', 'The canal'),
      p('KMS', 'Kom es-Sultan'), p('SHN', 'The ancient enclosure'), p('NSH', 'The Neshmet barque'),
    ],
  },
  {
    name: 'Thebes', days: 2, full: [], places: [
      p('KRN', 'Karnak'), p('HYP', 'The hypostyle hall'), p('LXR', 'Luxor temple'),
      p('OPT', 'The Opet festival', 'pm'), p('RMS', 'The Ramesseum'), p('VLK', 'The Valley of the Kings'),
      p('NFR', 'The tomb of Nefertari'), p('DLM', 'The workmen\'s village'), g('EST', 'The east bank'), g('WST', 'The west bank ferry'),
      p('MUT', 'The temple of Mut'), p('DBH', 'Hatshepsut\'s temple'), p('MEM', 'The twin colossi'),
    ],
  },
  {
    name: 'Abu Simbel', days: 2, full: [], places: [
      p('GRT', 'The great temple'), p('CLS', 'The four colossi'), p('SMT', 'The small temple of Nefertari'),
      p('SUN', 'The sun reaches the sanctuary', 'am'), p('KDS', 'The Kadesh reliefs'), p('NBN', 'Nubian gold'),
      p('ANI', 'Aniba'), p('CLF', 'The sandstone cliff'), g('ANC', 'The mooring'), g('QRY', 'The quarry landing'),
      p('MRS', 'The marriage stela'), p('SEB', 'The temple at Wadi es-Sebua'), p('ABO', 'The chapel of Abu Oda'),
    ],
  },
];

export const travel = [
  ['$BRG', 'The royal barge', 'PRU', 'LND', 2],
  ['$SAL', 'Under sail against the current', 'QAY', 'CNL', 2],
  ['$DND', 'By Dendera', 'LND', 'EST', 2],
  ['$RWS', 'Rowing upriver', 'CNL', 'WST', 2],
  ['$CAT', 'Hauled past the First Cataract', 'EST', 'ANC', 2],
  ['$ASW', 'By Aswan and Elephantine', 'WST', 'QRY', 2],
];

export const weather = [
  ['~KHM', 'The khamsin', 6],
  ['~LOW', 'Low water', 9],
];

export const icons = {
  PTH: '🛕', COL: '🗿', SQR: '🔺', GZA: '🔺', SPX: '🦁', SRP: '🐂', ABS: '🔺', WSH: '🔨', PRU: '⚓', QAY: '⚓',
  SET: '🛕', LST: '📜', OSR: '⚰️', OSI: '🏛️', RMT: '🛕', MYS: '🎭', STL: '🪨', UMQ: '⚰️', LND: '⚓', CNL: '🌊',
  KRN: '🛕', HYP: '🏛️', LXR: '🛕', OPT: '🚣', RMS: '🏛️', VLK: '⚰️', NFR: '👑', DLM: '🏘️', EST: '🌅', WST: '⛴️',
  GRT: '🛕', CLS: '🗿', SMT: '👑', SUN: '🌅', KDS: '⚔️', NBN: '🪙', ANI: '🏘️', CLF: '🪨', ANC: '⚓', QRY: '🪨',
  $BRG: '🚣', $SAL: '⛵', $DND: '🛕', $RWS: '🚣', $CAT: '🌊', $ASW: '🏝️', '~KHM': '🌪️', '~LOW': '🏜️',
  WWL: '🏛️', DHS: '🔺', HAT: '🐄', KMS: '🛕', SHN: '🧱', NSH: '⛵', MUT: '🦁', DBH: '🏛️', MEM: '🗿', MRS: '💍',
  SEB: '🦁', ABO: '🪨',
};

// For the Guidebook. Around 1250 BC Ramesses II had ruled for some thirty years. Kitchen's books on the reign, and the
// inscriptions he edited, are the main modern sources.
export const history = {
  PTH: { now: 'Mit Rahina, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'The great temple of Ptah, god of craftsmen, at the old capital.' },
  COL: { now: 'Mit Rahina, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'A colossal limestone statue of Ramesses, now lying in a museum on the site.' },
  SQR: { now: 'Saqqara, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'Djoser\'s step pyramid, already 1,400 years old.' },
  GZA: { now: 'Giza, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'The pyramids, as old to Ramesses as Ramesses is to us, almost.' },
  SPX: { now: 'Giza, Egypt', src: 'The Dream Stela of Thutmose IV', text: 'The Sphinx, freed from sand by Thutmose IV after a dream.' },
  SRP: { now: 'Saqqara, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'Prince Khaemwaset began a gallery of tombs for the sacred Apis bulls.' },
  ABS: { now: 'Abusir, Egypt', src: 'Kemp, Ancient Egypt', text: 'Pyramids and sun temples of the Fifth Dynasty south of Giza.' },
  WSH: { now: 'Mit Rahina, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'Workshops of craftsmen under Ptah\'s protection.' },
  PRU: { now: 'Near Memphis, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'Peru-nefer, a naval base and harbour.', debated: 'Some place it at Avaris in the Delta instead.', where: true },
  QAY: { now: 'Mit Rahina, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'The river quay.' },
  SET: { now: 'Abydos, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'The temple of Ramesses\'s father, with some of Egypt\'s finest reliefs, finished by Ramesses.' },
  LST: { now: 'Abydos, Egypt', src: 'Kitchen, Ramesside Inscriptions', text: 'A list of 76 kings carved on the temple wall, leaving out ones like Akhenaten.' },
  OSR: { now: 'Abydos, Egypt', src: 'Kemp, Ancient Egypt', text: 'An early king\'s tomb was believed to be the tomb of Osiris.' },
  OSI: { now: 'Abydos, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'An underground cenotaph for Osiris behind Seti\'s temple.' },
  RMT: { now: 'Abydos, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'Ramesses\'s own smaller temple nearby.' },
  MYS: { now: 'Abydos, Egypt', src: 'The stela of Ikhernofret', text: 'Each year a play of Osiris\'s death and rebirth was staged in procession.' },
  STL: { now: 'Abydos, Egypt', src: 'Kemp, Ancient Egypt', text: 'Pilgrims set up stone memorials to share in the festival forever.' },
  UMQ: { now: 'Abydos, Egypt', src: 'Kemp, Ancient Egypt', text: 'The tombs of Egypt\'s first kings, already 1,700 years old.' },
  LND: { now: 'Abydos, Egypt', src: 'Kemp, Ancient Egypt', text: 'The landing.' },
  CNL: { now: 'Abydos, Egypt', src: 'Kemp, Ancient Egypt', text: 'A canal to the temple.' },
  KRN: { now: 'Luxor, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'The great temple of Amun.' },
  HYP: { now: 'Luxor, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'A hall of 134 columns, finished by Ramesses.' },
  LXR: { now: 'Luxor, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'Ramesses added a gateway and a court.' },
  OPT: { now: 'Luxor, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'Amun\'s statue sailed from Karnak to Luxor each year.' },
  RMS: { now: 'Luxor, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'Ramesses\'s memorial temple.' },
  VLK: { now: 'Luxor, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'The valley of royal tombs.' },
  NFR: { now: 'Luxor, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'Nefertari, Ramesses\'s great wife, buried in a richly painted tomb.' },
  DLM: { now: 'Luxor, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'The tomb builders\' village, Deir el-Medina.' },
  EST: { now: 'Luxor, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'The city of the living on the east bank.' },
  WST: { now: 'Luxor, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'The ferry to the city of the dead.' },
  GRT: { now: 'Abu Simbel, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'A temple cut into a cliff in Nubia, proclaiming Ramesses\'s power. It was moved up the cliff in the 1960s to escape Lake Nasser.' },
  CLS: { now: 'Abu Simbel, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'Four seated statues of Ramesses, 20 metres high.' },
  SMT: { now: 'Abu Simbel, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'A second temple for Nefertari and Hathor, with queen and king shown the same size.' },
  SUN: { now: 'Abu Simbel, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'Twice a year the rising sun lights the statues at the back of the sanctuary.' },
  KDS: { now: 'Abu Simbel, Egypt', src: 'Kitchen, Ramesside Inscriptions', text: 'Reliefs of the Battle of Kadesh against the Hittites in 1274 BC, shown as a great victory.' },
  NBN: { now: 'Nubia, Egypt–Sudan', src: 'Kemp, Ancient Egypt', text: 'Nubia\'s gold mines made Egypt rich.' },
  ANI: { now: 'Aniba, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'The town of Miam, seat of the deputy of Wawat, downriver from Abu Simbel.' },
  CLF: { now: 'Abu Simbel, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'The sandstone cliff over the river.' },
  ANC: { now: 'Abu Simbel, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'The mooring.' },
  QRY: { now: 'Abu Simbel, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'Workers landed here to cut the temples.' },
  $BRG: { src: 'Kitchen, Pharaoh Triumphant', text: 'The royal barge.' },
  $SAL: { src: 'Herodotus 2', text: 'The north wind let boats sail upstream; the current carried them back.' },
  $DND: { src: 'Kemp, Ancient Egypt', text: 'By Dendera, the town of Hathor.' },
  $RWS: { src: 'Kemp, Ancient Egypt', text: 'Rowing when the wind failed.' },
  $CAT: { src: 'Kemp, Ancient Egypt', text: 'Boats were hauled by ropes past the rocks of the cataract.' },
  $ASW: { src: 'Kemp, Ancient Egypt', text: 'By the island of Elephantine at Egypt\'s southern border.' },
  '~KHM': { src: 'Kemp, Ancient Egypt', text: 'The hot sandy wind of spring. It locks day 6 until the next turn of whoever drew it.' },
  '~LOW': { src: 'Herodotus 2', text: 'Before the flood the river ran low and boats ran aground. It locks day 9 until the next turn of whoever drew it.' },
  WWL: { now: 'Mit Rahina, Egypt', src: 'Herodotus 2.99', text: 'Egypt\'s oldest capital, said to be founded by Menes, still the seat of the army and government.' },
  DHS: { now: 'Dahshur, Egypt', src: 'Kemp, Ancient Egypt', text: 'Sneferu\'s Bent and Red pyramids at the south end of the Memphis cemeteries.' },
  HAT: { now: 'Mit Rahina, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'A small temple of Hathor beside Ptah\'s, built under Ramesses II.' },
  KMS: { now: 'Abydos, Egypt', src: 'Kemp, Ancient Egypt', text: 'The mound of Osiris\'s old temple, crowded with pilgrims\' offering chapels.' },
  SHN: { now: 'Abydos, Egypt', src: 'Kemp, Ancient Egypt', text: 'A vast mudbrick enclosure of the early king Khasekhemwy, already 1,400 years old.' },
  NSH: { now: 'Abydos, Egypt', src: 'Stela of Ikhernofret', text: 'Osiris\'s sacred boat carried his image out to his tomb in the festival mysteries.' },
  MUT: { now: 'Luxor, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'The temple of Amun\'s wife, ringed by hundreds of lion-headed statues of Sekhmet.' },
  DBH: { now: 'Deir el-Bahari, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'The queen\'s terraced temple under the cliffs, by then two centuries old.' },
  MEM: { now: 'Luxor west bank, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'Two giant statues of Amenhotep III, guarding his vanished temple.' },
  MRS: { now: 'Abu Simbel, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'A stela tells how a Hittite princess came to marry Ramesses in his 34th year, sealing the peace.' },
  SEB: { now: 'Lake Nasser, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'Another of Ramesses\'s Nubian temples, approached by an avenue of sphinxes.' },
  ABO: { now: 'Abu Oda, Egypt', src: 'Kitchen, Pharaoh Triumphant', text: 'Horemheb\'s small rock-cut chapel in the cliffs near Abu Simbel.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$ASW': 1, '$BRG': 1, '$CAT': 1, '$DND': 1, '$RWS': 1, '$SAL': 1, 'CNL': 2, 'EST': 2, 'LND': 2, 'WST': 2,
  'ANC': 2, 'PRU': 2, 'QAY': 2, 'QRY': 2, 'ABO': 2, 'ABS': 1, 'ANI': 1, 'CLF': 2, 'CLS': 2, 'COL': 2,
  'DBH': 2, 'DHS': 2, 'DLM': 2, 'GRT': 2, 'GZA': 2, 'HAT': 2, 'HYP': 2, 'KDS': 1, 'KMS': 1, 'KRN': 1,
  'LST': 1, 'LXR': 1, 'MEM': 1, 'MRS': 1, 'MUT': 1, 'MYS': 1, 'NBN': 1, 'NFR': 1, 'NSH': 1, 'OPT': 1,
  'OSI': 1, 'OSR': 1, 'PTH': 1, 'RMS': 1, 'RMT': 1, 'SEB': 1, 'SET': 1, 'SHN': 1, 'SMT': 1, 'SPX': 1,
  'SQR': 1, 'SRP': 1, 'STL': 1, 'SUN': 1, 'UMQ': 1, 'VLK': 1, 'WSH': 1, 'WWL': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
