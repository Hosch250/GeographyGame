// Victoria Falls destination deck (Grand Tour plan). City deck under Zimbabwe. Not balanced yet.
// Victoria Falls Airport (VFA) and the town are the hubs; the Victoria Falls Bridge crosses to Livingstone, transfer vans reach Chobe, and light aircraft fly to the Delta and the lakes.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'VictoriafallsDeck',
  title: 'Victoria Falls',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.77, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  theFalls: [
    ['MAI', 'Main Falls viewpoint', 0.5, 3],
    ['DCA', 'Devil\'s Cataract', 0.5, 3],
    ['DAN', 'Danger Point', 0.5, 3],
    ['RAI', 'Rainforest walk', 0.5, 2, 'am'],
    ['LUN', 'Lunar rainbow at full moon', 0.5, 2, 'pm'],
    ['LIV', 'Livingstone statue', 0.5, 3],
    ['FLH', 'Flight of Angels helicopter', 0.5, 3],
    ['MIC', 'Microlight over the falls', 0.5, 3],
    ['ZAM', 'Zambian side, Knife-Edge Bridge', 0.5, 3],
    ['DEV', 'Devil\'s Pool on Livingstone Island', 0.5, 3],
    ['ANG', 'Angel\'s Pool', 0.5, 3],
  ],
  bridgeAndGorge: [
    ['BRI', 'Victoria Falls Bridge', 0.5, 3],
    ['BUN', 'Bridge bungy', 0.5, 2],
    ['SWI', 'Gorge swing', 0.5, 2],
    ['ZIP', 'Zip line', 0.5, 2],
    ['BTO', 'Bridge tour', 0.5, 2],
    ['RAF', 'Zambezi white-water rafting', 1, 2],
    ['BAT', 'Batoka Gorge hike', 0.5, 2],
  ],
  river: [
    ['SUN', 'Sunset cruise on the Zambezi', 0.5, 2, 'pm'],
    ['CAN', 'Upper Zambezi canoeing', 0.5, 2],
    ['FIS', 'Tigerfish fishing', 0.5, 2],
    ['JET', 'Jet boat', 0.5, 2],
  ],
  town: [
    ['HOT', 'Victoria Falls Hotel high tea', 0.5, 3, 'pm'],
    ['LOO', 'Lookout Café', 0.5, 3],
    ['BOM', 'Boma dinner and drum show', 0.5, 2, 'pm'],
    ['ELM', 'Elephant\'s Walk craft village', 0.5, 3],
    ['VUL', 'Vulture feeding at Lookout', 0.5, 3],
    ['BIG', 'The Big Tree', 0.5, 3],
    ['CRO', 'Crocodile ranch', 0.5, 3],
    ['VIL', 'Village tour', 0.5, 3],
    ['VFA', 'Victoria Falls Airport', 0.5, 3],
  ],
  wildlifeNearTheFalls: [
    ['ZNP', 'Zambezi National Park', 1, 2],
    ['RHI', 'Walking with rhinos in Mosi-oa-Tunya', 0.5, 2],
    ['HOR', 'Horseback safari', 0.5, 2],
    ['ELE', 'Elephant encounter', 0.5, 2],
  ],
  dayTrips: [
    ['CHO', 'Chobe National Park', 1, 3],
    ['CHR', 'Chobe River boat safari', 1, 3],
    ['KAZ', 'Kazungula', 0.5, 3],
    ['HWA', 'Hwange National Park', 1, 3],
    ['LTZ', 'Livingstone town, Zambia', 1, 3],
    ['LMU', 'Livingstone Museum', 0.5, 3],
    ['MTO', 'Matobo Hills', 1, 3],
    ['GRZ', 'Great Zimbabwe', 1, 3],
    ['KAR', 'Lake Kariba houseboat', 1, 3],
    ['MAN', 'Mana Pools', 1, 3],
    ['OKA', 'Okavango Delta', 1, 3],
  ],
  transport: [
    ['$STE', 'Steam train over the bridge', 0.5, 2],
    ['$TRN', 'Train to Bulawayo', 0.5, 2],
    ['$FLT', 'Light aircraft', 0.5, 2],
    ['$TRF', 'Transfer van', 0.5, 2],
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
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
