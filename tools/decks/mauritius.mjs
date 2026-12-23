// Mauritius destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// SSR Airport (MRU) is in the southeast near Mahébourg; the coast road rings the island, the Metro Express runs Port Louis to Curepipe, and speedboats reach the islets.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MauritiusDeck',
  title: 'Mauritius',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.76, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  portLouis: [
    ['MRU', 'SSR Airport', 0.5, 2],
    ['CAU', 'Caudan Waterfront', 0.5, 2],
    ['CEN', 'Central Market', 0.5, 2],
    ['AAP', 'Aapravasi Ghat', 0.5, 2],
    ['BLU', 'Blue Penny Museum', 0.5, 2],
    ['CIT', 'Citadel', 0.5, 2],
    ['CHI', 'Chinatown', 0.5, 2],
    ['DHO', 'Dholl puri street food', 0.5, 2],
    ['JUM', 'Jummah Mosque', 0.5, 2],
    ['RAC', 'Champ de Mars races', 0.5, 2, 'pm'],
    ['SIG', 'Signal Mountain', 0.5, 2],
    ['LEP', 'Le Pouce hike', 1, 3],
  ],
  north: [
    ['GRB', 'Grand Baie', 1, 2],
    ['PER', 'Pereybère', 0.5, 2],
    ['TDB', 'Trou aux Biches', 1, 2],
    ['MON', 'Mont Choisy', 0.5, 2],
    ['PAM', 'Pamplemousses Garden', 0.5, 2],
    ['LAV', 'L\'Aventure du Sucre', 0.5, 2],
    ['CAP', 'Cap Malheureux red church', 0.5, 2],
    ['GAB', 'Coin de Mire', 1, 3],
    ['GAI', 'Île Gabriel', 1, 3],
    ['FLA', 'Flat Island', 1, 3],
    ['SUB', 'Submarine dive', 0.5, 2],
    ['CAT', 'Catamaran cruise', 1, 3],
  ],
  east: [
    ['BEL', 'Belle Mare', 1, 3],
    ['ICE', 'Île aux Cerfs', 1, 2],
    ['GRS', 'Grande Rivière Sud-Est falls', 0.5, 3],
    ['TRO', 'Trou d\'Eau Douce', 1, 2],
    ['POS', 'Poste de Flacq', 0.5, 3],
    ['MAH', 'Mahébourg', 1, 3],
    ['BLB', 'Blue Bay Marine Park', 1, 3],
    ['IAA', 'Île aux Aigrettes', 1, 3],
    ['LDM', 'Lion Mountain', 1, 3],
    ['POI', 'Pointe d\'Esny', 0.5, 3],
  ],
  southAndSouthwest: [
    ['LMO', 'Le Morne', 1, 3],
    ['LMH', 'Le Morne hike', 1, 3],
    ['KIT', 'Kitesurf at One Eye', 1, 3],
    ['UND', 'Underwater waterfall flight', 0.5, 2],
    ['DOL', 'Swimming with dolphins', 0.5, 2, 'am'],
    ['BEN', 'Île aux Bénitiers', 1, 2],
    ['CRY', 'Crystal Rock', 0.5, 2],
    ['GRI', 'Gris Gris', 0.5, 3],
    ['ROC', 'Rochester Falls', 0.5, 3],
    ['CHA', 'Chamarel Seven Coloured Earth', 0.5, 2],
    ['CHF', 'Chamarel waterfall', 0.5, 2],
    ['RHU', 'Rhumerie de Chamarel', 0.5, 3],
    ['FLO', 'Flic en Flac', 1, 3],
    ['TAM', 'Tamarin Bay', 1, 2],
    ['CAS', 'Casela', 1, 3],
  ],
  interior: [
    ['BRG', 'Black River Gorges', 1, 2],
    ['ALE', 'Alexandra Falls', 0.5, 3],
    ['GBA', 'Grand Bassin', 1, 3],
    ['SHI', 'Mangal Mahadev statue', 0.5, 3],
    ['TEA', 'Bois Chéri tea', 0.5, 2],
    ['TRA', 'Trou aux Cerfs crater', 0.5, 2],
    ['EUR', 'Eureka House', 0.5, 3],
    ['TAA', 'Tamarind Falls', 1, 3],
    ['VAL', 'La Vallée des Couleurs', 1, 2],
  ],
  transport: [
    ['$BUS', 'Island bus', 0.5, 3],
    ['$TAX', 'Taxi with driver', 1, 3],
    ['$MET', 'Metro Express', 0.5, 2],
    ['$SPE', 'Speedboat', 0.5, 3],
  ],
};

