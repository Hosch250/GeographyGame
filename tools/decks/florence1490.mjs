// Florence (1490) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Lorenzo de' Medici's last years: Brunelleschi's dome finished, Botticelli and the young Michelangelo at work, the
// banks and the wool guilds, and Savonarola starting to preach.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Florence1490Deck',
  title: 'Florence',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.29, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1490,
};

export const areas = {
  duomo: [
    ['DUO', 'Brunelleschi\'s dome', 0.5, 2], ['BAP', 'The Baptistery doors', 0.5, 3], ['CAM', 'Giotto\'s bell tower', 0.5, 3],
    ['OPR', 'The cathedral workshop', 0.5, 3], ['SAV', 'Savonarola preaching', 0.5, 2, 'am'],
  ],
  signoria: [
    ['PVE', 'The Palazzo Vecchio', 0.5, 3], ['LOG', 'The Loggia dei Lanzi', 0.5, 3], ['SIG', 'The Piazza della Signoria', 0.5, 3],
    ['ORS', 'Orsanmichele', 0.5, 3], ['MKT', 'The Mercato Vecchio', 0.5, 2, 'am'], ['WOL', 'The wool guild hall', 0.5, 2],
  ],
  medici: [
    ['PMR', 'The Medici palace', 0.5, 2], ['LOR', 'Lorenzo\'s court', 0.5, 2, 'pm'], ['MGI', 'The Magi chapel', 0.5, 2],
    ['SLO', 'San Lorenzo', 0.5, 2], ['GDN', 'The sculpture garden at San Marco', 0.5, 2], ['SMK', 'Fra Angelico\'s cells at San Marco', 0.5, 2],
  ],
  workshops: [
    ['VER', 'Verrocchio\'s workshop', 0.5, 3], ['BOT', 'Botticelli\'s studio', 0.5, 3], ['GHR', 'Ghirlandaio\'s frescoes', 0.5, 3],
    ['BRA', 'Brancacci Chapel', 0.5, 2], ['SNV', 'Santa Maria Novella', 0.5, 3], ['SCR', 'Santa Croce', 0.5, 3],
  ],
  arno: [
    ['PVC', 'The Ponte Vecchio butchers', 0.5, 3], ['BNK', 'A Medici bank counter', 0.5, 2, 'am'], ['STR', 'The Strozzi palace going up', 0.5, 3],
    ['OLT', 'The Oltrarno', 0.5, 3], ['PIT', 'The Pitti palace', 0.5, 3], ['DYE', 'The dyers by the river', 0.5, 3],
  ],
  feasts: [
    ['CAL', 'Calcio in Piazza Santa Croce', 0.5, 2, 'pm'], ['PAL', 'The palio of San Giovanni', 0.5, 4, 'pm'],
    ['CNS', 'Carnival songs', 0.5, 2, 'pm'], ['ACA', 'The Platonic Academy', 0.5, 2], ['TAV', 'A wine shop', 0.5, 2, 'pm'],
  ],
  dayTrips: [
    ['FIE', 'Fiesole', 1, 2], ['CAG', 'Careggi villa', 1, 2], ['POG', 'Poggio a Caiano', 1, 2], ['PRA', 'Prato', 1, 2],
    ['SIE', 'Siena', 1, 2], ['PIS', 'Pisa', 1, 2], ['VAL', 'Vallombrosa', 1, 2], ['CHI', 'The Chianti hills', 1, 2],
  ],
  transport: [
    ['$MUL', 'A mule', 0.5, 2], ['$BRG', 'An Arno barge', 0.5, 2], ['$CRG', 'A carriage', 0.5, 2],
  ],
};

export const links = [
  ['duomo', 'signoria'], ['duomo', 'medici'], ['signoria', 'arno'], ['signoria', 'feasts'], ['medici', 'workshops'],
  ['workshops', 'arno'], ['workshops', 'duomo'], ['feasts', 'arno'], ['GDN', 'FIE'], ['SMK', 'CAG'],
  ['$MUL', 'FIE'], ['$MUL', 'VAL'], ['$MUL', 'CHI'], ['$MUL', 'duomo'], ['$BRG', 'arno'], ['$BRG', 'PIS'], ['$CRG', 'POG'],
  ['$CRG', 'PRA'], ['$CRG', 'SIE'], ['$CRG', 'CAG'], ['$CRG', 'medici'], ['$CRG', 'signoria'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
