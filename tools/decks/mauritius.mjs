// Mauritius destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// SSR Airport (MRU) is in the southeast near Mahébourg; the coast road rings the island, the Metro Express runs Port Louis to Curepipe, and speedboats reach the islets.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MauritiusDeck',
  title: 'Mauritius',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.0 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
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
    ['RAC', 'Champ de Mars races', 0.5, 1, 'pm'],
    ['SIG', 'Signal Mountain', 0.5, 2],
    ['LEP', 'Le Pouce hike', 1, 2],
  ],
  north: [
    ['GRB', 'Grand Baie', 1, 2],
    ['PER', 'Pereybère', 0.5, 2],
    ['TDB', 'Trou aux Biches', 1, 2],
    ['MON', 'Mont Choisy', 0.5, 2],
    ['PAM', 'Pamplemousses Garden', 0.5, 2],
    ['LAV', 'L\'Aventure du Sucre', 0.5, 2],
    ['CAP', 'Cap Malheureux red church', 0.5, 2],
    ['GAB', 'Coin de Mire', 1, 2],
    ['GAI', 'Île Gabriel', 1, 2],
    ['FLA', 'Flat Island', 1, 2],
    ['SUB', 'Submarine dive', 0.5, 2],
    ['CAT', 'Catamaran cruise', 1, 2],
  ],
  east: [
    ['BEL', 'Belle Mare', 1, 2],
    ['ICE', 'Île aux Cerfs', 1, 1],
    ['GRS', 'Grande Rivière Sud-Est falls', 0.5, 1],
    ['TRO', 'Trou d\'Eau Douce', 1, 1],
    ['POS', 'Poste de Flacq', 0.5, 1],
    ['MAH', 'Mahébourg', 1, 2],
    ['BLB', 'Blue Bay Marine Park', 1, 1],
    ['IAA', 'Île aux Aigrettes', 1, 1],
    ['LDM', 'Lion Mountain', 1, 1],
    ['POI', 'Pointe d\'Esny', 0.5, 1],
  ],
  southAndSouthwest: [
    ['LMO', 'Le Morne', 1, 2],
    ['LMH', 'Le Morne hike', 1, 2],
    ['KIT', 'Kitesurf at One Eye', 1, 2],
    ['UND', 'Underwater waterfall flight', 0.5, 2],
    ['DOL', 'Swimming with dolphins', 0.5, 1, 'am'],
    ['BEN', 'Île aux Bénitiers', 1, 2],
    ['CRY', 'Crystal Rock', 0.5, 2],
    ['GRI', 'Gris Gris', 0.5, 2],
    ['ROC', 'Rochester Falls', 0.5, 2],
    ['CHA', 'Chamarel Seven Coloured Earth', 0.5, 2],
    ['CHF', 'Chamarel waterfall', 0.5, 2],
    ['RHU', 'Rhumerie de Chamarel', 0.5, 2],
    ['FLO', 'Flic en Flac', 1, 2],
    ['TAM', 'Tamarin Bay', 1, 2],
    ['CAS', 'Casela', 1, 2],
  ],
  interior: [
    ['BRG', 'Black River Gorges', 1, 1],
    ['ALE', 'Alexandra Falls', 0.5, 1],
    ['GBA', 'Grand Bassin', 1, 1],
    ['SHI', 'Mangal Mahadev statue', 0.5, 1],
    ['TEA', 'Bois Chéri tea', 0.5, 1],
    ['TRA', 'Trou aux Cerfs crater', 0.5, 2],
    ['EUR', 'Eureka House', 0.5, 1],
    ['TAA', 'Tamarind Falls', 1, 1],
    ['VAL', 'La Vallée des Couleurs', 1, 1],
  ],
  transport: [
    ['$BUS', 'Island bus', 0.5, 1],
    ['$TAX', 'Taxi with driver', 1, 1],
    ['$MET', 'Metro Express', 0.5, 1],
    ['$SPE', 'Speedboat', 0.5, 1],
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

export const buildDeck = (counts) => makeDeck(areas, links, counts);
