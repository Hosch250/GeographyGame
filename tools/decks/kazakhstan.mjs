// Kazakhstan destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Almaty (ALA) and Astana (NQZ) are the hubs; the Talgo and sleeper trains join the cities, and the west is a domestic flight.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'KazakhstanDeck',
  title: 'Kazakhstan',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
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
    ['BES', 'Beshbarmak dinner', 0.5, 2, 'pm'],
    ['APP', 'Apple orchards', 0.5, 2],
    ['KUM', 'Kumis tasting', 0.5, 2],
    ['ARA', 'Arasan baths', 0.5, 2],
    ['ART', 'Ile-Alatau hike', 1, 2],
  ],
  southeast: [
    ['CHA', 'Charyn Canyon', 1, 2],
    ['VAL', 'Valley of Castles', 0.5, 2],
    ['KOL', 'Kolsai Lakes', 1, 2],
    ['KAI', 'Kaindy sunken forest', 1, 2],
    ['SAT', 'Saty village', 1, 2],
    ['ALT', 'Altyn-Emel', 1, 2],
    ['SIN', 'Singing Dune', 1, 2],
    ['TAM', 'Tamgaly petroglyphs', 1, 2],
    ['KAP', 'Kapchagay', 1, 2],
    ['ASS', 'Assy Plateau', 1, 2],
    ['TUR', 'Turgen waterfalls', 1, 2],
    ['BAL', 'Lake Balkhash', 1, 2],
  ],
  astana: [
    ['NQZ', 'Astana Airport', 0.5, 2],
    ['BAY', 'Bayterek', 0.5, 2],
    ['KHA', 'Khan Shatyr', 0.5, 2],
    ['PEA', 'Palace of Peace', 0.5, 2],
    ['NUR', 'Nur-Astana Mosque', 0.5, 2],
    ['HAZ', 'Hazret Sultan Mosque', 0.5, 2],
    ['EXP', 'Nur Alem sphere', 0.5, 2],
    ['NMK', 'National Museum', 0.5, 2],
    ['BUR', 'Burabay lakes', 1, 2],
    ['KOR', 'Korgalzhyn flamingos', 1, 2],
    ['ALZ', 'ALZHIR memorial', 0.5, 2],
    ['KAR', 'Karaganda', 1, 2],
    ['KAL', 'Karlag museum', 0.5, 2],
  ],
  south: [
    ['SHM', 'Shymkent', 1, 2],
    ['TUK', 'Turkestan', 1, 2],
    ['YAS', 'Khoja Ahmed Yasawi Mausoleum', 0.5, 2],
    ['OTR', 'Otrar', 1, 2],
    ['SAU', 'Sauran', 1, 2],
    ['ARS', 'Arystan Bab', 0.5, 2],
    ['AKS', 'Aksu-Zhabagly', 1, 2],
    ['SAI', 'Sairam-Ugam', 1, 2],
    ['TAR', 'Taraz', 1, 2],
    ['BAI', 'Baikonur launch', 1, 2],
  ],
  west: [
    ['AKT', 'Aktau', 1, 2],
    ['CAS', 'Caspian shore', 1, 2],
    ['MAN', 'Mangystau', 1, 2],
    ['BOZ', 'Bozjyra', 1, 2],
    ['TUS', 'Torysh valley of balls', 1, 2],
    ['SHA', 'Shakpak Ata underground mosque', 1, 2],
    ['BEK', 'Beket Ata', 1, 2],
    ['ARL', 'Aral Sea ship graveyard', 1, 2],
  ],
  east: [
    ['KAT', 'Katon-Karagay', 1, 2],
    ['BEL', 'Belukha', 1, 2],
    ['MAR', 'Markakol Lake', 1, 2],
  ],
  transport: [
    ['$TAL', 'Talgo train', 1, 2],
    ['$SLP', 'Sleeper train', 1, 2],
    ['$MAR', 'Marshrutka', 0.5, 2],
    ['$DOM', 'Domestic flight', 0.5, 2],
    ['$OFF', 'Off-road jeep', 1, 2],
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
  ['$TAL', 'ALA'], ['$TAL', 'NQZ'], ['$TAL', 'SHM'], ['$TAL', 'TUK'], ['$TAL', 'KAR'], ['$SLP', 'ALA'],
  ['$SLP', 'NQZ'], ['$SLP', 'TAR'], ['$SLP', 'BAI'], ['$SLP', 'ARL'], ['$SLP', 'BAL'], ['$MAR', 'ALA'],
  ['$MAR', 'ZEN'], ['$MAR', 'MED'], ['$MAR', 'KAP'], ['$MAR', 'SHM'], ['$DOM', 'ALA'], ['$DOM', 'NQZ'],
  ['$DOM', 'AKT'], ['$DOM', 'SHM'], ['$DOM', 'KAT'], ['$OFF', 'MAN'], ['$OFF', 'BOZ'], ['$OFF', 'ARL'],
  ['$OFF', 'BEL'], ['$OFF', 'ASS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
