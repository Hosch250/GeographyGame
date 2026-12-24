// Moscow destination deck (Grand Tour plan). City deck under Russia. Not balanced yet.
// Day trips leave from Yaroslavsky station for the Golden Ring, Leningradsky for Klin, Kursky for Yasnaya Polyana, Belorussky for Borodino, or Sheremetyevo (SVO).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MoscowDeck',
  title: 'Moscow',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 1.04, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  redSquareAndTheKremlin: [
    ['RSQ', 'Red Square', 0.5, 2],
    ['BAS', 'St Basil\'s Cathedral', 0.5, 2],
    ['KRE', 'The Kremlin', 0.5, 2],
    ['ARM', 'Kremlin Armoury', 0.5, 2],
    ['DIA', 'Diamond Fund', 0.5, 2],
    ['CAT', 'Cathedral Square', 0.5, 2],
    ['LEN', 'Lenin\'s Mausoleum', 0.5, 2, 'am'],
    ['GUM', 'GUM department store', 0.5, 2],
    ['HIS', 'State Historical Museum', 0.5, 2],
    ['TOM', 'Tomb of the Unknown Soldier', 0.5, 2],
    ['ZAR', 'Zaryadye Park and its floating bridge', 0.5, 2],
    ['KAZ', 'Kazan Cathedral', 0.5, 2],
    ['KIT', 'Kitay-gorod lanes', 0.5, 2],
  ],
  centre: [
    ['BOL', 'Bolshoi Theatre ballet', 0.5, 2, 'pm'],
    ['TVE', 'Tverskaya Street', 0.5, 2],
    ['ELI', 'Eliseyev Grocery', 0.5, 2],
    ['ARB', 'Arbat Street', 0.5, 2],
    ['PUS', 'Pushkin Museum of Fine Arts', 0.5, 2],
    ['CHR', 'Cathedral of Christ the Saviour', 0.5, 2],
    ['TRE', 'Tretyakov Gallery', 0.5, 2],
    ['NTG', 'New Tretyakov and Muzeon park', 0.5, 2],
    ['GOR', 'Gorky Park', 0.5, 2],
    ['GAR', 'Garage Museum', 0.5, 2],
    ['RCT', 'Red October chocolate factory district', 0.5, 2, 'pm'],
    ['PAT', 'Patriarch\'s Ponds', 0.5, 2],
    ['BUL', 'Bulgakov House', 0.5, 2],
    ['CHI', 'Chistye Prudy', 0.5, 2],
    ['MZN', 'Muzeon park of fallen monuments', 0.5, 2],
    ['DAN', 'Danilovsky market', 0.5, 2],
  ],
  metro: [
    ['MET', 'Metro station tour', 0.5, 1],
    ['KOM', 'Komsomolskaya station', 0.5, 2],
    ['PLR', 'Ploshchad Revolyutsii station', 0.5, 1],
    ['YRS', 'Yaroslavsky station', 0.5, 1],
    ['KZS', 'Kazansky station', 0.5, 1],
  ],
  furtherOut: [
    ['SPA', 'Sparrow Hills and Moscow State University', 0.5, 2],
    ['NOV', 'Novodevichy Convent', 0.5, 1],
    ['VDN', 'VDNKh', 0.5, 1],
    ['COS', 'Cosmonautics Museum', 0.5, 1],
    ['OST', 'Ostankino Tower', 0.5, 1],
    ['IZM', 'Izmailovo Kremlin market', 0.5, 2],
    ['KOL', 'Kolomenskoye', 0.5, 1],
    ['TSA', 'Tsaritsyno', 0.5, 1],
    ['KUS', 'Kuskovo', 0.5, 2],
    ['MCI', 'Moscow City skyscrapers', 0.5, 1, 'pm'],
    ['SAN', 'Sanduny banya', 0.5, 2],
    ['ARK', 'Arkhangelskoye estate', 0.5, 1],
  ],
  foodAndNights: [
    ['BLI', 'Blini', 0.5, 1],
    ['PEL', 'Pelmeni', 0.5, 1],
    ['VOD', 'Vodka tasting', 0.5, 1, 'pm'],
    ['CIR', 'Moscow Circus', 0.5, 1, 'pm'],
  ],
  dayTrips: [
    ['SER', 'Sergiev Posad', 1, 2],
    ['VLA', 'Vladimir', 1, 2],
    ['SUZ', 'Suzdal', 1, 2],
    ['ROS', 'Rostov Veliky', 1, 2],
    ['KLN', 'Klin, Tchaikovsky\'s house', 1, 1],
    ['BOR', 'Borodino', 1, 1],
    ['YAS', 'Yasnaya Polyana, Tolstoy\'s estate', 1, 1],
    ['SVO', 'Sheremetyevo Airport', 0.5, 1],
    ['KLM', 'Kolomna', 1, 1],
    ['ZVE', 'Zvenigorod', 1, 1],
    ['PER', 'Pereslavl-Zalessky', 1, 2],
    ['YAR', 'Yaroslavl', 1, 2],
  ],
  goldenRing: [
    ['TOY', 'Sergiev Posad toy museum', 0.5, 1],
    ['GGV', 'Golden Gate, Vladimir', 0.5, 1],
    ['SKR', 'Suzdal kremlin', 0.5, 1],
    ['RKR', 'Rostov kremlin', 0.5, 1],
    ['YEM', 'Yaroslavl embankment', 0.5, 1],
    ['PLK', 'Lake Pleshcheyevo', 0.5, 1],
  ],
  south: [
    ['PAS', 'Kolomna pastila museum', 0.5, 1],
    ['TKR', 'Tula kremlin', 0.5, 1],
  ],
  transport: [
    ['$SAP', 'Sapsan to St Petersburg', 0.5, 1],
    ['$BOA', 'Moskva River boat', 0.5, 1],
    ['$M1', 'Metro line 1', 0.5, 2],
    ['$M5', 'Circle line', 0.5, 2],
    ['$M6', 'Metro line 6', 0.5, 1],
    ['$M2', 'Metro line 2', 0.5, 2],
    ['$M3', 'Metro line 3', 0.5, 2],
    ['$AEX', 'Aeroexpress', 0.5, 1],
    
    ['$BOR', 'Train west to Borodino', 0.5, 1],
    
    ['$ARK', 'Bus to Arkhangelskoye', 0.5, 1],
    ['$SER', 'Train to Sergiev Posad', 0.5, 2],
    ['$YAR', 'Train to Yaroslavl', 0.5, 1],
    ['$VLA', 'Train to Vladimir', 0.5, 1],
    ['$KLM', 'Train to Kolomna', 0.5, 1],
    ['$TUL', 'Train to Tula', 0.5, 1],
  ],
};

