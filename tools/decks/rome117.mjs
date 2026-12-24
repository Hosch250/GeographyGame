// Rome (AD 117) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The capital at the empire's widest, the year Trajan died and Hadrian took power: Trajan's new forum and market,
// the Colosseum in its first generation, the baths and the races.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Rome117Deck',
  title: 'Rome',
  tripDays: 7,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.3 (mean 1.03, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 117,
};

export const areas = {
  fora: [
    ['FOR', 'The Forum Romanum', 0.5, 2], ['ROS', 'The Rostra', 0.5, 2], ['CUR', 'The Senate house', 0.5, 2],
    ['VES', 'The House of the Vestals', 0.5, 2], ['TRF', 'Trajan\'s Forum', 0.5, 2], ['COL', 'Trajan\'s Column', 0.5, 2],
    ['MKT', 'Trajan\'s Market', 0.5, 1, 'am'],
    ['FAU', 'Forum of Augustus', 0.5, 2],
    ['PAX', 'The Temple of Peace', 0.5, 2],
    ['BJU', 'The Basilica Julia', 0.5, 2],
    ['FCA', 'Forum of Caesar', 0.5, 2],
    ['SAT', 'The Temple of Saturn', 0.5, 2],
  ],
  palatine: [
    ['DOM', 'The Domus Augustana', 0.5, 1], ['CRC', 'The Circus Maximus races', 0.5, 1, 'pm'],
    ['HUT', 'The Hut of Romulus', 0.5, 1], ['STA', 'The palace stadium', 0.5, 1], ['SAL', 'Morning call on a patron', 0.5, 1, 'am'],
  ],
  colosseum: [
    ['AMP', 'Games in the Colosseum', 0.5, 1, 'pm'], ['LUD', 'The Ludus Magnus', 0.5, 1], ['COS', 'The Colossus of Nero', 0.5, 2],
    ['ARC', 'The Arch of Titus', 0.5, 2], ['TTB', 'The Baths of Titus', 0.5, 2],
    ['CLA', 'The Temple of Claudius', 0.5, 1],
  ],
  campus: [
    ['PAN', 'Building the new Pantheon', 0.5, 2], ['AGR', 'The Baths of Agrippa', 0.5, 1, 'pm'], ['ARA', 'The Ara Pacis', 0.5, 1],
    ['MAU', 'The Mausoleum of Augustus', 0.5, 2], ['THE', 'The Theatre of Pompey', 0.5, 2], ['DST', 'Domitian\'s stadium', 0.5, 2],
    ['ISI', 'The Temple of Isis', 0.5, 2],
    ['SAE', 'The Saepta Julia', 0.5, 2],
    ['ODD', 'Domitian\'s Odeon', 0.5, 2],
  ],
  capitol: [
    ['JUP', 'Temple of Jupiter', 0.5, 1], ['TAB', 'The Tabularium', 0.5, 2], ['TAR', 'The Tarpeian Rock', 0.5, 1],
    ['MAR', 'The Theatre of Marcellus', 0.5, 1], ['BOA', 'The cattle market', 0.5, 1, 'am'],
    ['TIS', 'The Tiber Island', 0.5, 2],
  ],
  subura: [
    ['SUB', 'The Subura', 0.5, 2], ['INS', 'A six-storey insula', 0.5, 1], ['TAV', 'A thermopolium', 0.5, 2],
    ['TRJ', 'The Baths of Trajan', 0.5, 1, 'pm'], ['ESQ', 'Gardens of Maecenas', 0.5, 2], ['CEN', 'A banquet', 0.5, 1, 'pm'],
    ['PMA', 'The Porta Maggiore arches', 0.5, 2],
  ],
  dayTrips: [
    ['OST', 'Ostia', 1, 2], ['POR', 'Trajan\'s harbour at Portus', 1, 2], ['TIB', 'Tibur and Hadrian\'s villa site', 1, 2],
    ['APP', 'The Via Appia tombs', 1, 2], ['ALB', 'The Alban Hills', 1, 2], ['PRA', 'Praeneste\'s oracle', 1, 2],
    ['AQU', 'The aqueducts on the Campagna', 1, 2], ['VEI', 'The ruins of Veii', 1, 2],
    ['TUS', 'Tusculum', 1, 2],
    ['ANT', 'Antium', 1, 2],
    ['LAU', 'The Laurentine shore', 1, 2],
    ['HOR', 'Horace\'s Sabine farm', 1, 2],
  ],
  trastevere: [
    ['JAN', 'The Janiculum', 0.5, 1],
    ['NAU', 'The Naumachia of Augustus', 0.5, 1],
    ['VAT', 'The Vatican circus', 0.5, 1],
  ],
  aventine: [
    ['EMP', 'The Emporium docks', 0.5, 1],
    ['TES', 'The mountain of broken jars', 0.5, 1],
    ['CES', 'The Pyramid of Cestius', 0.5, 1],
    ['DIA', 'The Temple of Diana on the Aventine', 0.5, 1],
  ],
  transport: [
    ['$LIT', 'A litter', 0.5, 1], ['$BRG', 'A Tiber barge', 0.5, 1], ['$CAR', 'A hired carriage, outside the walls', 0.5, 2],
  ],
};

export const links = [
  ['VES', 'SAL'], ['BJU', 'HUT'], ['PAX', 'ARC'], ['VES', 'COS'], ['ROS', 'TAB'], ['SAT', 'JUP'], ['FAU', 'TAV'],
  ['PAX', 'SUB'], ['TAB', 'SAE'], ['TIS', 'THE'], ['SAL', 'ARC'], ['STA', 'COS'], ['TTB', 'TRJ'], ['ARC', 'TAV'],
  ['BOA', 'CRC'], ['APP', 'CRC'], ['APP', 'TTB'], ['AQU', 'ESQ'], ['TIB', 'ESQ'], ['VEI', 'MAU'], ['OST', 'BOA'],
  ['$LIT', 'FOR'], ['$LIT', 'PAN'], ['$LIT', 'DOM'], ['$LIT', 'SUB'], ['$BRG', 'BOA'], ['$BRG', 'OST'], ['$BRG', 'POR'],
  ['$BRG', 'MAU'], ['$CAR', 'TIB'], ['$CAR', 'APP'], ['$CAR', 'ALB'], ['$CAR', 'PRA'], ['$CAR', 'VEI'], ['$CAR', 'AQU'],
  ['$CAR', 'ESQ'], ['NAU', 'TIS'], ['VAT', 'MAU'], ['DIA', 'BOA'], ['DIA', 'CRC'], ['$BRG', 'EMP'], ['PMA', 'AQU'],
  ['TUS', 'ALB'], ['$CAR', 'TUS'], ['$CAR', 'ANT'], ['LAU', 'OST'], ['HOR', 'TIB'],
  // retune: transport lines and new links
  ['POR', 'TES'], ['PRA', 'PMA'], ['TUS', 'PMA'], ['ANT', 'CES'], ['LAU', 'CES'], ['LAU', 'EMP'], ['HOR', 'ESQ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
