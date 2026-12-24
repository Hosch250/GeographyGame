// New Orleans destination deck (Grand Tour plan). City deck under the USA. Not balanced yet.
// Day trips leave from Louis Armstrong Airport (MSY), the Union Passenger Terminal or the swamp-tour buses from Canal Street.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NeworleansDeck',
  title: 'New Orleans',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 0.94, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  frenchQuarter: [
    ['JAC', 'Jackson Square', 0.5, 2],
    ['CAT', 'St Louis Cathedral', 0.5, 2],
    ['CDM', 'Café du Monde beignets', 0.5, 2, 'am'],
    ['BOU', 'Bourbon Street', 0.5, 2, 'pm'],
    ['ROY', 'Royal Street galleries', 0.5, 2],
    ['FMK', 'French Market', 0.5, 2],
    ['PRE', 'Preservation Hall', 0.5, 2, 'pm'],
    ['CAB', 'The Cabildo', 0.5, 2],
    ['HNO', 'Historic New Orleans Collection', 0.5, 2],
    ['GHO', 'Ghost tour', 0.5, 2, 'pm'],
    ['VOO', 'Voodoo museum', 0.5, 2],
    ['PAT', 'Pat O\'Brien\'s hurricane', 0.5, 2, 'pm'],
    ['MUF', 'Muffuletta at Central Grocery', 0.5, 2],
    ['LAF', 'Lafitte\'s Blacksmith Shop bar', 0.5, 2, 'pm'],
    ['URS', 'Old Ursuline Convent', 0.5, 2],
    ['PHA', 'Pharmacy Museum', 0.5, 2],
    ['HGH', 'Hermann-Grima House', 0.5, 2],
    ['PRL', 'Pralines', 0.5, 2],
  ],
  marignyAndBywater: [
    ['FRE', 'Frenchmen Street jazz', 0.5, 1, 'pm'],
    ['SPO', 'Spotted Cat Music Club', 0.5, 1, 'pm'],
    ['ART', 'Frenchmen Art Market', 0.5, 1],
    ['BYW', 'Bywater murals', 0.5, 1],
    ['CRE', 'Crescent Park', 0.5, 2],
    ['MBV', 'Music Box Village', 0.5, 1],
  ],
  gardenDistrict: [
    ['GAR', 'Garden District mansions', 0.5, 1],
    ['LCN', 'Lafayette Cemetery No. 1', 0.5, 1],
    ['COM', 'Commander\'s Palace jazz brunch', 0.5, 1, 'am'],
    ['MAG', 'Magazine Street', 0.5, 2],
    ['IRC', 'Irish Channel', 0.5, 1],
  ],
  uptown: [
    ['AUD', 'Audubon Zoo', 0.5, 1],
    ['AUP', 'Audubon Park', 0.5, 1],
    ['TUL', 'Tulane and Loyola', 0.5, 1],
    ['OAK', 'Oak Street po\'boys', 0.5, 1],
    ['TIP', 'Tipitina\'s', 0.5, 1, 'pm'],
  ],
  midCity: [
    ['CIT', 'City Park', 0.5, 2],
    ['NOM', 'New Orleans Museum of Art', 0.5, 2],
    ['SCU', 'Besthoff Sculpture Garden', 0.5, 2],
    ['CEM', 'St Louis Cemetery No. 1', 0.5, 2],
    ['TRE', 'Tremé and Congo Square', 0.5, 2],
    ['MAR', 'Mardi Gras World', 0.5, 2],
    ['BAC', 'Backstreet Cultural Museum', 0.5, 2],
    ['PKY', 'Parkway Bakery po\'boy', 0.5, 2],
    ['BSJ', 'Bayou St John', 0.5, 2],
    ['DOO', 'Dooky Chase', 0.5, 2],
  ],
  warehouseDistrict: [
    ['NWM', 'National WWII Museum', 0.5, 2],
    ['OGD', 'Ogden Museum of Southern Art', 0.5, 2],
    ['CAC', 'Contemporary Arts Center', 0.5, 2],
    ['AQU', 'Aquarium of the Americas', 0.5, 2],
    ['SUP', 'Caesars Superdome Saints game', 0.5, 2],
    ['RIV', 'Riverwalk', 0.5, 2],
    ['SFB', 'Southern Food & Beverage Museum', 0.5, 2],
    ['JUL', 'Julia Street galleries', 0.5, 2],
  ],
  food: [
    ['GUM', 'Gumbo and jambalaya', 0.5, 1],
    ['CRA', 'Crawfish boil', 0.5, 1],
    ['SAZ', 'Sazerac at the Roosevelt', 0.5, 1, 'pm'],
    ['COO', 'Creole cooking class', 0.5, 1],
    ['SNO', 'Snoballs', 0.5, 1],
  ],
  dayTrips: [
    ['SWA', 'Swamp tour', 0.5, 1],
    ['AIR', 'Airboat ride', 0.5, 1],
    ['OAP', 'Oak Alley Plantation', 1, 2],
    ['WHI', 'Whitney Plantation', 1, 2],
    ['LAU', 'Laura Plantation', 1, 2],
    ['BAT', 'Baton Rouge', 1, 2],
    ['LAC', 'Lafayette and Cajun country', 1, 2],
    ['BAR', 'Barataria Preserve', 0.5, 2],
    ['MSY', 'Louis Armstrong Airport', 0.5, 2],
    ['GUL', 'Mississippi Gulf Coast', 1, 1],
    ['TAB', 'Avery Island', 1, 2],
    ['NAT', 'Natchez', 1, 2],
    ['GRI', 'Grand Isle', 1, 1],
    ['ABI', 'Abita Springs and the North Shore', 1, 2],
    ['HOU', 'Houma bayou country', 1, 1],
  ],
  algiers: [
    ['ALG', 'Algiers Point', 0.5, 2],
  ],
  riverRoad: [
    ['VAC', 'Vacherie', 0.5, 1],
  ],
  batonRouge: [
    ['OSC', 'Old State Capitol, Baton Rouge', 0.5, 1],
  ],
  gulfCoast: [
    ['BSL', 'Bay St. Louis', 0.5, 1],
  ],
  northshore: [
    ['ABW', 'Abita Brewery', 0.5, 1],
  ],
  acadiana: [
    ['VML', 'Vermilionville', 0.5, 1],
  ],
  natchez: [
    ['NUH', 'Natchez Under-the-Hill', 0.5, 1],
  ],
  transport: [
    ['$PAD', 'Steamboat Natchez', 0.5, 1],
    ['$STC', 'St Charles streetcar', 0.5, 2],
    ['$CNL', 'Canal streetcar', 0.5, 2],
    ['$RAM', 'Rampart streetcar', 0.5, 2],
    ['$RIV', 'Riverfront streetcar', 0.5, 2],
    ['$FER', 'Algiers ferry', 0.5, 2],
    ['$E2', 'Airport express bus', 0.5, 2],
    ['$SWT', 'Swamp tour shuttle', 0.5, 2],
    ['$RRD', 'Plantation tour bus', 0.5, 2],
    ['$BRT', 'Bus to Baton Rouge and Natchez', 0.5, 2],
    ['$SUN', 'Amtrak Sunset Limited', 0.5, 2],
    ['$GUL', 'Bus to the Gulf Coast', 0.5, 2],
    ['$BAY', 'Drive to the bayous', 0.5, 2],
    ['$NSH', 'Causeway to the North Shore', 0.5, 2],
    ['$TBB', 'Drive to Avery Island', 0.5, 1],
  ],
};

