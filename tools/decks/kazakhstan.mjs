// Kazakhstan destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Almaty (ALA) and Astana (NQZ) are the hubs; the Talgo and sleeper trains join the cities, and the west is a domestic flight.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'KazakhstanDeck',
  title: 'Kazakhstan',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.70, 0.1% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  almaty: [
    ['ALA', 'Almaty Airport', 0.5, 2],
    ['ZEN', 'Zenkov Cathedral', 0.5, 2],
    ['PAN', 'Panfilov Park', 0.5, 2],
    ['GRE', 'Green Bazaar', 0.5, 2],
    ['KOK', 'Kok-Tobe cable car', 0.5, 2],
    ['ARB', 'Arbat', 0.5, 2],
    ['CEN', 'Central State Museum', 0.5, 2],
    ['MED', 'Medeu', 0.5, 2],
    ['SHY', 'Shymbulak', 1, 2],
    ['BIG', 'Big Almaty Lake', 1, 2],
    ['BES', 'Beshbarmak dinner', 0.5, 1, 'pm'],
    ['APP', 'Apple orchards', 0.5, 2],
    ['KUM', 'Kumis tasting', 0.5, 2],
    ['ARA', 'Arasan baths', 0.5, 2],
    ['ART', 'Ile-Alatau hike', 1, 2],
  ],
  southeast: [
    ['CHA', 'Charyn Canyon', 1, 1],
    ['VAL', 'Valley of Castles', 0.5, 1],
    ['KOL', 'Kolsai Lakes', 1, 1],
    ['KAI', 'Kaindy sunken forest', 1, 1],
    ['SAT', 'Saty village', 1, 1],
    ['ALT', 'Altyn-Emel', 1, 1],
    ['SIN', 'Singing Dune', 1, 1],
    ['TAM', 'Tamgaly petroglyphs', 1, 1],
    ['KAP', 'Kapchagay', 1, 2],
    ['ASS', 'Assy Plateau', 1, 2],
    ['TUR', 'Turgen waterfalls', 1, 1],
    ['BAL', 'Lake Balkhash', 1, 1],
  ],
  astana: [
    ['NQZ', 'Astana Airport', 0.5, 2],
    ['BAY', 'Bayterek', 0.5, 2],
    ['KHA', 'Khan Shatyr', 0.5, 2],
    ['PEA', 'Palace of Peace', 0.5, 1],
    ['NUR', 'Nur-Astana Mosque', 0.5, 1],
    ['HAZ', 'Hazret Sultan Mosque', 0.5, 2],
    ['EXP', 'Nur Alem sphere', 0.5, 2],
    ['NMK', 'National Museum', 0.5, 2],
    ['BUR', 'Burabay lakes', 1, 1],
    ['KOR', 'Korgalzhyn flamingos', 1, 1],
    ['ALZ', 'ALZHIR memorial', 0.5, 1],
    ['KAR', 'Karaganda', 1, 1],
    ['KAL', 'Karlag museum', 0.5, 1],
  ],
  south: [
    ['SHM', 'Shymkent', 1, 1],
    ['TUK', 'Turkestan', 1, 1],
    ['YAS', 'Khoja Ahmed Yasawi Mausoleum', 0.5, 1],
    ['OTR', 'Otrar', 1, 1],
    ['SAU', 'Sauran', 1, 1],
    ['ARS', 'Arystan Bab', 0.5, 1],
    ['AKS', 'Aksu-Zhabagly', 1, 1],
    ['SAI', 'Sairam-Ugam', 1, 1],
    ['TAR', 'Taraz', 1, 1],
    ['BAI', 'Baikonur launch', 1, 1],
  ],
  west: [
    ['AKT', 'Aktau', 1, 1],
    ['CAS', 'Caspian shore', 1, 1],
    ['MAN', 'Mangystau', 1, 1],
    ['BOZ', 'Bozjyra', 1, 1],
    ['TUS', 'Torysh valley of balls', 1, 1],
    ['SHA', 'Shakpak Ata underground mosque', 1, 1],
    ['BEK', 'Beket Ata', 1, 1],
    ['ARL', 'Aral Sea ship graveyard', 1, 1],
  ],
  east: [
    ['KAT', 'Katon-Karagay', 1, 1],
    ['BEL', 'Belukha', 1, 1],
    ['MAR', 'Markakol Lake', 1, 1],
  ],
  transport: [
    ['$TAL', 'Talgo train', 1, 1],
    ['$MAR', 'Marshrutka', 0.5, 1],
    ['$OFF', 'Off-road jeep', 1, 1],
    ['$SAB', 'Sleeper Almaty–Balkhash–Astana', 1, 2],
    ['$SAT', 'Sleeper Almaty–Taraz–Aral', 1, 2],
    ['$FAK', 'Flight to Aktau', 0.5, 1],
    ['$FAL', 'Flight to the Altai', 0.5, 1],
    ['$TBU', 'Train to Burabay', 1, 1],
  ],
};

