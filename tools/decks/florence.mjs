// Florence destination deck (Grand Tour plan). City deck under Italy. Not balanced yet.
// Day trips leave from Santa Maria Novella station or the airport (FLR); buses go into Chianti and the Tuscan hill towns.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'FlorenceDeck',
  title: 'Florence',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 0.83, 0.5% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  duomo: [
    ['DUO', 'Duomo', 0.5, 3],
    ['DOM', 'Climb Brunelleschi\'s dome', 0.5, 3, 'am'],
    ['GIO', 'Giotto\'s bell tower', 0.5, 2],
    ['BAP', 'The Baptistery', 0.5, 3],
    ['OPA', 'Opera del Duomo Museum', 0.5, 2],
    ['MED', 'Medici Chapels', 0.5, 2],
    ['SLO', 'San Lorenzo', 0.5, 2],
    ['MKT', 'Mercato Centrale', 0.5, 3],
  ],
  piazzaDellaSignoria: [
    ['UFF', 'Uffizi Gallery', 0.5, 3],
    ['VEC', 'Palazzo Vecchio', 0.5, 3],
    ['ARN', 'Arnolfo Tower', 0.5, 3],
    ['LOG', 'Loggia dei Lanzi', 0.5, 3],
    ['BAR', 'Bargello', 0.5, 3],
    ['ORS', 'Orsanmichele', 0.5, 3],
    ['GAL', 'Galileo Museum', 0.5, 3],
    ['DAN', 'Dante\'s House', 0.5, 3],
  ],
  sanMarco: [
    ['ACC', 'Accademia and Michelangelo\'s David', 0.5, 2],
    ['SMA', 'San Marco Convent', 0.5, 2],
    ['ANN', 'Piazza Santissima Annunziata', 0.5, 2],
    ['INN', 'Museo degli Innocenti', 0.5, 2],
  ],
  santaCroce: [
    ['SCR', 'Santa Croce', 0.5, 2],
    ['LEA', 'Leather school', 0.5, 2],
    ['SAN', 'Sant\'Ambrogio market', 0.5, 2, 'am'],
    ['BIS', 'Bistecca alla fiorentina dinner', 0.5, 3, 'pm'],
    ['GEL', 'Gelato tasting', 0.5, 2],
  ],
  oltrarno: [
    ['PVE', 'Ponte Vecchio', 0.5, 3],
    ['PIT', 'Palazzo Pitti', 0.5, 3],
    ['BOB', 'Boboli Gardens', 0.5, 3],
    ['BDG', 'Bardini Garden', 0.5, 3],
    ['SSP', 'Santo Spirito square', 0.5, 2, 'pm'],
    ['CAR', 'Brancacci Chapel', 0.5, 3],
    ['ART', 'Oltrarno artisan workshops', 0.5, 3],
    ['MIC', 'Piazzale Michelangelo at sunset', 0.5, 2, 'pm'],
    ['SMM', 'San Miniato al Monte', 0.5, 3],
    ['BEL', 'Forte di Belvedere', 0.5, 3],
  ],
  santaMariaNovella: [
    ['SMN', 'Santa Maria Novella', 0.5, 3],
    ['FAR', 'Officina Profumo-Farmaceutica', 0.5, 2],
    ['TOR', 'Via de\' Tornabuoni shopping', 0.5, 2],
    ['STR', 'Palazzo Strozzi', 0.5, 2],
    ['CAS', 'Cascine Park', 0.5, 3],
    ['COO', 'Tuscan cooking class', 0.5, 2],
  ],
  hills: [
    ['FIE', 'Fiesole', 0.5, 2],
    ['SET', 'Settignano', 0.5, 2],
    ['CER', 'Certosa di Firenze', 0.5, 2],
  ],
  dayTrips: [
    ['PIS', 'Pisa', 1, 3],
    ['SIE', 'Siena', 1, 3],
    ['SGI', 'San Gimignano', 1, 3],
    ['CHI', 'Chianti wine tour', 1, 3],
    ['LUC', 'Lucca by bike', 1, 3],
    ['VOL', 'Volterra', 1, 3],
    ['CIN', 'Cinque Terre', 1, 2],
    ['VDO', 'Val d\'Orcia', 1, 3],
    ['MPU', 'Montepulciano', 1, 3],
    ['FLR', 'Florence Airport', 0.5, 3],
  ],
  transport: [
    ['$TRM', 'Tram', 0.5, 2],
    ['$REG', 'Regional train from Santa Maria Novella', 0.5, 2],
    ['$FRE', 'Frecciarossa', 0.5, 2],
    ['$VES', 'Vespa', 0.5, 2],
  ],
};

export const links = [
  // the Duomo and the Signoria
  ['DUO', 'DOM'], ['DUO', 'GIO'], ['DUO', 'BAP'], ['DUO', 'OPA'], ['BAP', 'SLO'], ['SLO', 'MED'], ['SLO', 'MKT'],
  ['DUO', 'ORS'], ['ORS', 'VEC'], ['VEC', 'UFF'], ['VEC', 'ARN'], ['VEC', 'LOG'], ['UFF', 'GAL'], ['BAR', 'DAN'],
  ['DAN', 'DUO'], ['BAR', 'VEC'],
  // San Marco and Santa Croce
  ['ACC', 'SMA'], ['ACC', 'ANN'], ['ANN', 'INN'], ['ACC', 'DUO'], ['SCR', 'LEA'], ['SCR', 'SAN'], ['SAN', 'BIS'],
  ['GEL', 'SCR'], ['SCR', 'BAR'],
  // the Oltrarno
  ['PVE', 'UFF'], ['PVE', 'PIT'], ['PIT', 'BOB'], ['BOB', 'BEL'], ['BEL', 'BDG'], ['BDG', 'SMM'], ['SMM', 'MIC'],
  ['PIT', 'SSP'], ['SSP', 'CAR'], ['ART', 'SSP'], ['MIC', 'SCR'],
  // Santa Maria Novella
  ['SMN', 'FAR'], ['SMN', 'TOR'], ['TOR', 'STR'], ['STR', 'ORS'], ['CAS', 'SMN'], ['COO', 'MKT'], ['SMN', 'MKT'],
  ['TOR', 'PVE'],
  // the hills and day trips
  ['FIE', 'SET'], ['SET', 'SAN'], ['CER', 'SSP'], ['FLR', 'SMN'], ['FLR', 'PIS'], ['PIS', 'LUC'], ['LUC', 'CIN'],
  ['SIE', 'SGI'], ['SGI', 'VOL'], ['SIE', 'CHI'], ['CHI', 'CER'], ['SIE', 'VDO'], ['VDO', 'MPU'],
  // transport
  ['$TRM', 'SMN'], ['$TRM', 'FLR'], ['$TRM', 'CAS'], ['$REG', 'SMN'], ['$REG', 'PIS'], ['$REG', 'LUC'],
  ['$REG', 'SIE'], ['$REG', 'CIN'], ['$FRE', 'SMN'], ['$FRE', 'CIN'], ['$VES', 'MIC'], ['$VES', 'CHI'],
  ['$VES', 'FIE'], ['$VES', 'SGI'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
