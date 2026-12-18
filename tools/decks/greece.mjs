// Greece destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Athens (ATH), Thessaloniki (SKG) and Heraklion (HER) are the airports; Piraeus is the ferry hub for the islands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'GreeceDeck',
  title: 'Greece',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 5.0 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  athens: [
    ['ATH', 'Athens Airport', 0.5, 2],
    ['ACR', 'The Acropolis', 0.5, 2, 'am'],
    ['AMU', 'Acropolis Museum', 0.5, 2],
    ['PLA', 'Plaka tavernas', 0.5, 2, 'pm'],
    ['AAG', 'Ancient Agora', 0.5, 2],
    ['NAM', 'National Archaeological Museum', 0.5, 2],
    ['LYC', 'Mount Lycabettus', 0.5, 2, 'pm'],
    ['EVZ', 'Evzones guard', 0.5, 2],
    ['PIR', 'Piraeus port', 0.5, 3],
    ['SNO', 'Cape Sounion', 0.5, 2, 'pm'],
  ],
  mainland: [
    ['DEL', 'Delphi', 1, 3],
    ['MET', 'Meteora monasteries', 1, 3],
    ['MYC', 'Mycenae', 1, 2],
    ['EPI', 'Epidaurus theatre', 1, 2],
    ['NAF', 'Nafplio', 1, 3],
    ['OLY', 'Ancient Olympia', 1, 3],
    ['MON', 'Monemvasia', 1, 2],
    ['MAN', 'The Mani', 1, 2],
    ['COR', 'Corinth Canal', 0.5, 3],
    ['ZAG', 'Zagori stone villages', 1, 2],
    ['VIK', 'Vikos Gorge', 1, 2],
    ['PEL', 'Mount Olympus', 1, 2],
  ],
  thessalonikiAndTheNorth: [
    ['SKG', 'Thessaloniki Airport', 0.5, 2],
    ['THE', 'Thessaloniki waterfront', 1, 2],
    ['VER', 'Vergina royal tombs', 1, 2],
    ['HAL', 'Halkidiki beaches', 1, 2],
    ['ATO', 'Mount Athos cruise', 1, 2],
  ],
  cyclades: [
    ['SAN', 'Santorini\'s Oia at sunset', 0.5, 2, 'pm'],
    ['FIR', 'Fira to Oia hike', 1, 2],
    ['CAL', 'Santorini caldera cruise', 1, 2],
    ['AKR', 'Akrotiri ruins', 0.5, 2],
    ['MYK', 'Mykonos windmills and Little Venice', 1, 3],
    ['DEO', 'Delos', 1, 2],
    ['NAX', 'Naxos', 1, 2],
    ['PAR', 'Paros', 1, 3],
    ['MIL', 'Milos\'s Sarakiniko', 1, 3],
    ['IOS', 'Ios', 1, 2],
    ['FOL', 'Folegandros', 1, 2],
  ],
  crete: [
    ['HER', 'Heraklion Airport', 0.5, 2],
    ['KNO', 'Knossos', 1, 2],
    ['CHA', 'Chania old harbour', 1, 2],
    ['SAM', 'Samaria Gorge', 1, 2],
    ['BAL', 'Balos lagoon', 1, 2],
    ['ELA', 'Elafonisi pink sand', 1, 2],
    ['SPI', 'Spinalonga', 1, 2],
  ],
  dodecaneseAndTheEast: [
    ['RHO', 'Rhodes old town', 1, 2],
    ['LIN', 'Lindos', 1, 2],
    ['SYM', 'Symi', 1, 2],
    ['PAT', 'Patmos', 1, 2],
    ['KOS', 'Kos', 1, 2],
  ],
  ionian: [
    ['CFU', 'Corfu old town', 1, 2],
    ['PAX', 'Paxos and Antipaxos', 1, 2],
    ['ZAK', 'Zakynthos\'s Navagio Beach', 1, 2],
    ['KEF', 'Kefalonia\'s Myrtos Beach', 1, 2],
    ['MEL', 'Melissani Cave', 0.5, 2],
    ['LEF', 'Lefkada', 1, 2],
  ],
  saronic: [
    ['HYD', 'Hydra', 1, 2],
    ['AEG', 'Aegina', 1, 2],
  ],
  experiences: [
    ['TAV', 'Island taverna dinner', 0.5, 2, 'pm'],
    ['OUZ', 'Ouzo and meze', 0.5, 2, 'pm'],
  ],
  transport: [
    ['$FER', 'Blue Star ferry', 0.5, 2],
    ['$FAS', 'Fast catamaran', 0.5, 2],
    ['$FLT', 'Domestic flight', 0.5, 2],
    ['$KTL', 'KTEL bus', 0.5, 2],
    ['$QUA', 'Quad bike', 0.5, 2],
  ],
};

