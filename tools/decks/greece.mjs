// Greece destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Athens (ATH), Thessaloniki (SKG) and Heraklion (HER) are the airports; Piraeus is the ferry hub for the islands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'GreeceDeck',
  title: 'Greece',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.57, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  athens: [
    ['ATH', 'Athens Airport', 0.5, 4],
    ['ACR', 'The Acropolis', 0.5, 3, 'am'],
    ['AMU', 'Acropolis Museum', 0.5, 3],
    ['PLA', 'Plaka tavernas', 0.5, 3, 'pm'],
    ['AAG', 'Ancient Agora', 0.5, 3],
    ['NAM', 'National Archaeological Museum', 0.5, 3],
    ['LYC', 'Mount Lycabettus', 0.5, 3, 'pm'],
    ['EVZ', 'Evzones guard', 0.5, 3],
    ['PIR', 'Piraeus port', 0.5, 4],
    ['SNO', 'Cape Sounion', 0.5, 3, 'pm'],
  ],
  mainland: [
    ['DEL', 'Delphi', 1, 4],
    ['MET', 'Meteora monasteries', 1, 4],
    ['MYC', 'Mycenae', 1, 4],
    ['EPI', 'Epidaurus theatre', 1, 4],
    ['NAF', 'Nafplio', 1, 4],
    ['OLY', 'Ancient Olympia', 1, 4],
    ['MON', 'Monemvasia', 1, 4],
    ['MAN', 'The Mani', 1, 4],
    ['COR', 'Corinth Canal', 0.5, 4],
    ['ZAG', 'Zagori stone villages', 1, 4],
    ['VIK', 'Vikos Gorge', 1, 4],
    ['PEL', 'Mount Olympus', 1, 4],
  ],
  thessalonikiAndTheNorth: [
    ['SKG', 'Thessaloniki Airport', 0.5, 3],
    ['THE', 'Thessaloniki waterfront', 1, 3],
    ['VER', 'Vergina royal tombs', 1, 3],
    ['HAL', 'Halkidiki beaches', 1, 3],
    ['ATO', 'Mount Athos cruise', 1, 2],
  ],
  cyclades: [
    ['SAN', 'Santorini\'s Oia at sunset', 0.5, 3, 'pm'],
    ['FIR', 'Fira to Oia hike', 1, 3],
    ['CAL', 'Santorini caldera cruise', 1, 4],
    ['AKR', 'Akrotiri ruins', 0.5, 4],
    ['MYK', 'Mykonos windmills and Little Venice', 1, 4],
    ['DEO', 'Delos', 1, 4],
    ['NAX', 'Naxos', 1, 4],
    ['PAR', 'Paros', 1, 4],
    ['MIL', 'Milos\'s Sarakiniko', 1, 4],
    ['IOS', 'Ios', 1, 4],
    ['FOL', 'Folegandros', 1, 3],
  ],
  crete: [
    ['HER', 'Heraklion Airport', 0.5, 3],
    ['KNO', 'Knossos', 1, 3],
    ['CHA', 'Chania old harbour', 1, 3],
    ['SAM', 'Samaria Gorge', 1, 3],
    ['BAL', 'Balos lagoon', 1, 3],
    ['ELA', 'Elafonisi pink sand', 1, 3],
    ['SPI', 'Spinalonga', 1, 3],
  ],
  dodecaneseAndTheEast: [
    ['RHO', 'Rhodes old town', 1, 3],
    ['LIN', 'Lindos', 1, 3],
    ['SYM', 'Symi', 1, 3],
    ['PAT', 'Patmos', 1, 3],
    ['KOS', 'Kos', 1, 3],
  ],
  ionian: [
    ['CFU', 'Corfu old town', 1, 3],
    ['PAX', 'Paxos and Antipaxos', 1, 3],
    ['ZAK', 'Zakynthos\'s Navagio Beach', 1, 3],
    ['KEF', 'Kefalonia\'s Myrtos Beach', 1, 3],
    ['MEL', 'Melissani Cave', 0.5, 3],
    ['LEF', 'Lefkada', 1, 3],
  ],
  saronic: [
    ['HYD', 'Hydra', 1, 3],
    ['AEG', 'Aegina', 1, 3],
  ],
  experiences: [
    ['TAV', 'Island taverna dinner', 0.5, 2, 'pm'],
    ['OUZ', 'Ouzo and meze', 0.5, 1, 'pm'],
  ],
  transport: [
    ['$FER', 'Blue Star ferry', 0.5, 3],
    ['$FAS', 'Fast catamaran', 0.5, 3],
    ['$FLT', 'Domestic flight', 0.5, 3],
    ['$KTL', 'KTEL bus', 0.5, 3],
    ['$QUA', 'Quad bike', 0.5, 3],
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
