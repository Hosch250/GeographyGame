// South Africa destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Cape Town (CPT) and Johannesburg (JNB) are the hubs; a rental car does the Garden Route, the Blue Train joins the two, and domestic flights reach Durban and Kruger.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SouthafricaDeck',
  title: 'South Africa',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.77, 0.1% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  capeTown: [
    ['CPT', 'Cape Town Airport', 0.5, 2],
    ['TAB', 'Table Mountain', 0.5, 1, 'am'],
    ['LIO', 'Lion\'s Head at sunset', 0.5, 1, 'pm'],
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
    ['DSM', 'District Six Museum and the Company\'s Garden', 0.5, 2],
    ['MUZ', 'Muizenberg beach huts', 0.5, 2],
  ],
  winelandsAndTheWesternCape: [
    ['STE', 'Stellenbosch', 1, 1],
    ['FRA', 'Franschhoek Wine Tram', 1, 1],
    ['PAA', 'Paarl', 1, 1],
    ['HER', 'Hermanus whale watching', 1, 1],
    ['CED', 'Cederberg', 1, 1],
    ['WCN', 'West Coast flowers', 1, 1],
    ['CAG', 'Cape Agulhas', 1, 1],
    ['BAB', 'Babylonstoren garden', 0.5, 1],
  ],
  gardenRoute: [
    ['KNY', 'Knysna', 1, 2],
    ['PLE', 'Plettenberg Bay', 1, 2],
    ['TSI', 'Tsitsikamma suspension bridge', 1, 1],
    ['BLO', 'Bloukrans bungy', 0.5, 2],
    ['OUD', 'Oudtshoorn ostriches', 1, 1],
    ['CAN', 'Cango Caves', 0.5, 2],
    ['WIL', 'Wilderness', 1, 2],
    ['ADD', 'Addo Elephant Park', 1, 2],
    ['JEF', 'Jeffreys Bay surf', 1, 1],
    ['RBG', 'Robberg Peninsula', 0.5, 2],
  ],
  johannesburgAndPretoria: [
    ['JNB', 'Johannesburg Airport', 0.5, 2],
    ['APA', 'Apartheid Museum', 0.5, 2],
    ['SOW', 'Soweto', 0.5, 2],
    ['MAB', 'Maboneng', 0.5, 2],
    ['CON', 'Constitution Hill', 0.5, 2],
    ['PRE', 'Pretoria\'s Union Buildings', 0.5, 2],
    ['CRA', 'Cradle of Humankind', 1, 2],
    ['PIL', 'Pilanesberg', 1, 1],
    ['SUN', 'Sun City', 1, 1],
    ['LIL', 'Liliesleaf Farm', 0.5, 1],
  ],
  krugerAndMpumalanga: [
    ['KRU', 'Kruger game drive', 1, 1],
    ['KRN', 'Kruger night drive', 0.5, 1, 'pm'],
    ['SAB', 'Sabi Sands private reserve', 1, 1],
    ['PAN', 'Panorama Route', 1, 1],
    ['BRC', 'Blyde River Canyon', 1, 1],
    ['GOD', 'God\'s Window', 0.5, 1],
    ['BOR', 'Bourke\'s Luck Potholes', 0.5, 1],
    ['PIG', 'Pilgrim\'s Rest', 0.5, 1],
    ['GGL', 'Graskop Gorge lift', 0.5, 1],
  ],
  kwazuluNatal: [
    ['DUR', 'Durban\'s Golden Mile', 1, 1],
    ['BUN', 'Bunny chow', 0.5, 1],
    ['ISI', 'iSimangaliso Wetland', 1, 1],
    ['HLU', 'Hluhluwe-iMfolozi rhinos', 1, 1],
    ['DRA', 'Drakensberg', 1, 1],
    ['SAN', 'Sani Pass', 1, 1],
    ['BAT', 'Battlefields', 1, 1],
    ['VSM', 'Victoria Street Market, Durban', 0.5, 1],
  ],
  furtherAfield: [
    ['WIC', 'Wild Coast', 1, 1],
    ['KAL', 'Kgalagadi', 1, 1],
    ['AUG', 'Augrabies Falls', 1, 1],
    ['NAM', 'Namaqualand flowers', 1, 1],
    ['VOD', 'Valley of Desolation, Graaff-Reinet', 1, 1],
  ],
  experiences: [
    ['BRA', 'Braai', 0.5, 1, 'pm'],
    ['TOW', 'Township tour', 0.5, 1],
  ],
  transport: [
    ['$BLU', 'Blue Train', 0.5, 1],
    ['$GAU', 'Gautrain', 0.5, 1],
    ['$CAB', 'Table Mountain cableway', 0.5, 1],
    ['$GRD', 'Garden Route drive', 0.5, 2],
    ['$FJC', 'Flight Johannesburg–Cape Town', 0.5, 1],
    ['$FJD', 'Flight Johannesburg–Durban', 0.5, 1],
    ['$FSK', 'Flight to Skukuza', 0.5, 1],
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
  ['$BLU', 'CPT'], ['$BLU', 'PRE'], ['$GAU', 'JNB'], ['$GAU', 'PRE'], ['$GAU', 'MAB'], 
  
  ['$CAB', 'TAB'], ['$CAB', 'CAM'],
  // retune: transport lines and new links
  ['$GRD', 'capeTown'], ['$GRD', 'HER'], ['$GRD', 'KNY'], ['$GRD', 'WIL'], ['$GRD', 'PLE'], ['$GRD', 'RBG'], ['$FJC', 'JNB'],
  ['$FJC', 'CPT'], ['$FJD', 'JNB'], ['$FJD', 'DUR'], ['$FSK', 'JNB'], ['$FSK', 'KRU'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
