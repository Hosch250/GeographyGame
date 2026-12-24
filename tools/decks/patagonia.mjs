// Puerto Natales destination deck (Grand Tour plan). City deck under Chile. Torres del Paine and the far south. Not balanced yet.
// Puerto Natales Airport (PNT) and the bus terminal are the hubs; buses run to Torres del Paine and Punta Arenas, and the Navimag ferry sails the fjords.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PatagoniaDeck',
  title: 'Puerto Natales',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 1.06, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  town: [
    ['WAT', 'Waterfront at sunset', 0.5, 1, 'pm'],
    ['MAN', 'Monumento de la Mano', 0.5, 1],
    ['MUN', 'Municipal museum', 0.5, 1],
    ['LAM', 'Lamb asado', 0.5, 1, 'pm'],
    ['BEE', 'Baguales brewery', 0.5, 1, 'pm'],
    ['GEA', 'Gear shop and trail briefing', 0.5, 1],
    ['PNT', 'Puerto Natales Airport', 0.5, 1],
    ['COS', 'Costanera bike path', 0.5, 2],
    ['CAF', 'Coffee and calafate pie', 0.5, 1],
    ['CRA', 'Handicraft market', 0.5, 1],
    ['STO', 'Historical museum of Natales', 0.5, 1],
  ],
  nearTown: [
    ['MIL', 'Cueva del Milodón', 0.5, 1],
    ['DOR', 'Cerro Dorotea', 1, 1],
    ['BEN', 'Cerro Benítez', 0.5, 1],
    ['HOR', 'Estancia horse ride', 0.5, 1],
    ['SHE', 'Sheep-shearing show', 0.5, 1],
    ['PUB', 'Puerto Bories cold store', 0.5, 1],
    ['LAG', 'Laguna Sofía', 0.5, 1],
    ['EST', 'Estancia lunch', 0.5, 1],
  ],
  torresDelPaine: [
    ['TOR', 'Base of the Torres', 1, 1],
    ['SUN', 'Torres at sunrise', 0.5, 1, 'am'],
    ['GRE', 'Grey Glacier', 1, 2],
    ['GKY', 'Kayaking among Grey\'s icebergs', 0.5, 2],
    ['FRA', 'Valle del Francés', 1, 1],
    ['CUE', 'Cuernos del Paine', 0.5, 2],
    ['PEH', 'Lake Pehoé', 0.5, 2],
    ['SAL', 'Salto Grande', 0.5, 2],
    ['MIR', 'Mirador Cuernos', 0.5, 1],
    ['NOR', 'Lago Nordenskjöld', 0.5, 1],
    ['AMA', 'Laguna Amarga', 0.5, 2],
    ['GUA', 'Guanaco herds', 0.5, 2],
    ['PUM', 'Puma tracking', 1, 1],
    ['CON', 'Condor lookout', 0.5, 2],
    ['PAI', 'Paine waterfall', 0.5, 1],
    ['SAR', 'Lake Sarmiento thrombolites', 0.5, 1],
    ['FER', 'Ferrier lookout', 1, 1],
    ['ESC', 'Refugio night', 0.5, 1, 'pm'],
    ['GLC', 'Glaciar Grey lookout', 0.5, 2],
    ['LAZ', 'Laguna Azul', 0.5, 2],
    ['CER', 'Cerro Paine trail', 0.5, 2],
    ['CAS', 'Cascada Río Paine', 0.5, 2],
  ],
  fjordsAndGlaciers: [
    ['BAL', 'Balmaceda and Serrano glaciers boat', 1, 1],
    ['ULT', 'Última Esperanza Sound', 0.5, 1],
    ['PIO', 'Pío XI Glacier', 1, 1],
    ['SER', 'Serrano river boat', 0.5, 1],
    ['BAL2', 'Balmaceda glacier walk', 0.5, 1],
  ],
  argentinaSide: [
    ['CAL', 'El Calafate', 1, 2],
    ['PMO', 'Perito Moreno Glacier', 1, 1],
    ['ICE', 'Mini ice trek', 1, 1],
    ['CHL', 'El Chaltén', 1, 2],
    ['FTZ', 'Fitz Roy', 1, 2],
    ['LAP', 'Laguna Nimez', 0.5, 2],
    ['CNT', 'Glaciarium', 0.5, 2],
    ['ESP', 'Estancia Cristina', 0.5, 2],
    ['CHO', 'Chorrillo del Salto', 0.5, 2],
    ['LAT', 'Laguna Torre', 0.5, 2],
  ],
  puntaArenasAndMagallanes: [
    ['PUQ', 'Punta Arenas', 1, 1],
    ['MAG', 'Magdalena Island penguins', 1, 1],
    ['KIN', 'King penguins at Bahía Inútil', 1, 1],
    ['FAM', 'Fuerte Bulnes', 1, 1],
    ['NAO', 'Nao Victoria replica', 0.5, 1],
    ['CEM', 'Punta Arenas cemetery', 0.5, 1],
    ['WHA', 'Whale watching at Carlos III Island', 1, 1],
    ['PAL', 'Pali Aike volcanic park', 1, 1],
    ['POR', 'Porvenir', 1, 1],
    ['PLA', 'Plaza de Armas and the Magellan statue', 0.5, 2],
    ['REG', 'Regional museum in the Braun-Menéndez palace', 0.5, 2],
    ['MIR2', 'Cerro de la Cruz lookout', 0.5, 2],
  ],
  transport: [
    ['$PNB', 'Bus to Torres del Paine', 0.5, 1],
    ['$PSH', 'Park shuttle', 0.5, 1],
    ['$CAT', 'Pehoé catamaran', 0.5, 1],
    ['$GRB', 'Grey Lake boat', 0.5, 1],
    ['$SER', 'Serrano river boat', 0.5, 1],
    ['$CAL', 'Bus to El Calafate', 0.5, 1],
    ['$CHB', 'Bus to El Chaltén', 0.5, 1],
    ['$ESB', 'Boat to Estancia Cristina', 0.5, 1],
    ['$PAB', 'Bus to Punta Arenas', 0.5, 1],
    
    ['$PIO', 'Fjord cruise to Pío XI', 0.5, 1],
  ],
};

