// Papua New Guinea destination deck (Grand Tour plan). Country deck under Oceania. Not balanced yet.
// Jacksons Airport (POM) is the hub; Air Niugini flies to every region, the Highlands Highway joins Lae to the highlands, and boats work the coast and islands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PapuanewguineaDeck',
  title: 'Papua New Guinea',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.62, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  portMoresby: [
    ['POM', 'Jacksons Airport', 0.5, 3],
    ['NMA', 'National Museum and Art Gallery', 0.5, 3],
    ['PAR', 'Parliament House', 0.5, 3],
    ['BOT', 'Port Moresby Nature Park', 0.5, 3],
    ['KOK', 'Koki fish market', 0.5, 3, 'am'],
    ['ELA', 'Ela Beach', 0.5, 3],
    ['BOM', 'Bomana War Cemetery', 0.5, 3],
    ['VAR', 'Varirata', 1, 3],
    ['HAN', 'Hanuabada stilt village', 0.5, 3],
    ['HIR', 'Hiri Moale festival', 1, 3],
    ['LOL', 'Loloata Island', 1, 3],
    ['MUM', 'Mumu feast', 0.5, 3, 'pm'],
  ],
  kokodaAndOro: [
    ['KOO', 'Kokoda Track', 1, 3],
    ['OWE', 'Owers\' Corner', 0.5, 3],
    ['ISU', 'Isurava memorial', 1, 3],
    ['EFO', 'Efogi village', 1, 3],
    ['POP', 'Popondetta', 1, 3],
    ['TAP', 'Tapa cloth', 0.5, 3],
    ['BIR', 'Queen Alexandra\'s birdwing', 0.5, 3],
    ['TUF', 'Tufi fjords', 1, 3],
  ],
  highlands: [
    ['GKA', 'Goroka', 1, 4],
    ['GSH', 'Goroka Show', 1, 4],
    ['MUD', 'Asaro Mudmen', 0.5, 4],
    ['MOU', 'Mount Hagen', 1, 3],
    ['HSH', 'Mount Hagen Show', 1, 4],
    ['BAI', 'Baiyer River birds of paradise', 1, 4],
    ['WAH', 'Wahgi Valley', 1, 4],
    ['KUM', 'Kumul Lodge', 1, 4],
    ['WIL', 'Mount Wilhelm', 1, 3],
    ['HUL', 'Huli wigmen', 1, 4],
    ['TAR', 'Tari Valley', 1, 4],
    ['AMB', 'Ambua Falls', 0.5, 4],
    ['SIN', 'Sing-sing', 0.5, 4],
    ['COF', 'Highland coffee', 0.5, 4],
    ['PIG', 'Pig kill feast', 0.5, 4],
  ],
  sepik: [
    ['WEW', 'Wewak', 1, 3],
    ['SEP', 'Sepik River', 1, 3],
    ['HOU', 'Spirit houses', 1, 3],
    ['CRO', 'Crocodile scarification', 1, 3],
    ['CRF', 'Crocodile Festival', 1, 3],
    ['CAR', 'Woodcarving villages', 1, 3],
    ['CHA', 'Chambri Lakes', 1, 3],
    ['KAR', 'Karawari', 1, 3],
    ['BLA', 'Blackwater Lakes', 1, 3],
  ],
  coastAndMadang: [
    ['MAD', 'Madang', 1, 3],
    ['WRE', 'Madang wreck dives', 1, 3],
    ['KRA', 'Kranket Island', 1, 3],
    ['LAE', 'Lae', 1, 3],
    ['RAI', 'Rainforest Habitat', 0.5, 3],
    ['MIL', 'Milne Bay', 1, 3],
    ['ALO', 'Alotau', 1, 3],
    ['CAN', 'Canoe and Kundu Festival', 1, 3],
  ],
  islands: [
    ['RAB', 'Rabaul', 1, 4],
    ['TAV', 'Tavurvur volcano', 1, 4],
    ['HOT', 'Rabaul hot springs', 0.5, 4],
    ['TUN', 'Japanese tunnels', 0.5, 4],
    ['KIM', 'Kimbe Bay reefs', 1, 4],
    ['WAL', 'Walindi', 1, 4],
    ['NIU', 'New Ireland', 1, 4],
    ['KAV', 'Kavieng', 1, 4],
    ['SHA', 'Shark callers', 1, 4],
    ['MAL', 'Malagan carving', 0.5, 4],
    ['TRO', 'Trobriand Islands', 1, 4],
    ['KUL', 'Kula ring', 0.5, 4],
    ['YAM', 'Yam festival', 1, 3],
    ['MAN', 'Manus', 1, 4],
    ['BOU', 'Bougainville', 1, 4],
  ],
  transport: [
    ['$DOM', 'Air Niugini flight', 0.5, 3],
    ['$PMV', 'PMV bus', 1, 3],
    ['$DUG', 'Dugout canoe', 1, 4],
    ['$BAN', 'Banana boat', 0.5, 3],
    ['$CHA', 'Charter bush plane', 0.5, 3],
  ],
};

