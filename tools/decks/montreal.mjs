// Montreal destination deck (Grand Tour plan). City deck under Canada. Not balanced yet.
// Day trips leave from Gare Centrale for VIA Rail, the Berri-UQAM bus station for the Laurentians, or Trudeau Airport (YUL) on the REM.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MontrealDeck',
  title: 'Montreal',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.75, 0.2% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oldMontreal: [
    ['NDB', 'Notre-Dame Basilica', 0.5, 2],
    ['AUR', 'Aura light show at Notre-Dame', 0.5, 2, 'pm'],
    ['PDA', 'Place d\'Armes', 0.5, 2],
    ['PJC', 'Place Jacques-Cartier', 0.5, 2],
    ['BSC', 'Bonsecours Market', 0.5, 2],
    ['PAC', 'Pointe-à-Callière museum', 0.5, 2],
    ['CHT', 'Château Ramezay', 0.5, 2],
    ['STP', 'Rue Saint-Paul', 0.5, 2],
    ['OPO', 'Old Port', 0.5, 2],
    ['WHE', 'La Grande Roue', 0.5, 2],
    ['ZIP', 'MTL Zipline', 0.5, 2],
    ['SPA', 'Bota Bota spa boat', 0.5, 2],
    ['HAB', 'Habitat 67', 0.5, 2],
  ],
  downtown: [
    ['MMF', 'Montreal Museum of Fine Arts', 0.5, 2],
    ['MCC', 'McCord Stewart Museum', 0.5, 2],
    ['CAT', 'Mary Queen of the World Cathedral', 0.5, 2],
    ['UND', 'Underground City', 0.5, 2],
    ['QDS', 'Quartier des Spectacles', 0.5, 2, 'pm'],
    ['JFS', 'Jazz Festival', 0.5, 2, 'pm'],
    ['JPL', 'Just for Laughs', 0.5, 2, 'pm'],
    ['CGA', 'Canadiens game at the Bell Centre', 0.5, 2, 'pm'],
    ['MCG', 'McGill campus', 0.5, 2],
  ],
  mountRoyal: [
    ['MRY', 'Mount Royal lookout', 0.5, 2],
    ['TAM', 'Tam-Tams on Sunday', 0.5, 2, 'pm'],
    ['ORA', 'Saint Joseph\'s Oratory', 0.5, 2],
    ['BEA', 'Beaver Lake', 0.5, 2],
  ],
  plateauAndMileEnd: [
    ['PLA', 'Plateau staircases', 0.5, 2],
    ['MIL', 'Mile End', 0.5, 2],
    ['BAG', 'St-Viateur bagels', 0.5, 2, 'am'],
    ['SMO', 'Schwartz\'s smoked meat', 0.5, 2],
    ['JTM', 'Jean-Talon Market', 0.5, 2, 'am'],
    ['LAF', 'Parc La Fontaine', 0.5, 2],
    ['MUR', 'Mural festival walls', 0.5, 2],
    ['LIT', 'Little Italy', 0.5, 2],
  ],
  eastAndSouth: [
    ['OLY', 'Olympic Stadium tower', 0.5, 2],
    ['BIO', 'Biodôme', 0.5, 2],
    ['BOT', 'Botanical Garden', 0.5, 2],
    ['INS', 'Insectarium', 0.5, 2],
    ['LAC', 'Lachine Canal by bike', 0.5, 2],
    ['ATW', 'Atwater Market', 0.5, 3],
    ['SJE', 'Parc Jean-Drapeau and the Biosphere', 0.5, 2],
    ['SIX', 'La Ronde', 1, 2],
    ['POU', 'Poutine', 0.5, 2],
  ],
  dayTrips: [
    ['TRE', 'Mont-Tremblant', 1, 2],
    ['QUE', 'Quebec City', 1, 2],
    ['EAS', 'Eastern Townships wine', 1, 2],
    ['SUG', 'Sugar shack', 0.5, 2],
    ['OKA', 'Oka National Park', 1, 2],
    ['OTT', 'Ottawa', 1, 2],
    ['YUL', 'Trudeau Airport', 0.5, 2],
  ],
  transport: [
    ['$MET', 'Montreal Metro', 0.5, 2],
    ['$BIX', 'BIXI bike', 0.5, 2],
    ['$REM', 'REM light rail', 0.5, 2],
    ['$VIA', 'VIA Rail', 0.5, 2],
    ['$FER', 'Navette fluviale', 0.5, 2],
  ],
};

