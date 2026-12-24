// Florence (1490) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Lorenzo de' Medici's last years: Brunelleschi's dome finished, Botticelli and the young Michelangelo at work, the
// banks and the wool guilds, and Savonarola starting to preach.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Florence1490Deck',
  title: 'Florence',
  tripDays: 7,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 1.08, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1490,
};

export const areas = {
  duomo: [
    ['DUO', 'Brunelleschi\'s dome', 0.5, 1], ['BAP', 'The Baptistery doors', 0.5, 2], ['CAM', 'Giotto\'s bell tower', 0.5, 1],
    ['OPR', 'The cathedral workshop', 0.5, 1], ['SAV', 'Savonarola preaching', 0.5, 1, 'am'],
  ],
  signoria: [
    ['PVE', 'The Palazzo Vecchio', 0.5, 2], ['LOG', 'The Loggia dei Lanzi', 0.5, 2], ['SIG', 'The Piazza della Signoria', 0.5, 2],
    ['ORS', 'Orsanmichele', 0.5, 2], ['MKT', 'The Mercato Vecchio', 0.5, 1, 'am'], ['WOL', 'The wool guild hall', 0.5, 2],
    ['BAR', 'The Bargello', 0.5, 2],
    ['BAD', 'The Badia Fiorentina', 0.5, 2],
  ],
  medici: [
    ['PMR', 'The Medici palace', 0.5, 1], ['LOR', 'Lorenzo\'s court', 0.5, 1, 'pm'], ['MGI', 'The Magi chapel', 0.5, 1],
    ['SLO', 'San Lorenzo', 0.5, 2], ['GDN', 'The sculpture garden at San Marco', 0.5, 2], ['SMK', 'Fra Angelico\'s cells at San Marco', 0.5, 2],
  ],
  workshops: [
    ['VER', 'Verrocchio\'s workshop', 0.5, 2], ['BOT', 'Botticelli\'s studio', 0.5, 2], ['GHR', 'Ghirlandaio\'s frescoes', 0.5, 1],
    ['BRA', 'Brancacci Chapel', 0.5, 2], ['SNV', 'Santa Maria Novella', 0.5, 2], ['SCR', 'Santa Croce', 0.5, 2],
  ],
  arno: [
    ['PVC', 'The Ponte Vecchio butchers', 0.5, 2], ['BNK', 'A Medici bank counter', 0.5, 1, 'am'], ['STR', 'The Strozzi palace going up', 0.5, 2],
    ['OLT', 'The Oltrarno', 0.5, 2], ['PIT', 'The Pitti palace', 0.5, 2], ['DYE', 'The dyers by the river', 0.5, 2],
    ['SSP', 'Santo Spirito', 0.5, 2],
    ['PAG', 'The Rubaconte bridge', 0.5, 2],
    ['SMM', 'San Miniato al Monte', 0.5, 2],
  ],
  feasts: [
    ['CAL', 'Calcio in Piazza Santa Croce', 0.5, 1, 'pm'], ['PAL', 'The palio of San Giovanni', 0.5, 1, 'pm'],
    ['CNS', 'Carnival songs', 0.5, 1, 'pm'], ['ACA', 'The Platonic Academy', 0.5, 1], ['TAV', 'A wine shop', 0.5, 1, 'pm'],
  ],
  dayTrips: [
    ['FIE', 'Fiesole', 1, 2], ['CAG', 'Careggi villa', 1, 2], ['POG', 'Poggio a Caiano', 1, 2], ['PRA', 'Prato', 1, 2],
    ['SIE', 'Siena', 1, 2], ['PIS', 'Pisa', 1, 2], ['VAL', 'Vallombrosa', 1, 2], ['CHI', 'The Chianti hills', 1, 2],
    ['CAF', 'Cafaggiolo in the Mugello', 1, 2],
    ['ARZ', 'Arezzo', 1, 2],
    ['VOL', 'Volterra', 1, 2],
    ['SGM', 'San Gimignano', 1, 2],
    ['VIN', 'Vinci', 1, 2],
  ],
  annunziata: [
    ['INN', 'The Foundling Hospital', 0.5, 1],
    ['SSA', 'Santissima Annunziata', 0.5, 1],
  ],
  west: [
    ['STN', 'Santa Trinita', 0.5, 1],
    ['PST', 'The Santa Trinita bridge', 0.5, 1],
    ['RUC', 'The Palazzo Rucellai', 0.5, 1],
    ['OGN', 'Ognissanti', 0.5, 2],
  ],
  hills: [
    ['SET', 'The stonecutters of Settignano', 0.5, 1],
    ['CAS', 'The Villa di Castello', 0.5, 1],
  ],
  sienaTown: [
    ['CMP', 'The Campo of Siena', 0.5, 1],
  ],
  pisaTown: [
    ['PTW', 'Pisa\'s leaning tower', 0.5, 1],
  ],
  pratoTown: [
    ['PPU', 'Donatello\'s pulpit at Prato', 0.5, 1],
  ],
  transport: [
    ['$MUL', 'A mule', 0.5, 2], ['$BRG', 'An Arno barge', 0.5, 1], ['$CRG', 'A carriage', 0.5, 2],
  ],
};