export const links = [
  // Port Moresby
  ['POM', 'PAR'], ['PAR', 'NMA'], ['NMA', 'BOT'], ['BOT', 'BOM'], ['BOM', 'VAR'], ['KOK', 'ELA'], ['ELA', 'HAN'],
  ['HAN', 'KOK'], ['POM', 'ELA'], ['HIR', 'HAN'], ['LOL', 'ELA'], ['MUM', 'KOK'],
  // Kokoda and Oro
  ['VAR', 'OWE'], ['OWE', 'KOO'], ['KOO', 'EFO'], ['EFO', 'ISU'], ['ISU', 'POP'], ['POP', 'TAP'], ['POP', 'BIR'],
  ['POP', 'TUF'],
  // the highlands
  ['GKA', 'GSH'], ['GKA', 'MUD'], ['GKA', 'MOU'], ['MOU', 'HSH'], ['MOU', 'BAI'], ['MOU', 'WAH'], ['WAH', 'KUM'],
  ['KUM', 'WIL'], ['KUM', 'TAR'], ['TAR', 'HUL'], ['TAR', 'AMB'], ['SIN', 'MOU'], ['COF', 'GKA'], ['PIG', 'HUL'],
  // the Sepik
  ['WEW', 'SEP'], ['SEP', 'HOU'], ['HOU', 'CRO'], ['CRO', 'CRF'], ['SEP', 'CAR'], ['SEP', 'CHA'], ['CHA', 'KAR'],
  ['KAR', 'BLA'],
  // the coast and Madang
  ['MAD', 'WRE'], ['MAD', 'KRA'], ['LAE', 'RAI'], ['LAE', 'GKA'], ['MAD', 'LAE'], ['MAD', 'WEW'], ['MIL', 'ALO'],
  ['ALO', 'CAN'],
  // the islands
  ['KIM', 'RAB'], ['RAB', 'KAV'], ['ALO', 'TRO'], ['RAB', 'TAV'],
  ['TAV', 'HOT'], ['RAB', 'TUN'], ['KIM', 'WAL'], ['NIU', 'KAV'], ['KAV', 'SHA'], ['SHA', 'MAL'], ['TRO', 'KUL'],
  ['KUL', 'YAM'],
  // transport
  ['$DOM', 'POM'], ['$DOM', 'LAE'], ['$DOM', 'MOU'], ['$DOM', 'GKA'], ['$DOM', 'WEW'], ['$DOM', 'MAD'],
  ['$DOM', 'RAB'], ['$DOM', 'ALO'], ['$DOM', 'KAV'], ['$DOM', 'MAN'], ['$DOM', 'BOU'], ['$DOM', 'TAR'],
  ['$DOM', 'POP'], ['$PMV', 'LAE'], ['$PMV', 'GKA'], ['$PMV', 'MOU'], ['$PMV', 'MAD'], ['$PMV', 'POM'],
  ['$DUG', 'SEP'], ['$DUG', 'CHA'], ['$DUG', 'BLA'], ['$DUG', 'TRO'], ['$BAN', 'TUF'], ['$BAN', 'KRA'],
  ['$BAN', 'KIM'], ['$BAN', 'LOL'], ['$BAN', 'TRO'], ['$BAN', 'ALO'], ['$CHA', 'KAR'], ['$CHA', 'TUF'],
  ['$CHA', 'TRO'], ['$CHA', 'KIM'], ['$CHA', 'TAR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
