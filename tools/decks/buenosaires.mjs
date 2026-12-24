// Buenos Aires destination deck (Grand Tour plan). City deck under Argentina. Not balanced yet.
// Day trips leave from Retiro station, from the Buquebus terminal in Puerto Madero or from Ezeiza (EZE).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BuenosairesDeck',
  title: 'Buenos Aires',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.94, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  microcentroAndPlazaDeMayo: [
    ['PDM', 'Plaza de Mayo', 0.5, 2],
    ['CAS', 'Casa Rosada', 0.5, 2],
    ['CAB', 'Cabildo', 0.5, 2],
    ['CAT', 'Metropolitan Cathedral', 0.5, 2],
    ['OBE', 'Obelisco and Avenida 9 de Julio', 0.5, 2],
    ['COL', 'Teatro Colón', 0.5, 2, 'pm'],
    ['TOR', 'Café Tortoni', 0.5, 2],
    ['FLO', 'Florida Street', 0.5, 2],
    ['GAL', 'Galerías Pacífico', 0.5, 2],
    ['PAL', 'Palacio Barolo', 0.5, 2],
    ['CON', 'Congress', 0.5, 2],
    ['MZL', 'Manzana de las Luces', 0.5, 2],
    ['PSM', 'Plaza San Martín', 0.5, 2],
    ['KAV', 'Kavanagh Building', 0.5, 2],
    ['GUE', 'Pizza at Güerrín', 0.5, 2],
    ['RBT', 'Retiro bus terminal', 0.5, 2],
  ],
  sanTelmo: [
    ['SAN', 'San Telmo Sunday fair', 0.5, 1, 'am'],
    ['DOR', 'Plaza Dorrego tango', 0.5, 1, 'pm'],
    ['MER', 'San Telmo Market', 0.5, 2],
    ['ZAN', 'El Zanjón de Granados', 0.5, 2],
    ['MOD', 'Museum of Modern Art', 0.5, 2],
    ['LEZ', 'Parque Lezama', 0.5, 2],
    ['PDF', 'Pasaje de la Defensa', 0.5, 2],
    ['FED', 'Bar El Federal', 0.5, 2],
    ['RUS', 'Russian Orthodox Cathedral', 0.5, 2],
  ],
  laBoca: [
    ['CAM', 'Caminito', 0.5, 1],
    ['BOM', 'La Bombonera tour', 0.5, 1],
    ['BOC', 'Boca Juniors match', 0.5, 1, 'pm'],
    ['PRO', 'Fundación Proa', 0.5, 1],
    ['QMA', 'Quinquela Martín Museum', 0.5, 1],
    ['USI', 'Usina del Arte', 0.5, 1],
  ],
  puertoMadero: [
    ['PMA', 'Puerto Madero docks', 0.5, 1],
    ['MUJ', 'Puente de la Mujer', 0.5, 1],
    ['FRA', 'Fragata Sarmiento', 0.5, 1],
    ['ECO', 'Costanera Sur Ecological Reserve', 0.5, 1],
  ],
  recoleta: [
    ['REC', 'Recoleta Cemetery and Evita\'s tomb', 0.5, 2],
    ['MNB', 'National Museum of Fine Arts', 0.5, 1],
    ['FLR', 'Floralis Genérica', 0.5, 2],
    ['ATE', 'El Ateneo Grand Splendid bookshop', 0.5, 2],
    ['PDP', 'Palais de Glace', 0.5, 1],
    ['LBI', 'La Biela café', 0.5, 1],
    ['PIL', 'Basílica del Pilar', 0.5, 1],
  ],
  palermo: [
    ['PSO', 'Palermo Soho', 0.5, 2],
    ['PHO', 'Palermo Hollywood dinner', 0.5, 1, 'pm'],
    ['MAL', 'MALBA', 0.5, 2],
    ['JAP', 'Japanese Garden', 0.5, 2],
    ['ROS', 'Rose garden in the Bosques de Palermo', 0.5, 2],
    ['ECP', 'Ecoparque', 0.5, 2],
    ['EVI', 'Museo Evita', 0.5, 2],
    ['PLA', 'Planetarium', 0.5, 2],
    ['POL', 'Polo at Palermo', 0.5, 2],
    ['BOT', 'Botanical Garden', 0.5, 2],
    ['LAG', 'Palermo lakes by pedal boat', 0.5, 2],
    ['SER', 'Plaza Serrano fair', 0.5, 2],
  ],
  tangoAndFood: [
    ['MIL', 'Milonga', 0.5, 1, 'pm'],
    ['TSH', 'Tango show with dinner', 0.5, 1, 'pm'],
    ['TLE', 'Tango lesson', 0.5, 1],
    ['ASA', 'Asado at a parrilla', 0.5, 1, 'pm'],
    ['EMP', 'Empanadas and choripán', 0.5, 1],
    ['HEL', 'Helado', 0.5, 1],
    ['MAT', 'Mate and medialunas', 0.5, 1, 'am'],
    ['SPE', 'Speakeasy bar', 0.5, 1, 'pm'],
    ['FZB', 'Fuerza Bruta show', 0.5, 1, 'pm'],
  ],
  dayTrips: [
    ['TIG', 'Tigre Delta boats', 1, 2],
    ['SIS', 'San Isidro', 0.5, 1],
    ['EST', 'Estancia gaucho day', 1, 2],
    ['ANT', 'San Antonio de Areco', 1, 2],
    ['CDS', 'Colonia del Sacramento, Uruguay', 1, 1],
    ['LPL', 'La Plata', 1, 1],
    ['EZE', 'Ezeiza Airport', 0.5, 1],
    ['MDP', 'Mar del Plata beaches', 1, 1],
    ['LUJ', 'Luján basilica', 1, 1],
    ['IGU', 'Iguazú Falls', 1, 1],
  ],
  abasto: [
    ['GAR', 'Carlos Gardel House', 0.5, 1],
    ['ABA', 'Abasto market hall', 0.5, 1],
    ['KON', 'Ciudad Cultural Konex', 0.5, 1],
  ],
  belgrano: [
    ['CHN', 'Barrio Chino', 0.5, 1],
    ['BRR', 'Barrancas de Belgrano', 0.5, 1],
    ['MON', 'River Plate stadium tour', 0.5, 1],
  ],
  laPlata: [
    ['LPC', 'La Plata cathedral', 0.5, 1],
  ],
  marDelPlata: [
    ['MSL', 'Mar del Plata sea lions', 0.5, 1],
  ],
  lujan: [
    ['LJP', 'Luján riverside', 0.5, 1],
  ],
  iguazu: [
    ['PIG', 'Puerto Iguazú', 0.5, 1],
  ],
  areco: [
    ['ASM', 'Areco silversmiths', 0.5, 1],
  ],
  transport: [
    ['$BUQ', 'Buquebus to Uruguay', 0.5, 1],
    ['$SBA', 'Subte line A', 0.5, 2],
    ['$SBB', 'Subte line B', 0.5, 2],
    ['$SBC', 'Subte line C', 0.5, 2],
    ['$SBD', 'Subte line D', 0.5, 2],
    ['$SBH', 'Subte line H', 0.5, 2],
    ['$C29', 'Colectivo 29', 0.5, 2],
    ['$C130', 'Colectivo 130', 0.5, 2],
    ['$ECO', 'Ecobici downtown', 0.5, 2],
    ['$ECP', 'Ecobici in Palermo', 0.5, 2],
    ['$TRN', 'Mitre train from Retiro', 0.5, 1],
    ['$TRC', 'Tren de la Costa', 0.5, 1],
    ['$ROC', 'Roca train to La Plata', 0.5, 2],
    ['$TLN', 'Airport bus', 0.5, 1],
    ['$MDP', 'Bus to Mar del Plata', 0.5, 1],
    ['$LUJ', 'Train to Luján', 0.5, 1],
    ['$IBE', 'Flight to Iguazú', 0.5, 1],
    ['$ARB', 'Bus to San Antonio de Areco', 0.5, 1],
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
  ['$BUQ', 'PMA'], ['$BUQ', 'CDS'], 
  // retune: transport lines and new links
  ['$SBA', 'microcentroAndPlazaDeMayo'], ['$SBA', 'abasto'], ['$SBB', 'microcentroAndPlazaDeMayo'], ['$SBB', 'abasto'], ['$SBC', 'microcentroAndPlazaDeMayo'], ['$SBC', 'sanTelmo'], ['$SBD', 'microcentroAndPlazaDeMayo'],
  ['$SBD', 'recoleta'], ['$SBD', 'palermo'], ['$SBD', 'belgrano'], ['$SBH', 'recoleta'], ['$SBH', 'abasto'], ['$C29', 'laBoca'], ['$C29', 'sanTelmo'],
  ['$C29', 'microcentroAndPlazaDeMayo'], ['$C29', 'palermo'], ['$C130', 'laBoca'], ['$C130', 'puertoMadero'], ['$C130', 'microcentroAndPlazaDeMayo'], ['$ECO', 'sanTelmo'], ['$ECO', 'puertoMadero'],
  ['$ECO', 'microcentroAndPlazaDeMayo'], ['$ECP', 'palermo'], ['$ECP', 'recoleta'], ['$ECP', 'belgrano'], ['$TRN', 'PSM'], ['$TRN', 'belgrano'], ['$TRN', 'SIS'],
  ['$TRN', 'TIG'], ['$TRC', 'SIS'], ['$TRC', 'TIG'], ['$ROC', 'LPL'], ['$ROC', 'sanTelmo'], ['$TLN', 'EZE'], ['$TLN', 'puertoMadero'],
  // retune: transport lines and new links
  ['$MDP', 'PSM'], ['$MDP', 'MDP'], ['$LUJ', 'CON'], ['$LUJ', 'LUJ'], ['$IBE', 'PSM'], ['$IBE', 'IGU'],
  // retune: transport lines and new links
  ['$ARB', 'RBT'], ['$ARB', 'ANT'], ['$ARB', 'EST'],
  // retune: transport lines and new links
  ['LPC', 'LPL'], ['$ROC', 'LPC'], ['MSL', 'MDP'], ['$MDP', 'MSL'], ['LJP', 'LUJ'], ['$LUJ', 'LJP'], ['PIG', 'IGU'],
  ['$IBE', 'PIG'], ['ASM', 'ANT'], ['ASM', 'EST'], ['$ARB', 'ASM'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['SIS', 'EST'], ['SIS', 'ANT'], ['SIS', 'CDS'], ['SIS', 'LPL'], ['SIS', 'MDP'], ['SIS', 'LUJ'], ['SIS', 'IGU'], ['EZE', 'TIG'],
  ['EZE', 'ANT'], ['EZE', 'CDS'], ['EZE', 'LPL'], ['EZE', 'MDP'], ['EZE', 'LUJ'], ['EZE', 'IGU'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
