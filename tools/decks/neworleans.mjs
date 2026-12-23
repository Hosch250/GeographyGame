// New Orleans destination deck (Grand Tour plan). City deck under the USA. Not balanced yet.
// Day trips leave from Louis Armstrong Airport (MSY), the Union Passenger Terminal or the swamp-tour buses from Canal Street.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NeworleansDeck',
  title: 'New Orleans',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.17, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  frenchQuarter: [
    ['JAC', 'Jackson Square', 0.5, 3],
    ['CAT', 'St Louis Cathedral', 0.5, 3],
    ['CDM', 'Café du Monde beignets', 0.5, 3, 'am'],
    ['BOU', 'Bourbon Street', 0.5, 4, 'pm'],
    ['ROY', 'Royal Street galleries', 0.5, 4],
    ['FMK', 'French Market', 0.5, 4],
    ['PRE', 'Preservation Hall', 0.5, 3, 'pm'],
    ['CAB', 'The Cabildo', 0.5, 4],
    ['HNO', 'Historic New Orleans Collection', 0.5, 4],
    ['GHO', 'Ghost tour', 0.5, 3, 'pm'],
    ['VOO', 'Voodoo museum', 0.5, 4],
    ['PAT', 'Pat O\'Brien\'s hurricane', 0.5, 3, 'pm'],
    ['MUF', 'Muffuletta at Central Grocery', 0.5, 4],
    ['LAF', 'Lafitte\'s Blacksmith Shop bar', 0.5, 3, 'pm'],
  ],
  marignyAndBywater: [
    ['FRE', 'Frenchmen Street jazz', 0.5, 3, 'pm'],
    ['SPO', 'Spotted Cat Music Club', 0.5, 4, 'pm'],
    ['ART', 'Frenchmen Art Market', 0.5, 3],
    ['BYW', 'Bywater murals', 0.5, 3],
    ['CRE', 'Crescent Park', 0.5, 3],
  ],
  gardenDistrict: [
    ['GAR', 'Garden District mansions', 0.5, 3],
    ['LCN', 'Lafayette Cemetery No. 1', 0.5, 3],
    ['COM', 'Commander\'s Palace jazz brunch', 0.5, 3, 'am'],
    ['MAG', 'Magazine Street', 0.5, 3],
  ],
  uptown: [
    ['AUD', 'Audubon Zoo', 0.5, 3],
    ['AUP', 'Audubon Park', 0.5, 2],
    ['TUL', 'Tulane and Loyola', 0.5, 3],
    ['OAK', 'Oak Street po\'boys', 0.5, 3],
    ['TIP', 'Tipitina\'s', 0.5, 3, 'pm'],
  ],
  midCity: [
    ['CIT', 'City Park', 0.5, 4],
    ['NOM', 'New Orleans Museum of Art', 0.5, 4],
    ['SCU', 'Besthoff Sculpture Garden', 0.5, 3],
    ['CEM', 'St Louis Cemetery No. 1', 0.5, 4],
    ['TRE', 'Tremé and Congo Square', 0.5, 4],
    ['MAR', 'Mardi Gras World', 0.5, 4],
    ['BAC', 'Backstreet Cultural Museum', 0.5, 4],
  ],
  warehouseDistrict: [
    ['NWM', 'National WWII Museum', 0.5, 4],
    ['OGD', 'Ogden Museum of Southern Art', 0.5, 3],
    ['CAC', 'Contemporary Arts Center', 0.5, 4],
    ['AQU', 'Aquarium of the Americas', 0.5, 4],
    ['SUP', 'Caesars Superdome Saints game', 0.5, 3],
    ['RIV', 'Riverwalk', 0.5, 4],
  ],
  food: [
    ['GUM', 'Gumbo and jambalaya', 0.5, 3],
    ['CRA', 'Crawfish boil', 0.5, 3],
    ['SAZ', 'Sazerac at the Roosevelt', 0.5, 2, 'pm'],
    ['COO', 'Creole cooking class', 0.5, 3],
    ['SNO', 'Snoballs', 0.5, 3],
  ],
  dayTrips: [
    ['SWA', 'Swamp tour', 0.5, 4],
    ['AIR', 'Airboat ride', 0.5, 3],
    ['OAP', 'Oak Alley Plantation', 1, 4],
    ['WHI', 'Whitney Plantation', 1, 4],
    ['LAU', 'Laura Plantation', 1, 4],
    ['BAT', 'Baton Rouge', 1, 4],
    ['LAC', 'Lafayette and Cajun country', 1, 4],
    ['BAR', 'Barataria Preserve', 0.5, 4],
    ['MSY', 'Louis Armstrong Airport', 0.5, 4],
  ],
  transport: [
    ['$STC', 'St Charles streetcar', 0.5, 4],
    ['$FER', 'Algiers ferry', 0.5, 4],
    ['$PAD', 'Steamboat Natchez', 0.5, 3],
    ['$MUL', 'Mule-drawn carriage', 0.5, 3],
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
  ['$STC', 'RIV'], ['$STC', 'GAR'], ['$STC', 'AUD'], ['$STC', 'TUL'], ['$STC', 'OAK'], ['$FER', 'FMK'],
  ['$FER', 'AQU'], ['$PAD', 'FMK'], ['$PAD', 'RIV'], ['$MUL', 'JAC'], ['$MUL', 'BOU'], ['$MUL', 'FMK'],
  ['$MUL', 'ROY'], ['$STC', 'ROY'],
  // across town
  ['CEM', 'JAC'], ['MAR', 'CAC'], ['FRE', 'BOU'], ['NWM', 'RIV'], ['MSY', 'RIV'], ['CIT', 'TRE'], ['GUM', 'FMK'],
  ['BAR', 'JAC'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
