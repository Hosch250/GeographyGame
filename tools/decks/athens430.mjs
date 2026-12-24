// Athens (430 BC) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Periclean Athens in the second summer of the Peloponnesian War: the Parthenon just finished, the Assembly on the
// Pnyx, Socrates in the Agora, and the plague about to strike the crowded city.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Athens430BCDeck',
  title: 'Athens',
  tripDays: 7,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.98, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: -430,
};

export const areas = {
  acropolis: [
    ['PAR', 'The Parthenon', 0.5, 2], ['ATH', 'Athena Parthenos by Phidias', 0.5, 2], ['PRO', 'The Propylaea', 0.5, 2],
    ['NIK', 'Temple of Athena Nike', 0.5, 2], ['ERE', 'Site of the Erechtheion', 0.5, 2], ['PRM', 'Athena Promachos', 0.5, 2],
    ['BRA', 'Sanctuary of Brauronian Artemis', 0.5, 2],
  ],
  agora: [
    ['AGO', 'The Agora market', 0.5, 1, 'am'], ['STO', 'The Painted Stoa', 0.5, 2], ['SOC', 'Arguing with Socrates', 0.5, 2],
    ['HEP', 'Temple of Hephaestus', 0.5, 2], ['THO', 'The Tholos', 0.5, 2], ['BOU', 'The Bouleuterion', 0.5, 2],
    ['MNT', 'The mint', 0.5, 2],
    ['ZEL', 'Stoa of Zeus Eleutherios', 0.5, 2],
    ['TWG', 'Altar of the Twelve Gods', 0.5, 2],
    ['RST', 'The Royal Stoa', 0.5, 2],
    ['ENN', 'The Southeast fountain house', 0.5, 2],
  ],
  pnyx: [
    ['PNX', 'The Assembly on the Pnyx', 0.5, 1, 'am'], ['PER', 'Pericles\' funeral oration', 0.5, 1],
    ['ARE', 'The Areopagus', 0.5, 2], ['NYM', 'Hill of the Nymphs', 0.5, 1], ['OST', 'Voting with ostraka', 0.5, 2],
    ['MUS', 'The Hill of the Muses', 0.5, 1],
  ],
  southSlope: [
    ['DIO', 'Theatre of Dionysus', 0.5, 1, 'pm'], ['SOP', 'A tragedy by Sophocles', 0.5, 1, 'pm'],
    ['ODE', 'The Odeon of Pericles', 0.5, 1], ['ASK', 'The healing shrine', 0.5, 2], ['DST', 'Sanctuary of Dionysus', 0.5, 1],
  ],
  kerameikos: [
    ['KER', 'The potters\' quarter', 0.5, 1], ['DIP', 'The Dipylon gate', 0.5, 2], ['CEM', 'The state cemetery', 0.5, 1],
    ['SYM', 'A symposium', 0.5, 1, 'pm'], ['PAN', 'Start of the Panathenaic Way', 0.5, 1],
    ['SAG', 'The Sacred Gate', 0.5, 1],
  ],
  gymnasia: [
    ['ACA', 'The Academy\'s olive groves', 0.5, 2], ['LYK', 'The Lyceum', 0.5, 2], ['KYN', 'Kynosarges gymnasium', 0.5, 1],
    ['ILI', 'Bathing in the Ilissos', 0.5, 2], ['OLY', 'Unfinished Olympieion', 0.5, 2],
    ['KOL', 'Kolonos Hippios', 0.5, 2],
    ['KAL', 'The Kallirrhoe spring', 0.5, 2],
  ],
  dayTrips: [
    ['PIR', 'Piraeus and the triremes', 1, 2], ['ELE', 'Eleusis and the Mysteries', 1, 2], ['SOU', 'Sounion', 1, 2],
    ['MAR', 'Marathon', 1, 2], ['LAU', 'The silver mines of Laurion', 1, 2], ['SAL', 'Salamis', 1, 2],
    ['AEG', 'Aegina', 1, 2], ['PEN', 'Marble quarries of Pentelikon', 1, 2],
    ['BRN', 'Brauron', 1, 2],
    ['RHA', 'Rhamnous and the temple of Nemesis', 1, 2],
    ['ACH', 'Acharnae', 1, 2],
    ['PLT', 'Plataea, Athens\'s ally', 1, 2],
  ],
  piraeus: [
    ['EMP', 'The Emporion trading floor', 0.5, 1],
    ['ZEA', 'The shipsheds at Zea', 0.5, 1],
    ['MUN', 'Munichia hill', 0.5, 2],
    ['KAN', 'The Kantharos harbour', 0.5, 2],
  ],
  eastHills: [
    ['LYB', 'Lykabettos', 0.5, 1],
    ['ARD', 'Ardettos hill', 0.5, 1],
    ['AGR', 'Agrai and the Lesser Mysteries', 0.5, 1],
    ['HYM', 'Bees on Mount Hymettus', 0.5, 1],
  ],
  transport: [
    ['$TRI', 'A trireme', 0.5, 1],
    ['$LWL', 'The Long Walls', 0.5, 1],
    ['$CRT', 'A mule cart', 0.5, 2],
  ],
};

