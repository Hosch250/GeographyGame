// Buenos Aires destination deck (Grand Tour plan). City deck under Argentina. Not balanced yet.
// Day trips leave from Retiro station, from the Buquebus terminal in Puerto Madero or from Ezeiza (EZE).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BuenosairesDeck',
  title: 'Buenos Aires',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.48, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  microcentroAndPlazaDeMayo: [
    ['PDM', 'Plaza de Mayo', 0.5, 3],
    ['CAS', 'Casa Rosada', 0.5, 3],
    ['CAB', 'Cabildo', 0.5, 3],
    ['CAT', 'Metropolitan Cathedral', 0.5, 3],
    ['OBE', 'Obelisco and Avenida 9 de Julio', 0.5, 3],
    ['COL', 'Teatro Colón', 0.5, 3, 'pm'],
    ['TOR', 'Café Tortoni', 0.5, 2],
    ['FLO', 'Florida Street', 0.5, 3],
    ['GAL', 'Galerías Pacífico', 0.5, 3],
    ['PAL', 'Palacio Barolo', 0.5, 3],
    ['CON', 'Congress', 0.5, 3],
  ],
  sanTelmo: [
    ['SAN', 'San Telmo Sunday fair', 0.5, 3, 'am'],
    ['DOR', 'Plaza Dorrego tango', 0.5, 2, 'pm'],
    ['MER', 'San Telmo Market', 0.5, 3],
    ['ZAN', 'El Zanjón de Granados', 0.5, 3],
    ['MOD', 'Museum of Modern Art', 0.5, 3],
    ['LEZ', 'Parque Lezama', 0.5, 3],
  ],
  laBoca: [
    ['CAM', 'Caminito', 0.5, 3],
    ['BOM', 'La Bombonera tour', 0.5, 3],
    ['BOC', 'Boca Juniors match', 0.5, 3, 'pm'],
    ['PRO', 'Fundación Proa', 0.5, 3],
    ['QMA', 'Quinquela Martín Museum', 0.5, 3],
  ],
  puertoMadero: [
    ['PMA', 'Puerto Madero docks', 0.5, 3],
    ['MUJ', 'Puente de la Mujer', 0.5, 2],
    ['FRA', 'Fragata Sarmiento', 0.5, 2],
    ['ECO', 'Costanera Sur Ecological Reserve', 0.5, 2],
  ],
  recoleta: [
    ['REC', 'Recoleta Cemetery and Evita\'s tomb', 0.5, 3],
    ['MNB', 'National Museum of Fine Arts', 0.5, 3],
    ['FLR', 'Floralis Genérica', 0.5, 3],
    ['ATE', 'El Ateneo Grand Splendid bookshop', 0.5, 3],
    ['PDP', 'Palais de Glace', 0.5, 2],
  ],
  palermo: [
    ['PSO', 'Palermo Soho', 0.5, 2],
    ['PHO', 'Palermo Hollywood dinner', 0.5, 3, 'pm'],
    ['MAL', 'MALBA', 0.5, 3],
    ['JAP', 'Japanese Garden', 0.5, 3],
    ['ROS', 'Rose garden in the Bosques de Palermo', 0.5, 3],
    ['ECP', 'Ecoparque', 0.5, 3],
    ['EVI', 'Museo Evita', 0.5, 3],
    ['PLA', 'Planetarium', 0.5, 3],
    ['POL', 'Polo at Palermo', 0.5, 3],
  ],
  tangoAndFood: [
    ['MIL', 'Milonga', 0.5, 3, 'pm'],
    ['TSH', 'Tango show with dinner', 0.5, 2, 'pm'],
    ['TLE', 'Tango lesson', 0.5, 3],
    ['ASA', 'Asado at a parrilla', 0.5, 3, 'pm'],
    ['EMP', 'Empanadas and choripán', 0.5, 3],
    ['HEL', 'Helado', 0.5, 3],
    ['MAT', 'Mate and medialunas', 0.5, 3, 'am'],
    ['SPE', 'Speakeasy bar', 0.5, 3, 'pm'],
    ['FZB', 'Fuerza Bruta show', 0.5, 2, 'pm'],
  ],
  dayTrips: [
    ['TIG', 'Tigre Delta boats', 1, 3],
    ['SIS', 'San Isidro', 0.5, 3],
    ['EST', 'Estancia gaucho day', 1, 3],
    ['ANT', 'San Antonio de Areco', 1, 3],
    ['CDS', 'Colonia del Sacramento, Uruguay', 1, 3],
    ['LPL', 'La Plata', 1, 3],
    ['EZE', 'Ezeiza Airport', 0.5, 3],
  ],
  transport: [
    ['$SUB', 'Subte', 0.5, 3],
    ['$COL', 'Colectivo bus', 0.5, 3],
    ['$ECO', 'EcoBici', 0.5, 3],
    ['$BUQ', 'Buquebus to Uruguay', 0.5, 3],
    ['$TRN', 'Tren de la Costa', 0.5, 3],
  ],
};

export const links = [
  // the centre
  ['PDM', 'CAS'], ['PDM', 'CAB'], ['PDM', 'CAT'], ['CAB', 'TOR'], ['TOR', 'PAL'], ['PAL', 'CON'], ['OBE', 'COL'],
  ['OBE', 'FLO'], ['FLO', 'GAL'], ['FLO', 'PDM'], ['CON', 'OBE'],
  // the south
  ['SAN', 'DOR'], ['SAN', 'MER'], ['MER', 'ZAN'], ['DOR', 'MOD'], ['LEZ', 'MOD'], ['LEZ', 'CAM'], ['CAM', 'BOM'],
  ['BOM', 'BOC'], ['CAM', 'PRO'], ['CAM', 'QMA'], ['PDM', 'SAN'], ['PMA', 'MUJ'], ['MUJ', 'FRA'], ['PMA', 'ECO'],
  ['PMA', 'PDM'],
  // Recoleta and Palermo
  ['REC', 'MNB'], ['MNB', 'FLR'], ['REC', 'ATE'], ['PDP', 'REC'], ['ATE', 'OBE'], ['PSO', 'PHO'], ['PSO', 'MAL'],
  ['MAL', 'JAP'], ['JAP', 'ROS'], ['ROS', 'PLA'], ['ECP', 'JAP'], ['EVI', 'PSO'], ['POL', 'ROS'], ['FLR', 'MAL'],
  // tango and food
  ['MIL', 'PSO'], ['TSH', 'SAN'], ['TLE', 'DOR'], ['ASA', 'PHO'], ['EMP', 'SAN'], ['HEL', 'REC'], ['MAT', 'TOR'],
  ['SPE', 'PSO'], ['FZB', 'REC'],
  // day trips
  ['EZE', 'PDM'], ['EZE', 'dayTrips'], ['TIG', 'SIS'], ['SIS', 'PSO'], ['EST', 'ANT'], ['LPL', 'EZE'], ['CDS', 'PMA'],
  // transport
  ['$SUB', 'PDM'], ['$SUB', 'OBE'], ['$SUB', 'REC'], ['$SUB', 'PSO'], ['$SUB', 'SAN'], ['$SUB', 'CON'],
  ['$COL', 'CAM'], ['$COL', 'SAN'], ['$COL', 'REC'], ['$COL', 'PSO'], ['$COL', 'PMA'], ['$ECO', 'PMA'],
  ['$ECO', 'PSO'], ['$ECO', 'REC'], ['$ECO', 'SAN'], ['$BUQ', 'PMA'], ['$BUQ', 'CDS'], ['$TRN', 'SIS'],
  ['$TRN', 'TIG'], ['$TRN', 'REC'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
