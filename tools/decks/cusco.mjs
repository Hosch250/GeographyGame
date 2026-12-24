// Cusco destination deck (design/destinations-plan.md, expanded). Ollantaytambo station and the PeruRail train to
// Puno are transport: the station links the valley to Aguas Calientes, and the Puno line runs down the south valley
// past Raqchi.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CuscoDeck',
  title: 'Cusco',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 1.00, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  plaza: [
    ['PDA', 'Plaza de Armas', 0.5, 2],
    ['CCA', 'Cusco Cathedral', 0.5, 2],
    ['TWS', 'Twelve-Angled Stone (Hatun Rumiyoq)', 0.5, 2],
    ['COM', 'La Compañía church', 0.5, 2],
    ['PSC', 'Pisco sour class', 0.5, 2],
    ['CUY', 'Cuy dinner', 0.5, 2],
    ['LOR', 'Inca walls of Loreto', 0.5, 2],
    ['SCA', 'Santa Catalina convent', 0.5, 2],
  ],
  plazaMuseums: [
    ['MIN', 'Museo Inka', 0.5, 2],
    ['CHO', 'ChocoMuseo', 0.5, 2],
    ['CGA', 'Casa Garcilaso', 0.5, 2],
    ['COC', 'Coca Museum', 0.5, 2],
    ['MCC', 'Casa Concha museum', 0.5, 2],
  ],
  sanFrancisco: [
    ['PSF', 'Plaza San Francisco', 0.5, 2],
    ['SCL', 'Santa Clara arch', 0.5, 2],
  ],
  sanBlas: [
    ['SBL', 'San Blas', 0.5, 2],
    ['MAP', 'Museo de Arte Precolombino', 0.5, 2],
    ['SBC', 'San Blas church pulpit', 0.5, 2],
    ['MSB', 'San Blas lookout', 0.5, 2],
    ['ART', 'San Blas workshops', 0.5, 2],
  ],
  avenidaSol: [
    ['QOR', 'Qorikancha (Temple of the Sun)', 0.5, 2],
    ['SPM', 'San Pedro Market', 0.5, 2, 'am'],
    ['WAN', 'Wanchaq market', 0.5, 2],
    ['CQA', 'Centro Qosqo de Arte Nativo', 0.5, 2],
  ],
  airport: [['AIR', 'Cusco Airport (Alejandro Velasco Astete)', 0.5, 1]],
  hillRuins: [
    ['SAC', 'Sacsayhuamán', 0.5, 2],
    ['QEN', "Q'enqo", 0.5, 2],
    ['CRB', 'Cristo Blanco', 0.5, 2],
    ['LUN', 'Temple of the Moon', 0.5, 2],
    ['HOR', 'Horse ride to the temples', 0.5, 2],
  ],
  planetarium: [['PLA', 'Cusco Planetarium', 0.5, 1, 'pm']],
  tambomachay: [['TAM', 'Tambomachay & Puka Pukara', 0.5, 1]],
  festival: [['INT', 'Inti Raymi festival (24 June)', 0.5, 1]],
  southValley: [
    ['TIP', 'Tipón', 0.5, 2],
    ['PIK', 'Pikillacta', 0.5, 1],
    ['AND', 'Andahuaylillas ("Sistine Chapel of the Andes")', 0.5, 2],
    ['SAY', 'Saylla chicharrón', 0.5, 1],
    ['ORO', 'Oropesa bread', 0.5, 1],
  ],
  rainbows: [
    ['VIN', 'Rainbow Mountain (Vinicunca)', 1, 2],
    ['PAL', 'Palccoyo (the quieter rainbow mountain)', 1, 1],
    ['PPU', 'Pallay Punchu', 1, 1],
  ],
  farSouth: [
    ['WAQ', 'Waqrapukara', 1, 1],
    ['QES', "Q'eswachaka rope bridge", 1, 1],
  ],
  raqchi: [['RAQ', 'Raqchi temple of Wiracocha', 1, 1]],
  ausangate: [['AUS', 'Ausangate seven lakes', 1, 1]],
  rafting: [['RAF', 'Urubamba river rafting (Cusipata)', 1, 1]],
  paucartambo: [['PAU', 'Paucartambo & Tres Cruces sunrise', 1, 1]],
  awana: [['AWA', 'Awana Kancha llama farm', 0.5, 1]],
  pisac: [
    ['PIS', 'Pisac ruins & market', 0.5, 1, 'am'],
    ['PBO', 'Pisac bread ovens', 0.5, 1],
  ],
  huchuyQosqo: [['HUC', 'Huchuy Qosqo hike', 1, 1]],
  urubamba: [
    ['URU', 'Urubamba', 0.5, 2],
    ['ZIP', 'Sacred Valley via ferrata & zipline', 0.5, 1],
    ['SEM', 'Seminario ceramics', 0.5, 1],
  ],
  lares: [['LAR', 'Lares hot springs', 1, 1]],
  chinchero: [
    ['CHI', 'Chinchero weaving village', 0.5, 2],
    ['CHC', 'Chinchero church', 0.5, 1],
  ],
  moray: [
    ['MOR', 'Moray terraces', 0.5, 2],
    ['MAR', 'Maras salt pans', 0.5, 1],
  ],
  ollantaytambo: [
    ['OLL', 'Ollantaytambo fortress', 0.5, 2],
    ['PIN', 'Pinkuylluna storehouses', 0.5, 1],
    ['OOT', 'Ollantaytambo old town', 0.5, 1],
  ],
  aguasCalientes: [
    ['AGC', 'Aguas Calientes', 0.5, 2],
    ['AHS', 'Aguas Calientes hot springs', 0.5, 1],
    ['MDR', 'Mandor waterfall', 0.5, 1],
    ['BUT', 'Butterfly house', 0.5, 1],
  ],
  machuPicchu: [
    ['MPI', 'Machu Picchu', 1, 1],
    ['HPC', 'Huayna Picchu climb', 1, 1],
    ['MPM', 'Machu Picchu Mountain', 1, 1],
  ],
  incaTrail: [['SIT', 'Short Inca Trail', 1, 1]],
  humantay: [['HUM', 'Humantay Lake', 1, 1]],
  transport: [
    ['$OS', 'Ollantaytambo station (train to Machu Picchu)', 0.5, 2],
    ['$PP', 'PeruRail train to Puno', 0.5, 2],
    ['$TAX', 'Cusco taxi', 0.5, 2],
    ['$COL', 'Colectivo to the Sacred Valley', 0.5, 2],
  ],
};

