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
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.72, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  southBeach: [
    ['ARD', 'Art Deco Historic District', 0.5, 2],
    ['OCD', 'Ocean Drive at night', 0.5, 2, 'pm'],
    ['SBB', 'South Beach', 0.5, 2],
    ['LUM', 'Lummus Park', 0.5, 2],
    ['WOL', 'The Wolfsonian', 0.5, 2],
    ['LIN', 'Lincoln Road', 0.5, 2],
    ['HOL', 'Holocaust Memorial', 0.5, 2],
    ['SPP', 'South Pointe Park', 0.5, 2],
    ['JOE', 'Stone crabs at Joe\'s', 0.5, 2, 'pm'],
  ],
  downtown: [
    ['BAY', 'Bayside Marketplace', 0.5, 2],
    ['PAM', 'Pérez Art Museum Miami', 0.5, 2],
    ['FRO', 'Frost Science Museum', 0.5, 2],
    ['KCC', 'A Heat game', 0.5, 2, 'pm'],
    ['BRI', 'Brickell', 0.5, 3],
    ['FTH', 'Freedom Tower', 0.5, 2],
    ['PTM', 'PortMiami', 0.5, 2],
  ],
  littleHavana: [
    ['CAL', 'Calle Ocho', 0.5, 3],
    ['DOM', 'Domino Park', 0.5, 2],
    ['CAF', 'Cafecito at a ventanita', 0.5, 2, 'am'],
    ['VER', 'Versailles restaurant', 0.5, 2],
    ['TOW', 'Tower Theater', 0.5, 2],
    ['VIE', 'Viernes Culturales', 0.5, 2, 'pm'],
    ['CRQ', 'Croquetas and a Cuban sandwich', 0.5, 2],
  ],
  wynwood: [
    ['WYW', 'Wynwood Walls', 0.5, 2],
    ['WGA', 'Wynwood galleries', 0.5, 2],
    ['DES', 'Design District', 0.5, 2],
    ['LHA', 'Little Haiti Cultural Complex', 0.5, 2],
  ],
  groveAndGables: [
    ['VIZ', 'Vizcaya Museum and Gardens', 0.5, 2],
    ['GRV', 'Coconut Grove', 0.5, 2],
    ['VEN', 'Venetian Pool', 0.5, 2],
    ['BIL', 'Biltmore Hotel', 0.5, 2],
    ['FAI', 'Fairchild Tropical Botanic Garden', 0.5, 2],
  ],
  keyBiscayne: [
    ['KBY', 'Crandon Park beach', 0.5, 2],
    ['BCF', 'Cape Florida Lighthouse', 0.5, 2],
    ['KLP', 'Key lime pie', 0.5, 2],
  ],
  south: [
    ['ZOO', 'Zoo Miami', 0.5, 2],
    ['CCA', 'Coral Castle', 0.5, 2],
    ['RIH', 'Robert Is Here', 0.5, 2],
    ['MIA', 'Miami Airport', 0.5, 3],
    ['DOL', 'A Dolphins game', 0.5, 2, 'pm'],
  ],
  dayTrips: [
    ['EVG', 'Everglades airboat ride', 1, 3],
    ['SHV', 'Shark Valley', 1, 2],
    ['KLA', 'Key Largo', 1, 2],
    ['ISL', 'Islamorada', 1, 2],
    ['KWS', 'Key West', 1, 2],
    ['BIS', 'Biscayne National Park', 1, 2],
    ['FTL', 'Fort Lauderdale', 1, 3],
    ['PBH', 'Palm Beach', 1, 2],
  ],
  transport: [
    ['$MMV', 'Metromover', 0.5, 2],
    ['$WTX', 'Water taxi', 0.5, 2],
    ['$BRL', 'Brightline train', 0.5, 2],
    ['$OVH', 'The Overseas Highway', 0.5, 2],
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
  ['$MMV', 'BAY'], ['$MMV', 'PAM'], ['$MMV', 'FRO'], ['$MMV', 'KCC'], ['$MMV', 'BRI'], ['$MMV', 'FTH'], ['$WTX', 'BAY'],
  ['$WTX', 'LIN'], ['$WTX', 'GRV'], ['$WTX', 'SPP'], ['$BRL', 'FTH'], ['$BRL', 'BAY'], ['$BRL', 'FTL'], ['$BRL', 'PBH'],
  ['$OVH', 'KLA'], ['$OVH', 'ISL'], ['$OVH', 'KWS'], ['$OVH', 'RIH'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
