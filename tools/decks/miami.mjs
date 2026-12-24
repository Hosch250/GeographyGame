// Miami destination deck (Grand Tour plan). City deck under the USA. Not balanced yet.
// Miami International Airport (MIA) is the hub. Miami Beach sits across Biscayne Bay from downtown; the Everglades lie west
// along the Tamiami Trail (Calle Ocho runs out to it), and the Overseas Highway hops down the Keys to Key West.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MiamiDeck',
  title: 'Miami',
  tripDays: 8,
  templateFullDays: 1,
  highlights: ['ARD', 'CAL', 'WYW', 'VIZ', 'EVG', 'KWS'],
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.95, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  southBeach: [
    ['ARD', 'Art Deco Historic District', 0.5, 2],
    ['OCD', 'Ocean Drive at night', 0.5, 1, 'pm'],
    ['SBB', 'South Beach', 0.5, 2],
    ['LUM', 'Lummus Park', 0.5, 2],
    ['WOL', 'The Wolfsonian', 0.5, 1],
    ['LIN', 'Lincoln Road', 0.5, 2],
    ['HOL', 'Holocaust Memorial', 0.5, 2],
    ['SPP', 'South Pointe Park', 0.5, 2],
    ['JOE', 'Stone crabs at Joe\'s', 0.5, 1, 'pm'],
    ['ESW', 'Española Way', 0.5, 2],
    ['BSS', 'The Bass', 0.5, 2],
    ['MBG', 'Miami Beach Botanical Garden', 0.5, 2],
  ],
  downtown: [
    ['BAY', 'Bayside Marketplace', 0.5, 2],
    ['PAM', 'Pérez Art Museum Miami', 0.5, 2],
    ['FRO', 'Frost Science Museum', 0.5, 1],
    ['KCC', 'A Heat game', 0.5, 1, 'pm'],
    ['BRI', 'Brickell', 0.5, 2],
    ['FTH', 'Freedom Tower', 0.5, 2],
    ['PTM', 'PortMiami', 0.5, 2],
    ['HIS', 'HistoryMiami Museum', 0.5, 1],
  ],
  littleHavana: [
    ['CAL', 'Calle Ocho', 0.5, 2],
    ['DOM', 'Domino Park', 0.5, 1],
    ['CAF', 'Cafecito at a ventanita', 0.5, 1, 'am'],
    ['VER', 'Versailles restaurant', 0.5, 2],
    ['TOW', 'Tower Theater', 0.5, 1],
    ['VIE', 'Viernes Culturales', 0.5, 1, 'pm'],
    ['CRQ', 'Croquetas and a Cuban sandwich', 0.5, 1],
    ['CIG', 'Cigars at El Titan de Bronze', 0.5, 1],
  ],
  wynwood: [
    ['WYW', 'Wynwood Walls', 0.5, 1],
    ['WGA', 'Wynwood galleries', 0.5, 1],
    ['DES', 'Design District', 0.5, 1],
    ['LHA', 'Little Haiti Cultural Complex', 0.5, 1],
    ['RUB', 'Rubell Museum', 0.5, 1],
    ['ICA', 'ICA Miami', 0.5, 1],
  ],
  groveAndGables: [
    ['VIZ', 'Vizcaya Museum and Gardens', 0.5, 1],
    ['GRV', 'Coconut Grove', 0.5, 1],
    ['VEN', 'Venetian Pool', 0.5, 1],
    ['BIL', 'Biltmore Hotel', 0.5, 1],
    ['FAI', 'Fairchild Tropical Botanic Garden', 0.5, 1],
    ['MIR', 'Miracle Mile', 0.5, 1],
    ['BAR', 'The Barnacle', 0.5, 1],
    ['LOW', 'Lowe Art Museum', 0.5, 1],
  ],
  keyBiscayne: [
    ['KBY', 'Crandon Park beach', 0.5, 1],
    ['BCF', 'Cape Florida Lighthouse', 0.5, 1],
    ['KLP', 'Key lime pie', 0.5, 1],
    ['VKB', 'Virginia Key Beach', 0.5, 1],
  ],
  south: [
    ['ZOO', 'Zoo Miami', 0.5, 1],
    ['CCA', 'Coral Castle', 0.5, 1],
    ['RIH', 'Robert Is Here', 0.5, 1],
    ['MIA', 'Miami Airport', 0.5, 2],
    ['DOL', 'A Dolphins game', 0.5, 1, 'pm'],
    ['DEE', 'Deering Estate', 0.5, 1],
  ],
  dayTrips: [
    ['EVG', 'Everglades airboat ride', 1, 1],
    ['SHV', 'Shark Valley', 1, 1],
    ['KLA', 'Key Largo', 1, 1],
    ['ISL', 'Islamorada', 1, 1],
    ['KWS', 'Key West', 1, 1],
    ['BIS', 'Biscayne National Park', 1, 1],
    ['FTL', 'Fort Lauderdale', 1, 1],
    ['PBH', 'Palm Beach', 1, 1],
    ['DRY', 'Dry Tortugas', 1, 1],
    ['NAP', 'Naples and the Ten Thousand Islands', 1, 1],
    ['BIM', 'Bimini', 1, 1],
  ],
  transport: [
    ['$WTX', 'Water taxi', 0.5, 1],
    ['$MRL', 'Metrorail', 0.5, 2],
    ['$B120', 'Beach MAX bus', 0.5, 2],
    ['$B8', 'Bus up Calle Ocho', 0.5, 2],
    ['$WYT', 'Bus to Wynwood', 0.5, 2],
    ['$KBB', 'Bus to Key Biscayne', 0.5, 1],
    ['$BRL', 'Brightline', 0.5, 1],
    ['$BSW', 'South Dade Busway', 0.5, 2],
    ['$KEY', 'Bus down the Keys', 0.5, 1],
    ['$TAM', 'Drive the Tamiami Trail', 0.5, 1],
    ['$BIM', 'Ferry to Bimini', 0.5, 1],
    ['$DRT', 'Ferry to the Dry Tortugas', 0.5, 1],
  ],
};

