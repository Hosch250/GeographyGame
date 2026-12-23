// Puerto Natales destination deck (Grand Tour plan). City deck under Chile. Torres del Paine and the far south. Not balanced yet.
// Puerto Natales Airport (PNT) and the bus terminal are the hubs; buses run to Torres del Paine and Punta Arenas, and the Navimag ferry sails the fjords.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PatagoniaDeck',
  title: 'Puerto Natales',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.74, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  town: [
    ['WAT', 'Waterfront at sunset', 0.5, 2, 'pm'],
    ['MAN', 'Monumento de la Mano', 0.5, 2],
    ['MUN', 'Municipal museum', 0.5, 2],
    ['LAM', 'Lamb asado', 0.5, 2, 'pm'],
    ['BEE', 'Baguales brewery', 0.5, 2, 'pm'],
    ['GEA', 'Gear shop and trail briefing', 0.5, 2],
    ['PNT', 'Puerto Natales Airport', 0.5, 2],
  ],
  nearTown: [
    ['MIL', 'Cueva del Milodón', 0.5, 2],
    ['DOR', 'Cerro Dorotea', 1, 2],
    ['BEN', 'Cerro Benítez', 0.5, 2],
    ['HOR', 'Estancia horse ride', 0.5, 2],
    ['SHE', 'Sheep-shearing show', 0.5, 2],
  ],
  torresDelPaine: [
    ['TOR', 'Base of the Torres', 1, 2],
    ['SUN', 'Torres at sunrise', 0.5, 2, 'am'],
    ['GRE', 'Grey Glacier', 1, 2],
    ['GKY', 'Kayaking among Grey\'s icebergs', 0.5, 2],
    ['FRA', 'Valle del Francés', 1, 2],
    ['CUE', 'Cuernos del Paine', 0.5, 2],
    ['PEH', 'Lake Pehoé', 0.5, 2],
    ['SAL', 'Salto Grande', 0.5, 2],
    ['MIR', 'Mirador Cuernos', 0.5, 2],
    ['NOR', 'Lago Nordenskjöld', 0.5, 2],
    ['AMA', 'Laguna Amarga', 0.5, 3],
    ['GUA', 'Guanaco herds', 0.5, 2],
    ['PUM', 'Puma tracking', 1, 2],
    ['CON', 'Condor lookout', 0.5, 3],
    ['PAI', 'Paine waterfall', 0.5, 2],
    ['SAR', 'Lake Sarmiento thrombolites', 0.5, 2],
    ['FER', 'Ferrier lookout', 1, 3],
    ['ESC', 'Refugio night', 0.5, 2, 'pm'],
  ],
  fjordsAndGlaciers: [
    ['BAL', 'Balmaceda and Serrano glaciers boat', 1, 2],
    ['ULT', 'Última Esperanza Sound', 0.5, 2],
    ['PIO', 'Pío XI Glacier', 1, 2],
  ],
  argentinaSide: [
    ['CAL', 'El Calafate', 1, 3],
    ['PMO', 'Perito Moreno Glacier', 1, 2],
    ['ICE', 'Mini ice trek', 1, 2],
    ['CHL', 'El Chaltén', 1, 2],
    ['FTZ', 'Fitz Roy', 1, 2],
  ],
  puntaArenasAndMagallanes: [
    ['PUQ', 'Punta Arenas', 1, 2],
    ['MAG', 'Magdalena Island penguins', 1, 2],
    ['KIN', 'King penguins at Bahía Inútil', 1, 3],
    ['FAM', 'Fuerte Bulnes', 1, 3],
    ['NAO', 'Nao Victoria replica', 0.5, 2],
    ['CEM', 'Punta Arenas cemetery', 0.5, 3],
    ['WHA', 'Whale watching at Carlos III Island', 1, 2],
    ['PAL', 'Pali Aike volcanic park', 1, 2],
    ['POR', 'Porvenir', 1, 2],
  ],
  transport: [
    ['$BUS', 'Bus to the park', 0.5, 2],
    ['$CAT', 'Catamaran across Lake Pehoé', 0.5, 2],
    ['$FER', 'Navimag ferry through the fjords', 0.5, 2],
    ['$CAR', '4x4 rental', 0.5, 2],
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
  ['$BUS', 'WAT'], ['$BUS', 'AMA'], ['$BUS', 'PUQ'], ['$BUS', 'CAL'], ['$CAT', 'PEH'], ['$CAT', 'PAI'],
  ['$CAT', 'FRA'], ['$FER', 'WAT'], ['$FER', 'PIO'], ['$FER', 'POR'], ['$FER', 'PUQ'], ['$CAR', 'PAL'],
  ['$CAR', 'KIN'], ['$CAR', 'FER'], ['$CAR', 'SAR'],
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
