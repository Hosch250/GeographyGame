// Irkutsk destination deck (Grand Tour plan). City deck under Russia. Not balanced yet.
// Day trips leave from Irkutsk's bus station, the hydrofoil pier on the Angara, the Trans-Siberian station or the airport (IKT).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'IrkutskDeck',
  title: 'Irkutsk',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  city: [
    ['THQ', '130th Quarter', 0.5, 2],
    ['KAR', 'Karl Marx Street', 0.5, 2],
    ['EPI', 'Epiphany Cathedral', 0.5, 2],
    ['SPA', 'Church of the Saviour', 0.5, 2],
    ['ZNA', 'Znamensky Monastery', 0.5, 2],
    ['VOL', 'Volkonsky House-Museum', 0.5, 2],
    ['TRU', 'Trubetskoy House-Museum', 0.5, 2],
    ['DEC', 'Decembrist history walk', 0.5, 2],
    ['ANG', 'Angara embankment', 0.5, 2],
    ['ICE', 'Angara icebreaker museum', 0.5, 2],
    ['MKT', 'Central market', 0.5, 2, 'am'],
    ['REG', 'Regional museum', 0.5, 2],
    ['ART', 'Sukachev art museum', 0.5, 2],
    ['WOO', 'Wooden lace houses', 0.5, 2],
    ['BUR', 'Buryat buuzy', 0.5, 2],
    ['OML', 'Smoked omul', 0.5, 2],
    ['BAN', 'Russian banya', 0.5, 2, 'pm'],
    ['THE', 'Okhlopkov drama theatre', 0.5, 2, 'pm'],
  ],
  listvyanka: [
    ['LIS', 'Listvyanka', 1, 2],
    ['BMU', 'Baikal Museum and the nerpa seals', 0.5, 2],
    ['CHE', 'Chersky Stone viewpoint', 0.5, 2],
    ['FIS', 'Fish market at Listvyanka', 0.5, 2],
    ['TAL', 'Taltsy wooden architecture museum', 0.5, 2],
    ['DOG', 'Dog sledding on Baikal', 0.5, 2],
  ],
  lakeBaikal: [
    ['ICY', 'Walking on Baikal\'s ice', 0.5, 2],
    ['ICC', 'Ice caves', 1, 2],
    ['SKA', 'Skating on the clear ice', 0.5, 2],
    ['HOV', 'Hovercraft over the ice', 0.5, 2],
    ['DIV', 'Diving under the ice', 0.5, 2],
    ['KAY', 'Summer kayak', 0.5, 2],
    ['GTT', 'Great Baikal Trail', 1, 2],
    ['BOL', 'Bolshiye Koty', 1, 2],
    ['POL', 'Port Baikal', 1, 2],
    ['CIR', 'Circum-Baikal Railway', 1, 2],
    ['SVI', 'Sviyatoy Nos', 1, 2],
  ],
  olkhonIsland: [
    ['OLK', 'Olkhon Island', 1, 2],
    ['SHA', 'Shaman Rock', 0.5, 2],
    ['KHO', 'Khoboy Cape', 1, 2],
    ['KHU', 'Khuzhir village', 0.5, 2],
    ['UZU', 'Uzury', 1, 2],
    ['SAN', 'Sandy Bay', 1, 2],
  ],
  furtherOut: [
    ['ARS', 'Arshan in the Tunka Valley', 1, 2],
    ['TUN', 'Tunka Valley hot springs', 1, 2],
    ['SLY', 'Slyudyanka marble quarry', 1, 2],
    ['MAM', 'Mamai ski resort', 1, 2],
    ['ULA', 'Ulan-Ude Lenin head', 1, 2],
    ['IVO', 'Ivolginsky Datsan', 1, 2],
    ['BRA', 'Bratsk', 1, 2],
    ['IKT', 'Irkutsk Airport', 0.5, 2],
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
