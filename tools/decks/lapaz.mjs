// La Paz destination deck (Grand Tour plan). City deck under Bolivia. Not balanced yet.
// Day trips leave from El Alto Airport (LPB), the main bus terminal or the cemetery minibuses up to El Alto and Lake Titicaca.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'LapazDeck',
  title: 'La Paz',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 4.9 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  centro: [
    ['PMU', 'Plaza Murillo', 0.5, 3],
    ['CAT', 'La Paz Cathedral', 0.5, 3],
    ['PAL', 'Palacio Quemado', 0.5, 3],
    ['JAE', 'Calle Jaén museums', 0.5, 3],
    ['SFR', 'San Francisco Basilica', 0.5, 3],
    ['SAG', 'Calle Sagárnaga', 0.5, 3],
    ['WIT', 'Witches\' Market', 0.5, 3],
    ['COC', 'Coca Museum', 0.5, 3],
    ['ETH', 'Ethnography and Folklore Museum', 0.5, 3],
    ['MER', 'Mercado Rodríguez', 0.5, 3, 'am'],
    ['LAN', 'Mercado Lanza', 0.5, 3],
    ['SAL', 'Salteñas breakfast', 0.5, 3, 'am'],
    ['PFS', 'Peña folk show', 0.5, 3, 'pm'],
    ['KIL', 'Kilometro Cero viewpoint', 0.5, 3],
  ],
  elAltoAndTheCableCars: [
    ['ALT', 'El Alto 16 de Julio market', 0.5, 3, 'am'],
    ['CHO', 'Cholita wrestling', 0.5, 2, 'pm'],
    ['CHT', 'Cholets of El Alto', 0.5, 3],
    ['MIR', 'Mi Teleférico views', 0.5, 3],
    ['KKL', 'Killi Killi lookout', 0.5, 3],
  ],
  zonaSur: [
    ['MOO', 'Valle de la Luna', 0.5, 3],
    ['MUE', 'Muela del Diablo', 0.5, 3],
    ['SAN', 'San Miguel cafés', 0.5, 3],
    ['GUS', 'Gustu restaurant', 0.5, 3, 'pm'],
    ['ANI', 'Valle de las Animas', 1, 3],
    ['MAL', 'Mallasa zoo', 0.5, 3],
  ],
  mountains: [
    ['CHA', 'Chacaltaya', 1, 3],
    ['HUA', 'Huayna Potosí', 1, 3],
    ['ILL', 'Illimani view', 0.5, 3],
    ['CDR', 'Condoriri', 1, 3],
    ['DEA', 'Death Road by bike', 1, 3],
  ],
  lakeTiticaca: [
    ['COP', 'Copacabana', 1, 3],
    ['SOL', 'Isla del Sol', 1, 3],
    ['LUN', 'Isla de la Luna', 1, 3],
    ['HRB', 'Huatajata reed boats', 1, 3],
    ['TIK', 'Tiquina strait', 0.5, 3],
  ],
  dayTrips: [
    ['TIW', 'Tiwanaku', 1, 3],
    ['COR', 'Coroico', 1, 3],
    ['YUN', 'Yungas coffee', 1, 3],
    ['SOR', 'Sorata', 1, 3],
    ['RUR', 'Rurrenabaque and Madidi', 1, 3],
    ['UYU', 'Uyuni salt flats', 1, 3],
    ['POT', 'Potosí silver mines', 1, 3],
    ['SUC', 'Sucre', 1, 3],
    ['ORU', 'Oruro Carnival', 1, 3],
    ['LPB', 'El Alto Airport', 0.5, 4],
  ],
  transport: [
    ['$CAB', 'Teleférico', 0.5, 3],
    ['$MIN', 'Minibus', 0.5, 3],
    ['$BUS', 'Overnight bus to Uyuni', 0.5, 3],
    ['$FLT', 'Flight to Rurrenabaque', 0.5, 3],
  ],
};

export const links = [
  // the centre
  ['PMU', 'CAT'], ['CAT', 'PAL'], ['PMU', 'JAE'], ['PMU', 'ETH'], ['SFR', 'SAG'], ['SAG', 'WIT'], ['WIT', 'COC'],
  ['SFR', 'LAN'], ['LAN', 'MER'], ['MER', 'SAL'], ['PFS', 'SAG'], ['KIL', 'JAE'], ['SFR', 'PMU'],
  // El Alto and the cable cars
  ['ALT', 'CHO'], ['ALT', 'CHT'], ['MIR', 'KKL'], ['KKL', 'JAE'], ['MIR', 'ALT'], ['ALT', 'LPB'],
  // the Zona Sur
  ['MOO', 'MAL'], ['MOO', 'MUE'], ['SAN', 'GUS'], ['SAN', 'MOO'], ['ANI', 'MUE'], ['SAN', 'MER'],
  // the mountains
  ['LPB', 'CHA'], ['CHA', 'HUA'], ['HUA', 'CDR'], ['ILL', 'MUE'], ['DEA', 'COR'], ['COR', 'YUN'], ['CHA', 'DEA'],
  // Lake Titicaca
  ['TIK', 'COP'], ['COP', 'SOL'], ['SOL', 'LUN'], ['HRB', 'TIK'], ['ALT', 'HRB'],
  // day trips
  ['LPB', 'TIW'], ['HRB', 'SOR'], ['ORU', 'LPB'], ['ORU', 'UYU'], ['UYU', 'POT'], ['POT', 'SUC'],
  // transport
  ['$CAB', 'PMU'], ['$CAB', 'SFR'], ['$CAB', 'ALT'], ['$CAB', 'MIR'], ['$CAB', 'SAN'], ['$CAB', 'KKL'],
  ['$MIN', 'SFR'], ['$MIN', 'ALT'], ['$MIN', 'COP'], ['$MIN', 'COR'], ['$MIN', 'TIW'], ['$MIN', 'SOR'],
  ['$BUS', 'SFR'], ['$BUS', 'UYU'], ['$BUS', 'ORU'], ['$BUS', 'POT'], ['$BUS', 'SUC'], ['$FLT', 'LPB'],
  ['$FLT', 'RUR'], ['$FLT', 'UYU'], ['$FLT', 'SUC'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
