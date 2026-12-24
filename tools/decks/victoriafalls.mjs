// Victoria Falls destination deck (Grand Tour plan). City deck under Zimbabwe. Not balanced yet.
// Victoria Falls Airport (VFA) and the town are the hubs; the Victoria Falls Bridge crosses to Livingstone, transfer vans reach Chobe, and light aircraft fly to the Delta and the lakes.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'VictoriafallsDeck',
  title: 'Victoria Falls',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 1.01, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  theFalls: [
    ['MAI', 'Main Falls viewpoint', 0.5, 2],
    ['DCA', 'Devil\'s Cataract', 0.5, 2],
    ['DAN', 'Danger Point', 0.5, 2],
    ['RAI', 'Rainforest walk', 0.5, 1, 'am'],
    ['LUN', 'Lunar rainbow at full moon', 0.5, 1, 'pm'],
    ['LIV', 'Livingstone statue', 0.5, 2],
    ['FLH', 'Flight of Angels helicopter', 0.5, 2],
    ['MIC', 'Microlight over the falls', 0.5, 2],
    ['ZAM', 'Zambian side, Knife-Edge Bridge', 0.5, 2],
    ['DEV', 'Devil\'s Pool on Livingstone Island', 0.5, 2],
    ['ANG', 'Angel\'s Pool', 0.5, 2],
    ['CAT', 'Cataract View', 0.5, 2],
    ['RLE', 'Royal Livingstone lunch', 0.5, 2],
  ],
  bridgeAndGorge: [
    ['BRI', 'Victoria Falls Bridge', 0.5, 2],
    ['BUN', 'Bridge bungy', 0.5, 2],
    ['SWI', 'Gorge swing', 0.5, 2],
    ['ZIP', 'Zip line', 0.5, 2],
    ['BTO', 'Bridge tour', 0.5, 2],
    ['RAF', 'Zambezi white-water rafting', 1, 2],
    ['BAT', 'Batoka Gorge hike', 0.5, 2],
    ['ABS', 'Gorge abseiling', 0.5, 2],
    ['FOX', 'Flying fox', 0.5, 2],
  ],
  river: [
    ['SUN', 'Sunset cruise on the Zambezi', 0.5, 1, 'pm'],
    ['CAN', 'Upper Zambezi canoeing', 0.5, 1],
    ['FIS', 'Tigerfish fishing', 0.5, 1],
    ['JET', 'Jet boat', 0.5, 1],
    ['BRD', 'Zambezi bird walk', 0.5, 1],
  ],
  town: [
    ['HOT', 'Victoria Falls Hotel high tea', 0.5, 2, 'pm'],
    ['LOO', 'Lookout Café', 0.5, 2],
    ['BOM', 'Boma dinner and drum show', 0.5, 1, 'pm'],
    ['ELM', 'Elephant\'s Walk craft village', 0.5, 2],
    ['VUL', 'Vulture feeding at Lookout', 0.5, 2],
    ['BIG', 'The Big Tree', 0.5, 2],
    ['CRO', 'Crocodile ranch', 0.5, 2],
    ['VIL', 'Village tour', 0.5, 2],
    ['VFA', 'Victoria Falls Airport', 0.5, 2],
    ['CRM', 'Craft market', 0.5, 2],
    ['MAM', 'Mama Africa dinner', 0.5, 2],
    ['STA', 'Stanley\'s Terrace high tea', 0.5, 2],
    ['CHI', 'Chinotimba township tour', 0.5, 2],
    ['MOP', 'Mopane worms', 0.5, 2],
  ],
  wildlifeNearTheFalls: [
    ['ZNP', 'Zambezi National Park', 1, 1],
    ['RHI', 'Walking with rhinos in Mosi-oa-Tunya', 0.5, 1],
    ['HOR', 'Horseback safari', 0.5, 1],
    ['ELE', 'Elephant encounter', 0.5, 1],
    ['LIO', 'Lion encounter', 0.5, 1],
    ['SLR', 'Stanley and Livingstone game drive', 0.5, 1],
  ],
  dayTrips: [
    ['CHO', 'Chobe National Park', 1, 2],
    ['CHR', 'Chobe River boat safari', 1, 2],
    ['KAZ', 'Kazungula', 0.5, 2],
    ['HWA', 'Hwange National Park', 1, 2],
    ['LTZ', 'Livingstone town, Zambia', 1, 2],
    ['LMU', 'Livingstone Museum', 0.5, 2],
    ['MTO', 'Matobo Hills', 1, 1],
    ['GRZ', 'Great Zimbabwe', 1, 1],
    ['KAR', 'Lake Kariba houseboat', 1, 1],
    ['MAN', 'Mana Pools', 1, 1],
    ['OKA', 'Okavango Delta', 1, 2],
    ['MUK', 'Mukuni village', 0.5, 2],
  ],
  transport: [
    ['$STE', 'Steam train over the bridge', 0.5, 1],
    ['$TRN', 'Train to Bulawayo', 0.5, 1],
    ['$FLT', 'Light aircraft', 0.5, 1],
    ['$TRF', 'Transfer van', 0.5, 1],
    ['$BRW', 'Walk across the bridge to Zambia', 0.5, 2],
    ['$TAX', 'Taxi in town', 0.5, 2],
    ['$GZB', 'Bus to Great Zimbabwe', 0.5, 1],
  ],
};