export const links = [
  // Port Louis
  ['CAU', 'BLU'], ['CAU', 'AAP'], ['AAP', 'CEN'], ['CEN', 'CHI'], ['CHI', 'JUM'], ['JUM', 'CIT'], ['CIT', 'RAC'],
  ['RAC', 'SIG'], ['SIG', 'CAU'], ['DHO', 'CEN'], ['LEP', 'SIG'],
  // the north
  ['CAU', 'PAM'], ['PAM', 'LAV'], ['LAV', 'GRB'], ['GRB', 'PER'], ['PER', 'CAP'], ['CAP', 'GAB'], ['GRB', 'MON'],
  ['MON', 'TDB'], ['TDB', 'CAU'], ['SUB', 'GRB'], ['CAT', 'GRB'], ['GAI', 'FLA'], ['GAB', 'GAI'],
  // the east
  ['LAV', 'POS'], ['POS', 'BEL'], ['BEL', 'TRO'], ['TRO', 'ICE'], ['TRO', 'GRS'], ['GRS', 'LDM'], ['LDM', 'MAH'],
  ['MAH', 'POI'], ['POI', 'BLB'], ['BLB', 'IAA'], ['MAH', 'MRU'],
  // the south and southwest
  ['MRU', 'GRI'], ['GRI', 'ROC'], ['GRI', 'CRY'], ['CRY', 'LMO'], ['LMO', 'LMH'], ['LMO', 'KIT'], ['LMO', 'BEN'],
  ['BEN', 'UND'], ['LMO', 'CHA'], ['CHA', 'CHF'], ['CHF', 'RHU'], ['LMO', 'TAM'], ['TAM', 'DOL'], ['TAM', 'FLO'],
  ['FLO', 'CAS'], ['CAS', 'CAU'],
  // the interior
  ['CHA', 'BRG'], ['BRG', 'ALE'], ['ALE', 'GBA'], ['GBA', 'SHI'], ['SHI', 'TEA'], ['TEA', 'ROC'], ['TRA', 'EUR'],
  ['EUR', 'CAU'], ['TRA', 'TAA'], ['TAA', 'GBA'], ['VAL', 'ALE'], ['VAL', 'GRI'], ['TRA', 'LEP'],
  // transport
  ['$BUS', 'CAU'], ['$BUS', 'GRB'], ['$BUS', 'MAH'], ['$BUS', 'FLO'], ['$BUS', 'TRA'], ['$BUS', 'BEL'],
  ['$TAX', 'MRU'], ['$TAX', 'GRB'], ['$TAX', 'LMO'], ['$TAX', 'CHA'], ['$TAX', 'BEL'], ['$TAX', 'CAU'],
  ['$MET', 'CAU'], ['$MET', 'TRA'], ['$MET', 'EUR'], ['$SPE', 'ICE'], ['$SPE', 'BEN'], ['$SPE', 'GAB'],
  ['$SPE', 'GAI'], ['$SPE', 'FLA'], ['$SPE', 'IAA'], ['$SPE', 'TRO'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['CAS', 'CAU'], ['CHA', 'GRI'], ['CAU', 'MRU'], ['LMO', 'ROC'], ['BEN', 'GRI'], ['CHA', 'FLO'], ['CAU', 'LEP'], ['LMO', 'UND'],
  ['LMH', 'ROC'], ['KIT', 'RHU'], ['DOL', 'GRI'], ['BEN', 'CRY'], ['CHA', 'CHF'], ['FLO', 'TAM'], ['CAU', 'PAM'], ['BEN', 'CAS'],
  ['CAU', 'TDB'], ['LMO', 'RHU'], ['LMH', 'UND'], ['KIT', 'ROC'], ['DOL', 'FLO'], ['CRY', 'GRI'], ['CHA', 'TAM'], ['CAS', 'CHF'],
  ['GRB', 'LAV'], ['GRI', 'MRU'], ['CAU', 'CEN'], ['GAB', 'GRB'], ['FLA', 'GAI'], ['LMO', 'TAM'], ['LMH', 'RHU'], ['KIT', 'UND'],
  ['DOL', 'ROC'], ['BEN', 'CHA'], ['CRY', 'FLO'], ['MRU', 'RAC'], ['CAU', 'CIT'], ['BEN', 'CHF'], ['CAS', 'LMO'], ['MRU', 'SIG'],
  ['CAU', 'CHI'], ['AAP', 'BLU'], ['DHO', 'JUM'], ['LEP', 'TRA'], ['GRB', 'PER'], ['MON', 'TDB'], ['PAM', 'SUB'], ['CAP', 'LAV'],
  ['GAB', 'GAI'], ['CAT', 'FLA'], ['BEL', 'MAH'], ['LMH', 'TAM'], ['DOL', 'KIT'], ['CRY', 'UND'], ['GRI', 'ROC'], ['CHA', 'RHU'],
  ['CHF', 'FLO'], ['CAS', 'LMH'], ['CAU', 'DHO'], ['CEN', 'MRU'], ['AAP', 'CIT'], ['BLU', 'CHI'], ['JUM', 'RAC'], ['LEP', 'SIG'],
  ['GRB', 'TDB'], ['PER', 'SUB'], ['MON', 'PAM'], ['LAV', 'POS'], ['CAP', 'GAB'], ['CAT', 'GAI'], ['BEL', 'ICE'], ['MAH', 'TRO'],
  ['KIT', 'LMO'], ['DOL', 'UND'], ['BEN', 'ROC'], ['CRY', 'RHU'], ['GRI', 'TAM'], ['CAS', 'CHA'], ['EUR', 'TRA'], ['CAP', 'FLA'],
  ['BEL', 'IAA'], ['BEN', 'FLO'], ['CHF', 'LMO'], ['CAU', 'JUM'], ['CEN', 'CIT'], ['AAP', 'MRU'], ['BLU', 'DHO'], ['CHI', 'RAC'],
  ['GRB', 'MON'], ['PER', 'TDB'], ['LAV', 'PAM'], ['GAB', 'SUB'], ['ICE', 'TRO'], ['GRS', 'POS'], ['MAH', 'POI'], ['BLB', 'IAA'],
  ['KIT', 'LMH'], ['DOL', 'RHU'], ['CRY', 'ROC'], ['GRI', 'UND'], ['CHF', 'TAM'], ['CAS', 'FLO'], ['BRG', 'TEA'], ['TRA', 'VAL'],
  ['CAU', 'SIG'], ['CEN', 'LEP'], ['CAP', 'GAI'], ['FLA', 'GRB'], ['CAT', 'PER'], ['BEL', 'LDM'], ['CHA', 'LMO'], ['BRG', 'EUR'],
  ['AAP', 'CHI'], ['BLU', 'MRU'], ['CIT', 'DHO'], ['JUM', 'SIG'], ['LEP', 'RAC'], ['MON', 'SUB'], ['PAM', 'TDB'], ['GAB', 'LAV'],
  ['ICE', 'POS'], ['GRS', 'TRO'], ['BLB', 'MAH'], ['IAA', 'LDM'], ['KIT', 'TAM'], ['DOL', 'LMH'], ['BEN', 'UND'], ['GRI', 'RHU'],
  ['ROC', 'TEA'], ['CHA', 'CRY'], ['ALE', 'GBA'], ['SHI', 'TRA'], ['EUR', 'TAA'], ['CAP', 'CAT'], ['GAI', 'GRB'], ['FLA', 'PER'],
  ['BEL', 'POI'], ['GRI', 'VAL'], ['CHF', 'LMH'], ['FLO', 'LMO'], ['CAS', 'KIT'], ['CAU', 'RAC'], ['CEN', 'CHI'], ['AAP', 'DHO'],
  ['BLU', 'CIT'], ['JUM', 'MRU'], ['LAV', 'TDB'], ['GAB', 'MON'], ['GAI', 'PAM'], ['FLA', 'SUB'], ['ICE', 'MAH'], ['GRS', 'IAA'],
  ['POS', 'TRO'], ['BLB', 'LDM'], ['DOL', 'TAM'], ['BEN', 'RHU'], ['ROC', 'UND'], ['CHF', 'CRY'], ['BRG', 'GBA'], ['ALE', 'SHI'],
  ['TEA', 'TRA'], ['EUR', 'VAL'], ['CEN', 'SIG'], ['AAP', 'LEP'], ['CAT', 'GRB'], ['ICE', 'POI'], ['CHA', 'LMH'], ['FLO', 'KIT'],
  ['CAS', 'UND'], ['BRG', 'TAA'], ['$SPE', 'BEN'], ['CAU', 'EUR'], ['BLU', 'JUM'], ['CIT', 'MRU'], ['CHI', 'DHO'], ['RAC', 'SIG'],
  ['MON', 'PER'], ['LAV', 'SUB'], ['CAP', 'TDB'], ['GAB', 'PAM'], ['BEL', 'GRS'], ['MAH', 'POS'], ['BLB', 'TRO'], ['IAA', 'POI'],
  ['DOL', 'LMO'], ['CRY', 'TAM'], ['CHA', 'ROC'], ['CHF', 'GRI'], ['FLO', 'RHU'], ['ALE', 'TEA'], ['GBA', 'SHI'], ['TAA', 'TRA'],
  ['$SPE', 'GAI'], ['BLU', 'LEP'], ['FLA', 'TDB'], ['CAT', 'MON'], ['ICE', 'LDM'], ['CAS', 'DOL'], ['BRG', 'VAL'], ['$BUS', 'CAU'],
  ['$TAX', 'MRU'], ['CEN', 'DHO'], ['AAP', 'JUM'], ['CIT', 'RAC'], ['CHI', 'SIG'], ['GRB', 'PAM'], ['LAV', 'PER'], ['CAP', 'SUB'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