export const links = [
  // Red Square and the Kremlin
  ['RSQ', 'BAS'], ['RSQ', 'LEN'], ['LEN', 'TOM'], ['TOM', 'KRE'], ['KRE', 'CAT'], ['CAT', 'ARM'], ['ARM', 'DIA'],
  ['RSQ', 'GUM'], ['RSQ', 'HIS'], ['RSQ', 'KAZ'], ['BAS', 'ZAR'],
  // the centre
  ['HIS', 'BOL'], ['BOL', 'TVE'], ['TVE', 'ELI'], ['TVE', 'PAT'], ['PAT', 'BUL'], ['BUL', 'ARB'], ['ARB', 'PUS'],
  ['PUS', 'CHR'], ['CHR', 'RCT'], ['RCT', 'TRE'], ['TRE', 'ZAR'], ['NTG', 'GOR'], ['GOR', 'GAR'], ['NTG', 'RCT'],
  ['CHI', 'BOL'], ['KRE', 'PUS'],
  // the metro
  ['PLR', 'RSQ'], ['KOM', 'CHI'],
  // further out
  ['GOR', 'SPA'], ['SPA', 'NOV'], ['NOV', 'ARB'], ['MCI', 'SPA'], ['VDN', 'COS'], ['VDN', 'OST'], ['KOM', 'IZM'],
  ['KOL', 'TSA'], ['KUS', 'IZM'], ['SAN', 'BOL'],
  // food and nights
  ['BLI', 'GUM'], ['PEL', 'ARB'], ['VOD', 'TVE'], ['CIR', 'SPA'],
  // day trips
  ['KOM', 'SER'], ['SER', 'ROS'], ['SER', 'VLA'], ['VLA', 'SUZ'], ['SVO', 'KLN'], ['BOR', 'NOV'], ['YAS', 'TSA'],
  // transport
  ['$SAP', 'KOM'], ['$SAP', 'KLN'],
  ['$BOA', 'ZAR'], ['$BOA', 'GOR'], ['$BOA', 'NTG'], ['$BOA', 'SPA'], ['$BOA', 'KOL'], ['$BOA', 'MCI'],
  // retune: transport lines and new links
  ['$M1', 'redSquareAndTheKremlin'], ['$M1', 'CHR'], ['$M1', 'NOV'], ['$M1', 'SPA'], ['$M5', 'metro'], ['$M5', 'GOR'], ['$M5', 'TRE'],
  ['$M5', 'PAT'], ['$M6', 'TRE'], ['$M6', 'NTG'], ['$M6', 'VDN'], ['$M6', 'COS'], ['$M6', 'OST'], ['$M2', 'redSquareAndTheKremlin'],
  ['$M2', 'TVE'], ['$M2', 'KOL'], ['$M3', 'redSquareAndTheKremlin'], ['$M3', 'ARB'], ['$M3', 'IZM'], ['$M3', 'KUS'], ['$AEX', 'SVO'],
  ['$AEX', 'TVE'], 
  ['$BOR', 'TVE'], ['$BOR', 'BOR'], ['$BOR', 'ZVE'], 
  ['$ARK', 'MCI'], ['$ARK', 'ARK'],
  // retune: transport lines and new links
  ['TOY', 'SER'], ['GGV', 'VLA'], ['SKR', 'SUZ'], ['SKR', 'VLA'], ['RKR', 'ROS'], ['YEM', 'YAR'], ['PLK', 'PER'],
  ['PAS', 'KLM'], ['TKR', 'YAS'], ['$SER', 'YRS'], ['$SER', 'TOY'], ['$SER', 'SER'], ['$SER', 'PLK'], ['$SER', 'PER'],
  ['$YAR', 'YRS'], ['$YAR', 'RKR'], ['$YAR', 'ROS'], ['$YAR', 'YEM'], ['$YAR', 'YAR'], ['$VLA', 'CHI'], ['$VLA', 'GGV'],
  ['$VLA', 'VLA'], ['$VLA', 'SKR'], ['$VLA', 'SUZ'], ['$KLM', 'KZS'], ['$KLM', 'PAS'], ['$KLM', 'KLM'], ['$TUL', 'CHI'],
  ['$TUL', 'TKR'], ['$TUL', 'YAS'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['VDN', 'KOL'], ['VDN', 'TSA'], ['VDN', 'SPA'], ['VDN', 'NOV'], ['VDN', 'MCI'], ['VDN', 'ARK'], ['COS', 'KOL'], ['COS', 'TSA'],
  ['COS', 'SPA'], ['COS', 'NOV'], ['COS', 'MCI'], ['COS', 'ARK'], ['OST', 'KOL'], ['OST', 'TSA'], ['OST', 'SPA'], ['OST', 'NOV'],
  ['OST', 'MCI'], ['OST', 'ARK'], ['IZM', 'SPA'], ['IZM', 'NOV'], ['IZM', 'MCI'], ['IZM', 'ARK'], ['KUS', 'SPA'], ['KUS', 'NOV'],
  ['KUS', 'MCI'], ['KUS', 'ARK'], ['KOL', 'SPA'], ['KOL', 'NOV'], ['KOL', 'MCI'], ['KOL', 'ARK'], ['TSA', 'SPA'], ['TSA', 'NOV'],
  ['TSA', 'MCI'], ['TSA', 'ARK'], ['SER', 'KLN'], ['SER', 'ZVE'], ['SER', 'BOR'], ['SER', 'YAS'], ['SER', 'KLM'], ['PER', 'KLN'],
  ['PER', 'ZVE'], ['PER', 'BOR'], ['PER', 'YAS'], ['PER', 'KLM'], ['ROS', 'KLN'], ['ROS', 'ZVE'], ['ROS', 'BOR'], ['ROS', 'YAS'],
  ['ROS', 'KLM'], ['YAR', 'KLN'], ['YAR', 'ZVE'], ['YAR', 'BOR'], ['YAR', 'YAS'], ['YAR', 'KLM'], ['VLA', 'KLN'], ['VLA', 'ZVE'],
  ['VLA', 'BOR'], ['VLA', 'YAS'], ['SUZ', 'KLN'], ['SUZ', 'ZVE'], ['SUZ', 'BOR'], ['SUZ', 'YAS'], ['YAS', 'KLN'], ['YAS', 'ZVE'],
  ['YAS', 'BOR'], ['YAS', 'SVO'], ['KLM', 'KLN'], ['KLM', 'ZVE'], ['KLM', 'BOR'], ['TOY', 'GGV'], ['TOY', 'SKR'], ['TOY', 'RKR'],
  ['TOY', 'YEM'], ['GGV', 'RKR'], ['GGV', 'YEM'], ['GGV', 'PLK'], ['SKR', 'RKR'], ['SKR', 'YEM'], ['SKR', 'PLK'], ['RKR', 'PLK'],
  ['PAS', 'TKR'], ['SVO', 'SER'], ['SVO', 'VLA'], ['SVO', 'SUZ'], ['SVO', 'ROS'], ['SVO', 'KLN'], ['SVO', 'BOR'], ['SVO', 'KLM'],
  ['SVO', 'ZVE'], ['SVO', 'PER'], ['SVO', 'YAR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
