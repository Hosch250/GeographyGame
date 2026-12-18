// Papua New Guinea destination deck (Grand Tour plan). Country deck under Oceania. Not balanced yet.
// Jacksons Airport (POM) is the hub; Air Niugini flies to every region, the Highlands Highway joins Lae to the highlands, and boats work the coast and islands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PapuanewguineaDeck',
  title: 'Papua New Guinea',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  portMoresby: [
    ['POM', 'Jacksons Airport', 0.5, 2],
    ['NMA', 'National Museum and Art Gallery', 0.5, 2],
    ['PAR', 'Parliament House', 0.5, 2],
    ['BOT', 'Port Moresby Nature Park', 0.5, 2],
    ['KOK', 'Koki fish market', 0.5, 2, 'am'],
    ['ELA', 'Ela Beach', 0.5, 2],
    ['BOM', 'Bomana War Cemetery', 0.5, 2],
    ['VAR', 'Varirata', 1, 2],
    ['HAN', 'Hanuabada stilt village', 0.5, 2],
    ['HIR', 'Hiri Moale festival', 1, 2],
    ['LOL', 'Loloata Island', 1, 2],
    ['MUM', 'Mumu feast', 0.5, 2, 'pm'],
  ],
  kokodaAndOro: [
    ['KOO', 'Kokoda Track', 1, 2],
    ['OWE', 'Owers\' Corner', 0.5, 2],
    ['ISU', 'Isurava memorial', 1, 2],
    ['EFO', 'Efogi village', 1, 2],
    ['POP', 'Popondetta', 1, 2],
    ['TAP', 'Tapa cloth', 0.5, 2],
    ['BIR', 'Queen Alexandra\'s birdwing', 0.5, 2],
    ['TUF', 'Tufi fjords', 1, 2],
  ],
  highlands: [
    ['GKA', 'Goroka', 1, 2],
    ['GSH', 'Goroka Show', 1, 2],
    ['MUD', 'Asaro Mudmen', 0.5, 2],
    ['MOU', 'Mount Hagen', 1, 2],
    ['HSH', 'Mount Hagen Show', 1, 2],
    ['BAI', 'Baiyer River birds of paradise', 1, 2],
    ['WAH', 'Wahgi Valley', 1, 2],
    ['KUM', 'Kumul Lodge', 1, 2],
    ['WIL', 'Mount Wilhelm', 1, 2],
    ['HUL', 'Huli wigmen', 1, 2],
    ['TAR', 'Tari Valley', 1, 2],
    ['AMB', 'Ambua Falls', 0.5, 2],
    ['SIN', 'Sing-sing', 0.5, 2],
    ['COF', 'Highland coffee', 0.5, 2],
    ['PIG', 'Pig kill feast', 0.5, 2],
  ],
  sepik: [
    ['WEW', 'Wewak', 1, 2],
    ['SEP', 'Sepik River', 1, 2],
    ['HOU', 'Spirit houses', 1, 2],
    ['CRO', 'Crocodile scarification', 1, 2],
    ['CRF', 'Crocodile Festival', 1, 2],
    ['CAR', 'Woodcarving villages', 1, 2],
    ['CHA', 'Chambri Lakes', 1, 2],
    ['KAR', 'Karawari', 1, 2],
    ['BLA', 'Blackwater Lakes', 1, 2],
  ],
  coastAndMadang: [
    ['MAD', 'Madang', 1, 2],
    ['WRE', 'Madang wreck dives', 1, 2],
    ['KRA', 'Kranket Island', 1, 2],
    ['LAE', 'Lae', 1, 2],
    ['RAI', 'Rainforest Habitat', 0.5, 2],
    ['MIL', 'Milne Bay', 1, 2],
    ['ALO', 'Alotau', 1, 2],
    ['CAN', 'Canoe and Kundu Festival', 1, 2],
  ],
  islands: [
    ['RAB', 'Rabaul', 1, 2],
    ['TAV', 'Tavurvur volcano', 1, 2],
    ['HOT', 'Rabaul hot springs', 0.5, 2],
    ['TUN', 'Japanese tunnels', 0.5, 2],
    ['KIM', 'Kimbe Bay reefs', 1, 2],
    ['WAL', 'Walindi', 1, 2],
    ['NIU', 'New Ireland', 1, 2],
    ['KAV', 'Kavieng', 1, 2],
    ['SHA', 'Shark callers', 1, 2],
    ['MAL', 'Malagan carving', 0.5, 2],
    ['TRO', 'Trobriand Islands', 1, 2],
    ['KUL', 'Kula ring', 0.5, 2],
    ['YAM', 'Yam festival', 1, 2],
    ['MAN', 'Manus', 1, 2],
    ['BOU', 'Bougainville', 1, 2],
  ],
  transport: [
    ['$DOM', 'Air Niugini flight', 0.5, 2],
    ['$PMV', 'PMV bus', 1, 2],
    ['$DUG', 'Dugout canoe', 1, 2],
    ['$BAN', 'Banana boat', 0.5, 2],
    ['$CHA', 'Charter bush plane', 0.5, 2],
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
