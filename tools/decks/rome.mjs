// Rome destination deck. The Frecciarossa from Termini is transport to Florence and Naples; regional trains from
// Termini and Piramide reach Orvieto, Assisi, Sperlonga and Ostia.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'RomeDeck',
  title: 'Rome',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.72, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  vatican: [
    ['STP', "St Peter's Basilica", 0.5, 2],
    ['VMU', 'Vatican Museums & Sistine Chapel', 0.5, 2],
    ['CAS', "Castel Sant'Angelo", 0.5, 3],
    ['PAP', 'Papal audience (Wednesday)', 0.5, 2, 'am'],
  ],
  centro: [
    ['PAN', 'Pantheon', 0.5, 2],
    ['NAV', 'Piazza Navona', 0.5, 2],
    ['CDF', "Campo de' Fiori market", 0.5, 2, 'am'],
    ['TRE', 'Trevi Fountain', 0.5, 3],
  ],
  tridente: [
    ['SPA', 'Spanish Steps', 0.5, 2],
    ['POP', 'Piazza del Popolo', 0.5, 2],
  ],
  borghese: [
    ['BOR', 'Borghese Gallery', 0.5, 2],
    ['PIN', 'Pincio terrace at sunset', 0.5, 2, 'pm'],
  ],
  ancient: [
    ['COL', 'Colosseum', 0.5, 3],
    ['FOR', 'Roman Forum & Palatine Hill', 0.5, 2],
    ['CAP', 'Capitoline Museums', 0.5, 3],
    ['VIT', 'Vittoriano', 0.5, 3],
  ],
  monti: [
    ['MON', 'Monti', 0.5, 3],
    ['SMM', 'Santa Maria Maggiore', 0.5, 3],
    ['SPV', "San Pietro in Vincoli (Michelangelo's Moses)", 0.5, 2],
  ],
  celio: [
    ['SCL', 'San Clemente underground basilica', 0.5, 2],
    ['LAT', 'San Giovanni in Laterano', 0.5, 2],
  ],
  aventine: [
    ['KEY', 'Aventine keyhole & Orange Garden', 0.5, 2],
    ['TES', 'Testaccio market', 0.5, 3],
    ['CIR', 'Circus Maximus', 0.5, 2],
  ],
  trastevere: [
    ['TRA', 'Trastevere dinner', 0.5, 2, 'pm'],
    ['SMT', 'Santa Maria in Trastevere', 0.5, 2],
    ['GIA', 'Gianicolo Hill', 0.5, 2],
  ],
  appia: [
    ['APP', 'Appian Way by bike', 0.5, 2],
    ['CAT', 'Catacombs of San Callisto', 0.5, 2],
    ['CAR', 'Baths of Caracalla', 0.5, 3],
  ],
  airport: [['FCO', 'Fiumicino Airport', 0.5, 2]],
  ostia: [['OST', 'Ostia Antica', 0.5, 2]],
  cerveteri: [['CER', 'Cerveteri Etruscan tombs', 0.5, 2]],
  tivoli: [['TIV', "Tivoli (Villa d'Este & Hadrian's Villa)", 1, 2]],
  castelli: [['CGA', 'Castel Gandolfo & the Castelli Romani wine towns', 1, 2]],
  orvieto: [
    ['ORV', 'Orvieto', 1, 2],
    ['CIV', 'Civita di Bagnoregio', 1, 2],
  ],
  assisi: [['ASS', 'Assisi', 1, 2]],
  tuscany: [
    ['FLO', 'Florence', 1, 2],
    ['SIE', 'Siena', 1, 2],
  ],
  campania: [
    ['NAP', 'Naples & pizza', 1, 2],
    ['POM', 'Pompeii', 1, 2],
    ['AMA', 'Amalfi Coast', 1, 2],
  ],
  sperlonga: [['SPE', 'Sperlonga beach', 1, 2]],
  transport: [['$FR', 'Frecciarossa high-speed train', 0.5, 2]],
};

export const links = [
  // the centre
  ['CAS', 'NAV'], ['GIA', 'STP'], ['TRE', 'SPA'], ['PIN', 'POP'], ['BOR', 'SPA'], ['VIT', 'TRE'], ['VIT', 'PAN'],
  ['COL', 'MON'], ['FOR', 'MON'], ['SCL', 'COL'], ['CIR', 'FOR'], ['CDF', 'SMT'], ['TES', 'TRA'], ['CAR', 'CIR'],
  ['LAT', 'APP'],
  // the edge of the city
  ['FCO', 'TRA'], ['FCO', 'OST'], ['FCO', 'CER'], ['OST', 'TES'], ['TIV', 'SMM'], ['CGA', 'LAT'],
  // day trips by train
  ['$FR', 'SMM'], ['$FR', 'MON'], ['$FR', 'FLO'], ['$FR', 'NAP'],
  ['ORV', 'SMM'], ['ASS', 'ORV'], ['ASS', 'SMM'], ['SPE', 'NAP'], ['SPE', 'SMM'], ['CGA', 'APP'], ['TIV', 'MON'],
  // coach tours and trains from Termini and the Colosseum
  ['FLO', 'SMM'], ['POM', 'SMM'], ['NAP', 'MON'], ['AMA', 'COL'], ['TIV', 'LAT'], ['ORV', 'MON'], ['ASS', 'MON'],
  ['SIE', 'MON'], ['CIV', 'COL'], ['CER', 'STP'],
  // the historic centre is all walkable between neighbouring districts
  ['CAS', 'centro'], ['TRE', 'tridente'], ['borghese', 'tridente'], ['VIT', 'centro'], ['PAN', 'CAP'], ['ancient', 'monti'],
  ['COL', 'celio'], ['CIR', 'ancient'], ['trastevere', 'CDF'], ['TES', 'trastevere'], ['CAR', 'aventine'], ['appia', 'LAT'],
  ['GIA', 'vatican'], ['MON', 'TRE'],
  // coach tours leave from both Termini and the Colosseum
  ['CIV', 'MON'], ['FLO', 'MON'], ['SIE', 'SMM'], ['NAP', 'SMM'], ['POM', 'COL'], ['AMA', 'SMM'], ['SPE', 'MON'],
  // Italo trains from Ostiense (Testaccio), the Viterbo line from San Pietro, coach pickups by the Vatican
  ['NAP', 'TES'], ['FLO', 'TES'], ['POM', 'TES'], ['SPE', 'TES'], ['CIV', 'STP'], ['AMA', 'STP'], ['FLO', 'CAS'],
  ['SIE', 'CAS'], ['CGA', 'CAR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
