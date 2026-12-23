// South Africa destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Cape Town (CPT) and Johannesburg (JNB) are the hubs; a rental car does the Garden Route, the Blue Train joins the two, and domestic flights reach Durban and Kruger.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SouthafricaDeck',
  title: 'South Africa',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.75, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  capeTown: [
    ['CPT', 'Cape Town Airport', 0.5, 2],
    ['TAB', 'Table Mountain', 0.5, 2, 'am'],
    ['LIO', 'Lion\'s Head at sunset', 0.5, 2, 'pm'],
    ['ROB', 'Robben Island', 0.5, 2],
    ['VAW', 'V&A Waterfront', 0.5, 2],
    ['BOK', 'Bo-Kaap', 0.5, 2],
    ['KIR', 'Kirstenbosch Gardens', 0.5, 2],
    ['ZEI', 'Zeitz MOCAA', 0.5, 2],
    ['CAM', 'Camps Bay', 0.5, 2],
    ['CAP', 'Cape Point', 1, 2],
    ['BOU', 'Boulders Beach penguins', 0.5, 2],
    ['CHA', 'Chapman\'s Peak Drive', 0.5, 2],
    ['SHK', 'Shark cage diving', 1, 2],
  ],
  winelandsAndTheWesternCape: [
    ['STE', 'Stellenbosch', 1, 2],
    ['FRA', 'Franschhoek Wine Tram', 1, 2],
    ['PAA', 'Paarl', 1, 2],
    ['HER', 'Hermanus whale watching', 1, 2],
    ['CED', 'Cederberg', 1, 2],
    ['WCN', 'West Coast flowers', 1, 2],
    ['CAG', 'Cape Agulhas', 1, 2],
  ],
  gardenRoute: [
    ['KNY', 'Knysna', 1, 2],
    ['PLE', 'Plettenberg Bay', 1, 2],
    ['TSI', 'Tsitsikamma suspension bridge', 1, 2],
    ['BLO', 'Bloukrans bungy', 0.5, 2],
    ['OUD', 'Oudtshoorn ostriches', 1, 2],
    ['CAN', 'Cango Caves', 0.5, 2],
    ['WIL', 'Wilderness', 1, 2],
    ['ADD', 'Addo Elephant Park', 1, 2],
    ['JEF', 'Jeffreys Bay surf', 1, 2],
  ],
  johannesburgAndPretoria: [
    ['JNB', 'Johannesburg Airport', 0.5, 2],
    ['APA', 'Apartheid Museum', 0.5, 2],
    ['SOW', 'Soweto', 0.5, 2],
    ['MAB', 'Maboneng', 0.5, 2],
    ['CON', 'Constitution Hill', 0.5, 2],
    ['PRE', 'Pretoria\'s Union Buildings', 0.5, 2],
    ['CRA', 'Cradle of Humankind', 1, 2],
    ['PIL', 'Pilanesberg', 1, 2],
    ['SUN', 'Sun City', 1, 2],
  ],
  krugerAndMpumalanga: [
    ['KRU', 'Kruger game drive', 1, 2],
    ['KRN', 'Kruger night drive', 0.5, 2, 'pm'],
    ['SAB', 'Sabi Sands private reserve', 1, 2],
    ['PAN', 'Panorama Route', 1, 2],
    ['BRC', 'Blyde River Canyon', 1, 2],
    ['GOD', 'God\'s Window', 0.5, 2],
    ['BOR', 'Bourke\'s Luck Potholes', 0.5, 2],
    ['PIG', 'Pilgrim\'s Rest', 0.5, 2],
  ],
  kwazuluNatal: [
    ['DUR', 'Durban\'s Golden Mile', 1, 2],
    ['BUN', 'Bunny chow', 0.5, 2],
    ['ISI', 'iSimangaliso Wetland', 1, 2],
    ['HLU', 'Hluhluwe-iMfolozi rhinos', 1, 2],
    ['DRA', 'Drakensberg', 1, 2],
    ['SAN', 'Sani Pass', 1, 2],
    ['BAT', 'Battlefields', 1, 2],
  ],
  furtherAfield: [
    ['WIC', 'Wild Coast', 1, 2],
    ['KAL', 'Kgalagadi', 1, 2],
    ['AUG', 'Augrabies Falls', 1, 2],
    ['NAM', 'Namaqualand flowers', 1, 2],
  ],
  experiences: [
    ['BRA', 'Braai', 0.5, 1, 'pm'],
    ['TOW', 'Township tour', 0.5, 2],
  ],
  transport: [
    ['$BLU', 'Blue Train', 0.5, 2],
    ['$GAU', 'Gautrain', 0.5, 2],
    ['$CAR', 'Rental car', 0.5, 2],
    ['$FLT', 'Domestic flight', 0.5, 2],
    ['$CAB', 'Table Mountain cableway', 0.5, 2],
  ],
};

