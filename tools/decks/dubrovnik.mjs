// Dubrovnik destination deck (Grand Tour plan). City deck under Croatia. Not balanced yet.
// Day trips leave from the Gruž ferry port, the bus station or Dubrovnik Airport (DBV); the coast road runs north to Ston and south to Kotor.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'DubrovnikDeck',
  title: 'Dubrovnik',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.72, 0.3% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oldTown: [
    ['WAL', 'City walls walk', 0.5, 3, 'am'],
    ['STR', 'Stradun', 0.5, 3],
    ['PIL', 'Pile Gate', 0.5, 3],
    ['ONO', 'Onofrio\'s Fountain', 0.5, 3],
    ['REC', 'Rector\'s Palace', 0.5, 3],
    ['SPO', 'Sponza Palace', 0.5, 3],
    ['CAT', 'Dubrovnik Cathedral treasury', 0.5, 3],
    ['FRA', 'Franciscan Monastery pharmacy', 0.5, 3],
    ['DOM', 'Dominican Monastery', 0.5, 3],
    ['SBL', 'St Blaise\'s Church', 0.5, 3],
    ['SYN', 'Old synagogue', 0.5, 3],
    ['WAR', 'War Photo Limited', 0.5, 3],
    ['JES', 'Jesuit Stairs', 0.5, 3],
    ['GOT', 'Game of Thrones walking tour', 0.5, 3],
    ['BUZ', 'Buža cliff bar', 0.5, 3, 'pm'],
  ],
  forts: [
    ['LOV', 'Fort Lovrijenac', 0.5, 3],
    ['MIN', 'Minčeta Tower', 0.5, 3],
    ['REV', 'Fort Revelin', 0.5, 3],
    ['IMP', 'Fort Imperial on Mount Srđ', 0.5, 3, 'pm'],
    ['HOM', 'Homeland War Museum', 0.5, 3],
  ],
  oldPortAndTheEast: [
    ['PRT', 'Old Port', 0.5, 3],
    ['BAN', 'Banje Beach', 0.5, 3],
    ['PLO', 'Ploče Gate', 0.5, 3],
    ['ART', 'Museum of Modern Art', 0.5, 3],
    ['SUN', 'Sunset kayak round the walls', 0.5, 3, 'pm'],
    ['SEA', 'Sea cave kayaking', 0.5, 3],
  ],
  lapadAndGruz: [
    ['LAP', 'Lapad Bay promenade', 0.5, 3],
    ['GRU', 'Gruž market', 0.5, 3, 'am'],
    ['PET', 'Mount Petka', 0.5, 3],
    ['SVJ', 'Sveti Jakov beach', 0.5, 3],
  ],
  foodAndWine: [
    ['OYS', 'Ston oysters', 0.5, 3],
    ['BLK', 'Black risotto dinner', 0.5, 3, 'pm'],
    ['WIN', 'Pelješac wine tasting', 1, 3],
    ['KON', 'Konoba lunch in Konavle', 0.5, 3],
  ],
  islands: [
    ['LOK', 'Lokrum Island', 0.5, 3],
    ['ELA', 'Elaphiti islands boat', 1, 3],
    ['KOL', 'Koločep', 1, 3],
    ['LOP', 'Lopud and Šunj beach', 1, 3],
    ['MLJ', 'Mljet National Park', 1, 3],
    ['KOR', 'Korčula', 1, 3],
  ],
  coast: [
    ['CAV', 'Cavtat', 0.5, 3],
    ['TRS', 'Trsteno Arboretum', 0.5, 3],
    ['STO', 'Ston walls', 1, 3],
    ['ZAT', 'Zaton', 0.5, 3],
  ],
  dayTrips: [
    ['KOT', 'Kotor, Montenegro', 1, 3],
    ['PER', 'Perast and Our Lady of the Rocks', 1, 3],
    ['BUD', 'Budva', 1, 3],
    ['MOS', 'Mostar\'s Old Bridge', 1, 3],
    ['KRA', 'Kravice waterfalls', 1, 3],
    ['NER', 'Neretva Delta safari', 1, 3],
    ['SPL', 'Split', 1, 3],
    ['DBV', 'Dubrovnik Airport', 0.5, 3],
  ],
  transport: [
    ['$CAB', 'Cable car up Srđ', 0.5, 3],
    ['$FER', 'Jadrolinija ferry', 0.5, 3],
    ['$CAT', 'Catamaran', 0.5, 3],
    ['$BUS', 'Libertas bus', 0.5, 3],
  ],
};

export const links = [
  // the old town
  ['PIL', 'ONO'], ['ONO', 'STR'], ['STR', 'FRA'], ['STR', 'SPO'], ['SPO', 'REC'], ['REC', 'CAT'], ['CAT', 'SBL'],
  ['STR', 'SYN'], ['STR', 'WAR'], ['CAT', 'JES'], ['WAL', 'PIL'], ['WAL', 'BUZ'], ['GOT', 'JES'], ['DOM', 'PLO'],
  // the forts and the old port
  ['LOV', 'PIL'], ['MIN', 'WAL'], ['REV', 'PLO'], ['IMP', 'HOM'], ['PRT', 'SPO'], ['PRT', 'BAN'], ['PLO', 'BAN'],
  ['BAN', 'ART'], ['SUN', 'PRT'], ['SEA', 'SUN'],
  // Lapad and Gruž
  ['LAP', 'SVJ'], ['GRU', 'LAP'], ['PET', 'LAP'], ['GRU', 'PIL'],
  // food and wine
  ['OYS', 'STO'], ['BLK', 'STR'], ['WIN', 'STO'], ['KON', 'CAV'],
  // the islands and the coast
  ['LOK', 'PRT'], ['ELA', 'GRU'], ['KOL', 'LOP'], ['MLJ', 'GRU'], ['KOR', 'WIN'], ['CAV', 'DBV'], ['TRS', 'ZAT'],
  ['ZAT', 'GRU'], ['STO', 'TRS'],
  // day trips
  ['DBV', 'PER'], ['PER', 'KOT'], ['KOT', 'BUD'], ['MOS', 'KRA'], ['NER', 'STO'], ['NER', 'MOS'], ['SPL', 'NER'],
  // transport
  ['$CAB', 'IMP'], ['$CAB', 'PLO'], ['$CAB', 'HOM'], ['$FER', 'GRU'], ['$FER', 'KOL'], ['$FER', 'LOP'],
  ['$FER', 'MLJ'], ['$FER', 'KOR'], ['$FER', 'SPL'], ['$CAT', 'GRU'], ['$CAT', 'MLJ'], ['$CAT', 'KOR'],
  ['$CAT', 'SPL'], ['$CAT', 'LOK'], ['$BUS', 'GRU'], ['$BUS', 'PIL'], ['$BUS', 'DBV'], ['$BUS', 'CAV'],
  ['$BUS', 'KOT'], ['$BUS', 'MOS'], ['$BUS', 'STO'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