export const links = [
  // the beach and downtown
  ['LIN', 'BAY'], ['SPP', 'PTM'], ['PTM', 'BAY'], ['HOL', 'PAM'], ['ARD', 'BRI'],
  // downtown and the neighbourhoods
  ['FTH', 'CAL'], ['BRI', 'CAL'], ['PAM', 'WYW'], ['FTH', 'WYW'], ['BRI', 'VIZ'], ['BRI', 'KBY'], ['VIZ', 'KBY'],
  // Little Havana and the Gables
  ['CAL', 'VEN'], ['VER', 'BIL'], ['CRQ', 'VER'], ['DES', 'LHA'], ['WYW', 'CAL'],
  // food
  ['KLP', 'JOE'], ['KLP', 'KWS'], ['KLP', 'ISL'],
  // the south
  ['FAI', 'ZOO'], ['ZOO', 'CCA'], ['GRV', 'FAI'], ['DOL', 'DES'], ['DOL', 'FTL'], ['MIA', 'CAL'], ['MIA', 'BRI'],
  ['MIA', 'VER'],
  // day trips
  ['CAL', 'SHV'], ['VER', 'EVG'], ['MIA', 'EVG'], ['MIA', 'SHV'], ['EVG', 'SHV'], ['RIH', 'EVG'], ['RIH', 'KLA'],
  ['KLA', 'ISL'], ['ISL', 'KWS'], ['BIS', 'CCA'], ['BIS', 'KLA'], ['BIS', 'RIH'], ['MIA', 'KWS'], ['FTL', 'PBH'],
  ['FTL', 'MIA'], ['SBB', 'FTL'],
  // transport
  ['$WTX', 'BAY'],
  ['$WTX', 'LIN'], ['$WTX', 'GRV'], ['$WTX', 'SPP'], 
  // retune: transport lines and new links
  ['$MRL', 'downtown'], ['$MRL', 'groveAndGables'], ['$MRL', 'MIA'], ['$B120', 'downtown'], ['$B120', 'southBeach'], ['$B8', 'downtown'], ['$B8', 'littleHavana'],
  ['$WYT', 'downtown'], ['$WYT', 'wynwood'], ['$KBB', 'BRI'], ['$KBB', 'keyBiscayne'], ['$BRL', 'FTH'], ['$BRL', 'BAY'], ['$BRL', 'FTL'],
  ['$BRL', 'PBH'], ['$BSW', 'groveAndGables'], ['$BSW', 'ZOO'], ['$BSW', 'CCA'], ['$BSW', 'RIH'], ['$BSW', 'BIS'], ['$BSW', 'DEE'],
  ['$KEY', 'RIH'], ['$KEY', 'KLA'], ['$KEY', 'ISL'], ['$KEY', 'KWS'], ['$TAM', 'littleHavana'],
  ['$TAM', 'SHV'], ['$TAM', 'EVG'], ['$TAM', 'NAP'], ['$BIM', 'PTM'], ['$BIM', 'BIM'],
  // retune: transport lines and new links
  ['$DRT', 'BAY'], ['$DRT', 'DRY'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['KLA', 'FTL'], ['KLA', 'PBH'], ['KLA', 'SHV'], ['KLA', 'NAP'], ['KLA', 'BIM'], ['ISL', 'FTL'], ['ISL', 'PBH'], ['ISL', 'SHV'],
  ['ISL', 'NAP'], ['ISL', 'BIM'], ['KWS', 'FTL'], ['KWS', 'PBH'], ['KWS', 'SHV'], ['KWS', 'NAP'], ['KWS', 'BIM'], ['DRY', 'FTL'],
  ['DRY', 'PBH'], ['DRY', 'SHV'], ['DRY', 'NAP'], ['DRY', 'BIM'], ['FTL', 'EVG'], ['FTL', 'SHV'], ['FTL', 'BIS'], ['FTL', 'NAP'],
  ['PBH', 'EVG'], ['PBH', 'SHV'], ['PBH', 'BIS'], ['PBH', 'NAP'], ['NAP', 'BIS'], ['NAP', 'BIM'], ['BIM', 'EVG'], ['BIM', 'SHV'],
  ['BIM', 'BIS'], ['KWS', 'EVG'], ['KWS', 'BIS'], ['DRY', 'EVG'], ['DRY', 'BIS'], ['DRY', 'KLA'], ['DRY', 'ISL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