export const links = [
  // Athens and the mainland
  ['ATH', 'ACR'], ['ACR', 'AMU'], ['ACR', 'PLA'], ['PLA', 'AAG'], ['AAG', 'EVZ'], ['NAM', 'LYC'], ['LYC', 'EVZ'],
  ['PIR', 'AAG'], ['SNO', 'ATH'], ['COR', 'PIR'], ['COR', 'MYC'], ['MYC', 'NAF'], ['NAF', 'EPI'], ['OLY', 'COR'],
  ['MON', 'NAF'], ['MAN', 'MON'], ['DEL', 'ATH'], ['DEL', 'MET'], ['MET', 'ZAG'], ['ZAG', 'VIK'], ['MET', 'PEL'],
  // Thessaloniki and the north
  ['SKG', 'THE'], ['THE', 'VER'], ['VER', 'PEL'], ['THE', 'HAL'], ['HAL', 'ATO'], ['THE', 'MET'],
  // the islands
  ['SAN', 'FIR'], ['FIR', 'CAL'], ['SAN', 'AKR'], ['MYK', 'DEO'], ['NAX', 'PAR'], ['PAR', 'MYK'], ['MIL', 'FOL'],
  ['FOL', 'IOS'], ['IOS', 'SAN'], ['PIR', 'MYK'], ['PIR', 'PAR'], ['PIR', 'MIL'], ['HER', 'KNO'], ['KNO', 'SPI'],
  ['HER', 'CHA'], ['CHA', 'SAM'], ['CHA', 'BAL'], ['BAL', 'ELA'], ['HER', 'SAN'], ['RHO', 'LIN'], ['RHO', 'SYM'],
  ['SYM', 'KOS'], ['KOS', 'PAT'], ['PAT', 'MYK'], ['CFU', 'PAX'], ['ZAK', 'KEF'], ['KEF', 'MEL'], ['KEF', 'LEF'],
  ['LEF', 'CFU'], ['HYD', 'AEG'], ['AEG', 'PIR'], ['OLY', 'ZAK'],
  // experiences
  ['TAV', 'NAX'], ['OUZ', 'PLA'],
  // transport
  ['$FER', 'PIR'], ['$FER', 'SAN'], ['$FER', 'MYK'], ['$FER', 'NAX'], ['$FER', 'PAR'], ['$FER', 'HER'],
  ['$FER', 'RHO'], ['$FER', 'CHA'], ['$FAS', 'PIR'], ['$FAS', 'SAN'], ['$FAS', 'MYK'], ['$FAS', 'IOS'],
  ['$FAS', 'MIL'], ['$FAS', 'HYD'], ['$FAS', 'AEG'], ['$FLT', 'ATH'], ['$FLT', 'SKG'], ['$FLT', 'HER'],
  ['$FLT', 'SAN'], ['$FLT', 'MYK'], ['$FLT', 'RHO'], ['$FLT', 'CFU'], ['$FLT', 'KEF'], ['$KTL', 'ATH'],
  ['$KTL', 'DEL'], ['$KTL', 'MET'], ['$KTL', 'NAF'], ['$KTL', 'OLY'], ['$KTL', 'SKG'], ['$QUA', 'SAN'],
  ['$QUA', 'MIL'], ['$QUA', 'IOS'], ['$QUA', 'PAR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
