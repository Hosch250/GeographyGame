// Rapa Nui (1722) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The island the year the Dutch navigator Roggeveen arrived on Easter Sunday and gave it a European name: the moai on
// their ahu platforms, the Rano Raraku quarry, the stone village of Orongo and the birdman contest.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'RapaNui1722Deck',
  title: 'Rapa Nui',
  tripDays: 5,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.95, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1722,
};

export const areas = {
  raraku: [
    ['RRK', 'The Rano Raraku quarry', 0.5, 1], ['UNF', 'Unfinished moai', 0.5, 2], ['TKT', 'Tukuturi, the kneeling moai', 0.5, 1],
    ['CRL', 'The crater lake', 0.5, 2], ['CRV', 'Carvers\' basalt tools', 0.5, 2],
  ],
  tongariki: [
    ['TNG', 'Ahu Tongariki', 0.5, 1], ['SNR', 'Sunrise behind the moai', 0.5, 1, 'am'], ['PTR', 'Petroglyphs', 0.5, 2],
    ['PKA', 'Pukao topknots', 0.5, 2], ['PRK', 'Puna Pau quarry', 0.5, 1],
  ],
  anakena: [
    ['ANK', 'Anakena beach', 0.5, 1], ['HMT', 'Hotu Matu\'a\'s landing', 0.5, 1], ['NAU', 'Ahu Nau Nau', 0.5, 1],
    ['PLM', 'The last palms', 0.5, 2], ['SWM', 'Swimming', 0.5, 1, 'pm'],
  ],
  orongo: [
    ['ORG', 'The Orongo village', 0.5, 1], ['BRD', 'The birdman contest', 0.5, 1], ['MTN', 'Swimming to Motu Nui', 0.5, 1],
    ['EGG', 'The first sooty tern egg', 0.5, 1, 'am'], ['KAU', 'Rano Kau crater', 0.5, 1],
  ],
  villages: [
    ['HRE', 'Hare paenga boat houses', 0.5, 2], ['UMU', 'An umu earth oven', 0.5, 1, 'pm'], ['MNV', 'Manavai stone gardens', 0.5, 2],
    ['HNG', 'Hare moa chicken houses', 0.5, 1], ['RNG', 'Rongorongo tablets', 0.5, 1], ['TPA', 'Tapa cloth', 0.5, 1],
  ],
  coast: [
    ['VNP', 'Ahu Vinapu', 0.5, 1], ['AKV', 'Ahu Akivi', 0.5, 1, 'pm'], ['TAH', 'Ahu Tahai at sunset', 0.5, 1, 'pm'],
    ['CVE', 'Sea caves', 0.5, 2], ['FSH', 'Fishing for tuna', 0.5, 1, 'am'], ['DTC', 'The Dutch ships', 0.5, 2],
  ],
  dayTrips: [
    ['TRV', 'Terevaka summit', 1, 2], ['POI', 'The Poike peninsula', 1, 2], 
    ['TPE', 'Te Pito Kura', 1, 2], ['OVH', 'Ovahe beach', 1, 2], ['MTI', 'Motu Iti', 1, 2],
    ['LVA', 'Lava tubes', 1, 2],
  ],
  ana: [['ANA', 'Ana Kai Tangata cave', 0.5, 1]],
  hnk: [['HNK', 'Hanga Roa bay', 0.5, 1]],
  transport: [
    ['$WLK', 'Walking the coast path', 0.5, 2], ['$CNO', 'A reed canoe', 0.5, 1], ['$ROD', 'The moai roads', 0.5, 1],
  ],
};

export const links = [
  ['CRL', 'PTR'], ['TKT', 'PKA'], ['UNF', 'HRE'], ['CRV', 'UMU'], ['PTR', 'PLM'], ['PKA', 'NAU'], ['PLM', 'HRE'],
  ['NAU', 'UMU'], ['MNV', 'AKV'], ['HRE', 'DTC'], ['VNP', 'KAU'], ['CVE', 'ORG'], ['CRV', 'DTC'], ['UNF', 'AKV'],
  ['$WLK', 'CVE'], ['$WLK', 'TRV'], ['$WLK', 'POI'], ['$WLK', 'ANA'], ['$WLK', 'LVA'], ['$CNO', 'EGG'], ['$CNO', 'MTI'],
  ['$CNO', 'HNK'], ['$CNO', 'OVH'], ['$ROD', 'CRL'], ['$ROD', 'PTR'], ['$ROD', 'TPE'], ['$ROD', 'PLM'],
  // retune: transport lines and new links
  ['TRV', 'AKV'], ['POI', 'PTR'], ['ANA', 'CVE'], ['TPE', 'DTC'], ['OVH', 'PLM'], ['HNK', 'FSH'], ['MTI', 'EGG'],
  ['LVA', 'AKV'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