export const links = [
  // Cape Town
  ['CPT', 'VAW'], ['VAW', 'ZEI'], ['VAW', 'ROB'], ['VAW', 'BOK'], ['BOK', 'TAB'], ['TAB', 'LIO'], ['LIO', 'CAM'],
  ['CAM', 'CHA'], ['CHA', 'CAP'], ['CAP', 'BOU'], ['BOU', 'KIR'], ['KIR', 'TAB'], ['CPT', 'KIR'],
  // the Winelands and the Western Cape
  ['CPT', 'STE'], ['STE', 'FRA'], ['FRA', 'PAA'], ['PAA', 'WCN'], ['WCN', 'CED'], ['STE', 'HER'], ['HER', 'SHK'],
  ['HER', 'CAG'],
  // the Garden Route
  ['CAG', 'WIL'], ['WIL', 'KNY'], ['KNY', 'PLE'], ['PLE', 'TSI'], ['TSI', 'BLO'], ['TSI', 'JEF'], ['JEF', 'ADD'],
  ['WIL', 'OUD'], ['OUD', 'CAN'],
  // Johannesburg and Pretoria
  ['JNB', 'APA'], ['APA', 'SOW'], ['MAB', 'CON'], ['CON', 'PRE'], ['JNB', 'MAB'], ['CRA', 'PIL'], ['PIL', 'SUN'],
  ['PRE', 'CRA'],
  // Kruger and Mpumalanga
  ['KRU', 'KRN'], ['KRU', 'SAB'], ['SAB', 'PAN'], ['PAN', 'BRC'], ['BRC', 'GOD'], ['GOD', 'BOR'], ['PAN', 'PIG'],
  ['PIG', 'PRE'],
  // KwaZulu-Natal
  ['DUR', 'BUN'], ['DUR', 'ISI'], ['ISI', 'HLU'], ['HLU', 'BAT'], ['BAT', 'DRA'], ['DRA', 'SAN'], ['BAT', 'JNB'],
  // further afield
  ['ADD', 'WIC'], ['WIC', 'DUR'], ['KAL', 'AUG'], ['AUG', 'NAM'], ['NAM', 'CED'],
  // experiences
  ['BRA', 'CAM'], ['TOW', 'SOW'],
  // transport
  ['$BLU', 'CPT'], ['$BLU', 'PRE'], ['$GAU', 'JNB'], ['$GAU', 'PRE'], ['$GAU', 'MAB'], ['$CAR', 'CAP'],
  ['$CAR', 'STE'], ['$CAR', 'HER'], ['$CAR', 'KNY'], ['$CAR', 'ADD'], ['$CAR', 'PAN'], ['$CAR', 'DRA'],
  ['$CAR', 'KAL'], ['$FLT', 'CPT'], ['$FLT', 'JNB'], ['$FLT', 'DUR'], ['$FLT', 'KRU'], ['$FLT', 'PLE'],
  ['$CAB', 'TAB'], ['$CAB', 'CAM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
