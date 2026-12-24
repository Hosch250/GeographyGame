// Montreal destination deck (Grand Tour plan). City deck under Canada. Not balanced yet.
// Day trips leave from Gare Centrale for VIA Rail, the Berri-UQAM bus station for the Laurentians, or Trudeau Airport (YUL) on the REM.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MontrealDeck',
  title: 'Montreal',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 0.90, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oldMontreal: [
    ['NDB', 'Notre-Dame Basilica', 0.5, 1],
    ['AUR', 'Aura light show at Notre-Dame', 0.5, 1, 'pm'],
    ['PDA', 'Place d\'Armes', 0.5, 1],
    ['PJC', 'Place Jacques-Cartier', 0.5, 2],
    ['BSC', 'Bonsecours Market', 0.5, 2],
    ['PAC', 'Pointe-à-Callière museum', 0.5, 2],
    ['CHT', 'Château Ramezay', 0.5, 2],
    ['STP', 'Rue Saint-Paul', 0.5, 1],
    ['OPO', 'Old Port', 0.5, 1],
    ['WHE', 'La Grande Roue', 0.5, 1],
    ['ZIP', 'MTL Zipline', 0.5, 1],
    ['SPA', 'Bota Bota spa boat', 0.5, 2],
    ['HAB', 'Habitat 67', 0.5, 2],
  ],
  downtown: [
    ['MMF', 'Montreal Museum of Fine Arts', 0.5, 1],
    ['MCC', 'McCord Stewart Museum', 0.5, 1],
    ['CAT', 'Mary Queen of the World Cathedral', 0.5, 2],
    ['UND', 'Underground City', 0.5, 1],
    ['QDS', 'Quartier des Spectacles', 0.5, 1, 'pm'],
    ['JFS', 'Jazz Festival', 0.5, 1, 'pm'],
    ['JPL', 'Just for Laughs', 0.5, 1, 'pm'],
    ['CGA', 'Canadiens game at the Bell Centre', 0.5, 1, 'pm'],
    ['MCG', 'McGill campus', 0.5, 2],
    ['CHI', 'Chinatown', 0.5, 1],
  ],
  mountRoyal: [
    ['MRY', 'Mount Royal lookout', 0.5, 1],
    ['TAM', 'Tam-Tams on Sunday', 0.5, 1, 'pm'],
    ['ORA', 'Saint Joseph\'s Oratory', 0.5, 1],
    ['BEA', 'Beaver Lake', 0.5, 1],
  ],
  plateauAndMileEnd: [
    ['PLA', 'Plateau staircases', 0.5, 2],
    ['MIL', 'Mile End', 0.5, 2],
    ['BAG', 'St-Viateur bagels', 0.5, 1, 'am'],
    ['SMO', 'Schwartz\'s smoked meat', 0.5, 2],
    ['JTM', 'Jean-Talon Market', 0.5, 1, 'am'],
    ['LAF', 'Parc La Fontaine', 0.5, 1],
    ['MUR', 'Mural festival walls', 0.5, 1],
    ['LIT', 'Little Italy', 0.5, 2],
    ['WAL', 'Wilensky\'s lunch counter', 0.5, 1],
  ],
  eastAndSouth: [
    ['OLY', 'Olympic Stadium tower', 0.5, 2],
    ['BIO', 'Biodôme', 0.5, 2],
    ['BOT', 'Botanical Garden', 0.5, 2],
    ['INS', 'Insectarium', 0.5, 2],
    ['LAC', 'Lachine Canal by bike', 0.5, 2],
    ['ATW', 'Atwater Market', 0.5, 2],
    ['SJE', 'Parc Jean-Drapeau and the Biosphere', 0.5, 2],
    ['SIX', 'La Ronde', 1, 2],
    ['POU', 'Poutine', 0.5, 2],
    ['VER', 'Verdun beach', 0.5, 2],
    ['PSC', 'Parc des Rapides', 0.5, 2],
  ],
  dayTrips: [
    ['TRE', 'Mont-Tremblant', 1, 1],
    ['QUE', 'Quebec City', 1, 2],
    ['EAS', 'Eastern Townships wine', 1, 1],
    ['SUG', 'Sugar shack', 0.5, 2],
    ['OKA', 'Oka National Park', 1, 1],
    ['OTT', 'Ottawa', 1, 1],
    ['YUL', 'Trudeau Airport', 0.5, 2],
    ['KAM', 'Kamouraska and the lower St Lawrence', 1, 1],
    ['TAD', 'Tadoussac whales', 1, 1],
    ['CHA', 'Charlevoix', 1, 1],
    ['LAU', 'Laurentians lakes', 1, 1],
    ['MAU', 'La Mauricie', 1, 2],
  ],
  transport: [
    ['$GRN', 'Metro green line', 0.5, 2],
    ['$ORG', 'Metro orange line', 0.5, 2],
    ['$YEL', 'Metro yellow line', 0.5, 1],
    ['$BIX', 'BIXI bike', 0.5, 2],
    ['$711', 'Bus 11 over the mountain', 0.5, 1],
    ['$FER', 'Old Port shuttle boat', 0.5, 1],
    ['$747', '747 airport bus', 0.5, 1],
    ['$VIA', 'VIA to Quebec City', 0.5, 1],
    ['$VOT', 'VIA to Ottawa', 0.5, 1],
    ['$OKA', 'Bus to Oka', 0.5, 1],
    ['$LAB', 'Bus to the Laurentians', 0.5, 1],
    ['$EAS', 'Bus to the Townships', 0.5, 1],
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
  // retune: transport lines and new links
  ['$GRN', 'downtown'], ['$GRN', 'CHI'], ['$GRN', 'LAF'], ['$GRN', 'OLY'], ['$GRN', 'BIO'], ['$GRN', 'BOT'], ['$GRN', 'INS'],
  ['$GRN', 'ATW'], ['$ORG', 'oldMontreal'], ['$ORG', 'CAT'], ['$ORG', 'PLA'], ['$ORG', 'MIL'], ['$ORG', 'JTM'], ['$ORG', 'LIT'],
  ['$ORG', 'ORA'], ['$YEL', 'QDS'], ['$YEL', 'SJE'], ['$YEL', 'SIX'], ['$BIX', 'plateauAndMileEnd'], ['$BIX', 'mountRoyal'], ['$BIX', 'LAC'],
  ['$BIX', 'VER'], ['$BIX', 'PSC'], ['$711', 'mountRoyal'], ['$711', 'ORA'], ['$FER', 'OPO'], ['$FER', 'SJE'], ['$FER', 'SIX'],
  ['$747', 'YUL'], ['$747', 'CAT'], ['$747', 'QDS'], ['$VIA', 'CAT'], ['$VIA', 'QUE'], ['$VIA', 'MAU'], ['$VIA', 'KAM'],
  ['$VOT', 'CAT'], ['$VOT', 'OTT'], ['$OKA', 'MIL'], ['$OKA', 'OKA'], ['$OKA', 'SUG'], ['$LAB', 'MIL'], ['$LAB', 'LAU'],
  ['$LAB', 'TRE'], ['$EAS', 'QDS'], ['$EAS', 'EAS'], ['$EAS', 'SUG'], 
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['OPO', 'PDA'], ['PAC', 'PDA'], ['HAB', 'OPO'], ['NDB', 'PDA'], ['AUR', 'PJC'], ['BSC', 'PAC'], ['CHT', 'STP'], ['OPO', 'WHE'],
  ['SPA', 'ZIP'], ['HAB', 'SJE'], ['NDB', 'PJC'], ['AUR', 'PDA'], ['BSC', 'CHT'], ['PAC', 'STP'], ['OPO', 'ZIP'], ['SPA', 'WHE'],
  ['CAT', 'QDS'], ['AUR', 'HAB'], ['OLY', 'SJE'], ['NDB', 'PAC'], ['PDA', 'PJC'], ['BSC', 'STP'], ['CHT', 'OPO'], ['WHE', 'ZIP'],
  ['HAB', 'SPA'], ['ATW', 'SJE'], ['CAT', 'UND'], ['MCG', 'QDS'], ['LAF', 'PLA'], ['NDB', 'STP'], ['AUR', 'BSC'], ['PDA', 'WHE'],
  ['PJC', 'ZIP'], ['PAC', 'SPA'], ['CHT', 'HAB'], ['LAF', 'OLY'], ['LAC', 'SJE'], ['ATW', 'POU'], ['NDB', 'OPO'], ['MMF', 'QDS'],
  ['CAT', 'MCC'], ['KAM', 'TRE'], ['KAM', 'EAS'], ['KAM', 'OKA'], ['KAM', 'OTT'], ['KAM', 'LAU'], ['KAM', 'SUG'], ['TAD', 'TRE'],
  ['TAD', 'EAS'], ['TAD', 'OKA'], ['TAD', 'OTT'], ['TAD', 'LAU'], ['TAD', 'SUG'], ['CHA', 'TRE'], ['CHA', 'EAS'], ['CHA', 'OKA'],
  ['CHA', 'OTT'], ['CHA', 'LAU'], ['CHA', 'SUG'], ['OTT', 'QUE'], ['OTT', 'EAS'], ['OTT', 'MAU'], ['OKA', 'QUE'], ['OKA', 'EAS'],
  ['OKA', 'MAU'], ['EAS', 'TRE'], ['EAS', 'LAU'], ['EAS', 'MAU'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
