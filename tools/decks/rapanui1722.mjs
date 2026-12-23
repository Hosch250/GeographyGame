// Rapa Nui (1722) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The island the year the Dutch navigator Roggeveen arrived on Easter Sunday and gave it a European name: the moai on
// their ahu platforms, the Rano Raraku quarry, the stone village of Orongo and the birdman contest.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'RapaNui1722Deck',
  title: 'Rapa Nui',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.30, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1722,
};

export const areas = {
  raraku: [
    ['RRK', 'The Rano Raraku quarry', 0.5, 4], ['UNF', 'Unfinished moai', 0.5, 4], ['TKT', 'Tukuturi, the kneeling moai', 0.5, 4],
    ['CRL', 'The crater lake', 0.5, 4], ['CRV', 'Carvers\' basalt tools', 0.5, 4],
  ],
  tongariki: [
    ['TNG', 'Ahu Tongariki', 0.5, 3], ['SNR', 'Sunrise behind the moai', 0.5, 4, 'am'], ['PTR', 'Petroglyphs', 0.5, 4],
    ['PKA', 'Pukao topknots', 0.5, 4], ['PRK', 'Puna Pau quarry', 0.5, 4],
  ],
  anakena: [
    ['ANK', 'Anakena beach', 0.5, 4], ['HMT', 'Hotu Matu\'a\'s landing', 0.5, 4], ['NAU', 'Ahu Nau Nau', 0.5, 4],
    ['PLM', 'The last palms', 0.5, 4], ['SWM', 'Swimming', 0.5, 4, 'pm'],
  ],
  orongo: [
    ['ORG', 'The Orongo village', 0.5, 4], ['BRD', 'The birdman contest', 0.5, 4], ['MTN', 'Swimming to Motu Nui', 0.5, 4],
    ['EGG', 'The first sooty tern egg', 0.5, 3, 'am'], ['KAU', 'Rano Kau crater', 0.5, 4],
  ],
  villages: [
    ['HRE', 'Hare paenga boat houses', 0.5, 4], ['UMU', 'An umu earth oven', 0.5, 4, 'pm'], ['MNV', 'Manavai stone gardens', 0.5, 4],
    ['HNG', 'Hare moa chicken houses', 0.5, 4], ['RNG', 'Rongorongo tablets', 0.5, 4], ['TPA', 'Tapa cloth', 0.5, 4],
  ],
  coast: [
    ['VNP', 'Ahu Vinapu', 0.5, 4], ['AKV', 'Ahu Akivi', 0.5, 4, 'pm'], ['TAH', 'Ahu Tahai at sunset', 0.5, 4, 'pm'],
    ['CVE', 'Sea caves', 0.5, 4], ['FSH', 'Fishing for tuna', 0.5, 4, 'am'], ['DTC', 'The Dutch ships', 0.5, 4],
  ],
  dayTrips: [
    ['TRV', 'Terevaka summit', 1, 4], ['POI', 'The Poike peninsula', 1, 4], ['ANA', 'Ana Kai Tangata cave', 1, 4],
    ['TPE', 'Te Pito Kura', 1, 4], ['OVH', 'Ovahe beach', 1, 4], ['HNK', 'Hanga Roa bay', 1, 4], ['MTI', 'Motu Iti', 1, 2],
    ['LVA', 'Lava tubes', 1, 4],
  ],
  transport: [
    ['$WLK', 'Walking the coast path', 0.5, 4], ['$CNO', 'A reed canoe', 0.5, 4], ['$ROD', 'The moai roads', 0.5, 4],
  ],
};

export const links = [
  ['raraku', 'tongariki'], ['raraku', 'villages'], ['tongariki', 'anakena'], ['anakena', 'villages'], ['villages', 'coast'],
  ['coast', 'orongo'], ['raraku', 'coast'],
  ['$WLK', 'coast'], ['$WLK', 'TRV'], ['$WLK', 'POI'], ['$WLK', 'ANA'], ['$WLK', 'LVA'], ['$CNO', 'orongo'], ['$CNO', 'MTI'],
  ['$CNO', 'HNK'], ['$CNO', 'OVH'], ['$ROD', 'raraku'], ['$ROD', 'tongariki'], ['$ROD', 'TPE'], ['$ROD', 'anakena'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
