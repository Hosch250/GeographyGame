// Dubrovnik destination deck (Grand Tour plan). City deck under Croatia. Not balanced yet.
// Day trips leave from the Gruž ferry port, the bus station or Dubrovnik Airport (DBV); the coast road runs north to Ston and south to Kotor.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'DubrovnikDeck',
  title: 'Dubrovnik',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 1.04, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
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
    ['MMU', 'Maritime Museum', 0.5, 2],
    ['RUP', 'Rupe Ethnographic Museum', 0.5, 2],
    ['GUN', 'Gundulić Square market', 0.5, 2],
    ['GRA', 'Gradac park', 0.5, 2],
  ],
  forts: [
    ['LOV', 'Fort Lovrijenac', 0.5, 1],
    ['MIN', 'Minčeta Tower', 0.5, 1],
    ['REV', 'Fort Revelin', 0.5, 1],
    ['IMP', 'Fort Imperial on Mount Srđ', 0.5, 1, 'pm'],
    ['HOM', 'Homeland War Museum', 0.5, 1],
  ],
  oldPortAndTheEast: [
    ['PRT', 'Old Port', 0.5, 2],
    ['BAN', 'Banje Beach', 0.5, 2],
    ['PLO', 'Ploče Gate', 0.5, 2],
    ['ART', 'Museum of Modern Art', 0.5, 2],
    ['SUN', 'Sunset kayak round the walls', 0.5, 1, 'pm'],
    ['SEA', 'Sea cave kayaking', 0.5, 2],
    ['LAZ', 'Lazareti', 0.5, 2],
  ],
  lapadAndGruz: [
    ['LAP', 'Lapad Bay promenade', 0.5, 2],
    ['GRU', 'Gruž market', 0.5, 2, 'am'],
    ['PET', 'Mount Petka', 0.5, 2],
    ['SVJ', 'Sveti Jakov beach', 0.5, 2],
    ['COP', 'Copacabana beach, Babin Kuk', 0.5, 2],
    ['DAN', 'Danče beach', 0.5, 2],
    ['DBS', 'Dubrovnik bus station', 0.5, 2],
  ],
  foodAndWine: [
    ['OYS', 'Ston oysters', 0.5, 1],
    ['BLK', 'Black risotto dinner', 0.5, 1, 'pm'],
    ['WIN', 'Pelješac wine tasting', 1, 1],
    ['KON', 'Konoba lunch in Konavle', 0.5, 1],
  ],
  islands: [
    ['LOK', 'Lokrum Island', 0.5, 2],
    ['ELA', 'Elaphiti islands boat', 1, 2],
    ['KOL', 'Koločep', 1, 2],
    ['LOP', 'Lopud and Šunj beach', 1, 2],
    ['MLJ', 'Mljet National Park', 1, 1],
    ['KOR', 'Korčula', 1, 1],
    ['DSL', 'Lokrum\'s Dead Sea', 0.5, 2],
    ['SIP', 'Šipanska Luka', 0.5, 2],
  ],
  coast: [
    ['CAV', 'Cavtat', 0.5, 2],
    ['TRS', 'Trsteno Arboretum', 0.5, 1],
    ['STO', 'Ston walls', 1, 2],
    ['ZAT', 'Zaton', 0.5, 1],
    ['RAC', 'Račić Mausoleum, Cavtat', 0.5, 1],
    ['KHR', 'Konavle horse ride', 0.5, 1],
  ],
  dayTrips: [
    ['KOT', 'Kotor, Montenegro', 1, 1],
    ['PER', 'Perast and Our Lady of the Rocks', 1, 1],
    ['BUD', 'Budva', 1, 1],
    ['MOS', 'Mostar\'s Old Bridge', 1, 1],
    ['KRA', 'Kravice waterfalls', 1, 1],
    ['NER', 'Neretva Delta safari', 1, 2],
    ['SPL', 'Split', 1, 1],
    ['DBV', 'Dubrovnik Airport', 0.5, 2],
  ],
  korcula: [
    ['KTN', 'Korčula old town', 0.5, 1],
  ],
  herzegovina: [
    ['MBZ', 'Mostar bazaar', 0.5, 1],
  ],
  neretva: [
    ['OPZ', 'Opuzen tangerine stalls', 0.5, 1],
  ],
  split: [
    ['SRV', 'Split Riva', 0.5, 1],
  ],
  montenegro: [
    ['HNV', 'Herceg Novi old town', 0.5, 1],
  ],
  mljet: [
    ['POL', 'Polače harbour', 0.5, 1],
  ],
  transport: [
    ['$CAB', 'Cable car up Srđ', 0.5, 1],
    ['$ABU', 'Airport bus', 0.5, 1],
    
    ['$LKB', 'Lokrum boat', 0.5, 1],
    ['$CVB', 'Boat to Cavtat', 0.5, 1],
    ['$B10', 'Bus 10 to Cavtat', 0.5, 1],
    
    ['$KOT', 'Bus to Montenegro', 0.5, 2],
    ['$MOS', 'Bus to Mostar', 0.5, 2],
    ['$B12', 'Bus up the coast', 0.5, 2],
    ['$CAT', 'Catamaran north', 0.5, 2],
    ['$ELA', 'Elaphiti ferry', 0.5, 1],
    ['$LIB', 'City bus', 0.5, 2],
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
  ['$CAB', 'IMP'], ['$CAB', 'PLO'], ['$CAB', 'HOM'], 
  // retune: transport lines and new links
  ['STO', 'WIN'], ['KOR', 'WIN'],
  // retune: transport lines and new links
  ['$ABU', 'DBV'], ['$ABU', 'PIL'], ['$ABU', 'GRU'], 
  ['$LKB', 'PRT'], ['$LKB', 'LOK'], ['$LKB', 'DSL'], ['$CVB', 'PRT'], ['$CVB', 'CAV'], ['$B10', 'GRU'], ['$B10', 'CAV'],
  ['$B10', 'DBV'], 
  // retune: transport lines and new links
  ['KTN', 'KOR'], ['MBZ', 'MOS'], ['MBZ', 'KRA'], ['OPZ', 'NER'], 
  ['SRV', 'SPL'], 
  // retune: transport lines and new links
  ['HNV', 'KOT'], ['HNV', 'PER'], ['POL', 'MLJ'], ['SIP', 'ELA'], ['OYS', 'STO'], ['$KOT', 'DBS'], ['$KOT', 'HNV'],
  ['$KOT', 'PER'], ['$KOT', 'KOT'], ['$KOT', 'BUD'], ['$MOS', 'DBS'], ['$MOS', 'OPZ'], ['$MOS', 'NER'], ['$MOS', 'MBZ'],
  ['$MOS', 'MOS'], ['$MOS', 'KRA'], ['$B12', 'DBS'], ['$B12', 'TRS'], ['$B12', 'ZAT'], ['$B12', 'OYS'], ['$B12', 'STO'],
  ['$CAT', 'GRU'], ['$CAT', 'POL'], ['$CAT', 'MLJ'], ['$CAT', 'KTN'], ['$CAT', 'KOR'], ['$CAT', 'SRV'], ['$CAT', 'SPL'],
  ['$ELA', 'GRU'], ['$ELA', 'KOL'], ['$ELA', 'LOP'], ['$ELA', 'SIP'], ['$ELA', 'ELA'], ['$LIB', 'PIL'], ['$LIB', 'PLO'],
  ['$LIB', 'GRU'], ['$LIB', 'LAP'], ['$LIB', 'BAN'], ['$LIB', 'DBS'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['KOT', 'MOS'], ['KOT', 'KRA'], ['KOT', 'NER'], ['KOT', 'SPL'], ['PER', 'MOS'], ['PER', 'KRA'], ['PER', 'NER'], ['PER', 'SPL'],
  ['BUD', 'MOS'], ['BUD', 'KRA'], ['BUD', 'NER'], ['BUD', 'SPL'], ['SPL', 'MOS'], ['SPL', 'KRA'], ['DBV', 'SPL'], ['DBV', 'MOS'],
  ['DBV', 'KRA'], ['DBV', 'NER'], ['KOR', 'LOK'], ['KOR', 'KOL'], ['KOR', 'LOP'], ['KOR', 'ELA'], ['KOR', 'DSL'], ['MLJ', 'LOK'],
  ['MLJ', 'KOL'], ['MLJ', 'LOP'], ['MLJ', 'ELA'], ['MLJ', 'DSL'], ['CAV', 'TRS'], ['CAV', 'ZAT'], ['CAV', 'STO'], ['RAC', 'TRS'],
  ['RAC', 'ZAT'], ['RAC', 'STO'], ['KHR', 'TRS'], ['KHR', 'ZAT'], ['KHR', 'STO'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