export const links = [
  // the town
  ['WAT', 'MAN'], ['MAN', 'MUN'], ['MUN', 'LAM'], ['LAM', 'BEE'], ['BEE', 'WAT'], ['GEA', 'MUN'], ['PNT', 'WAT'],
  // near town
  ['WAT', 'DOR'], ['DOR', 'MIL'], ['MIL', 'BEN'], ['BEN', 'HOR'], ['HOR', 'SHE'], ['PNT', 'MIL'],
  // Torres del Paine
  ['AMA', 'TOR'], ['TOR', 'SUN'], ['AMA', 'GUA'], ['GUA', 'PUM'], ['PUM', 'CON'], ['CON', 'AMA'], ['AMA', 'NOR'],
  ['NOR', 'MIR'], ['MIR', 'SAL'], ['SAL', 'PAI'], ['SAL', 'PEH'], ['PEH', 'CUE'], ['PEH', 'FRA'], ['FRA', 'CUE'],
  ['PEH', 'GRE'], ['GRE', 'GKY'], ['GRE', 'FER'], ['SAR', 'AMA'], ['ESC', 'FRA'], ['MIL', 'SAR'],
  // the fjords and glaciers
  ['WAT', 'ULT'], ['ULT', 'BAL'], ['BAL', 'PIO'],
  // the Argentine side
  ['CAL', 'PMO'], ['PMO', 'ICE'], ['CAL', 'CHL'], ['CHL', 'FTZ'], ['AMA', 'CAL'],
  // Punta Arenas and Magallanes
  ['PUQ', 'NAO'], ['NAO', 'CEM'], ['PUQ', 'FAM'], ['PUQ', 'MAG'], ['PUQ', 'WHA'], ['PAL', 'PUQ'], ['POR', 'KIN'],
  ['PNT', 'PUQ'],
  // transport
  // retune: transport lines and new links
  ['$PNB', 'WAT'], ['$PNB', 'AMA'], ['$PNB', 'LAZ'], ['$PNB', 'GUA'], ['$PSH', 'AMA'], ['$PSH', 'PEH'], ['$PSH', 'SAL'],
  ['$PSH', 'CUE'], ['$PSH', 'NOR'], ['$CAT', 'PEH'], ['$CAT', 'PAI'], ['$CAT', 'FRA'], ['$CAT', 'CUE'], ['$GRB', 'GRE'],
  ['$GRB', 'GKY'], ['$GRB', 'GLC'], ['$SER', 'COS'], ['$SER', 'ULT'], ['$SER', 'SER'], ['$SER', 'BAL'], ['$SER', 'BAL2'],
  ['$SER', 'GLC'], ['$CAL', 'WAT'], ['$CAL', 'CAL'], ['$CAL', 'LAP'], ['$CAL', 'CNT'], 
  ['$CHB', 'CAL'], ['$CHB', 'CHL'], ['$CHB', 'CHO'], ['$CHB', 'LAT'], ['$CHB', 'FTZ'], ['$ESB', 'CAL'],
  ['$ESB', 'ESP'], ['$PAB', 'PNT'], ['$PAB', 'WAT'], ['$PAB', 'PUQ'], ['$PAB', 'PLA'], 
  ['$PIO', 'WAT'], ['$PIO', 'PIO'], 
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['AMA', 'SAR'], ['FRA', 'PEH'], ['AMA', 'PAI'], ['FER', 'SAR'], ['SUN', 'TOR'], ['GRE', 'PEH'], ['GKY', 'SAL'], ['FRA', 'MIR'],
  ['CUE', 'NOR'], ['AMA', 'GUA'], ['PUM', 'SAR'], ['CON', 'PAI'], ['ESC', 'FER'], ['GRE', 'TOR'], ['GKY', 'SUN'], ['FRA', 'SAL'],
  ['CUE', 'PEH'], ['MIR', 'NOR'], ['AMA', 'PUM'], ['GUA', 'PAI'], ['CON', 'SAR'], ['CUE', 'FER'], ['AMA', 'ESC'], ['GRE', 'SUN'],
  ['GKY', 'TOR'], ['FRA', 'NOR'], ['PEH', 'SAL'], ['MIR', 'PUM'], ['GUA', 'SAR'], ['CON', 'FER'], ['ESC', 'PAI'], ['GRE', 'SAL'],
  ['GKY', 'PEH'], ['FRA', 'TOR'], ['CUE', 'SUN'], ['MIR', 'PAI'], ['NOR', 'PUM'], ['AMA', 'CON'], ['FER', 'GUA'], ['ESC', 'SAR'],
  ['GRE', 'MIR'], ['GKY', 'NOR'], ['FRA', 'SUN'], ['CUE', 'TOR'], ['PEH', 'PUM'], ['SAL', 'SAR'], ['AMA', 'FER'], ['CON', 'GUA'],
  ['GRE', 'PAI'], ['CUE', 'ESC'], ['GKY', 'MIR'], ['FRA', 'GUA'], ['PEH', 'TOR'], ['SAL', 'SUN'], ['NOR', 'PAI'], ['CON', 'PUM'],
  ['GRE', 'SAR'], ['AMA', 'TOR'], ['CON', 'ESC'], ['FER', 'SUN'], ['GKY', 'GUA'], ['FRA', 'PUM'], ['CUE', 'SAL'], ['PEH', 'SAR'],
  ['AMA', 'MIR'], ['FER', 'NOR'], ['GKY', 'PAI'], ['ESC', 'TOR'], ['GRE', 'NOR'], ['FRA', 'PAI'], ['CUE', 'MIR'], ['PEH', 'SUN'],
  ['AMA', 'SAL'], ['GUA', 'PUM'], ['KIN', 'PUQ'], ['GKY', 'SAR'], ['CON', 'TOR'], ['FER', 'GRE'], ['ESC', 'SUN'], ['PAL', 'PUQ'],
  ['PNT', 'WAT'], ['FRA', 'SAR'], ['CUE', 'GUA'], ['MIR', 'PEH'], ['NOR', 'SAL'], ['PAI', 'PUM'], ['POR', 'PUQ'], ['AMA', 'SUN'],
  ['CON', 'GRE'], ['FER', 'TOR'], ['ESC', 'GKY'], ['CUE', 'FRA'], ['MIR', 'SAL'], ['NOR', 'PEH'], ['PAI', 'SAR'], ['FER', 'PUM'],
  ['ESC', 'GUA'], ['PUQ', 'WHA'], ['MAG', 'NAO'], ['KIN', 'PAL'], ['FAM', 'POR'], ['MAN', 'WAT'], ['AMA', 'GRE'], ['CON', 'SUN'],
  ['CEM', 'PUQ'], ['MUN', 'WAT'], ['GKY', 'PUM'], ['CUE', 'PAI'], ['SAL', 'TOR'], ['MIR', 'SAR'], ['AMA', 'FRA'], ['GUA', 'PEH'],
  ['CON', 'NOR'], ['MAG', 'WHA'], ['KIN', 'NAO'], ['FAM', 'PAL'], ['CEM', 'POR'], ['LAM', 'WAT'], ['BEE', 'PNT'], ['FER', 'GKY'],
  ['ESC', 'GRE'], ['GEA', 'WAT'], ['PNT', 'PUQ'], ['MIL', 'SAR'], ['CUE', 'PUM'], ['MIR', 'TOR'], ['NOR', 'SUN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
