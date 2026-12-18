// Moscow destination deck (Grand Tour plan). City deck under Russia. Not balanced yet.
// Day trips leave from Yaroslavsky station for the Golden Ring, Leningradsky for Klin, Kursky for Yasnaya Polyana, Belorussky for Borodino, or Sheremetyevo (SVO).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MoscowDeck',
  title: 'Moscow',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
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
  ],
  metro: [
    ['MET', 'Metro station tour', 0.5, 2],
    ['KOM', 'Komsomolskaya station', 0.5, 2],
    ['PLR', 'Ploshchad Revolyutsii station', 0.5, 2],
  ],
  furtherOut: [
    ['SPA', 'Sparrow Hills and Moscow State University', 0.5, 2],
    ['NOV', 'Novodevichy Convent', 0.5, 2],
    ['VDN', 'VDNKh', 0.5, 2],
    ['COS', 'Cosmonautics Museum', 0.5, 2],
    ['OST', 'Ostankino Tower', 0.5, 2],
    ['IZM', 'Izmailovo Kremlin market', 0.5, 2],
    ['KOL', 'Kolomenskoye', 0.5, 2],
    ['TSA', 'Tsaritsyno', 0.5, 2],
    ['KUS', 'Kuskovo', 0.5, 2],
    ['MCI', 'Moscow City skyscrapers', 0.5, 2, 'pm'],
    ['SAN', 'Sanduny banya', 0.5, 2],
  ],
  foodAndNights: [
    ['BLI', 'Blini', 0.5, 2],
    ['PEL', 'Pelmeni', 0.5, 2],
    ['VOD', 'Vodka tasting', 0.5, 2, 'pm'],
    ['CIR', 'Moscow Circus', 0.5, 2, 'pm'],
  ],
  dayTrips: [
    ['SER', 'Sergiev Posad', 1, 2],
    ['VLA', 'Vladimir', 1, 2],
    ['SUZ', 'Suzdal', 1, 2],
    ['ROS', 'Rostov Veliky', 1, 2],
    ['KLN', 'Klin, Tchaikovsky\'s house', 1, 2],
    ['BOR', 'Borodino', 1, 2],
    ['YAS', 'Yasnaya Polyana, Tolstoy\'s estate', 1, 2],
    ['SVO', 'Sheremetyevo Airport', 0.5, 2],
  ],
  transport: [
    ['$MET', 'Moscow Metro', 0.5, 2],
    ['$SAP', 'Sapsan to St Petersburg', 0.5, 2],
    ['$BOA', 'Moskva River boat', 0.5, 2],
    ['$TSB', 'Trans-Siberian from Yaroslavsky Station', 0.5, 2],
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
  ['$MET', 'RSQ'], ['$MET', 'PLR'], ['$MET', 'KOM'], ['$MET', 'ARB'], ['$MET', 'TRE'], ['$MET', 'GOR'],
  ['$MET', 'VDN'], ['$MET', 'MCI'], ['$MET', 'KOL'], ['$MET', 'SPA'], ['$SAP', 'KOM'], ['$SAP', 'KLN'],
  ['$BOA', 'ZAR'], ['$BOA', 'GOR'], ['$BOA', 'NTG'], ['$BOA', 'SPA'], ['$BOA', 'KOL'], ['$BOA', 'MCI'],
  ['$TSB', 'KOM'], ['$TSB', 'VLA'], ['$TSB', 'ROS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
