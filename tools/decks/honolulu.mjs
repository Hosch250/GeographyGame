// Honolulu destination deck (Grand Tour plan). City deck under the USA. Not balanced yet.
// The airport (HNL) and Waikiki are the hubs; TheBus circles the island, and inter-island flights leave HNL.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'HonoluluDeck',
  title: 'Honolulu',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  waikiki: [
    ['WAI', 'Waikiki Beach', 0.5, 2],
    ['SUR', 'Surf lesson', 0.5, 2, 'am'],
    ['DUK', 'Duke Kahanamoku statue', 0.5, 2],
    ['ROY', 'Royal Hawaiian mai tai', 0.5, 2, 'pm'],
    ['KAP', 'Kapiolani Park', 0.5, 2],
    ['ZOO', 'Honolulu Zoo', 0.5, 2],
    ['AQU', 'Waikiki Aquarium', 0.5, 3],
    ['LUA', 'Lū\'au', 0.5, 2, 'pm'],
    ['HUL', 'Hula show at Kūhiō Beach', 0.5, 2, 'pm'],
    ['INT', 'International Market Place', 0.5, 2],
  ],
  diamondHead: [
    ['DIA', 'Diamond Head summit', 0.5, 2, 'am'],
    ['KCC', 'KCC farmers\' market', 0.5, 2, 'am'],
  ],
  downtownAndChinatown: [
    ['IOL', 'ʻIolani Palace', 0.5, 3],
    ['KAM', 'King Kamehameha statue', 0.5, 3],
    ['CAP', 'State Capitol', 0.5, 3],
    ['CHT', 'Chinatown lei stands', 0.5, 3],
    ['HMA', 'Honolulu Museum of Art', 0.5, 3],
    ['ALO', 'Aloha Tower', 0.5, 3],
  ],
  pearlHarbor: [
    ['ARI', 'USS Arizona Memorial', 0.5, 2, 'am'],
    ['MIS', 'Battleship Missouri', 0.5, 2],
    ['AVI', 'Pearl Harbor Aviation Museum', 0.5, 2],
    ['BOW', 'USS Bowfin submarine', 0.5, 2],
  ],
  alaMoanaAndKakaAko: [
    ['ALA', 'Ala Moana Beach Park', 0.5, 3],
    ['KAK', 'Kakaʻako murals', 0.5, 3],
    ['POK', 'Poke and shave ice', 0.5, 3],
    ['BIS', 'Bishop Museum', 0.5, 3],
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
    ['LAN', 'Lanikai Beach', 0.5, 3],
    ['KAI', 'Kailua kayak to the Mokes', 0.5, 3],
    ['PIL', 'Lanikai Pillbox hike', 0.5, 2, 'am'],
    ['BYO', 'Byōdō-in Temple', 0.5, 2],
    ['KUA', 'Kualoa Ranch', 1, 2],
    ['KAN', 'Kāneʻohe sandbar', 0.5, 3],
  ],
  northShore: [
    ['HLW', 'Haleʻiwa town', 0.5, 3],
    ['TUR', 'Laniākea turtles', 0.5, 2],
    ['WAM', 'Waimea Valley', 0.5, 2],
    ['PIP', 'Banzai Pipeline', 0.5, 3],
    ['SHR', 'Shrimp trucks at Kahuku', 0.5, 3],
    ['PCC', 'Polynesian Cultural Center', 1, 3],
    ['DOL', 'Dole Plantation', 0.5, 3],
    ['SHK', 'Shark cage dive', 0.5, 3],
  ],
  westSide: [
    ['KAE', 'Kaʻena Point', 1, 3],
    ['KOO', 'Ko Olina lagoons', 0.5, 3],
    ['HNL', 'Honolulu Airport', 0.5, 3],
  ],
  transport: [
    ['$BUS', 'TheBus', 0.5, 3],
    ['$TRO', 'Waikiki Trolley', 0.5, 3],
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
  ['KAP', 'WAI'], ['WAI', 'ZOO'], ['SUR', 'WAI'], ['DUK', 'WAI'], ['KAP', 'ROY'], ['AQU', 'LUA'], ['HUL', 'INT'], ['HLW', 'PCC'],
  ['SUR', 'ZOO'], ['DUK', 'ROY'], ['KAP', 'LUA'], ['AQU', 'WAI'], ['DOL', 'HLW'], ['DUK', 'HUL'], ['AQU', 'INT'], ['ALO', 'CHT'],
  ['PCC', 'TUR'], ['ROY', 'WAI'], ['KAP', 'SUR'], ['LUA', 'ZOO'], ['KAI', 'PAL'], ['HLW', 'WAM'], ['PIP', 'SHR'], ['PCC', 'SHK'],
  ['DOL', 'HNL'], ['$BUS', 'HAN'], ['DUK', 'INT'], ['AQU', 'HUL'], ['CHT', 'IOL'], ['ROY', 'SUR'], ['KAP', 'ZOO'], ['LUA', 'WAI'],
  ['ALO', 'HNL'], ['HAN', 'WML'], ['KAI', 'LAN'], ['BYO', 'KUA'], ['HLW', 'TUR'], ['PIP', 'WAM'], ['PCC', 'SHR'], ['DOL', 'SHK'],
  ['$BUS', 'ALA'], ['HUL', 'WAI'], ['INT', 'SUR'], ['CAP', 'CHT'], ['BIS', 'PAL'], ['DUK', 'KAP'], ['ROY', 'ZOO'], ['HUL', 'LUA'],
  ['IOL', 'KAM'], ['CHT', 'HMA'], ['ARI', 'HNL'], ['PAL', 'PUN'], ['HAN', 'MAK'], ['HAL', 'SEA'], ['KOK', 'WML'], ['LAN', 'PIL'],
  ['KAI', 'KUA'], ['BYO', 'KAN'], ['HLW', 'PIP'], ['TUR', 'WAM'], ['DOL', 'SHR'], ['$BUS', 'PCC'], ['$TRO', 'ALA'], ['AQU', 'SUR'],
  ['INT', 'WAI'], ['ALO', 'IOL'], ['HLW', 'SHK'], ['DUK', 'ZOO'], ['AQU', 'ROY'], ['HUL', 'KAP'], ['INT', 'LUA'], ['DIA', 'HAN'],
  ['CAP', 'KAM'], ['CHT', 'PUN'], ['ALO', 'HMA'], ['ALA', 'KAK'], ['PAL', 'TAN'], ['LYO', 'MAN'], ['HAL', 'MAK'], ['SEA', 'WML'],
  ['KAI', 'PIL'], ['BYO', 'LAN'], ['KUA', 'PCC'], ['PIP', 'TUR'], ['SHR', 'WAM'], ['$BUS', 'HNL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