export const links = [
  // Old Montreal
  ['NDB', 'AUR'], ['NDB', 'PDA'], ['PDA', 'STP'], ['STP', 'PAC'], ['PAC', 'OPO'], ['OPO', 'WHE'], ['WHE', 'ZIP'],
  ['OPO', 'SPA'], ['SPA', 'HAB'], ['STP', 'BSC'], ['BSC', 'PJC'], ['PJC', 'CHT'], ['PJC', 'OPO'],
  // downtown
  ['MMF', 'MCC'], ['MCC', 'MCG'], ['MCG', 'CAT'], ['CAT', 'UND'], ['UND', 'QDS'], ['QDS', 'JFS'], ['QDS', 'JPL'],
  ['CGA', 'UND'], ['PDA', 'UND'],
  // Mount Royal
  ['MCG', 'MRY'], ['MRY', 'BEA'], ['MRY', 'TAM'], ['BEA', 'ORA'],
  // the Plateau and Mile End
  ['TAM', 'PLA'], ['PLA', 'SMO'], ['PLA', 'LAF'], ['PLA', 'MUR'], ['MUR', 'MIL'], ['MIL', 'BAG'], ['MIL', 'LIT'],
  ['LIT', 'JTM'], ['QDS', 'SMO'],
  // east and south
  ['LAF', 'OLY'], ['OLY', 'BIO'], ['OLY', 'BOT'], ['BOT', 'INS'], ['HAB', 'SJE'], ['SJE', 'SIX'], ['LAC', 'ATW'],
  ['ATW', 'PAC'], ['POU', 'QDS'],
  // day trips
  ['SUG', 'OKA'], ['OKA', 'TRE'], ['TRE', 'OTT'], ['YUL', 'OTT'], ['EAS', 'SJE'], ['QUE', 'SUG'],
  // transport
  ['$MET', 'PDA'], ['$MET', 'CAT'], ['$MET', 'QDS'], ['$MET', 'LAF'], ['$MET', 'OLY'], ['$MET', 'ATW'],
  ['$MET', 'SJE'], ['$MET', 'JTM'], ['$BIX', 'OPO'], ['$BIX', 'LAC'], ['$BIX', 'PLA'], ['$BIX', 'MIL'],
  ['$BIX', 'LAF'], ['$REM', 'CAT'], ['$REM', 'YUL'], ['$VIA', 'CAT'], ['$VIA', 'QUE'], ['$VIA', 'OTT'],
  ['$FER', 'OPO'], ['$FER', 'SJE'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['OPO', 'PDA'], ['PAC', 'PDA'], ['HAB', 'OPO'], ['NDB', 'PDA'], ['AUR', 'PJC'], ['BSC', 'PAC'], ['CHT', 'STP'], ['OPO', 'WHE'],
  ['SPA', 'ZIP'], ['HAB', 'SJE'], ['NDB', 'PJC'], ['AUR', 'PDA'], ['BSC', 'CHT'], ['PAC', 'STP'], ['OPO', 'ZIP'], ['SPA', 'WHE'],
  ['CAT', 'QDS'], ['AUR', 'HAB'], ['OLY', 'SJE'], ['NDB', 'PAC'], ['PDA', 'PJC'], ['BSC', 'STP'], ['CHT', 'OPO'], ['WHE', 'ZIP'],
  ['HAB', 'SPA'], ['ATW', 'SJE'], ['CAT', 'UND'], ['MCG', 'QDS'], ['LAF', 'PLA'], ['NDB', 'STP'], ['AUR', 'BSC'], ['PDA', 'WHE'],
  ['PJC', 'ZIP'], ['PAC', 'SPA'], ['CHT', 'HAB'], ['LAF', 'OLY'], ['LAC', 'SJE'], ['ATW', 'POU'], ['NDB', 'OPO'], ['MMF', 'QDS'],
  ['CAT', 'MCC'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
