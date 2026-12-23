// Rome (AD 117) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The capital at the empire's widest, the year Trajan died and Hadrian took power: Trajan's new forum and market,
// the Colosseum in its first generation, the baths and the races.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Rome117Deck',
  title: 'Rome',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.27, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 117,
};

export const areas = {
  fora: [
    ['FOR', 'The Forum Romanum', 0.5, 4], ['ROS', 'The Rostra', 0.5, 3], ['CUR', 'The Senate house', 0.5, 4],
    ['VES', 'The House of the Vestals', 0.5, 4], ['TRF', 'Trajan\'s Forum', 0.5, 4], ['COL', 'Trajan\'s Column', 0.5, 4],
    ['MKT', 'Trajan\'s Market', 0.5, 3, 'am'],
  ],
  palatine: [
    ['DOM', 'The Domus Augustana', 0.5, 3], ['CRC', 'The Circus Maximus races', 0.5, 3, 'pm'],
    ['HUT', 'The Hut of Romulus', 0.5, 3], ['STA', 'The palace stadium', 0.5, 3], ['SAL', 'Morning call on a patron', 0.5, 4, 'am'],
  ],
  colosseum: [
    ['AMP', 'Games in the Colosseum', 0.5, 3, 'pm'], ['LUD', 'The Ludus Magnus', 0.5, 4], ['COS', 'The Colossus of Nero', 0.5, 4],
    ['ARC', 'The Arch of Titus', 0.5, 4], ['TTB', 'The Baths of Titus', 0.5, 4],
  ],
  campus: [
    ['PAN', 'Building the new Pantheon', 0.5, 3], ['AGR', 'The Baths of Agrippa', 0.5, 3, 'pm'], ['ARA', 'The Ara Pacis', 0.5, 3],
    ['MAU', 'The Mausoleum of Augustus', 0.5, 3], ['THE', 'The Theatre of Pompey', 0.5, 3], ['DST', 'Domitian\'s stadium', 0.5, 3],
  ],
  capitol: [
    ['JUP', 'Temple of Jupiter', 0.5, 3], ['TAB', 'The Tabularium', 0.5, 3], ['TAR', 'The Tarpeian Rock', 0.5, 3],
    ['MAR', 'The Theatre of Marcellus', 0.5, 3], ['BOA', 'The cattle market', 0.5, 3, 'am'],
  ],
  subura: [
    ['SUB', 'The Subura', 0.5, 3], ['INS', 'A six-storey insula', 0.5, 4], ['TAV', 'A thermopolium', 0.5, 3],
    ['TRJ', 'The Baths of Trajan', 0.5, 3, 'pm'], ['ESQ', 'Gardens of Maecenas', 0.5, 4], ['CEN', 'A banquet', 0.5, 3, 'pm'],
  ],
  dayTrips: [
    ['OST', 'Ostia', 1, 3], ['POR', 'Trajan\'s harbour at Portus', 1, 4], ['TIB', 'Tibur and Hadrian\'s villa site', 1, 3],
    ['APP', 'The Via Appia tombs', 1, 3], ['ALB', 'The Alban Hills', 1, 3], ['PRA', 'Praeneste\'s oracle', 1, 2],
    ['AQU', 'The aqueducts on the Campagna', 1, 3], ['VEI', 'The ruins of Veii', 1, 3],
  ],
  transport: [
    ['$LIT', 'A litter', 0.5, 4], ['$BRG', 'A Tiber barge', 0.5, 3], ['$CAR', 'A hired carriage, outside the walls', 0.5, 3],
  ],
};

export const links = [
  ['fora', 'palatine'], ['fora', 'colosseum'], ['fora', 'capitol'], ['fora', 'subura'], ['capitol', 'campus'],
  ['palatine', 'colosseum'], ['colosseum', 'subura'], ['BOA', 'CRC'], ['APP', 'CRC'], ['APP', 'TTB'], ['AQU', 'ESQ'],
  ['TIB', 'ESQ'], ['VEI', 'MAU'], ['OST', 'BOA'],
  ['$LIT', 'fora'], ['$LIT', 'campus'], ['$LIT', 'palatine'], ['$LIT', 'subura'], ['$BRG', 'BOA'], ['$BRG', 'OST'],
  ['$BRG', 'POR'], ['$BRG', 'MAU'], ['$CAR', 'TIB'], ['$CAR', 'APP'], ['$CAR', 'ALB'], ['$CAR', 'PRA'], ['$CAR', 'VEI'],
  ['$CAR', 'AQU'], ['$CAR', 'ESQ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