export const links = [
  // the historic centre
  ['plaza', 'plazaMuseums'], ['PSF', 'PDA'], ['PSF', 'SPM'], ['TWS', 'SBL'], ['PDA', 'QOR'], ['AIR', 'QOR'],
  ['SAC', 'PDA'], ['CRB', 'SBL'], ['PLA', 'SAC'], ['PLA', 'CRB'], ['TAM', 'QEN'],
  ['INT', 'SAC'], ['INT', 'PDA'], ['INT', 'QOR'],
  // south and east: Tipón, Pikillacta and Andahuaylillas on the road and railway to Puno
  ['QOR', 'TIP'], ['AND', 'rainbows'], ['AND', 'farSouth'], ['AND', 'RAQ'], ['AND', 'RAF'], ['VIN', 'PDA'],
  ['AUS', 'PDA'], ['AUS', 'VIN'], ['PAU', 'TIP'], ['PAU', 'AIR'],
  ['$PP', 'QOR'], ['$PP', 'TIP'], ['$PP', 'AND'], ['$PP', 'RAQ'],
  // the Sacred Valley: Pisac by the Tambomachay road, Chinchero and Moray by the plateau road
  ['AWA', 'TAM'], ['AWA', 'PIS'], ['PIS', 'urubamba'], ['HUC', 'PIS'], ['HUC', 'URU'], ['LAR', 'URU'],
  ['URU', 'MAR'], ['URU', 'OLL'], ['CHI', 'PDA'], ['CHI', 'MOR'], ['CHI', 'HUC'], ['HUM', 'PDA'], ['HUM', 'MOR'],
  // Machu Picchu
  ['AGC', 'machuPicchu'], ['$OS', 'ollantaytambo'], ['$OS', 'AGC'], ['SIT', 'OLL'], ['SIT', 'MPI'],
  // retune: transport lines and new links
  ['plaza', 'plazaMuseums'], ['plaza', 'sanBlas'], ['plaza', 'sanFrancisco'], ['plaza', 'avenidaSol'], ['sanBlas', 'hillRuins'], ['$TAX', 'plaza'], ['$TAX', 'plazaMuseums'],
  ['$TAX', 'sanFrancisco'], ['$TAX', 'sanBlas'], ['$TAX', 'avenidaSol'], ['$TAX', 'airport'], ['$TAX', 'planetarium'], ['$TAX', 'hillRuins'], ['$TAX', 'tambomachay'],
  ['$COL', 'avenidaSol'], ['$COL', 'pisac'], ['$COL', 'chinchero'], ['$COL', 'urubamba'], ['$COL', 'moray'], ['$COL', 'ollantaytambo'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
