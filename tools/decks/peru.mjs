// Peru destination deck. Every place is a half day (size 0.5) or a full day (size 1). A day holds one full tile or
// two half tiles, so the multi-day trips in design/destinations-plan.md are cut down to one full day here
// (Inca Trail -> Short Inca Trail, Colca Canyon, Amazon river lodge, Tambopata Reserve). Four base towns are added
// (Puno, Chachapoyas, Huaraz, Puerto Maldonado), because flights land there and the big sights are a day out.
//
// Links ("borders") work as in the continent decks: two places link when a traveller can go straight from one to the
// other. Each place links to the rest of its neighbourhood (a small group of places close together); the `links`
// list adds the trips between neighbourhoods. Codes starting with "$" are transport: they link places but cannot
// start or end a route.
//
// Each entry: [code, name, size, copies]. Run `node simulate.mjs` to check the balance after any change.

import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PeruDeck',
  title: 'Peru',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.79, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  limaCentre: [
    ['LIM', 'Lima Jorge Chávez Airport', 0.5, 2],
    ['LHC', 'Historic Centre & Plaza Mayor', 0.5, 2],
    ['LAR', 'Larco Museum', 0.5, 1],
    ['SFM', 'San Francisco Monastery catacombs', 0.5, 1],
    ['MAL', 'Museo de Arte de Lima', 0.5, 1],
    ['BCH', 'Central Market and Barrio Chino', 0.5, 1],
    ['ALI', 'Casa de Aliaga', 0.5, 1],
    ['PSM', 'Plaza San Martín', 0.5, 1],
    ['CHI', 'Barrio Chino', 0.5, 1],
    ['CDC', 'Convento de Santo Domingo', 0.5, 1],
  ],
  limaCoast: [
    ['MIR', 'Miraflores clifftops', 0.5, 2],
    ['BAR', 'Barranco', 0.5, 1, 'pm'],
    ['HPU', 'Huaca Pucllana', 0.5, 2],
    ['PCC', 'Pachacamac', 0.5, 1],
    ['MWC', 'Magic Water Circuit', 0.5, 1, 'pm'],
    ['PGL', 'Miraflores paragliding', 0.5, 1],
    ['CEV', 'Ceviche lunch', 0.5, 1],
    ['PDV', 'Pantanos de Villa', 0.5, 1],
    ['PAL', 'Palomino Islands sea lions', 0.5, 1],
    ['PDA', 'Parque del Amor', 0.5, 1],
    ['PBJ', 'Puente de los Suspiros', 0.5, 1],
  ],
  ica: [
    ['PAR', 'Paracas & Ballestas Islands', 1, 1],
    ['HUA', 'Huacachina dunes', 0.5, 1, 'pm'],
    ['BOD', 'Pisco bodegas of Ica', 0.5, 1],
    ['RED', 'Paracas red beach', 0.5, 1],
    ['TCO', 'Tambo Colorado', 0.5, 1],
    ['MRI', 'Ica regional museum', 0.5, 1],
  ],
  nazca: [
    ['NAZ', 'Nazca Lines flight', 1, 1],
    ['CHU', 'Chauchilla Cemetery', 0.5, 1],
    ['CAN', 'Cantalloc aqueducts', 0.5, 1],
    ['MRM', 'Maria Reiche museum', 0.5, 1],
    ['PMP', 'Palpa lines', 0.5, 1],
  ],
  cusco: [
    ['CUS', 'Cusco old town', 0.5, 2],
    ['SAC', 'Sacsayhuamán', 0.5, 1],
    ['QOR', 'Qorikancha', 0.5, 1],
    ['SPM', 'San Pedro Market', 0.5, 1],
    ['CAT', 'Cusco Cathedral', 0.5, 2],
    ['SBL', 'San Blas quarter', 0.5, 1],
    ['CHO', 'ChocoMuseo', 0.5, 2],
    ['MIN', 'Inca Museum', 0.5, 2],
    ['TMB', 'Tambomachay and Q\'enqo', 0.5, 1],
    ['TWE', 'Twelve-angled stone', 0.5, 1],
    ['CRB', 'Cristo Blanco', 0.5, 2],
  ],
  rainbow: [
    ['VIN', 'Rainbow Mountain (Vinicunca)', 1, 1],
    ['AUS', 'Ausangate hot springs at Pacchanta', 1, 1],
    ['RVA', 'Red Valley', 0.5, 1],
    ['PCO', 'Palcoyo', 0.5, 1],
  ],
  valley: [
    ['PIS', 'Pisac', 0.5, 2],
    ['MOR', 'Moray & Maras salt pans', 0.5, 1],
    ['CHN', 'Chinchero weavers', 0.5, 1],
    ['RAF', 'Urubamba river rafting', 0.5, 1],
    ['HQQ', 'Huchuy Qosqo trek', 1, 1],
    ['SEM', 'Seminario ceramics', 0.5, 1],
    ['AWA', 'Awana Kancha', 0.5, 1],
    ['URU', 'Urubamba market', 0.5, 1],
  ],
  ollantaytambo: [
    ['OLL', 'Ollantaytambo', 0.5, 2],
    ['PIN', 'Pinkuylluna storehouses', 0.5, 1],
    ['PUM', 'Pumamarca', 0.5, 1],
  ],
  machu: [
    ['MAP', 'Machu Picchu', 1, 1],
    ['ITR', 'Short Inca Trail', 1, 1],
    ['HPI', 'Huayna Picchu', 0.5, 1, 'am'],
    ['HUM', 'Humantay Lake', 1, 1],
    ['SKT', 'Salkantay trek', 1, 1],
    ['AGU', 'Aguas Calientes hot springs', 0.5, 1],
    ['MPM', 'Machu Picchu Mountain', 0.5, 1],
    ['ITP', 'Inti Punku, the Sun Gate', 0.5, 1],
    ['MPS', 'Mandor waterfall', 0.5, 1],
  ],
  arequipa: [
    ['ARE', 'Arequipa', 0.5, 2],
    ['SCM', 'Santa Catalina Monastery', 0.5, 1],
    ['YAN', 'Yanahuara viewpoint', 0.5, 1],
    ['JUA', 'Juanita the Ice Maiden', 0.5, 2],
    ['PIC', 'Picantería lunch', 0.5, 2],
    ['ALP', 'Mundo Alpaca', 0.5, 2],
    ['MCV', 'El Misti volcano', 0.5, 2],
    ['CDS', 'Claustros de la Compañía', 0.5, 2],
    ['SAB', 'Sabandía mill', 0.5, 1],
    ['QSO', 'Queso helado', 0.5, 1],
  ],
  colca: [
    ['COL', 'Colca Canyon & condors', 1, 2],
    ['CHV', 'Chivay hot springs', 0.5, 1],
    ['YAQ', 'Yanque dawn dances', 0.5, 1, 'am'],
    ['UYO', 'Uyo Uyo ruins', 0.5, 2],
  ],
  titicaca: [
    ['PUN', 'Puno', 0.5, 2],
    ['TIT', 'Lake Titicaca & Uros floating islands', 1, 1],
    ['TAQ', 'Taquile Island', 1, 1],
    ['AMA', 'Amantaní homestay', 1, 1],
    ['SIL', 'Sillustani tombs', 0.5, 1],
    ['LLA', 'Llachón kayak', 0.5, 1],
    ['CDL', 'Candelaria festival', 0.5, 1],
    ['CHT', 'Chucuito fertility temple', 0.5, 1],
    ['JUL', 'Juli churches', 0.5, 1],
  ],
  trujillo: [
    ['CHC', 'Chan Chan', 1, 1],
    ['HCH', 'Huanchaco', 0.5, 1],
    ['HSL', 'Huacas del Sol y de la Luna', 0.5, 1],
    ['TRU', 'Trujillo\'s plaza and casonas', 0.5, 1],
    ['BRU', 'El Brujo & the Señora de Cao', 0.5, 1],
  ],
  chiclayo: [
    ['SIP', 'Lord of Sipán Museum', 0.5, 1],
    ['TUC', 'Túcume pyramids', 0.5, 1],
    ['HRJ', 'Huaca Rajada', 0.5, 1],
    ['WIT', 'Chiclayo witches\' market', 0.5, 1],
    ['MSF', 'Monsefú market', 0.5, 1],
  ],
  chachapoyas: [
    ['CHA', 'Chachapoyas', 0.5, 1],
    ['KUE', 'Kuélap fortress', 1, 1],
    ['GOC', 'Gocta Falls', 1, 1],
    ['KAR', 'Karajía sarcophagi', 0.5, 1],
    ['LEY', 'Leymebamba mummies', 0.5, 1],
    ['REV', 'Revash tombs', 0.5, 1],
    ['QUI', 'Quiocta cave', 0.5, 1],
  ],
  huaraz: [
    ['HUZ', 'Huaraz', 0.5, 1],
    ['HSC', 'Huascarán & Laguna 69', 1, 1],
    ['PAS', 'Pastoruri glacier', 1, 1],
    ['CDH', 'Chavín de Huántar', 1, 1],
    ['CHR', 'Laguna Churup', 1, 1],
    ['LLG', 'Llanganuco lakes', 0.5, 1],
    ['WIL', 'Wilcahuaín ruins', 0.5, 1],
  ],
  iquitos: [
    ['IQU', 'Iquitos', 0.5, 1],
    ['AML', 'Amazon river lodge', 1, 1],
    ['BEL', 'Belén floating market', 0.5, 1, 'am'],
    ['PSR', 'Pacaya-Samiria', 1, 1],
    ['MAN', 'Manatee rescue centre', 0.5, 1],
    ['MON', 'Monkey Island', 0.5, 1],
    ['MLC', 'Malecón Tarapacá', 0.5, 1],
  ],
  tambopata: [
    ['PEM', 'Puerto Maldonado', 0.5, 1],
    ['TAM', 'Tambopata Reserve', 1, 1],
    ['SAN', 'Lake Sandoval', 0.5, 1],
    ['MAC', 'Macaw clay lick', 0.5, 1, 'am'],
    ['CNP', 'Canopy tower', 0.5, 1],
  ],
  transport: [
    ['$PR', 'PeruRail to Aguas Calientes', 0.5, 1],
    ['$AE', 'Andean Explorer train (Cusco–Puno)', 1, 1],
    ['$LP', 'Lima–Paracas coastal drive', 0.5, 2],
    ['$FCU', 'Flight Lima–Cusco', 0.5, 1],
    ['$FIQ', 'Flight Lima–Iquitos', 0.5, 1],
    ['$BAC', 'Bus Arequipa–Chivay', 0.5, 2],
  ],
};
// Trips between neighbourhoods, both ways. A neighbourhood name stands for every place in it.
export const links = [
  // Lima
  ['LHC', 'BAR'], ['LAR', 'HPU'], ['LIM', 'MIR'],
  // flights out of Lima land at a base town; the big sights are a day out from there
  ['LIM', 'CUS'], ['LIM', 'ARE'], ['LIM', 'PUN'], ['LIM', 'IQU'], ['LIM', 'PEM'], ['LIM', 'HCH'], ['LIM', 'SIP'],
  ['LIM', 'CHA'],
  ['CUS', 'PEM'], ['CUS', 'PUN'], // short flights out of Cusco
  // overland
  ['$LP', 'limaCoast'], ['$LP', 'LHC'], ['$LP', 'ica'],
  ['ica', 'NAZ'], // Paracas, Huacachina and the Nazca flight are one coastal run
  ['LHC', 'HUZ'], // overnight bus to Huaraz
  ['NAZ', 'ARE'], // coastal bus south
  ['arequipa', 'COL'], // Colca tours leave from Arequipa
  ['ARE', 'PUN'], // road to Puno
  ['HCH', 'SIP'], // Trujillo–Chiclayo bus
  ['SIP', 'CHA'], // Chiclayo–Chachapoyas road
  // Cusco and the Sacred Valley
  ['CUS', 'VIN'], // Rainbow Mountain tours leave from Cusco
  ['cusco', 'PIS'], ['CUS', 'MOR'], ['valley', 'OLL'],
  ['$PR', 'CUS'], ['$PR', 'OLL'], ['$PR', 'machu'],
  ['OLL', 'ITR'],
  ['$AE', 'CUS'], ['$AE', 'PUN'],
  // retune: transport lines and new links
  ['$FCU', 'LIM'], ['$FCU', 'CUS'], ['$FIQ', 'LIM'], ['$FIQ', 'IQU'], ['$BAC', 'arequipa'], ['$BAC', 'colca'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
