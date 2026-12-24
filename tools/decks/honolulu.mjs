// Honolulu destination deck (Grand Tour plan). City deck under the USA. Not balanced yet.
// The airport (HNL) and Waikiki are the hubs; TheBus circles the island, and inter-island flights leave HNL.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'HonoluluDeck',
  title: 'Honolulu',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 1.01, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  waikiki: [
    ['WAI', 'Waikiki Beach', 0.5, 2],
    ['SUR', 'Surf lesson', 0.5, 1, 'am'],
    ['DUK', 'Duke Kahanamoku statue', 0.5, 2],
    ['ROY', 'Royal Hawaiian mai tai', 0.5, 1, 'pm'],
    ['KAP', 'Kapiolani Park', 0.5, 2],
    ['ZOO', 'Honolulu Zoo', 0.5, 2],
    ['AQU', 'Waikiki Aquarium', 0.5, 2],
    ['LUA', 'Lū\'au', 0.5, 1, 'pm'],
    ['HUL', 'Hula show at Kūhiō Beach', 0.5, 1, 'pm'],
    ['INT', 'International Market Place', 0.5, 2],
  ],
  diamondHead: [
    ['DIA', 'Diamond Head summit', 0.5, 1, 'am'],
    ['KCC', 'KCC farmers\' market', 0.5, 1, 'am'],
  ],
  downtownAndChinatown: [
    ['IOL', 'ʻIolani Palace', 0.5, 1],
    ['KAM', 'King Kamehameha statue', 0.5, 1],
    ['CAP', 'State Capitol', 0.5, 1],
    ['CHT', 'Chinatown lei stands', 0.5, 2],
    ['HMA', 'Honolulu Museum of Art', 0.5, 1],
    ['ALO', 'Aloha Tower', 0.5, 2],
  ],
  pearlHarbor: [
    ['ARI', 'USS Arizona Memorial', 0.5, 1, 'am'],
    ['MIS', 'Battleship Missouri', 0.5, 1],
    ['AVI', 'Pearl Harbor Aviation Museum', 0.5, 1],
    ['BOW', 'USS Bowfin submarine', 0.5, 1],
  ],
  alaMoanaAndKakaAko: [
    ['ALA', 'Ala Moana Beach Park', 0.5, 2],
    ['KAK', 'Kakaʻako murals', 0.5, 2],
    ['POK', 'Poke and shave ice', 0.5, 1],
    ['BIS', 'Bishop Museum', 0.5, 2],
  ],
  nuUanuAndTheHills: [
    ['PAL', 'Nuʻuanu Pali Lookout', 0.5, 1],
    ['MAN', 'Mānoa Falls', 0.5, 1],
    ['TAN', 'Tantalus Lookout', 0.5, 1, 'pm'],
    ['PUN', 'Punchbowl Cemetery', 0.5, 1],
    ['LYO', 'Lyon Arboretum', 0.5, 1],
  ],
  eastOAhu: [
    ['HAN', 'Hanauma Bay snorkel', 0.5, 1, 'am'],
    ['HAL', 'Hālona Blowhole', 0.5, 1],
    ['MAK', 'Makapuʻu Lighthouse', 0.5, 1],
    ['SEA', 'Sea Life Park', 0.5, 1],
    ['WML', 'Waimānalo Beach', 0.5, 1],
    ['KOK', 'Koko Head stairs', 0.5, 1, 'am'],
  ],
  windward: [
    ['LAN', 'Lanikai Beach', 0.5, 2],
    ['KAI', 'Kailua kayak to the Mokes', 0.5, 2],
    ['PIL', 'Lanikai Pillbox hike', 0.5, 1, 'am'],
    ['BYO', 'Byōdō-in Temple', 0.5, 2],
    ['KUA', 'Kualoa Ranch', 1, 2],
    ['KAN', 'Kāneʻohe sandbar', 0.5, 1],
    ['OLO', 'Olomana three peaks hike', 1, 1],
    ['PMA', 'Kahana Valley and Crouching Lion', 1, 1],
  ],
  northShore: [
    ['HLW', 'Haleʻiwa town', 0.5, 2],
    ['TUR', 'Laniākea turtles', 0.5, 1],
    ['WAM', 'Waimea Valley', 0.5, 1],
    ['PIP', 'Banzai Pipeline', 0.5, 1],
    ['SHR', 'Shrimp trucks at Kahuku', 0.5, 1],
    ['PCC', 'Polynesian Cultural Center', 1, 2],
    ['DOL', 'Dole Plantation', 0.5, 2],
    ['SHK', 'Shark cage dive', 0.5, 1],
  ],
  westSide: [
    ['KAE', 'Kaʻena Point', 1, 1],
    ['KOO', 'Ko Olina lagoons', 0.5, 1],
    ['HNL', 'Honolulu Airport', 0.5, 2],
    ['FSH', 'Deep-sea fishing charter', 1, 1],
  ],
  neighborIslands: [
    ['MAU', 'Maui and Haleakalā', 1, 1],
    ['BIG', 'Big Island volcanoes', 1, 1],
    ['KUI', 'Kauaʻi and Nā Pali', 1, 1],
    ['MOL', 'Molokaʻi', 1, 1],
    ['LNI', 'Lānaʻi', 1, 1],
  ],
  maui: [
    ['PAI', 'Pāʻia town', 0.5, 1],
  ],
  bigIsland: [
    ['HFM', 'Hilo farmers market', 0.5, 1],
  ],
  kauai: [
    ['HNT', 'Hanalei town', 0.5, 1],
  ],
  molokaiLanai: [
    ['KNK', 'Kaunakakai', 0.5, 1],
    ['LCY', 'Lānaʻi City', 0.5, 1],
  ],
  transport: [
    ['$TRO', 'Waikiki Trolley', 0.5, 1],
    ['$SKY', 'Skyline rail', 0.5, 1],
    ['$B13', 'TheBus 13 and 20', 0.5, 2],
    ['$B20', 'TheBus 20 to Pearl Harbor', 0.5, 2],
    ['$B52', 'TheBus 52 to the North Shore', 0.5, 2],
    ['$B60', 'TheBus 60 round the windward side', 0.5, 2],
    ['$B23', 'TheBus 23 to Sea Life Park', 0.5, 2],
    ['$B40', 'TheBus 40 to the Waiʻanae coast', 0.5, 2],
    ['$B4', 'Buses into the valleys', 0.5, 2],
    ['$HAW', 'Inter-island flight', 0.5, 1],
    ['$MOK', 'Commuter flight to Molokaʻi and Lānaʻi', 0.5, 1],
  ],
};

