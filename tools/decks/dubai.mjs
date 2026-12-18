// Dubai destination deck (Grand Tour plan). City deck under the United Arab Emirates. Not balanced yet.
// Day trips leave from Dubai International (DXB) or the Al Ghubaiba bus station; the desert camps pick up from hotels.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'DubaiDeck',
  title: 'Dubai',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  downtown: [
    ['BUR', 'Burj Khalifa At the Top', 0.5, 2],
    ['FOU', 'Dubai Fountain show', 0.5, 2, 'pm'],
    ['MAL', 'Dubai Mall and the aquarium', 0.5, 2],
    ['OPR', 'Dubai Opera', 0.5, 2, 'pm'],
    ['SOU', 'Souk Al Bahar dinner', 0.5, 2, 'pm'],
    ['FUT', 'Museum of the Future', 0.5, 2],
    ['FRA', 'Dubai Frame', 0.5, 2],
  ],
  oldDubai: [
    ['ABR', 'Abra across Dubai Creek', 0.5, 2],
    ['GLD', 'Gold Souk', 0.5, 2],
    ['SPI', 'Spice Souk', 0.5, 2],
    ['FAH', 'Al Fahidi historic district', 0.5, 2],
    ['MUS', 'Al Shindagha Museum', 0.5, 2],
    ['JUM', 'Jumeirah Mosque tour', 0.5, 2, 'am'],
    ['ETI', 'Etihad Museum', 0.5, 2],
    ['CRE', 'Dhow dinner cruise on the creek', 0.5, 2, 'pm'],
  ],
  jumeirahCoast: [
    ['BUA', 'Burj Al Arab afternoon tea', 0.5, 2, 'pm'],
    ['MAD', 'Madinat Jumeirah souk', 0.5, 2],
    ['KIT', 'Kite Beach', 0.5, 2],
    ['WAD', 'Wild Wadi water park', 0.5, 2],
    ['LAM', 'La Mer beachfront', 0.5, 2],
    ['CTW', 'City Walk', 0.5, 2],
  ],
  palmAndMarina: [
    ['PAL', 'The Palm Jumeirah monorail', 0.5, 2],
    ['ATL', 'Atlantis Aquaventure', 0.5, 2],
    ['VPA', 'The View at the Palm', 0.5, 2],
    ['MAR', 'Dubai Marina walk', 0.5, 2],
    ['JBR', 'JBR beach', 0.5, 2],
    ['AIN', 'Ain Dubai wheel', 0.5, 2],
    ['YAC', 'Marina yacht cruise', 0.5, 2, 'pm'],
    ['SKY', 'Skydive over the Palm', 0.5, 2, 'am'],
  ],
  newDubai: [
    ['MIR', 'Miracle Garden', 0.5, 2],
    ['GLV', 'Global Village', 0.5, 2, 'pm'],
    ['IMG', 'IMG Worlds of Adventure', 0.5, 2],
    ['SKI', 'Ski Dubai', 0.5, 2],
    ['ALS', 'Alserkal Avenue galleries', 0.5, 2],
    ['ALQ', 'Al Qudra Lakes', 0.5, 2],
    ['PKS', 'Dubai Parks and Resorts', 1, 2],
  ],
  desert: [
    ['SAF', 'Desert safari and dune bashing', 0.5, 2, 'pm'],
    ['BAL', 'Hot-air balloon over the dunes', 0.5, 2, 'am'],
    ['FAL', 'Falconry display', 0.5, 2],
    ['CAM', 'Camel trek', 0.5, 2],
    ['CON', 'Desert conservation reserve dinner', 0.5, 2, 'pm'],
    ['HAT', 'Hatta Dam kayaking', 1, 2],
  ],
  dayTrips: [
    ['ADH', 'Abu Dhabi, the Grand Mosque', 1, 2],
    ['LAB', 'Louvre Abu Dhabi', 0.5, 2],
    ['SHJ', 'Sharjah museums and the Blue Souk', 0.5, 2],
    ['MSD', 'Musandam fjords by dhow', 1, 2],
    ['FUJ', 'Fujairah and the east coast', 1, 2],
    ['DXB', 'Dubai International Airport', 0.5, 2],
  ],
  transport: [
    ['$MET', 'Dubai Metro', 0.5, 2],
    ['$TRM', 'Dubai Tram', 0.5, 2],
    ['$TAX', 'Water taxi', 0.5, 2],
    ['$BUS', 'Intercity bus to Abu Dhabi', 0.5, 2],
  ],
};

export const links = [
  // Downtown
  ['BUR', 'FOU'], ['FOU', 'MAL'], ['MAL', 'BUR'], ['OPR', 'FOU'], ['SOU', 'FOU'], ['FUT', 'BUR'], ['FRA', 'FUT'],
  // old Dubai
  ['ABR', 'GLD'], ['ABR', 'SPI'], ['ABR', 'FAH'], ['FAH', 'MUS'], ['JUM', 'ETI'], ['CRE', 'ABR'], ['DXB', 'FAH'],
  // the Jumeirah coast
  ['BUA', 'MAD'], ['MAD', 'WAD'], ['KIT', 'JUM'], ['LAM', 'KIT'], ['CTW', 'BUR'], ['WAD', 'BUA'],
  // the Palm and the Marina
  ['PAL', 'ATL'], ['PAL', 'VPA'], ['MAR', 'JBR'], ['JBR', 'AIN'], ['YAC', 'MAR'], ['SKY', 'PAL'], ['MAD', 'PAL'],
  // new Dubai
  ['MIR', 'GLV'], ['IMG', 'GLV'], ['SKI', 'MAR'], ['ALS', 'CTW'], ['ALQ', 'MIR'], ['PKS', 'ALQ'],
  // the desert
  ['SAF', 'ALQ'], ['BAL', 'SAF'], ['FAL', 'SAF'], ['CAM', 'SAF'], ['CON', 'SAF'], ['HAT', 'CON'],
  // day trips
  ['DXB', 'SHJ'], ['ADH', 'LAB'], ['ADH', 'PKS'], ['MSD', 'SHJ'], ['FUJ', 'HAT'],
  // transport
  ['$MET', 'DXB'], ['$MET', 'BUR'], ['$MET', 'MAR'], ['$MET', 'FRA'], ['$MET', 'FAH'], ['$MET', 'JBR'],
  ['$MET', 'ETI'], ['$TRM', 'MAR'], ['$TRM', 'JBR'], ['$TRM', 'PAL'], ['$TAX', 'ABR'], ['$TAX', 'CRE'],
  ['$TAX', 'MAR'], ['$TAX', 'ATL'], ['$TAX', 'MAD'], ['$TAX', 'LAM'], ['$BUS', 'DXB'], ['$BUS', 'ADH'],
  ['$BUS', 'SHJ'], ['$BUS', 'FUJ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
