// Cusco destination deck (design/destinations-plan.md, expanded). Ollantaytambo station and the PeruRail train to
// Puno are transport: the station links the valley to Aguas Calientes, and the Puno line runs down the south valley
// past Raqchi.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CuscoDeck',
  title: 'Cusco',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.76, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  plaza: [
    ['PDA', 'Plaza de Armas', 0.5, 4],
    ['CCA', 'Cusco Cathedral', 0.5, 4],
    ['TWS', 'Twelve-Angled Stone (Hatun Rumiyoq)', 0.5, 4],
  ],
  plazaMuseums: [
    ['MIN', 'Museo Inka', 0.5, 3],
    ['CHO', 'ChocoMuseo', 0.5, 3],
  ],
  sanFrancisco: [['PSF', 'Plaza San Francisco', 0.5, 3]],
  sanBlas: [
    ['SBL', 'San Blas', 0.5, 3],
    ['MAP', 'Museo de Arte Precolombino', 0.5, 3],
  ],
  avenidaSol: [
    ['QOR', 'Qorikancha (Temple of the Sun)', 0.5, 4],
    ['SPM', 'San Pedro Market', 0.5, 3, 'am'],
  ],
  airport: [['AIR', 'Cusco Airport (Alejandro Velasco Astete)', 0.5, 3]],
  hillRuins: [
    ['SAC', 'Sacsayhuamán', 0.5, 4],
    ['QEN', "Q'enqo", 0.5, 3],
    ['CRB', 'Cristo Blanco', 0.5, 3],
  ],
  planetarium: [['PLA', 'Cusco Planetarium', 0.5, 3, 'pm']],
  tambomachay: [['TAM', 'Tambomachay & Puka Pukara', 0.5, 3]],
  festival: [['INT', 'Inti Raymi festival (24 June)', 0.5, 3]],
  southValley: [
    ['TIP', 'Tipón', 0.5, 4],
    ['PIK', 'Pikillacta', 0.5, 3],
    ['AND', 'Andahuaylillas ("Sistine Chapel of the Andes")', 0.5, 4],
  ],
  rainbows: [
    ['VIN', 'Rainbow Mountain (Vinicunca)', 1, 4],
    ['PAL', 'Palccoyo (the quieter rainbow mountain)', 1, 3],
    ['PPU', 'Pallay Punchu', 1, 3],
  ],
  farSouth: [
    ['WAQ', 'Waqrapukara', 1, 3],
    ['QES', "Q'eswachaka rope bridge", 1, 3],
  ],
  raqchi: [['RAQ', 'Raqchi temple of Wiracocha', 1, 3]],
  ausangate: [['AUS', 'Ausangate seven lakes', 1, 3]],
  rafting: [['RAF', 'Urubamba river rafting (Cusipata)', 1, 3]],
  paucartambo: [['PAU', 'Paucartambo & Tres Cruces sunrise', 1, 3]],
  awana: [['AWA', 'Awana Kancha llama farm', 0.5, 3]],
  pisac: [['PIS', 'Pisac ruins & market', 0.5, 3, 'am']],
  huchuyQosqo: [['HUC', 'Huchuy Qosqo hike', 1, 3]],
  urubamba: [
    ['URU', 'Urubamba', 0.5, 4],
    ['ZIP', 'Sacred Valley via ferrata & zipline', 0.5, 3],
  ],
  lares: [['LAR', 'Lares hot springs', 1, 3]],
  chinchero: [['CHI', 'Chinchero weaving village', 0.5, 3]],
  moray: [
    ['MOR', 'Moray terraces', 0.5, 3],
    ['MAR', 'Maras salt pans', 0.5, 3],
  ],
  ollantaytambo: [
    ['OLL', 'Ollantaytambo fortress', 0.5, 3],
    ['PIN', 'Pinkuylluna storehouses', 0.5, 3],
  ],
  aguasCalientes: [['AGC', 'Aguas Calientes', 0.5, 4]],
  machuPicchu: [
    ['MPI', 'Machu Picchu', 1, 3],
    ['HPC', 'Huayna Picchu climb', 1, 3],
    ['MPM', 'Machu Picchu Mountain', 1, 3],
  ],
  incaTrail: [['SIT', 'Short Inca Trail', 1, 3]],
  humantay: [['HUM', 'Humantay Lake', 1, 3]],
  transport: [
    ['$OS', 'Ollantaytambo station (train to Machu Picchu)', 0.5, 3],
    ['$PP', 'PeruRail train to Puno', 1, 4],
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
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
