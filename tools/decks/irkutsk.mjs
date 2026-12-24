// Irkutsk destination deck (Grand Tour plan). City deck under Russia. Not balanced yet.
// Day trips leave from Irkutsk's bus station, the hydrofoil pier on the Angara, the Trans-Siberian station or the airport (IKT).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'IrkutskDeck',
  title: 'Irkutsk',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 0.87, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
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
    ['KIR', 'Kirov Square', 0.5, 2],
    ['GAT', 'Moscow Triumphal Gates', 0.5, 2],
    ['SUK', 'Sukachev estate', 0.5, 2],
    ['PCH', 'Polish church', 0.5, 2],
    ['KAZ', 'Kazan church', 0.5, 2],
    ['GAG', 'Gagarin Boulevard', 0.5, 2],
    ['PEL', 'Siberian pelmeni', 0.5, 2],
    ['PUP', 'Puppet theatre', 0.5, 2],
    ['ICS', 'Ice sculpture festival', 0.5, 2],
    ['CRC', 'Irkutsk Circus', 0.5, 2],
    ['PLN', 'Planetarium', 0.5, 2],
    ['DAM', 'Angara dam', 0.5, 2],
  ],
  listvyanka: [
    ['LIS', 'Listvyanka', 1, 2],
    ['BMU', 'Baikal Museum and the nerpa seals', 0.5, 2],
    ['CHE', 'Chersky Stone viewpoint', 0.5, 2],
    ['FIS', 'Fish market at Listvyanka', 0.5, 2],
    ['TAL', 'Taltsy wooden architecture museum', 0.5, 2],
    ['DOG', 'Dog sledding on Baikal', 0.5, 2],
    ['NER', 'Nerpinarium', 0.5, 1],
    ['SOU', 'Listvyanka souvenir market', 0.5, 1],
    ['STN', 'St Nicholas church', 0.5, 1],
    ['CHA', 'Listvyanka chairlift', 0.5, 2],
  ],
  lakeBaikal: [
    ['ICY', 'Walking on Baikal\'s ice', 0.5, 2],
    ['ICC', 'Ice caves', 1, 2],
    ['SKA', 'Skating on the clear ice', 0.5, 2],
    ['HOV', 'Hovercraft over the ice', 0.5, 2],
    ['DIV', 'Diving under the ice', 0.5, 2],
    ['KAY', 'Summer kayak', 0.5, 2],
    ['GTT', 'Great Baikal Trail', 1, 1],
    ['BOL', 'Bolshiye Koty', 1, 2],
    ['POL', 'Port Baikal', 1, 2],
    ['CIR', 'Circum-Baikal Railway', 1, 2],
    ['SVI', 'Sviyatoy Nos', 1, 1],
  ],
  olkhonIsland: [
    ['OLK', 'Olkhon Island', 1, 2],
    ['SHA', 'Shaman Rock', 0.5, 1],
    ['KHO', 'Khoboy Cape', 1, 1],
    ['KHU', 'Khuzhir village', 0.5, 1],
    ['UZU', 'Uzury', 1, 1],
    ['SAN', 'Sandy Bay', 1, 1],
    ['KHM', 'Khuzhir museum', 0.5, 1],
  ],
  furtherOut: [
    ['ARS', 'Arshan in the Tunka Valley', 1, 1],
    ['TUN', 'Tunka Valley hot springs', 1, 1],
    ['SLY', 'Slyudyanka marble quarry', 1, 1],
    ['MAM', 'Mamai ski resort', 1, 1],
    ['ULA', 'Ulan-Ude Lenin head', 1, 1],
    ['IVO', 'Ivolginsky Datsan', 1, 1],
    ['BRA', 'Bratsk', 1, 1],
    ['IKT', 'Irkutsk Airport', 0.5, 1],
  ],
  tunka: [
    ['ASP', 'Arshan village springs', 0.5, 1],
  ],
  southBaikal: [
    ['BKS', 'Baikalsk', 0.5, 1],
  ],
  buryatia: [
    ['ULH', 'Ulan-Ude Arbat', 0.5, 1],
  ],
  transport: [
    ['$TSB', 'Trans-Siberian Railway', 0.5, 1],
    ['$HYD', 'Hydrofoil to Olkhon', 0.5, 1],
    ['$MIN', 'Marshrutka', 0.5, 1],
    ['$TRM', 'Tram', 0.5, 1],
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
  // retune: transport lines and new links
  ['ASP', 'ARS'], ['ASP', 'TUN'], ['$MIN', 'ASP'], ['BKS', 'MAM'], ['BKS', 'SLY'], ['$TSB', 'BKS'], ['ULH', 'ULA'],
  ['ULH', 'IVO'], ['$TSB', 'ULH'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['ULA', 'ARS'], ['ULA', 'TUN'], ['ULA', 'BRA'], ['IVO', 'ARS'], ['IVO', 'TUN'], ['IVO', 'BRA'], ['BRA', 'ARS'], ['BRA', 'TUN'],
  ['BRA', 'SLY'], ['BRA', 'MAM'], ['SVI', 'POL'], ['SVI', 'CIR'], ['SVI', 'BOL'], ['SVI', 'GTT'], ['SVI', 'ICC'], ['ASP', 'BKS'],
  ['ASP', 'ULH'], ['BKS', 'ULH'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
