// Rome destination deck. The Frecciarossa from Termini is transport to Florence and Naples; regional trains from
// Termini and Piramide reach Orvieto, Assisi, Sperlonga and Ostia.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'RomeDeck',
  title: 'Rome',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 0.97, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  vatican: [
    ['STP', "St Peter's Basilica", 0.5, 1],
    ['VMU', 'Vatican Museums & Sistine Chapel', 0.5, 1],
    ['CAS', "Castel Sant'Angelo", 0.5, 2],
    ['PAP', 'Papal audience (Wednesday)', 0.5, 1, 'am'],
    ['VGA', 'Vatican Gardens', 0.5, 1],
    ['DOM', 'St Peter\'s dome climb', 0.5, 1],
    ['BPL', 'Lunch in Borgo Pio', 0.5, 1],
    ['PRA', 'Via Cola di Rienzo', 0.5, 1],
  ],
  centro: [
    ['PAN', 'Pantheon', 0.5, 1],
    ['NAV', 'Piazza Navona', 0.5, 1],
    ['CDF', "Campo de' Fiori market", 0.5, 1, 'am'],
    ['TRE', 'Trevi Fountain', 0.5, 1],
    ['SIV', 'Sant\'Ivo alla Sapienza', 0.5, 1],
    ['ARG', 'Largo Argentina cat sanctuary', 0.5, 1],
    ['DOR', 'Galleria Doria Pamphilj', 0.5, 1],
    ['GHE', 'Jewish Ghetto', 0.5, 1],
    ['IGN', 'Sant\'Ignazio ceiling', 0.5, 1],
    ['GIO', 'Gelato at Giolitti', 0.5, 1],
  ],
  tridente: [
    ['SPA', 'Spanish Steps', 0.5, 1],
    ['POP', 'Piazza del Popolo', 0.5, 1],
    ['MAR', 'Via Margutta', 0.5, 1],
    ['ARA', 'Ara Pacis', 0.5, 1],
    ['KSH', 'Keats-Shelley House', 0.5, 1],
  ],
  borghese: [
    ['BOR', 'Borghese Gallery', 0.5, 1],
    ['PIN', 'Pincio terrace at sunset', 0.5, 1, 'pm'],
    ['VGI', 'Villa Giulia Etruscan museum', 0.5, 1],
    ['BIO', 'Bioparco', 0.5, 1],
  ],
  ancient: [
    ['COL', 'Colosseum', 0.5, 2],
    ['FOR', 'Roman Forum & Palatine Hill', 0.5, 1],
    ['CAP', 'Capitoline Museums', 0.5, 1],
    ['VIT', 'Vittoriano', 0.5, 2],
    ['TRM', 'Trajan\'s Markets', 0.5, 1],
    ['DAU', 'Domus Aurea', 0.5, 1],
  ],
  monti: [
    ['MON', 'Monti', 0.5, 2],
    ['SMM', 'Santa Maria Maggiore', 0.5, 2],
    ['SPV', "San Pietro in Vincoli (Michelangelo's Moses)", 0.5, 2],
    ['PMA', 'Palazzo Massimo', 0.5, 2],
    ['QUI', 'Quirinal Palace', 0.5, 2],
  ],
  celio: [
    ['SCL', 'San Clemente underground basilica', 0.5, 1],
    ['LAT', 'San Giovanni in Laterano', 0.5, 1],
    ['SQC', 'Santi Quattro Coronati', 0.5, 1],
    ['SCS', 'Scala Santa', 0.5, 1],
  ],
  aventine: [
    ['KEY', 'Aventine keyhole & Orange Garden', 0.5, 1],
    ['TES', 'Testaccio market', 0.5, 2],
    ['CIR', 'Circus Maximus', 0.5, 1],
    ['ORA', 'Orange Garden', 0.5, 1],
    ['PCE', 'Protestant Cemetery', 0.5, 1],
    ['MMT', 'Centrale Montemartini', 0.5, 1],
  ],
  trastevere: [
    ['TRA', 'Trastevere dinner', 0.5, 1, 'pm'],
    ['SMT', 'Santa Maria in Trastevere', 0.5, 1],
    ['GIA', 'Gianicolo Hill', 0.5, 1],
    ['FAR', 'Villa Farnesina', 0.5, 1],
    ['OBO', 'Botanical Garden', 0.5, 1],
    ['PPO', 'Porta Portese flea market', 0.5, 1],
  ],
  appia: [
    ['APP', 'Appian Way by bike', 0.5, 1],
    ['CAT', 'Catacombs of San Callisto', 0.5, 1],
    ['CAR', 'Baths of Caracalla', 0.5, 1],
    ['AQP', 'Parco degli Acquedotti', 0.5, 1],
  ],
  airport: [['FCO', 'Fiumicino Airport', 0.5, 1]],
  ostia: [['OST', 'Ostia Antica', 0.5, 1]],
  cerveteri: [['CER', 'Cerveteri Etruscan tombs', 0.5, 1]],
  tivoli: [['TIV', "Tivoli (Villa d'Este & Hadrian's Villa)", 1, 1]],
  castelli: [['CGA', 'Castel Gandolfo & the Castelli Romani wine towns', 1, 1]],
  orvieto: [
    ['ORV', 'Orvieto', 1, 1],
    ['CIV', 'Civita di Bagnoregio', 1, 1],
  ],
  assisi: [['ASS', 'Assisi', 1, 1]],
  tuscany: [
    ['FLO', 'Florence', 1, 1],
    ['SIE', 'Siena', 1, 1],
  ],
  campania: [
    ['NAP', 'Naples & pizza', 1, 1],
    ['POM', 'Pompeii', 1, 1],
    ['AMA', 'Amalfi Coast', 1, 1],
  ],
  sperlonga: [['SPE', 'Sperlonga beach', 1, 1]],
  transport: [
    ['$MA', 'Metro A', 0.5, 2],
    ['$MB', 'Metro B', 0.5, 1],
    ['$T8', 'Tram 8', 0.5, 1],
    ['$B64', 'Bus 64', 0.5, 2],
    ['$118', 'Bus 118', 0.5, 1],
    ['$LID', 'Roma–Lido train', 0.5, 1],
    ['$LEX', 'Leonardo Express', 0.5, 1],
    ['$FL5', 'Train to Cerveteri', 0.5, 1],
    ['$COT', 'Cotral bus to Tivoli', 0.5, 1],
    ['$CGA', 'Train to Castel Gandolfo', 0.5, 1],
    ['$ORV', 'Train to Orvieto', 0.5, 1],
    ['$ASS', 'Train to Assisi', 0.5, 1],
    ['$FRF', 'Frecciarossa to Florence', 0.5, 1],
    ['$FRN', 'Frecciarossa to Naples', 0.5, 1],
    ['$SPE', 'Train to Sperlonga', 0.5, 1],
  ],
};