export const links = [
  // the falls
  ['MAI', 'DCA'], ['DCA', 'LIV'], ['MAI', 'DAN'], ['DAN', 'RAI'], ['RAI', 'LUN'], ['MAI', 'ANG'], ['BRI', 'ZAM'],
  ['ZAM', 'DEV'], ['DEV', 'ANG'], ['FLH', 'VFA'], ['MIC', 'ZAM'],
  // the bridge and gorge
  ['BRI', 'BUN'], ['BRI', 'SWI'], ['SWI', 'ZIP'], ['BRI', 'BTO'], ['BAT', 'RAF'], ['RAF', 'BRI'], ['DAN', 'BRI'],
  // the river
  ['SUN', 'CAN'], ['CAN', 'FIS'], ['SUN', 'JET'], ['HOT', 'SUN'],
  // the town
  ['HOT', 'LOO'], ['LOO', 'VUL'], ['HOT', 'BOM'], ['BOM', 'ELM'], ['ELM', 'VIL'], ['BIG', 'CRO'], ['CRO', 'SUN'],
  ['VFA', 'ELM'], ['HOT', 'BRI'], ['LIV', 'HOT'],
  // wildlife near the falls
  ['ZNP', 'HOR'], ['ZNP', 'ELE'], ['RHI', 'LTZ'], ['ZNP', 'BIG'],
  // day trips
  ['ZNP', 'KAZ'], ['KAZ', 'CHO'], ['CHO', 'CHR'], ['ZAM', 'LTZ'], ['LTZ', 'LMU'], ['VFA', 'HWA'], ['HWA', 'MTO'],
  ['MTO', 'GRZ'], ['KAR', 'MAN'], ['CHO', 'OKA'],
  // transport
  ['$STE', 'BRI'], ['$STE', 'HOT'], ['$TRN', 'HOT'], ['$TRN', 'HWA'], ['$TRN', 'MTO'], ['$FLT', 'VFA'],
  ['$FLT', 'OKA'], ['$FLT', 'KAR'], ['$FLT', 'MAN'], ['$FLT', 'HWA'], ['$TRF', 'VFA'], ['$TRF', 'HOT'],
  ['$TRF', 'KAZ'], ['$TRF', 'CHO'], ['$TRF', 'LTZ'],
  // retune: transport lines and new links
  ['$BRW', 'bridgeAndGorge'], ['$BRW', 'ZAM'], ['$BRW', 'DEV'], ['$BRW', 'ANG'], ['$BRW', 'RLE'], ['$BRW', 'LTZ'], ['$BRW', 'LMU'],
  ['$TAX', 'town'], ['$TAX', 'theFalls'], ['$TAX', 'bridgeAndGorge'], ['$TAX', 'river'],
  // retune: transport lines and new links
  ['$GZB', 'CHI'], ['$GZB', 'GRZ'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['GRZ', 'CHO'], ['GRZ', 'CHR'], ['GRZ', 'KAZ'], ['GRZ', 'LTZ'], ['GRZ', 'LMU'], ['GRZ', 'OKA'], ['GRZ', 'MAN'], ['GRZ', 'KAR'],
  ['GRZ', 'MUK'], ['MTO', 'CHO'], ['MTO', 'CHR'], ['MTO', 'KAZ'], ['MTO', 'LTZ'], ['MTO', 'LMU'], ['MTO', 'OKA'], ['MTO', 'MAN'],
  ['MTO', 'KAR'], ['MTO', 'MUK'], ['MAN', 'CHO'], ['MAN', 'CHR'], ['MAN', 'KAZ'], ['MAN', 'OKA'], ['MAN', 'LTZ'], ['MAN', 'LMU'],
  ['MAN', 'MUK'], ['KAR', 'CHO'], ['KAR', 'CHR'], ['KAR', 'KAZ'], ['KAR', 'OKA'], ['KAR', 'LTZ'], ['KAR', 'LMU'], ['KAR', 'MUK'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
