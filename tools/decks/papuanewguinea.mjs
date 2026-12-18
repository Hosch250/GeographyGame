// Papua New Guinea destination deck (Grand Tour plan). Country deck under Oceania. Not balanced yet.
// Jacksons Airport (POM) is the hub; Air Niugini flies to every region, the Highlands Highway joins Lae to the highlands, and boats work the coast and islands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PapuanewguineaDeck',
  title: 'Papua New Guinea',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 3.9 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  portMoresby: [
    ['POM', 'Jacksons Airport', 0.5, 1],
    ['NMA', 'National Museum and Art Gallery', 0.5, 1],
    ['PAR', 'Parliament House', 0.5, 1],
    ['BOT', 'Port Moresby Nature Park', 0.5, 1],
    ['KOK', 'Koki fish market', 0.5, 1, 'am'],
    ['ELA', 'Ela Beach', 0.5, 1],
    ['BOM', 'Bomana War Cemetery', 0.5, 1],
    ['VAR', 'Varirata', 1, 1],
    ['HAN', 'Hanuabada stilt village', 0.5, 1],
    ['HIR', 'Hiri Moale festival', 1, 1],
    ['LOL', 'Loloata Island', 1, 1],
    ['MUM', 'Mumu feast', 0.5, 1, 'pm'],
  ],
  kokodaAndOro: [
    ['KOO', 'Kokoda Track', 1, 1],
    ['OWE', 'Owers\' Corner', 0.5, 1],
    ['ISU', 'Isurava memorial', 1, 1],
    ['EFO', 'Efogi village', 1, 1],
    ['POP', 'Popondetta', 1, 1],
    ['TAP', 'Tapa cloth', 0.5, 1],
    ['BIR', 'Queen Alexandra\'s birdwing', 0.5, 1],
    ['TUF', 'Tufi fjords', 1, 1],
  ],
  highlands: [
    ['GKA', 'Goroka', 1, 2],
    ['GSH', 'Goroka Show', 1, 1],
    ['MUD', 'Asaro Mudmen', 0.5, 1],
    ['MOU', 'Mount Hagen', 1, 1],
    ['HSH', 'Mount Hagen Show', 1, 1],
    ['BAI', 'Baiyer River birds of paradise', 1, 1],
    ['WAH', 'Wahgi Valley', 1, 1],
    ['KUM', 'Kumul Lodge', 1, 1],
    ['WIL', 'Mount Wilhelm', 1, 1],
    ['HUL', 'Huli wigmen', 1, 1],
    ['TAR', 'Tari Valley', 1, 1],
    ['AMB', 'Ambua Falls', 0.5, 1],
    ['SIN', 'Sing-sing', 0.5, 1],
    ['COF', 'Highland coffee', 0.5, 1],
    ['PIG', 'Pig kill feast', 0.5, 1],
  ],
  sepik: [
    ['WEW', 'Wewak', 1, 1],
    ['SEP', 'Sepik River', 1, 1],
    ['HOU', 'Spirit houses', 1, 1],
    ['CRO', 'Crocodile scarification', 1, 1],
    ['CRF', 'Crocodile Festival', 1, 1],
    ['CAR', 'Woodcarving villages', 1, 1],
    ['CHA', 'Chambri Lakes', 1, 1],
    ['KAR', 'Karawari', 1, 1],
    ['BLA', 'Blackwater Lakes', 1, 1],
  ],
  coastAndMadang: [
    ['MAD', 'Madang', 1, 1],
    ['WRE', 'Madang wreck dives', 1, 1],
    ['KRA', 'Kranket Island', 1, 1],
    ['LAE', 'Lae', 1, 1],
    ['RAI', 'Rainforest Habitat', 0.5, 1],
    ['MIL', 'Milne Bay', 1, 1],
    ['ALO', 'Alotau', 1, 1],
    ['CAN', 'Canoe and Kundu Festival', 1, 1],
  ],
  islands: [
    ['RAB', 'Rabaul', 1, 1],
    ['TAV', 'Tavurvur volcano', 1, 1],
    ['HOT', 'Rabaul hot springs', 0.5, 1],
    ['TUN', 'Japanese tunnels', 0.5, 1],
    ['KIM', 'Kimbe Bay reefs', 1, 2],
    ['WAL', 'Walindi', 1, 1],
    ['NIU', 'New Ireland', 1, 1],
    ['KAV', 'Kavieng', 1, 1],
    ['SHA', 'Shark callers', 1, 1],
    ['MAL', 'Malagan carving', 0.5, 1],
    ['TRO', 'Trobriand Islands', 1, 2],
    ['KUL', 'Kula ring', 0.5, 1],
    ['YAM', 'Yam festival', 1, 1],
    ['MAN', 'Manus', 1, 1],
    ['BOU', 'Bougainville', 1, 1],
  ],
  transport: [
    ['$DOM', 'Air Niugini flight', 0.5, 1],
    ['$PMV', 'PMV bus', 1, 1],
    ['$DUG', 'Dugout canoe', 1, 1],
    ['$BAN', 'Banana boat', 0.5, 1],
    ['$CHA', 'Charter bush plane', 0.5, 1],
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
  ['POM', 'LAE'], ['LAE', 'KIM'], ['KIM', 'RAB'], ['RAB', 'KAV'], ['POM', 'ALO'], ['ALO', 'TRO'], ['RAB', 'TAV'],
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