export const links = [
  // the centre
  ['CAS', 'NAV'], ['GIA', 'STP'], ['TRE', 'SPA'], ['PIN', 'POP'], ['BOR', 'SPA'], ['VIT', 'TRE'], ['VIT', 'PAN'],
  ['COL', 'MON'], ['FOR', 'MON'], ['SCL', 'COL'], ['CIR', 'FOR'], ['CDF', 'SMT'], ['TES', 'TRA'], ['CAR', 'CIR'],
  ['LAT', 'APP'],
  // the edge of the city
  ['FCO', 'TRA'], ['FCO', 'OST'], ['FCO', 'CER'], ['OST', 'TES'], ['TIV', 'SMM'], ['CGA', 'LAT'],
  // day trips by train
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
  // retune: transport lines and new links
  ['$MA', 'vatican'], ['$MA', 'tridente'], ['$MA', 'monti'], ['$MA', 'celio'], ['$MB', 'monti'], ['$MB', 'ancient'], ['$MB', 'aventine'],
  ['$T8', 'centro'], ['$T8', 'trastevere'], ['$B64', 'monti'], ['$B64', 'centro'], ['$B64', 'vatican'], ['$118', 'ancient'], ['$118', 'appia'],
  ['$LID', 'aventine'], ['$LID', 'OST'], ['$LEX', 'FCO'], ['$LEX', 'monti'], ['$FL5', 'trastevere'], ['$FL5', 'CER'], ['$COT', 'monti'],
  ['$COT', 'TIV'], ['$CGA', 'monti'], ['$CGA', 'CGA'], ['$ORV', 'monti'], ['$ORV', 'orvieto'], ['$ASS', 'monti'], ['$ASS', 'ASS'],
  ['$FRF', 'monti'], ['$FRF', 'tuscany'], ['$FRN', 'monti'], ['$FRN', 'campania'], ['$SPE', 'monti'], ['$SPE', 'SPE'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
