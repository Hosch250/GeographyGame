// Mauritius destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// SSR Airport (MRU) is in the southeast near Mahébourg; the coast road rings the island, the Metro Express runs Port Louis to Curepipe, and speedboats reach the islets.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MauritiusDeck',
  title: 'Mauritius',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.61, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  portLouis: [
    ['MRU', 'SSR Airport', 0.5, 1],
    ['CAU', 'Caudan Waterfront', 0.5, 2],
    ['CEN', 'Central Market', 0.5, 1],
    ['AAP', 'Aapravasi Ghat', 0.5, 1],
    ['BLU', 'Blue Penny Museum', 0.5, 1],
    ['CIT', 'Citadel', 0.5, 1],
    ['CHI', 'Chinatown', 0.5, 1],
    ['DHO', 'Dholl puri street food', 0.5, 1],
    ['JUM', 'Jummah Mosque', 0.5, 1],
    ['RAC', 'Champ de Mars races', 0.5, 1, 'pm'],
    ['SIG', 'Signal Mountain', 0.5, 1],
    ['LEP', 'Le Pouce hike', 1, 1],
    ['MRP', 'Marie Reine de la Paix', 0.5, 1],
  ],
  north: [
    ['GRB', 'Grand Baie', 1, 1],
    ['PER', 'Pereybère', 0.5, 1],
    ['TDB', 'Trou aux Biches', 1, 1],
    ['MON', 'Mont Choisy', 0.5, 1],
    ['PAM', 'Pamplemousses Garden', 0.5, 1],
    ['LAV', 'L\'Aventure du Sucre', 0.5, 1],
    ['CAP', 'Cap Malheureux red church', 0.5, 1],
    ['GAB', 'Coin de Mire', 1, 1],
    ['GAI', 'Île Gabriel', 1, 1],
    ['FLA', 'Flat Island', 1, 1],
    ['SUB', 'Submarine dive', 0.5, 1],
    ['CAT', 'Catamaran cruise', 1, 1],
    ['TRI', 'Triolet Shivala', 0.5, 1],
    ['BBB', 'Bain Boeuf beach', 0.5, 1],
  ],
  east: [
    ['BEL', 'Belle Mare', 1, 1],
    ['ICE', 'Île aux Cerfs', 1, 1],
    ['GRS', 'Grande Rivière Sud-Est falls', 0.5, 1],
    ['TRO', 'Trou d\'Eau Douce', 1, 1],
    ['POS', 'Poste de Flacq', 0.5, 1],
    ['MAH', 'Mahébourg', 1, 1],
    ['BLB', 'Blue Bay Marine Park', 1, 1],
    ['IAA', 'Île aux Aigrettes', 1, 1],
    ['LDM', 'Lion Mountain', 1, 1],
    ['POI', 'Pointe d\'Esny', 0.5, 1],
    ['IPH', 'Île aux Phares', 0.5, 1],
    ['VGP', 'Vieux Grand Port ruins', 0.5, 1],
  ],
  southAndSouthwest: [
    ['LMO', 'Le Morne', 1, 2],
    ['LMH', 'Le Morne hike', 1, 2],
    ['KIT', 'Kitesurf at One Eye', 1, 2],
    ['UND', 'Underwater waterfall flight', 0.5, 1],
    ['DOL', 'Swimming with dolphins', 0.5, 1, 'am'],
    ['BEN', 'Île aux Bénitiers', 1, 2],
    ['CRY', 'Crystal Rock', 0.5, 1],
    ['GRI', 'Gris Gris', 0.5, 1],
    ['ROC', 'Rochester Falls', 0.5, 1],
    ['CHA', 'Chamarel Seven Coloured Earth', 0.5, 2],
    ['CHF', 'Chamarel waterfall', 0.5, 2],
    ['RHU', 'Rhumerie de Chamarel', 0.5, 1],
    ['FLO', 'Flic en Flac', 1, 1],
    ['TAM', 'Tamarin Bay', 1, 1],
    ['CAS', 'Casela', 1, 1],
    ['TEL', 'Telfair garden, Souillac', 0.5, 1],
    ['FRE', 'Frédérica reserve by quad', 0.5, 1],
  ],
  interior: [
    ['BRG', 'Black River Gorges', 1, 1],
    ['ALE', 'Alexandra Falls', 0.5, 1],
    ['GBA', 'Grand Bassin', 1, 1],
    ['SHI', 'Mangal Mahadev statue', 0.5, 1],
    ['TEA', 'Bois Chéri tea', 0.5, 1],
    ['TRA', 'Trou aux Cerfs crater', 0.5, 1],
    ['EUR', 'Eureka House', 0.5, 1],
    ['TAA', 'Tamarind Falls', 1, 1],
    ['VAL', 'La Vallée des Couleurs', 1, 1],
    ['CMK', 'Curepipe market', 0.5, 1],
    ['EBO', 'Ebony Forest', 0.5, 1],
  ],
  rodrigues: [
    ['ROD', 'Rodrigues Island', 1, 1],
  ],
  transport: [
    ['$MET', 'Metro Express', 0.5, 1],
    ['$SPE', 'Speedboat', 0.5, 1],
    ['$BGB', 'Bus to Grand Baie', 0.5, 2],
    ['$FRO', 'Flight to Rodrigues', 0.5, 1],
    ['$EPM', 'Express bus Port Louis–Curepipe–Mahébourg', 0.5, 2],
    ['$ATS', 'Airport taxi to the southwest', 1, 2],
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
  ['$MET', 'CAU'], ['$MET', 'TRA'], ['$MET', 'EUR'], ['$SPE', 'ICE'], ['$SPE', 'BEN'], ['$SPE', 'GAB'],
  ['$SPE', 'GAI'], ['$SPE', 'FLA'], ['$SPE', 'IAA'], ['$SPE', 'TRO'],
  // retune: transport lines and new links
  ['$BGB', 'portLouis'], ['$BGB', 'north'], 
  ['$FRO', 'MRU'], ['$FRO', 'ROD'],
  // retune: transport lines and new links
  ['MRU', 'MAH'], ['$EPM', 'portLouis'], ['$EPM', 'CMK'], ['$EPM', 'TRA'], ['$EPM', 'EUR'], ['$EPM', 'MAH'], ['$EPM', 'BLB'],
  ['$EPM', 'POI'], ['$EPM', 'VGP'], ['$ATS', 'MRU'], ['$ATS', 'southAndSouthwest'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['MRU', 'CAU'], ['MRU', 'CEN'], ['MRU', 'AAP'], ['MRU', 'BLU'], ['MRU', 'CIT'], ['MRU', 'CHI'], ['MRU', 'DHO'], ['MRU', 'JUM'],
  ['MRU', 'RAC'], ['MRU', 'SIG'], ['MRU', 'LEP'], ['MRU', 'MRP'], ['BEL', 'MAH'], ['BEL', 'BLB'], ['BEL', 'IAA'], ['BEL', 'POI'],
  ['BEL', 'IPH'], ['BEL', 'VGP'], ['BEL', 'LDM'], ['ICE', 'MAH'], ['ICE', 'BLB'], ['ICE', 'IAA'], ['ICE', 'POI'], ['ICE', 'IPH'],
  ['ICE', 'VGP'], ['ICE', 'LDM'], ['GRS', 'MAH'], ['GRS', 'BLB'], ['GRS', 'IAA'], ['GRS', 'POI'], ['GRS', 'IPH'], ['GRS', 'VGP'],
  ['GRS', 'LDM'], ['TRO', 'MAH'], ['TRO', 'BLB'], ['TRO', 'IAA'], ['TRO', 'POI'], ['TRO', 'IPH'], ['TRO', 'VGP'], ['TRO', 'LDM'],
  ['POS', 'MAH'], ['POS', 'BLB'], ['POS', 'IAA'], ['POS', 'POI'], ['POS', 'IPH'], ['POS', 'VGP'], ['POS', 'LDM'], ['FLO', 'GRI'],
  ['FLO', 'ROC'], ['FLO', 'TEL'], ['FLO', 'FRE'], ['TAM', 'GRI'], ['TAM', 'ROC'], ['TAM', 'TEL'], ['TAM', 'FRE'], ['CAS', 'GRI'],
  ['CAS', 'ROC'], ['CAS', 'TEL'], ['CAS', 'FRE'], ['DOL', 'GRI'], ['DOL', 'ROC'], ['DOL', 'TEL'], ['DOL', 'FRE'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
