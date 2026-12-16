// Iceland destination deck. Most places sit on one loop: the Ring Road is a full-day transport between its far
// stops, and domestic flights reach Akureyri, Egilsstaðir and the Westfjords. The highlands are cut to one day.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'IcelandDeck',
  title: 'Iceland',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 4.7 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  reykjavik: [
    ['HAL', 'Hallgrímskirkja', 0.5, 2],
    ['LAU', 'Laugavegur nightlife', 0.5, 2, 'pm'],
  ],
  harbour: [
    ['HAR', 'Harpa concert hall', 0.5, 2],
    ['SUN', 'Sun Voyager & the old harbour', 0.5, 2],
    ['WHA', 'Whale watching from Reykjavík', 0.5, 2],
  ],
  perlan: [['PER', 'Perlan', 0.5, 2]],
  skyLagoon: [['SKL', 'Sky Lagoon', 0.5, 2, 'pm']],
  reykjanes: [
    ['KEF', 'Keflavík Airport', 0.5, 2],
    ['BLU', 'Blue Lagoon', 0.5, 2],
    ['REY', 'Reykjanes volcanoes & the bridge between continents', 0.5, 2],
  ],
  goldenCircle: [
    ['THI', 'Þingvellir National Park', 0.5, 2],
    ['SIL', 'Silfra snorkelling', 0.5, 2],
    ['GEY', 'Geysir & Strokkur', 0.5, 2],
    ['GUL', 'Gullfoss', 0.5, 2],
  ],
  kerid: [
    ['KER', 'Kerið crater', 0.5, 2],
    ['SEC', 'Secret Lagoon (Flúðir)', 0.5, 2],
  ],
  hveragerdi: [['RDL', 'Reykjadalur hot river hike', 0.5, 2]],
  southCoast: [
    ['SEL', 'Seljalandsfoss', 0.5, 2],
    ['SKO', 'Skógafoss', 0.5, 2],
    ['SOL', 'Sólheimajökull glacier hike', 0.5, 2],
  ],
  vik: [
    ['DYR', 'Dyrhólaey', 0.5, 2],
    ['VIK', 'Reynisfjara black sand beach (Vík)', 0.5, 2],
  ],
  westman: [['VES', 'Westman Islands (Heimaey) puffins', 1, 2]],
  highlands: [
    ['THO', 'Þórsmörk', 1, 2],
    ['LML', 'Landmannalaugar', 1, 2],
  ],
  skaftafell: [
    ['SKA', 'Skaftafell & Svartifoss', 0.5, 2],
    ['FJA', 'Fjaðrárgljúfur canyon', 0.5, 2],
  ],
  jokulsarlon: [
    ['JOK', 'Jökulsárlón glacier lagoon & Diamond Beach', 0.5, 2],
    ['ICE', 'Vatnajökull ice cave tour', 1, 2],
  ],
  hofn: [
    ['HOF', 'Höfn', 0.5, 2],
    ['STO', 'Stokksnes & Vestrahorn', 0.5, 2],
  ],
  eastfjords: [
    ['EGI', 'Egilsstaðir', 0.5, 2],
    ['SEY', 'Seyðisfjörður', 0.5, 2],
    ['STE', 'Stuðlagil canyon', 0.5, 2],
  ],
  diamondCircle: [
    ['DET', 'Dettifoss', 0.5, 2],
    ['ASB', 'Ásbyrgi canyon', 0.5, 2],
    ['HUS', 'Húsavík whale watching', 0.5, 2],
  ],
  myvatn: [
    ['MYV', 'Mývatn Nature Baths', 0.5, 2],
    ['HVE', 'Hverir geothermal area', 0.5, 2],
    ['DIM', 'Dimmuborgir lava fields', 0.5, 2],
  ],
  akureyri: [
    ['AEY', 'Akureyri', 0.5, 3],
    ['GOD', 'Goðafoss', 0.5, 2],
    ['FOR', 'Forest Lagoon', 0.5, 2, 'pm'],
  ],
  trollPeninsula: [['SIG', 'Siglufjörður & the Troll Peninsula', 1, 2]],
  vatnsnes: [['HVI', 'Hvítserkur & Vatnsnes seals', 0.5, 2]],
  borgarfjordur: [
    ['HRA', 'Hraunfossar & Deildartunguhver', 0.5, 2],
    ['LAJ', 'Langjökull ice tunnel', 1, 2],
  ],
  snaefellsnes: [
    ['KIR', 'Kirkjufell', 0.5, 2],
    ['ARN', 'Arnarstapi & Hellnar', 0.5, 2],
    ['DJU', 'Djúpalónssandur', 0.5, 2],
  ],
  westfjords: [
    ['DYN', 'Dynjandi', 1, 2],
    ['LAT', 'Látrabjarg bird cliffs', 1, 2],
  ],
  katla: [['KAT', 'Katla ice cave', 1, 2]],
  glymur: [['GLY', 'Glymur waterfall hike', 1, 2]],
  fagradalsfjall: [['FAG', 'Fagradalsfjall lava fields hike', 1, 2]],
  kerlingarfjoll: [['KRL', 'Kerlingarfjöll geothermal mountains', 1, 2]],
  askja: [['ASK', 'Askja caldera & Víti crater', 1, 2]],
  grimsey: [['GRI', 'Grímsey & the Arctic Circle', 1, 2]],
  aurora: [['NOR', 'Northern lights hunt', 0.5, 2, 'pm']],
  transport: [
    ['$R1', 'Ring Road drive', 1, 2],
    ['$DF', 'Domestic flight from Reykjavík', 0.5, 2],
  ],
};

export const links = [
  // Reykjavík and Reykjanes
  ['LAU', 'HAR'], ['PER', 'HAL'], ['SKL', 'PER'], ['KEF', 'SUN'], ['KEF', 'PER'],
  // the Golden Circle and the south coast
  ['THI', 'HAL'], ['KER', 'RDL'], ['RDL', 'PER'], ['RDL', 'SEL'], ['SEC', 'GUL'],
  ['VES', 'SEL'], ['THO', 'SEL'], ['LML', 'SEC'], ['southCoast', 'vik'], ['VIK', 'FJA'],
  // the south-east and the east
  ['SKA', 'JOK'], ['JOK', 'HOF'], ['HOF', 'EGI'], ['STE', 'DET'], ['EGI', 'MYV'],
  // the north
  ['DET', 'HVE'], ['myvatn', 'GOD'], ['HUS', 'AEY'], ['SIG', 'AEY'], ['HVI', 'AEY'], ['HVI', 'HRA'],
  // the west
  ['HRA', 'HAL'], ['HRA', 'KIR'], ['ARN', 'SUN'], ['KIR', 'DYN'],
  // northern lights on the south coast and at Mývatn
  ['NOR', 'VIK'], ['NOR', 'MYV'],
  ['$R1', 'VIK'], ['$R1', 'JOK'], ['$R1', 'EGI'], ['$R1', 'AEY'],
  ['$DF', 'PER'], ['$DF', 'AEY'], ['$DF', 'EGI'], ['$DF', 'DYN'],
  // further day trips
  ['ICE', 'SKA'], ['LAJ', 'GUL'], ['KAT', 'VIK'], ['KAT', 'SOL'], ['GLY', 'HRA'], ['GLY', 'LAU'], ['FAG', 'REY'],
  ['KRL', 'GUL'], ['KRL', 'LML'], ['ASK', 'MYV'], ['GRI', 'AEY'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