export const links = [
  // Waikiki and Diamond Head
  ['WAI', 'SUR'], ['WAI', 'DUK'], ['DUK', 'ROY'], ['WAI', 'KAP'], ['KAP', 'ZOO'], ['KAP', 'AQU'], ['LUA', 'ROY'],
  ['HUL', 'DUK'], ['INT', 'ROY'], ['DIA', 'KAP'], ['KCC', 'DIA'],
  // downtown and Pearl Harbor
  ['IOL', 'KAM'], ['KAM', 'CAP'], ['CAP', 'IOL'], ['CHT', 'IOL'], ['HMA', 'CAP'], ['ALO', 'CHT'], ['ARI', 'MIS'],
  ['MIS', 'AVI'], ['ARI', 'BOW'], ['ARI', 'HNL'], ['HNL', 'ALO'],
  // Ala Moana and the hills
  ['ALA', 'KAK'], ['KAK', 'ALO'], ['POK', 'ALA'], ['BIS', 'CHT'], ['ALA', 'WAI'], ['PAL', 'BIS'], ['MAN', 'LYO'],
  ['TAN', 'PUN'], ['PUN', 'CHT'], ['MAN', 'TAN'],
  // the east and the windward side
  ['HAN', 'HAL'], ['HAL', 'MAK'], ['MAK', 'SEA'], ['SEA', 'WML'], ['KOK', 'HAN'], ['HAN', 'DIA'], ['WML', 'LAN'],
  ['LAN', 'KAI'], ['LAN', 'PIL'], ['BYO', 'KAN'], ['KAN', 'KUA'], ['PAL', 'KAI'], ['BYO', 'PAL'],
  // the North Shore and the west
  ['HLW', 'TUR'], ['TUR', 'WAM'], ['WAM', 'PIP'], ['PIP', 'SHR'], ['SHR', 'PCC'], ['PCC', 'KUA'], ['DOL', 'HLW'],
  ['SHK', 'HLW'], ['KAE', 'HLW'], ['KOO', 'HNL'], ['DOL', 'HNL'],
  // transport
  ['$TRO', 'WAI'], ['$TRO', 'DIA'], ['$TRO', 'ALA'], ['$TRO', 'IOL'], ['$TRO', 'CHT'],
  ['$SKY', 'HNL'], ['$SKY', 'ARI'], ['$SKY', 'KOO'],
  // retune: transport lines and new links
  ['$B13', 'waikiki'], ['$B13', 'alaMoanaAndKakaAko'], ['$B13', 'downtownAndChinatown'], ['$B20', 'waikiki'], ['$B20', 'pearlHarbor'], ['$B20', 'HNL'], ['$B52', 'alaMoanaAndKakaAko'],
  ['$B52', 'DOL'], ['$B52', 'northShore'], ['$B60', 'alaMoanaAndKakaAko'], ['$B60', 'windward'], ['$B60', 'PCC'], ['$B23', 'waikiki'], ['$B23', 'eastOAhu'],
  ['$B40', 'alaMoanaAndKakaAko'], ['$B40', 'westSide'], ['$B4', 'waikiki'], ['$B4', 'nuUanuAndTheHills'], ['$HAW', 'HNL'], ['$HAW', 'MAU'], ['$HAW', 'BIG'],
  ['$HAW', 'KUI'], ['$MOK', 'HNL'], ['$MOK', 'MOL'], ['$MOK', 'LNI'],
  // retune: transport lines and new links
  ['PAI', 'MAU'], ['HFM', 'BIG'], ['HNT', 'KUI'], ['KNK', 'MOL'], ['LCY', 'LNI'], ['$HAW', 'PAI'], ['$HAW', 'HFM'],
  ['$HAW', 'HNT'], ['$MOK', 'KNK'], ['$MOK', 'LCY'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['$TRO', 'ALA'], ['$TRO', 'IOL'], ['MAU', 'BIG'], ['MAU', 'KUI'], ['MAU', 'MOL'], ['MAU', 'LNI'], ['BIG', 'KUI'], ['BIG', 'MOL'],
  ['BIG', 'LNI'], ['KUI', 'MOL'], ['KUI', 'LNI'], ['MOL', 'LNI'], ['KNK', 'LCY'], ['PAI', 'HFM'], ['PAI', 'HNT'], ['HFM', 'HNT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
