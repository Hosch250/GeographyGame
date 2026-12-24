// Florence destination deck (Grand Tour plan). City deck under Italy. Not balanced yet.
// Day trips leave from Santa Maria Novella station or the airport (FLR); buses go into Chianti and the Tuscan hill towns.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'FlorenceDeck',
  title: 'Florence',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.4 (mean 1.05, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  duomo: [
    ['DUO', 'Duomo', 0.5, 2],
    ['DOM', 'Climb Brunelleschi\'s dome', 0.5, 1, 'am'],
    ['GIO', 'Giotto\'s bell tower', 0.5, 1],
    ['BAP', 'The Baptistery', 0.5, 1],
    ['OPA', 'Opera del Duomo Museum', 0.5, 1],
    ['MED', 'Medici Chapels', 0.5, 1],
    ['SLO', 'San Lorenzo', 0.5, 1],
    ['MKT', 'Mercato Centrale', 0.5, 2],
    ['PMR', 'Palazzo Medici Riccardi', 0.5, 1],
    ['SLM', 'San Lorenzo leather market', 0.5, 1],
  ],
  piazzaDellaSignoria: [
    ['UFF', 'Uffizi Gallery', 0.5, 2],
    ['VEC', 'Palazzo Vecchio', 0.5, 1],
    ['ARN', 'Arnolfo Tower', 0.5, 2],
    ['LOG', 'Loggia dei Lanzi', 0.5, 1],
    ['BAR', 'Bargello', 0.5, 2],
    ['ORS', 'Orsanmichele', 0.5, 2],
    ['GAL', 'Galileo Museum', 0.5, 2],
    ['DAN', 'Dante\'s House', 0.5, 2],
    ['REP', 'Piazza della Repubblica', 0.5, 1],
    ['POR', 'Mercato del Porcellino', 0.5, 1],
  ],
  sanMarco: [
    ['ACC', 'Accademia and Michelangelo\'s David', 0.5, 1],
    ['SMA', 'San Marco Convent', 0.5, 1],
    ['ANN', 'Piazza Santissima Annunziata', 0.5, 1],
    ['INN', 'Museo degli Innocenti', 0.5, 1],
    ['OPD', 'Opificio delle Pietre Dure', 0.5, 1],
  ],
  santaCroce: [
    ['SCR', 'Santa Croce', 0.5, 1],
    ['LEA', 'Leather school', 0.5, 1],
    ['SAN', 'Sant\'Ambrogio market', 0.5, 1, 'am'],
    ['BIS', 'Bistecca alla fiorentina dinner', 0.5, 1, 'pm'],
    ['GEL', 'Gelato tasting', 0.5, 1],
    ['CBU', 'Casa Buonarroti', 0.5, 1],
    ['SYN', 'Great Synagogue of Florence', 0.5, 1],
    ['LAM', 'Lampredotto stand', 0.5, 1],
  ],
  oltrarno: [
    ['PVE', 'Ponte Vecchio', 0.5, 2],
    ['PIT', 'Palazzo Pitti', 0.5, 2],
    ['BOB', 'Boboli Gardens', 0.5, 2],
    ['BDG', 'Bardini Garden', 0.5, 2],
    ['SSP', 'Santo Spirito square', 0.5, 1, 'pm'],
    ['CAR', 'Brancacci Chapel', 0.5, 2],
    ['ART', 'Oltrarno artisan workshops', 0.5, 2],
    ['MIC', 'Piazzale Michelangelo at sunset', 0.5, 1, 'pm'],
    ['SMM', 'San Miniato al Monte', 0.5, 2],
    ['BEL', 'Forte di Belvedere', 0.5, 2],
    ['SPE', 'La Specola', 0.5, 2],
    ['SNI', 'Via San Niccolò wine bars', 0.5, 2],
    ['ROS', 'Rose garden', 0.5, 2],
  ],
  santaMariaNovella: [
    ['SMN', 'Santa Maria Novella', 0.5, 2],
    ['FAR', 'Officina Profumo-Farmaceutica', 0.5, 2],
    ['TOR', 'Via de\' Tornabuoni shopping', 0.5, 2],
    ['STR', 'Palazzo Strozzi', 0.5, 2],
    ['CAS', 'Cascine Park', 0.5, 2],
    ['COO', 'Tuscan cooking class', 0.5, 2],
    ['OGN', 'Ognissanti church', 0.5, 2],
    ['NOV', 'Museo Novecento', 0.5, 2],
  ],
  hills: [
    ['FIE', 'Fiesole', 0.5, 1],
    ['SET', 'Settignano', 0.5, 1],
    ['CER', 'Certosa di Firenze', 0.5, 1],
  ],
  dayTrips: [
    ['PIS', 'Pisa', 1, 1],
    ['SIE', 'Siena', 1, 1],
    ['SGI', 'San Gimignano', 1, 1],
    ['CHI', 'Chianti wine tour', 1, 1],
    ['LUC', 'Lucca by bike', 1, 1],
    ['VOL', 'Volterra', 1, 1],
    ['CIN', 'Cinque Terre', 1, 1],
    ['VDO', 'Val d\'Orcia', 1, 1],
    ['MPU', 'Montepulciano', 1, 1],
    ['FLR', 'Florence Airport', 0.5, 1],
  ],
  siena: [
    ['CMP', 'Piazza del Campo', 0.5, 1],
  ],
  valdelsa: [
    ['PGB', 'Poggibonsi bus station', 0.5, 1],
    ['PCI', 'Piazza della Cisterna gelato', 0.5, 1],
    ['ALB', 'Volterra alabaster workshop', 0.5, 1],
  ],
  liguria: [
    ['SPZ', 'La Spezia station', 0.5, 1],
  ],
  orcia: [
    ['PNZ', 'Pienza', 0.5, 1],
  ],
  transport: [
    ['$T1', 'Tram T1', 0.5, 1],
    ['$T2', 'Tram T2', 0.5, 2],
    ['$B7', 'Bus 7 to Fiesole', 0.5, 1],
    ['$B10', 'Bus 10 to Settignano', 0.5, 1],
    ['$B12', 'Bus 12 to Piazzale Michelangelo', 0.5, 2],
    ['$B37', 'Bus 37 to the Certosa', 0.5, 2],
    ['$BIK', 'Bike along the Arno', 0.5, 2],
    ['$RPL', 'Train to Pisa and Lucca', 0.5, 2],
    ['$RSP', 'Train to La Spezia', 0.5, 2],
    ['$BSI', 'Bus to Siena and San Gimignano', 0.5, 2],
    ['$CHI', 'Bus into the Chianti', 0.5, 2],
    ['$SBS', 'Bus to the Val d\'Orcia', 0.5, 1],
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
  // retune: transport lines and new links
  ['$T1', 'santaMariaNovella'], ['$T1', 'CAS'], ['$T2', 'FLR'], ['$T2', 'santaMariaNovella'], ['$B7', 'sanMarco'], ['$B7', 'FIE'], ['$B10', 'sanMarco'],
  ['$B10', 'SET'], ['$B12', 'santaMariaNovella'], ['$B12', 'MIC'], ['$B12', 'SMM'], ['$B12', 'ROS'], ['$B37', 'santaMariaNovella'], ['$B37', 'CER'],
  ['$BIK', 'santaMariaNovella'], ['$BIK', 'oltrarno'], ['$BIK', 'santaCroce'], ['$RPL', 'santaMariaNovella'], ['$RPL', 'PIS'], ['$RPL', 'LUC'], ['$RSP', 'santaMariaNovella'],
  ['$RSP', 'PIS'], ['$RSP', 'CIN'], ['$BSI', 'santaMariaNovella'], ['$BSI', 'SIE'], ['$BSI', 'SGI'], ['$BSI', 'VOL'], ['$CHI', 'santaMariaNovella'],
  ['$CHI', 'CHI'], 
  // retune: transport lines and new links
  ['$SBS', 'SMN'], ['$SBS', 'VDO'], ['$SBS', 'MPU'],
  // retune: transport lines and new links
  ['CMP', 'SIE'], ['$BSI', 'CMP'], ['PGB', 'SGI'], ['PGB', 'VOL'], ['PCI', 'SGI'], ['ALB', 'VOL'], ['$BSI', 'PGB'],
  ['SPZ', 'CIN'], ['$RSP', 'SPZ'], ['PNZ', 'VDO'], ['PNZ', 'MPU'], ['$SBS', 'PNZ'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['PIS', 'SIE'], ['PIS', 'SGI'], ['PIS', 'VOL'], ['PIS', 'CHI'], ['PIS', 'VDO'], ['PIS', 'MPU'], ['LUC', 'SIE'], ['LUC', 'SGI'],
  ['LUC', 'VOL'], ['LUC', 'CHI'], ['LUC', 'VDO'], ['LUC', 'MPU'], ['CIN', 'SIE'], ['CIN', 'SGI'], ['CIN', 'VOL'], ['CIN', 'CHI'],
  ['CIN', 'VDO'], ['CIN', 'MPU'], ['CHI', 'VDO'], ['CHI', 'MPU'], ['FLR', 'SIE'], ['FLR', 'SGI'], ['FLR', 'VOL'], ['FLR', 'CHI'],
  ['FLR', 'VDO'], ['FLR', 'MPU'], ['FLR', 'CIN'], ['CER', 'FIE'], ['CER', 'SET'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
