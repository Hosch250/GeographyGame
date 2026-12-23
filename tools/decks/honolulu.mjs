// Honolulu destination deck (Grand Tour plan). City deck under the USA. Not balanced yet.
// The airport (HNL) and Waikiki are the hubs; TheBus circles the island, and inter-island flights leave HNL.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'HonoluluDeck',
  title: 'Honolulu',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.66, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  waikiki: [
    ['WAI', 'Waikiki Beach', 0.5, 1],
    ['SUR', 'Surf lesson', 0.5, 1, 'am'],
    ['DUK', 'Duke Kahanamoku statue', 0.5, 3],
    ['ROY', 'Royal Hawaiian mai tai', 0.5, 2, 'pm'],
    ['KAP', 'Kapiolani Park', 0.5, 3],
    ['ZOO', 'Honolulu Zoo', 0.5, 3],
    ['AQU', 'Waikiki Aquarium', 0.5, 3],
    ['LUA', 'Lū\'au', 0.5, 2, 'pm'],
    ['HUL', 'Hula show at Kūhiō Beach', 0.5, 2, 'pm'],
    ['INT', 'International Market Place', 0.5, 3],
  ],
  diamondHead: [
    ['DIA', 'Diamond Head summit', 0.5, 4, 'am'],
    ['KCC', 'KCC farmers\' market', 0.5, 4, 'am'],
  ],
  downtownAndChinatown: [
    ['IOL', 'ʻIolani Palace', 0.5, 2],
    ['KAM', 'King Kamehameha statue', 0.5, 2],
    ['CAP', 'State Capitol', 0.5, 2],
    ['CHT', 'Chinatown lei stands', 0.5, 1],
    ['HMA', 'Honolulu Museum of Art', 0.5, 2],
    ['ALO', 'Aloha Tower', 0.5, 3],
  ],
  pearlHarbor: [
    ['ARI', 'USS Arizona Memorial', 0.5, 2, 'am'],
    ['MIS', 'Battleship Missouri', 0.5, 2],
    ['AVI', 'Pearl Harbor Aviation Museum', 0.5, 2],
    ['BOW', 'USS Bowfin submarine', 0.5, 2],
  ],
  alaMoanaAndKakaAko: [
    ['ALA', 'Ala Moana Beach Park', 0.5, 2],
    ['KAK', 'Kakaʻako murals', 0.5, 2],
    ['POK', 'Poke and shave ice', 0.5, 2],
    ['BIS', 'Bishop Museum', 0.5, 2],
  ],
  nuUanuAndTheHills: [
    ['PAL', 'Nuʻuanu Pali Lookout', 0.5, 3],
    ['MAN', 'Mānoa Falls', 0.5, 2],
    ['TAN', 'Tantalus Lookout', 0.5, 2, 'pm'],
    ['PUN', 'Punchbowl Cemetery', 0.5, 2],
    ['LYO', 'Lyon Arboretum', 0.5, 2],
  ],
  eastOAhu: [
    ['HAN', 'Hanauma Bay snorkel', 0.5, 2, 'am'],
    ['HAL', 'Hālona Blowhole', 0.5, 2],
    ['MAK', 'Makapuʻu Lighthouse', 0.5, 2],
    ['SEA', 'Sea Life Park', 0.5, 2],
    ['WML', 'Waimānalo Beach', 0.5, 2],
    ['KOK', 'Koko Head stairs', 0.5, 2, 'am'],
  ],
  windward: [
    ['LAN', 'Lanikai Beach', 0.5, 1],
    ['KAI', 'Kailua kayak to the Mokes', 0.5, 3],
    ['PIL', 'Lanikai Pillbox hike', 0.5, 2, 'am'],
    ['BYO', 'Byōdō-in Temple', 0.5, 3],
    ['KUA', 'Kualoa Ranch', 1, 3],
    ['KAN', 'Kāneʻohe sandbar', 0.5, 2],
  ],
  northShore: [
    ['HLW', 'Haleʻiwa town', 0.5, 1],
    ['TUR', 'Laniākea turtles', 0.5, 3],
    ['WAM', 'Waimea Valley', 0.5, 3],
    ['PIP', 'Banzai Pipeline', 0.5, 3],
    ['SHR', 'Shrimp trucks at Kahuku', 0.5, 3],
    ['PCC', 'Polynesian Cultural Center', 1, 3],
    ['DOL', 'Dole Plantation', 0.5, 3],
    ['SHK', 'Shark cage dive', 0.5, 3],
  ],
  westSide: [
    ['KAE', 'Kaʻena Point', 1, 2],
    ['KOO', 'Ko Olina lagoons', 0.5, 2],
    ['HNL', 'Honolulu Airport', 0.5, 3],
  ],
  transport: [
    ['$BUS', 'TheBus', 0.5, 3],
    ['$TRO', 'Waikiki Trolley', 0.5, 2],
    ['$SKY', 'Skyline rail', 0.5, 2],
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
  ['$BUS', 'WAI'], ['$BUS', 'ALA'], ['$BUS', 'HNL'], ['$BUS', 'HLW'], ['$BUS', 'PCC'], ['$BUS', 'HAN'],
  ['$BUS', 'KAI'], ['$TRO', 'WAI'], ['$TRO', 'DIA'], ['$TRO', 'ALA'], ['$TRO', 'IOL'], ['$TRO', 'CHT'],
  ['$SKY', 'HNL'], ['$SKY', 'ARI'], ['$SKY', 'KOO'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['$TRO', 'ALA'], ['$TRO', 'IOL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