export const links = [
  // Almaty
  ['ALA', 'ZEN'], ['ZEN', 'PAN'], ['PAN', 'ARB'], ['ARB', 'GRE'], ['GRE', 'PAN'], ['ARB', 'KOK'], ['CEN', 'PAN'],
  ['ARA', 'ZEN'], ['BES', 'GRE'], ['KUM', 'GRE'], ['KOK', 'MED'], ['MED', 'SHY'], ['SHY', 'ART'], ['ART', 'BIG'],
  ['APP', 'KOK'],
  // the southeast
  ['ALA', 'CHA'], ['CHA', 'VAL'], ['CHA', 'KOL'], ['KOL', 'KAI'], ['KOL', 'SAT'], ['ALA', 'KAP'], ['KAP', 'ALT'],
  ['ALT', 'SIN'], ['KAP', 'TAM'], ['ALA', 'TUR'], ['TUR', 'ASS'], ['KAP', 'BAL'],
  // Astana
  ['NQZ', 'BAY'], ['BAY', 'KHA'], ['BAY', 'NMK'], ['BAY', 'EXP'], ['PEA', 'HAZ'], ['HAZ', 'NUR'], ['NUR', 'NMK'],
  ['NQZ', 'ALZ'], ['NQZ', 'KOR'], ['NQZ', 'BUR'], ['KAR', 'KAL'], ['KAR', 'NQZ'], ['KAR', 'BAL'],
  // the south
  ['SHM', 'TUK'], ['TUK', 'YAS'], ['YAS', 'ARS'], ['ARS', 'OTR'], ['TUK', 'SAU'], ['SHM', 'SAI'], ['SAI', 'AKS'],
  ['TAR', 'AKS'], ['TAR', 'ALA'],
  // the west
  ['TUK', 'BAI'], ['BAI', 'ARL'], ['ARL', 'BEK'], ['AKT', 'CAS'], ['AKT', 'MAN'], ['MAN', 'BOZ'], ['MAN', 'TUS'],
  ['MAN', 'SHA'], ['MAN', 'BEK'],
  // the east
  ['KAT', 'BEL'], ['KAT', 'MAR'],
  // transport
  ['$TAL', 'ALA'], ['$TAL', 'NQZ'], ['$TAL', 'SHM'], ['$TAL', 'TUK'], ['$TAL', 'KAR'], 
  ['$MAR', 'ALA'],
  ['$MAR', 'ZEN'], ['$MAR', 'MED'], ['$MAR', 'KAP'], ['$MAR', 'SHM'], 
  ['$OFF', 'MAN'], ['$OFF', 'BOZ'], ['$OFF', 'ARL'],
  ['$OFF', 'BEL'], ['$OFF', 'ASS'],
  // retune: transport lines and new links
  ['$SAB', 'almaty'], ['$SAB', 'BAL'], ['$SAB', 'KAR'], ['$SAB', 'KAL'], ['$SAB', 'NQZ'], ['$SAB', 'BAY'], ['$SAB', 'KHA'],
  ['$SAB', 'PEA'], ['$SAB', 'NUR'], ['$SAB', 'HAZ'], ['$SAB', 'EXP'], ['$SAB', 'NMK'], ['$SAT', 'almaty'], ['$SAT', 'TAR'],
  ['$SAT', 'BAI'], ['$SAT', 'ARL'], ['$FAK', 'ALA'], ['$FAK', 'AKT'], ['$FAL', 'NQZ'], ['$FAL', 'KAT'],
  // retune: transport lines and new links
  ['$TBU', 'NQZ'], ['$TBU', 'BAY'], ['$TBU', 'KHA'], ['$TBU', 'PEA'], ['$TBU', 'NUR'], ['$TBU', 'HAZ'], ['$TBU', 'EXP'],
  ['$TBU', 'NMK'], ['$TBU', 'BUR'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['CHA', 'ALT'], ['CHA', 'SIN'], ['CHA', 'BAL'], ['VAL', 'ALT'], ['VAL', 'SIN'], ['VAL', 'BAL'], ['KOL', 'ALT'], ['KOL', 'SIN'],
  ['KOL', 'BAL'], ['KAI', 'ALT'], ['KAI', 'SIN'], ['KAI', 'BAL'], ['SAT', 'ALT'], ['SAT', 'SIN'], ['SAT', 'BAL'], ['TUR', 'ALT'],
  ['TUR', 'SIN'], ['TUR', 'BAL'], ['BAL', 'ALT'], ['BAL', 'SIN'], ['BAL', 'TAM'], ['BAL', 'KAP'], ['BAL', 'ASS'], ['NQZ', 'BUR'],
  ['NQZ', 'KAR'], ['NQZ', 'KAL'], ['BAY', 'BUR'], ['BAY', 'KAR'], ['BAY', 'KAL'], ['KHA', 'BUR'], ['KHA', 'KAR'], ['KHA', 'KAL'],
  ['PEA', 'BUR'], ['PEA', 'KAR'], ['PEA', 'KAL'], ['NUR', 'BUR'], ['NUR', 'KAR'], ['NUR', 'KAL'], ['HAZ', 'BUR'], ['HAZ', 'KAR'],
  ['HAZ', 'KAL'], ['EXP', 'BUR'], ['EXP', 'KAR'], ['EXP', 'KAL'], ['NMK', 'BUR'], ['NMK', 'KAR'], ['NMK', 'KAL'], ['ALZ', 'BUR'],
  ['ALZ', 'KAR'], ['ALZ', 'KAL'], ['KOR', 'BUR'], ['KOR', 'KAR'], ['KOR', 'KAL'], ['BUR', 'KAR'], ['BUR', 'KAL'], ['BAI', 'SHM'],
  ['BAI', 'SAI'], ['BAI', 'AKS'], ['BAI', 'TUK'], ['BAI', 'YAS'], ['BAI', 'OTR'], ['BAI', 'SAU'], ['BAI', 'ARS'], ['BAI', 'TAR'],
  ['TAR', 'TUK'], ['TAR', 'YAS'], ['TAR', 'OTR'], ['TAR', 'SAU'], ['TAR', 'ARS'], ['ARL', 'AKT'], ['ARL', 'CAS'], ['ARL', 'MAN'],
  ['ARL', 'BOZ'], ['ARL', 'TUS'], ['ARL', 'SHA'], ['ARL', 'BEK'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
