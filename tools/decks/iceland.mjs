// Iceland destination deck. Most places sit on one loop: the Ring Road is a full-day transport between its far
// stops, and domestic flights reach Akureyri, Egilsstaðir and the Westfjords. The highlands are cut to one day.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'IcelandDeck',
  title: 'Iceland',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.76, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  reykjavik: [
    ['HAL', 'Hallgrímskirkja', 0.5, 2],
    ['LAU', 'Laugavegur nightlife', 0.5, 1, 'pm'],
    ['NAT', 'National Museum of Iceland', 0.5, 1],
    ['TJO', 'Tjörnin pond & City Hall', 0.5, 1],
    ['BAE', 'Bæjarins Beztu hot dog', 0.5, 1],
    ['LGL', 'Laugardalslaug pool', 0.5, 1],
  ],
  harbour: [
    ['HAR', 'Harpa concert hall', 0.5, 1],
    ['SUN', 'Sun Voyager & the old harbour', 0.5, 2],
    ['WHA', 'Whale watching from Reykjavík', 0.5, 1],
    ['VID', 'Viðey island', 0.5, 1],
    ['FLE', 'FlyOver Iceland', 0.5, 1],
    ['HAF', 'Hafnarhús art museum', 0.5, 1],
  ],
  perlan: [['PER', 'Perlan', 0.5, 1]],
  skyLagoon: [['SKL', 'Sky Lagoon', 0.5, 1, 'pm']],
  reykjanes: [
    ['KEF', 'Keflavík Airport', 0.5, 1],
    ['BLU', 'Blue Lagoon', 0.5, 1],
    ['REY', 'Reykjanes volcanoes & the bridge between continents', 0.5, 1],
    ['GUN', 'Gunnuhver hot spring', 0.5, 1],
    ['KRV', 'Seltún & Kleifarvatn', 0.5, 1],
  ],
  goldenCircle: [
    ['THI', 'Þingvellir National Park', 0.5, 2],
    ['SIL', 'Silfra snorkelling', 0.5, 2],
    ['GEY', 'Geysir & Strokkur', 0.5, 2],
    ['GUL', 'Gullfoss', 0.5, 2],
    ['FRI', 'Friðheimar tomato greenhouse lunch', 0.5, 2],
    ['EFS', 'Efstidalur farm ice cream', 0.5, 2],
    ['FON', 'Laugarvatn Fontana', 0.5, 2],
    ['BRU', 'Brúarfoss', 0.5, 2],
  ],
  kerid: [
    ['KER', 'Kerið crater', 0.5, 1],
    ['SEC', 'Secret Lagoon (Flúðir)', 0.5, 1],
  ],
  hveragerdi: [['RDL', 'Reykjadalur hot river hike', 0.5, 1]],
  southCoast: [
    ['SEL', 'Seljalandsfoss', 0.5, 2],
    ['SKO', 'Skógafoss', 0.5, 2],
    ['SOL', 'Sólheimajökull glacier hike', 0.5, 2],
    ['SVL', 'Seljavallalaug pool', 0.5, 2],
    ['GLJ', 'Gljúfrabúi', 0.5, 2],
    ['LHM', 'LAVA Centre, Hvolsvöllur', 0.5, 2],
    ['PLN', 'Sólheimasandur plane wreck', 0.5, 2],
  ],
  vik: [
    ['DYR', 'Dyrhólaey', 0.5, 2],
    ['VIK', 'Reynisfjara black sand beach (Vík)', 0.5, 2],
    ['ELD', 'Eldhraun moss lava field', 0.5, 2],
  ],
  westman: [['VES', 'Westman Islands (Heimaey) puffins', 1, 1]],
  highlands: [
    ['THO', 'Þórsmörk', 1, 1],
    ['LML', 'Landmannalaugar', 1, 1],
  ],
  skaftafell: [
    ['SKA', 'Skaftafell & Svartifoss', 0.5, 1],
    ['FJA', 'Fjaðrárgljúfur canyon', 0.5, 1],
  ],
  jokulsarlon: [
    ['JOK', 'Jökulsárlón glacier lagoon & Diamond Beach', 0.5, 1],
    ['ICE', 'Vatnajökull ice cave tour', 1, 1],
  ],
  hofn: [
    ['HOF', 'Höfn', 0.5, 1],
    ['STO', 'Stokksnes & Vestrahorn', 0.5, 1],
    ['HFT', 'Hoffell hot tubs', 0.5, 1],
  ],
  eastfjords: [
    ['EGI', 'Egilsstaðir', 0.5, 2],
    ['SEY', 'Seyðisfjörður', 0.5, 1],
    ['STE', 'Stuðlagil canyon', 0.5, 1],
    ['BEP', 'Borgarfjörður eystri puffins', 0.5, 1],
    ['HEN', 'Hengifoss', 0.5, 1],
    ['DJV', 'Djúpivogur', 0.5, 1],
  ],
  diamondCircle: [
    ['DET', 'Dettifoss', 0.5, 1],
    ['ASB', 'Ásbyrgi canyon', 0.5, 1],
    ['HUS', 'Húsavík whale watching', 0.5, 1],
    ['HLJ', 'Hljóðaklettar echo rocks', 0.5, 1],
    ['GEO', 'GeoSea baths, Húsavík', 0.5, 1],
  ],
  myvatn: [
    ['MYV', 'Mývatn Nature Baths', 0.5, 2],
    ['HVE', 'Hverir geothermal area', 0.5, 2],
    ['DIM', 'Dimmuborgir lava fields', 0.5, 1],
    ['GRJ', 'Grjótagjá cave', 0.5, 1],
    ['SKU', 'Skútustaðagígar pseudocraters', 0.5, 1],
    ['KRF', 'Krafla & the Víti crater', 0.5, 1],
  ],
  akureyri: [
    ['AEY', 'Akureyri', 0.5, 2],
    ['GOD', 'Goðafoss', 0.5, 2],
    ['FOR', 'Forest Lagoon', 0.5, 1, 'pm'],
    ['HRI', 'Hrísey island', 0.5, 1],
    ['BOT', 'Akureyri botanical garden', 0.5, 1],
    ['HAU', 'Hauganes hot tubs', 0.5, 1],
  ],
  trollPeninsula: [['SIG', 'Siglufjörður & the Troll Peninsula', 1, 1]],
  vatnsnes: [['HVI', 'Hvítserkur & Vatnsnes seals', 0.5, 1]],
  borgarfjordur: [
    ['HRA', 'Hraunfossar & Deildartunguhver', 0.5, 2],
    ['LAJ', 'Langjökull ice tunnel', 1, 1],
    ['BRG', 'Settlement Centre, Borgarnes', 0.5, 1],
    ['KRS', 'Krauma baths', 0.5, 1],
  ],
  snaefellsnes: [
    ['KIR', 'Kirkjufell', 0.5, 2],
    ['ARN', 'Arnarstapi & Hellnar', 0.5, 2],
    ['DJU', 'Djúpalónssandur', 0.5, 2],
    ['BUD', 'Búðir black church', 0.5, 2],
    ['SNJ', 'Snæfellsjökull', 0.5, 2],
    ['STY', 'Stykkishólmur', 0.5, 2],
    ['YTR', 'Ytri Tunga seals', 0.5, 1],
  ],
  westfjords: [
    ['DYN', 'Dynjandi', 1, 1],
    ['LAT', 'Látrabjarg bird cliffs', 1, 1],
    ['ISA', 'Ísafjörður', 0.5, 1],
    ['RAU', 'Rauðisandur', 0.5, 1],
  ],
  katla: [['KAT', 'Katla ice cave', 1, 1]],
  glymur: [['GLY', 'Glymur waterfall hike', 1, 1]],
  fagradalsfjall: [['FAG', 'Fagradalsfjall lava fields hike', 1, 1]],
  kerlingarfjoll: [['KRL', 'Kerlingarfjöll geothermal mountains', 1, 1]],
  askja: [['ASK', 'Askja caldera & Víti crater', 1, 1]],
  grimsey: [['GRI', 'Grímsey & the Arctic Circle', 1, 1]],
  aurora: [['NOR', 'Northern lights hunt', 0.5, 1, 'pm']],
  transport: [
    ['$R1', 'Ring Road drive', 1, 1],
    ['$DF', 'Domestic flight from Reykjavík', 0.5, 1],
    ['$HER', 'Herjólfur ferry', 0.5, 2],
    ['$BAL', 'Baldur ferry across Breiðafjörður', 0.5, 2],
    ['$KJO', 'Kjölur highland bus', 0.5, 2],
    ['$SAE', 'Sæfari ferry to Grímsey', 0.5, 1],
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
  // retune: transport lines and new links
  ['$HER', 'southCoast'], ['$HER', 'westman'], ['$BAL', 'snaefellsnes'], ['$BAL', 'westfjords'], ['$KJO', 'goldenCircle'], ['$KJO', 'kerlingarfjoll'], ['$KJO', 'akureyri'],
  ['$SAE', 'akureyri'], ['$SAE', 'grimsey'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