export const links = [
  ['CAM', 'MKT'], ['BAP', 'WOL'], ['SAV', 'SMK'], ['BAP', 'SLO'], ['MKT', 'BNK'], ['WOL', 'STR'], ['ORS', 'TAV'],
  ['SIG', 'CNS'], ['SLO', 'SNV'], ['LOR', 'GHR'], ['SCR', 'DYE'], ['BRA', 'SSP'], ['SNV', 'BAP'], ['VER', 'OPR'],
  ['TAV', 'BNK'], ['CAL', 'DYE'], ['GDN', 'FIE'], ['SMK', 'CAG'], ['$MUL', 'FIE'], ['$MUL', 'VAL'], ['$MUL', 'CHI'],
  ['$MUL', 'SAV'], ['$BRG', 'SSP'], ['$BRG', 'PIS'], ['$CRG', 'POG'], ['$CRG', 'PRA'], ['$CRG', 'SIE'], ['$CRG', 'CAG'],
  ['$CRG', 'SMK'], ['$CRG', 'MKT'], ['SSA', 'GDN'], ['INN', 'SMK'], ['SSA', 'SAV'], ['INN', 'OPR'], ['STN', 'WOL'],
  ['RUC', 'MKT'], ['RUC', 'STR'], ['STN', 'BNK'], ['$MUL', 'SET'], ['SET', 'FIE'], ['CAS', 'CAG'], ['CAF', '$MUL'],
  ['CAF', 'CAS'], ['ARZ', '$MUL'], ['ARZ', 'CHI'], ['VOL', '$MUL'], ['VOL', 'SGM'], ['SGM', 'SIE'], ['SGM', '$MUL'],
  ['VIN', '$BRG'], ['VIN', 'PRA'], ['SSP', 'OLT'],
  // retune: transport lines and new links
  ['POG', 'OGN'], ['PRA', 'OGN'], ['PIS', 'OGN'], ['VIN', 'OGN'], ['SIE', 'SSP'], ['CHI', 'SSP'], ['SGM', 'SSP'],
  ['VOL', 'SSP'], ['VAL', 'SET'], ['ARZ', 'SCR'],
  // retune: transport lines and new links
  ['PMR', 'ACA'], ['MGI', 'ACA'], ['LOR', 'ACA'], ['BOT', 'OGN'], ['SCR', 'CAL'], ['PVE', 'CNS'], ['WOL', 'TAV'],
  ['CAM', 'PAL'], ['LOG', 'CNS'], ['SAV', 'GDN'], ['BAD', 'CNS'], ['SIG', 'TAV'], ['DUO', 'PAL'], ['ORS', 'CNS'],
  ['BAR', 'CNS'], ['BAP', 'PAL'], ['LOG', 'TAV'], ['BAD', 'TAV'],
  // retune: transport lines and new links
  ['CMP', 'SIE'], ['CMP', 'SGM'], ['PTW', 'PIS'], ['PTW', '$BRG'], ['PPU', 'PRA'], ['PPU', 'POG'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
