// Irkutsk destination deck (Grand Tour plan). City deck under Russia. Not balanced yet.
// Day trips leave from Irkutsk's bus station, the hydrofoil pier on the Angara, the Trans-Siberian station or the airport (IKT).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'IrkutskDeck',
  title: 'Irkutsk',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.72, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  city: [
    ['THQ', '130th Quarter', 0.5, 3],
    ['KAR', 'Karl Marx Street', 0.5, 3],
    ['EPI', 'Epiphany Cathedral', 0.5, 3],
    ['SPA', 'Church of the Saviour', 0.5, 3],
    ['ZNA', 'Znamensky Monastery', 0.5, 3],
    ['VOL', 'Volkonsky House-Museum', 0.5, 3],
    ['TRU', 'Trubetskoy House-Museum', 0.5, 3],
    ['DEC', 'Decembrist history walk', 0.5, 3],
    ['ANG', 'Angara embankment', 0.5, 3],
    ['ICE', 'Angara icebreaker museum', 0.5, 3],
    ['MKT', 'Central market', 0.5, 3, 'am'],
    ['REG', 'Regional museum', 0.5, 3],
    ['ART', 'Sukachev art museum', 0.5, 3],
    ['WOO', 'Wooden lace houses', 0.5, 3],
    ['BUR', 'Buryat buuzy', 0.5, 3],
    ['OML', 'Smoked omul', 0.5, 3],
    ['BAN', 'Russian banya', 0.5, 3, 'pm'],
    ['THE', 'Okhlopkov drama theatre', 0.5, 3, 'pm'],
  ],
  listvyanka: [
    ['LIS', 'Listvyanka', 1, 3],
    ['BMU', 'Baikal Museum and the nerpa seals', 0.5, 2],
    ['CHE', 'Chersky Stone viewpoint', 0.5, 2],
    ['FIS', 'Fish market at Listvyanka', 0.5, 2],
    ['TAL', 'Taltsy wooden architecture museum', 0.5, 3],
    ['DOG', 'Dog sledding on Baikal', 0.5, 2],
  ],
  lakeBaikal: [
    ['ICY', 'Walking on Baikal\'s ice', 0.5, 3],
    ['ICC', 'Ice caves', 1, 3],
    ['SKA', 'Skating on the clear ice', 0.5, 3],
    ['HOV', 'Hovercraft over the ice', 0.5, 3],
    ['DIV', 'Diving under the ice', 0.5, 3],
    ['KAY', 'Summer kayak', 0.5, 3],
    ['GTT', 'Great Baikal Trail', 1, 3],
    ['BOL', 'Bolshiye Koty', 1, 3],
    ['POL', 'Port Baikal', 1, 3],
    ['CIR', 'Circum-Baikal Railway', 1, 3],
    ['SVI', 'Sviyatoy Nos', 1, 3],
  ],
  olkhonIsland: [
    ['OLK', 'Olkhon Island', 1, 3],
    ['SHA', 'Shaman Rock', 0.5, 2],
    ['KHO', 'Khoboy Cape', 1, 2],
    ['KHU', 'Khuzhir village', 0.5, 2],
    ['UZU', 'Uzury', 1, 2],
    ['SAN', 'Sandy Bay', 1, 2],
  ],
  furtherOut: [
    ['ARS', 'Arshan in the Tunka Valley', 1, 3],
    ['TUN', 'Tunka Valley hot springs', 1, 2],
    ['SLY', 'Slyudyanka marble quarry', 1, 3],
    ['MAM', 'Mamai ski resort', 1, 3],
    ['ULA', 'Ulan-Ude Lenin head', 1, 3],
    ['IVO', 'Ivolginsky Datsan', 1, 3],
    ['BRA', 'Bratsk', 1, 3],
    ['IKT', 'Irkutsk Airport', 0.5, 3],
  ],
  transport: [
    ['$TSB', 'Trans-Siberian Railway', 0.5, 2],
    ['$HYD', 'Hydrofoil to Olkhon', 0.5, 2],
    ['$MIN', 'Marshrutka', 0.5, 2],
    ['$TRM', 'Tram', 0.5, 2],
  ],
};

export const links = [
  // the city
  ['THQ', 'KAR'], ['KAR', 'EPI'], ['EPI', 'SPA'], ['SPA', 'ANG'], ['ANG', 'ICE'], ['ZNA', 'ANG'], ['VOL', 'TRU'],
  ['TRU', 'DEC'], ['DEC', 'ZNA'], ['MKT', 'KAR'], ['REG', 'KAR'], ['ART', 'VOL'], ['WOO', 'THQ'], ['BUR', 'MKT'],
  ['OML', 'MKT'], ['BAN', 'THQ'], ['THE', 'KAR'], ['IKT', 'KAR'],
  // Listvyanka and the lake
  ['TAL', 'LIS'], ['LIS', 'BMU'], ['BMU', 'CHE'], ['LIS', 'FIS'], ['DOG', 'LIS'], ['TAL', 'ICE'], ['LIS', 'ICY'],
  ['ICY', 'SKA'], ['HOV', 'ICY'], ['DIV', 'LIS'], ['KAY', 'LIS'], ['GTT', 'BOL'], ['BOL', 'LIS'], ['POL', 'LIS'],
  ['POL', 'CIR'], ['CIR', 'SLY'], ['ICC', 'OLK'], ['SVI', 'ULA'],
  // Olkhon Island
  ['OLK', 'SHA'], ['SHA', 'KHU'], ['KHU', 'KHO'], ['KHO', 'UZU'], ['SAN', 'KHU'], ['OLK', 'KAR'],
  // further out
  ['ARS', 'TUN'], ['SLY', 'ARS'], ['MAM', 'SLY'], ['ULA', 'IVO'], ['SLY', 'ULA'], ['BRA', 'IKT'],
  // transport
  ['$TSB', 'KAR'], ['$TSB', 'SLY'], ['$TSB', 'ULA'], ['$TSB', 'BRA'], ['$HYD', 'ANG'], ['$HYD', 'LIS'],
  ['$HYD', 'BOL'], ['$HYD', 'OLK'], ['$MIN', 'KAR'], ['$MIN', 'LIS'], ['$MIN', 'OLK'], ['$MIN', 'ARS'],
  ['$MIN', 'TAL'], ['$TRM', 'KAR'], ['$TRM', 'MKT'], ['$TRM', 'ANG'], ['$TRM', 'THQ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
