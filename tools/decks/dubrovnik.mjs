// Dubrovnik destination deck (Grand Tour plan). City deck under Croatia. Not balanced yet.
// Day trips leave from the Gruž ferry port, the bus station or Dubrovnik Airport (DBV); the coast road runs north to Ston and south to Kotor.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'DubrovnikDeck',
  title: 'Dubrovnik',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  oldTown: [
    ['WAL', 'City walls walk', 0.5, 2, 'am'],
    ['STR', 'Stradun', 0.5, 2],
    ['PIL', 'Pile Gate', 0.5, 2],
    ['ONO', 'Onofrio\'s Fountain', 0.5, 2],
    ['REC', 'Rector\'s Palace', 0.5, 2],
    ['SPO', 'Sponza Palace', 0.5, 2],
    ['CAT', 'Dubrovnik Cathedral treasury', 0.5, 2],
    ['FRA', 'Franciscan Monastery pharmacy', 0.5, 2],
    ['DOM', 'Dominican Monastery', 0.5, 2],
    ['SBL', 'St Blaise\'s Church', 0.5, 2],
    ['SYN', 'Old synagogue', 0.5, 2],
    ['WAR', 'War Photo Limited', 0.5, 2],
    ['JES', 'Jesuit Stairs', 0.5, 2],
    ['GOT', 'Game of Thrones walking tour', 0.5, 2],
    ['BUZ', 'Buža cliff bar', 0.5, 2, 'pm'],
  ],
  forts: [
    ['LOV', 'Fort Lovrijenac', 0.5, 2],
    ['MIN', 'Minčeta Tower', 0.5, 2],
    ['REV', 'Fort Revelin', 0.5, 2],
    ['IMP', 'Fort Imperial on Mount Srđ', 0.5, 2, 'pm'],
    ['HOM', 'Homeland War Museum', 0.5, 2],
  ],
  oldPortAndTheEast: [
    ['PRT', 'Old Port', 0.5, 2],
    ['BAN', 'Banje Beach', 0.5, 2],
    ['PLO', 'Ploče Gate', 0.5, 2],
    ['ART', 'Museum of Modern Art', 0.5, 2],
    ['SUN', 'Sunset kayak round the walls', 0.5, 2, 'pm'],
    ['SEA', 'Sea cave kayaking', 0.5, 2],
  ],
  lapadAndGruz: [
    ['LAP', 'Lapad Bay promenade', 0.5, 2],
    ['GRU', 'Gruž market', 0.5, 2, 'am'],
    ['PET', 'Mount Petka', 0.5, 2],
    ['SVJ', 'Sveti Jakov beach', 0.5, 2],
  ],
  foodAndWine: [
    ['OYS', 'Ston oysters', 0.5, 2],
    ['BLK', 'Black risotto dinner', 0.5, 2, 'pm'],
    ['WIN', 'Pelješac wine tasting', 1, 2],
    ['KON', 'Konoba lunch in Konavle', 0.5, 2],
  ],
  islands: [
    ['LOK', 'Lokrum Island', 0.5, 2],
    ['ELA', 'Elaphiti islands boat', 1, 2],
    ['KOL', 'Koločep', 1, 2],
    ['LOP', 'Lopud and Šunj beach', 1, 2],
    ['MLJ', 'Mljet National Park', 1, 2],
    ['KOR', 'Korčula', 1, 2],
  ],
  coast: [
    ['CAV', 'Cavtat', 0.5, 2],
    ['TRS', 'Trsteno Arboretum', 0.5, 2],
    ['STO', 'Ston walls', 1, 2],
    ['ZAT', 'Zaton', 0.5, 2],
  ],
  dayTrips: [
    ['KOT', 'Kotor, Montenegro', 1, 2],
    ['PER', 'Perast and Our Lady of the Rocks', 1, 2],
    ['BUD', 'Budva', 1, 2],
    ['MOS', 'Mostar\'s Old Bridge', 1, 2],
    ['KRA', 'Kravice waterfalls', 1, 2],
    ['NER', 'Neretva Delta safari', 1, 2],
    ['SPL', 'Split', 1, 2],
    ['DBV', 'Dubrovnik Airport', 0.5, 2],
  ],
  transport: [
    ['$CAB', 'Cable car up Srđ', 0.5, 2],
    ['$FER', 'Jadrolinija ferry', 0.5, 2],
    ['$CAT', 'Catamaran', 0.5, 2],
    ['$BUS', 'Libertas bus', 0.5, 2],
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