export const links = [
  ['PAR', 'ASK'], ['ATH', 'SOP'], ['PRO', 'MNT'], ['NIK', 'ENN'], ['AGO', 'OST'], ['MNT', 'ARE'], ['THO', 'SYM'],
  ['RST', 'PAN'], ['ARE', 'NIK'], ['OST', 'PRO'], ['ODE', 'OLY'], ['DST', 'KAL'], ['SYM', 'OLY'], ['CEM', 'ACA'],
  ['DIP', 'ELE'], ['DIP', 'MAR'], ['ILI', 'SOU'], ['LYK', 'PEN'], ['ACA', 'ELE'], ['PNX', 'PIR'], ['OLY', 'LAU'],
  ['$TRI', 'PIR'], ['$TRI', 'AEG'], ['$TRI', 'SAL'], ['$TRI', 'SOU'], ['AGR', 'ILI'], ['ARD', 'KAL'], ['KAN', 'PIR'],
  ['$TRI', 'KAN'], ['$TRI', 'ZEA'], ['SAG', 'ELE'], ['BRN', 'HYM'], ['RHA', 'MAR'], ['ACH', 'KOL'], ['PLT', 'ELE'],
  ['$LWL', 'PIR'], ['$LWL', 'KAN'], ['$LWL', 'EMP'], ['$LWL', 'PNX'], ['$LWL', 'MUS'], ['$LWL', 'SAL'], ['$CRT', 'DIP'],
  ['$CRT', 'ELE'], ['$CRT', 'MAR'], ['$CRT', 'LAU'], ['$CRT', 'PEN'], ['$CRT', 'ACH'],
  // retune: transport lines and new links
  ['$CRT', 'RHA'], ['$CRT', 'BRN'], ['$CRT', 'PLT'], ['KAN', 'AEG'], ['SAG', 'PLT'],
  // retune: transport lines and new links
  ['PER', 'CEM'], ['SOC', 'OST'], ['ATH', 'ASK'], ['ZEL', 'OST'], ['BOU', 'OST'], ['HEP', 'OST'], ['BRA', 'ASK'],
  ['ERE', 'ASK'], ['PRO', 'ARE'], ['PRM', 'ASK'], ['PAR', 'SOP'], ['PAR', 'DIO'], ['ATH', 'DIO'], ['PRM', 'ARE'],
  ['PRO', 'ASK'],
  // retune: transport lines and new links
  ['BRA', 'ARE'], ['NIK', 'ASK'], ['ERE', 'SOP'], ['PAR', 'DST'], ['BRA', 'SOP'], ['PAR', 'ODE'], ['ERE', 'DIO'],
  ['ATH', 'DST'], ['PRM', 'SOP'], ['BRA', 'DIO'],
  // retune: transport lines and new links
  ['PNX', 'SYM'], ['ATH', 'ODE'], ['PRM', 'DIO'], ['ERE', 'ARE'], ['ERE', 'ODE'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
