// Dubai destination deck (Grand Tour plan). City deck under the United Arab Emirates. Not balanced yet.
// Day trips leave from Dubai International (DXB) or the Al Ghubaiba bus station; the desert camps pick up from hotels.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'DubaiDeck',
  title: 'Dubai',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.3 (mean 1.10, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  downtown: [
    ['BUR', 'Burj Khalifa At the Top', 0.5, 2],
    ['FOU', 'Dubai Fountain show', 0.5, 1, 'pm'],
    ['MAL', 'Dubai Mall and the aquarium', 0.5, 2],
    ['OPR', 'Dubai Opera', 0.5, 1, 'pm'],
    ['SOU', 'Souk Al Bahar dinner', 0.5, 1, 'pm'],
    ['FUT', 'Museum of the Future', 0.5, 2],
    ['FRA', 'Dubai Frame', 0.5, 2],
    ['ZAB', 'Zabeel Park', 0.5, 2],
    ['CAN', 'Dubai Water Canal', 0.5, 2],
    ['DDD', 'Dubai Design District', 0.5, 2],
    ['GLO', 'Dubai Garden Glow', 0.5, 2],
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
    ['COF', 'Coffee Museum', 0.5, 2],
    ['TEX', 'Textile Souk', 0.5, 2],
    ['TEM', 'Temple street', 0.5, 2],
    ['SEF', 'Al Seef waterfront', 0.5, 2],
    ['FIS', 'Waterfront fish market', 0.5, 2],
    ['ATH', 'Arabian Tea House', 0.5, 2],
    ['SHW', 'Shawarma at a corner stand', 0.5, 2],
    ['CCM', 'Crossroads of Civilizations Museum', 0.5, 2],
    ['UNB', 'Union bus station', 0.5, 2],
    ['GHB', 'Al Ghubaiba bus station', 0.5, 2],
  ],
  jumeirahCoast: [
    ['BUA', 'Burj Al Arab afternoon tea', 0.5, 1, 'pm'],
    ['MAD', 'Madinat Jumeirah souk', 0.5, 2],
    ['KIT', 'Kite Beach', 0.5, 2],
    ['WAD', 'Wild Wadi water park', 0.5, 2],
    ['LAM', 'La Mer beachfront', 0.5, 2],
    ['CTW', 'City Walk', 0.5, 2],
    ['JPB', 'Jumeirah Public Beach', 0.5, 2],
    ['SUN', 'Sunset Beach', 0.5, 2],
    ['SAP', 'Safa Park', 0.5, 2],
  ],
  palmAndMarina: [
    ['PAL', 'The Palm Jumeirah monorail', 0.5, 1],
    ['ATL', 'Atlantis Aquaventure', 0.5, 2],
    ['VPA', 'The View at the Palm', 0.5, 1],
    ['MAR', 'Dubai Marina walk', 0.5, 1],
    ['JBR', 'JBR beach', 0.5, 2],
    ['AIN', 'Ain Dubai wheel', 0.5, 1],
    ['YAC', 'Marina yacht cruise', 0.5, 1, 'pm'],
    ['SKY', 'Skydive over the Palm', 0.5, 1, 'am'],
    ['BLU', 'Bluewaters Island', 0.5, 2],
    ['PWB', 'Palm West Beach', 0.5, 2],
  ],
  newDubai: [
    ['MIR', 'Miracle Garden', 0.5, 2],
    ['GLV', 'Global Village', 0.5, 1, 'pm'],
    ['IMG', 'IMG Worlds of Adventure', 0.5, 2],
    ['SKI', 'Ski Dubai', 0.5, 2],
    ['ALS', 'Alserkal Avenue galleries', 0.5, 2],
    ['ALQ', 'Al Qudra Lakes', 0.5, 2],
    ['PKS', 'Dubai Parks and Resorts', 1, 2],
    ['BUT', 'Dubai Butterfly Garden', 0.5, 2],
    ['SFP', 'Dubai Safari Park', 0.5, 2],
    ['EXP', 'Expo City', 0.5, 2],
  ],
  desert: [
    ['SAF', 'Desert safari and dune bashing', 0.5, 1, 'pm'],
    ['BAL', 'Hot-air balloon over the dunes', 0.5, 1, 'am'],
    ['FAL', 'Falconry display', 0.5, 1],
    ['CAM', 'Camel trek', 0.5, 2],
    ['CON', 'Desert conservation reserve dinner', 0.5, 1, 'pm'],
    ['HAT', 'Hatta Dam kayaking', 1, 1],
    ['SAN', 'Sandboarding', 0.5, 1],
    ['BED', 'Bedouin dinner under the stars', 0.5, 1],
  ],
  dayTrips: [
    ['ADH', 'Abu Dhabi, the Grand Mosque', 1, 2],
    ['LAB', 'Louvre Abu Dhabi', 0.5, 1],
    ['SHJ', 'Sharjah museums and the Blue Souk', 0.5, 2],
    ['MSD', 'Musandam fjords by dhow', 1, 2],
    ['FUJ', 'Fujairah and the east coast', 1, 2],
    ['DXB', 'Dubai International Airport', 0.5, 1],
    ['AJM', 'Ajman museum', 0.5, 2],
    ['SHA', 'Sharjah Heritage Area', 0.5, 2],
    ['SHR', 'Sharjah arts and the Rain Room', 1, 2],
    ['JAI', 'Jebel Jais', 1, 2],
    ['RAK', 'Ras al-Khaimah forts', 1, 2],
    ['LIW', 'Liwa Oasis dunes', 1, 2],
  ],
  musandam: [
    ['KHB', 'Khasab harbour', 0.5, 1],
    ['DIB', 'Dibba', 0.5, 1],
  ],
  rasAlKhaimah: [
    ['RKC', 'Ras al-Khaimah old town', 0.5, 1],
    ['JZB', 'Jebel Jais viewing deck', 0.5, 1],
  ],
  abuDhabi: [
    ['ADC', 'Abu Dhabi Corniche', 0.5, 1],
  ],
  liwa: [
    ['MRB', 'Moreeb Dune', 0.5, 2],
  ],
  transport: [
    ['$MET', 'Dubai Metro', 0.5, 1],
    ['$TRM', 'Dubai Tram', 0.5, 1],
    ['$TAX', 'Water taxi', 0.5, 1],
    ['$SHJ', 'Bus to Sharjah', 0.5, 1],
    
    ['$BUS', 'Bus to Abu Dhabi', 0.5, 1],
    ['$LIW', 'Car to Liwa', 0.5, 1],
    ['$RAK', 'Bus to Ras al-Khaimah', 0.5, 2],
    ['$FUJ', 'Bus to Fujairah', 0.5, 1],
    ['$MSB', 'Bus to Khasab', 0.5, 1],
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
  ['$TAX', 'MAR'], ['$TAX', 'ATL'], ['$TAX', 'MAD'], ['$TAX', 'LAM'], 
  // retune: transport lines and new links
  ['$SHJ', 'CRE'], ['$SHJ', 'SHA'], ['$SHJ', 'SHR'], 
  // retune: transport lines and new links
  ['KHB', 'MSD'], ['DIB', 'MSD'], ['DIB', 'FUJ'], ['RKC', 'RAK'], ['RKC', 'JAI'], 
  // retune: transport lines and new links
  ['ADC', 'ADH'], ['MRB', 'LIW'], ['JZB', 'JAI'], ['$BUS', 'GHB'], ['$BUS', 'ADC'], ['$BUS', 'ADH'], ['$LIW', 'GHB'],
  ['$LIW', 'MRB'], ['$LIW', 'LIW'], ['$RAK', 'UNB'], ['$RAK', 'RKC'], ['$RAK', 'RAK'], ['$RAK', 'JZB'], ['$RAK', 'JAI'],
  ['$FUJ', 'UNB'], ['$FUJ', 'DIB'], ['$FUJ', 'FUJ'], ['$MSB', 'UNB'], ['$MSB', 'KHB'], ['$MSB', 'MSD'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['MAR', 'PAL'], ['JBR', 'MAR'], ['ABR', 'FAH'], ['ATL', 'MAR'], ['FAH', 'JUM'], ['CRE', 'ETI'], ['JBR', 'PAL'], ['BUR', 'FRA'],
  ['MAR', 'VPA'], ['ADH', 'DXB'], ['BUR', 'CTW'], ['ABR', 'GLD'], ['FAH', 'SPI'], ['JUM', 'MUS'], ['MAD', 'PAL'], ['ATL', 'JBR'],
  ['MAR', 'YAC'], ['AIN', 'SKY'], ['ALS', 'SKI'], ['ALQ', 'PKS'], ['DXB', 'FUJ'], ['$MET', 'ETI'], ['ABR', 'CRE'], ['BUR', 'FOU'],
  ['MAL', 'OPR'], ['FUT', 'SOU'], ['GLD', 'SPI'], ['FAH', 'MUS'], ['JUM', 'KIT'], ['LAM', 'MAD'], ['PAL', 'VPA'], ['ATL', 'YAC'],
  ['MAR', 'SKY'], ['AIN', 'JBR'], ['MIR', 'SKI'], ['GLV', 'IMG'], ['ALS', 'PKS'], ['ALQ', 'SAF'], ['ADH', 'SHJ'], ['$MET', 'DXB'],
  ['$TAX', 'CRE'], ['FOU', 'FRA'], ['ABR', 'ETI'], ['BUA', 'CTW'], ['BAL', 'HAT'], ['ADH', 'FUJ'], ['BUR', 'MAL'], ['OPR', 'SOU'],
  ['FRA', 'FUT'], ['GLD', 'MUS'], ['JUM', 'SPI'], ['ETI', 'FAH'], ['MAD', 'WAD'], ['KIT', 'LAM'], ['PAL', 'YAC'], ['ATL', 'VPA'],
  ['MAR', 'SKI'], ['JBR', 'SKY'], ['MIR', 'PKS'], ['ALS', 'GLV'], ['ALQ', 'IMG'], ['FAL', 'SAF'], ['CAM', 'CON'], ['LAB', 'SHJ'],
  ['FUJ', 'MSD'], ['CRE', 'GLD'], ['CTW', 'MAD'], ['AIN', 'PAL'], ['FAL', 'HAT'], ['DXB', 'LAB'], ['$MET', 'BUR'], ['$TAX', 'ABR'],
  ['FOU', 'MAL'], ['FUT', 'OPR'], ['FRA', 'SOU'], ['MUS', 'SPI'], ['ETI', 'JUM'], ['CRE', 'FAH'], ['BUA', 'KIT'], ['LAM', 'WAD'],
  ['ATL', 'SKY'], ['VPA', 'YAC'], ['AIN', 'MAR'], ['GLV', 'MIR'], ['IMG', 'SKI'], ['ALS', 'CTW'], ['ALQ', 'SAN'], ['FAL', 'SAN'],
  ['ALQ', 'BED'], ['FAL', 'BED'], ['ADH', 'AJM'], ['LAB', 'AJM'], ['DXB', 'MSD'], ['DXB', 'SHR'], ['DXB', 'JAI'], ['DXB', 'RAK'],
  ['DXB', 'LIW'], ['LAB', 'MSD'], ['LAB', 'FUJ'], ['LAB', 'SHR'], ['LAB', 'JAI'], ['LAB', 'RAK'], ['SHJ', 'MSD'], ['SHJ', 'LIW'],
  ['SHJ', 'JAI'], ['SHA', 'ADH'], ['SHA', 'MSD'], ['SHA', 'LIW'], ['SHA', 'JAI'], ['AJM', 'MSD'], ['AJM', 'LIW'], ['AJM', 'JAI'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