export const links = [
  // the French Quarter
  ['JAC', 'CAT'], ['CAT', 'CAB'], ['CAB', 'JAC'], ['JAC', 'CDM'], ['CDM', 'FMK'], ['FMK', 'LAF'], ['LAF', 'BOU'],
  ['BOU', 'PAT'], ['PAT', 'PRE'], ['PRE', 'ROY'], ['ROY', 'HNO'], ['HNO', 'JAC'], ['GHO', 'JAC'], ['VOO', 'BOU'],
  ['MUF', 'FMK'],
  // Marigny and Bywater
  ['FMK', 'FRE'], ['FRE', 'SPO'], ['FRE', 'ART'], ['FRE', 'BYW'], ['BYW', 'CRE'], ['CRE', 'FMK'],
  // the Garden District
  ['GAR', 'LCN'], ['LCN', 'COM'], ['GAR', 'MAG'],
  // Uptown
  ['AUD', 'AUP'], ['AUP', 'TUL'], ['TUL', 'OAK'], ['OAK', 'TIP'], ['TIP', 'MAG'],
  // Mid-City
  ['CIT', 'NOM'], ['NOM', 'SCU'], ['CIT', 'BAC'], ['BAC', 'TRE'], ['TRE', 'CEM'], ['CEM', 'BOU'], ['MAR', 'RIV'],
  // the Warehouse District
  ['NWM', 'OGD'], ['OGD', 'CAC'], ['CAC', 'RIV'], ['RIV', 'AQU'], ['AQU', 'ROY'], ['SUP', 'NWM'], ['MAG', 'NWM'],
  // food
  ['GUM', 'JAC'], ['CRA', 'TRE'], ['SAZ', 'ROY'], ['COO', 'FMK'], ['SNO', 'MAG'],
  // day trips
  ['MSY', 'SWA'], ['SWA', 'AIR'], ['MSY', 'OAP'], ['OAP', 'WHI'], ['WHI', 'LAU'], ['LAU', 'BAT'], ['BAT', 'LAC'],
  ['BAR', 'SWA'], ['SUP', 'MSY'],
  // transport
  ['$PAD', 'FMK'], ['$PAD', 'RIV'], 
  // across town
  ['CEM', 'JAC'], ['MAR', 'CAC'], ['FRE', 'BOU'], ['NWM', 'RIV'], ['MSY', 'RIV'], ['CIT', 'TRE'], ['GUM', 'FMK'],
  ['BAR', 'JAC'],
  // retune: transport lines and new links
  ['$STC', 'frenchQuarter'], ['$STC', 'warehouseDistrict'], ['$STC', 'gardenDistrict'], ['$STC', 'uptown'], ['$CNL', 'frenchQuarter'], ['$CNL', 'midCity'], ['$RAM', 'frenchQuarter'],
  ['$RAM', 'marignyAndBywater'], ['$RAM', 'midCity'], ['$RIV', 'frenchQuarter'], ['$RIV', 'warehouseDistrict'], ['$FER', 'warehouseDistrict'], ['$FER', 'algiers'], ['$E2', 'MSY'],
  ['$E2', 'midCity'], ['$SWT', 'frenchQuarter'], ['$SWT', 'SWA'], ['$SWT', 'AIR'], ['$SWT', 'BAR'], ['$RRD', 'frenchQuarter'], ['$RRD', 'OAP'],
  ['$RRD', 'WHI'], ['$RRD', 'LAU'], ['$BRT', 'warehouseDistrict'], ['$BRT', 'BAT'], ['$BRT', 'NAT'], ['$SUN', 'warehouseDistrict'], ['$SUN', 'LAC'],
  ['$GUL', 'warehouseDistrict'], ['$GUL', 'GUL'], ['$BAY', 'warehouseDistrict'], ['$BAY', 'HOU'], ['$BAY', 'GRI'],
  ['$NSH', 'midCity'], ['$NSH', 'ABI'],
  // retune: transport lines and new links
  ['$TBB', 'SWA'], ['$TBB', 'TAB'],
  // retune: transport lines and new links
  ['VAC', 'OAP'], ['VAC', 'WHI'], ['VAC', 'LAU'], ['$RRD', 'VAC'], ['OSC', 'BAT'], ['$BRT', 'OSC'], ['BSL', 'GUL'],
  ['$GUL', 'BSL'], ['ABW', 'ABI'], ['$NSH', 'ABW'], ['VML', 'LAC'], ['VML', 'TAB'], ['$SUN', 'VML'], ['NUH', 'NAT'],
  ['$BRT', 'NUH'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['OAP', 'GUL'], ['OAP', 'GRI'], ['OAP', 'HOU'], ['WHI', 'GUL'], ['WHI', 'GRI'], ['WHI', 'HOU'], ['LAU', 'GUL'], ['LAU', 'GRI'],
  ['LAU', 'HOU'], ['BAT', 'GUL'], ['BAT', 'GRI'], ['BAT', 'HOU'], ['LAC', 'GUL'], ['LAC', 'ABI'], ['LAC', 'GRI'], ['LAC', 'HOU'],
  ['LAC', 'SWA'], ['LAC', 'AIR'], ['LAC', 'BAR'], ['LAC', 'MSY'], ['TAB', 'GUL'], ['TAB', 'ABI'], ['TAB', 'GRI'], ['TAB', 'HOU'],
  ['TAB', 'SWA'], ['TAB', 'AIR'], ['TAB', 'BAR'], ['TAB', 'MSY'], ['GUL', 'NAT'], ['GUL', 'GRI'], ['GUL', 'HOU'], ['NAT', 'GRI'],
  ['NAT', 'HOU'], ['NAT', 'ABI'], ['NAT', 'SWA'], ['NAT', 'AIR'], ['NAT', 'BAR'], ['NAT', 'MSY'], ['NAT', 'LAC'], ['NAT', 'TAB'],
  ['GRI', 'ABI'], ['HOU', 'ABI'], ['SWA', 'OAP'], ['SWA', 'WHI'], ['SWA', 'LAU'], ['SWA', 'BAT'], ['SWA', 'GUL'], ['SWA', 'GRI'],
  ['SWA', 'ABI'], ['AIR', 'OAP'], ['AIR', 'WHI'], ['AIR', 'LAU'], ['AIR', 'BAT'], ['AIR', 'GUL'], ['AIR', 'GRI'], ['AIR', 'ABI'],
  ['BAR', 'OAP'], ['BAR', 'WHI'], ['BAR', 'LAU'], ['BAR', 'BAT'], ['BAR', 'GUL'], ['BAR', 'GRI'], ['BAR', 'ABI'], ['MSY', 'OAP'],
  ['MSY', 'WHI'], ['MSY', 'LAU'], ['MSY', 'BAT'], ['MSY', 'GUL'], ['MSY', 'GRI'], ['MSY', 'ABI'], ['MSY', 'HOU'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
