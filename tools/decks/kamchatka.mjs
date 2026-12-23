// Kamchatka destination deck (Grand Tour plan). Trip deck under Russia. Not balanced yet.
// Petropavlovsk-Kamchatsky's Yelizovo airport (PKC) is the hub; there are no roads to the mainland. Volcanoes ring
// the city; helicopters reach the Valley of Geysers and Kurile Lake, and the one long road runs north to Esso.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'KamchatkaDeck',
  title: 'Kamchatka',
  tripDays: 8,
  templateFullDays: 2,
  highlights: ['AVA', 'VOG', 'KUR', 'MUT', 'TLB', 'KLY'],
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.71, 0.3% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  petropavlovsk: [
    ['PKC', 'Yelizovo Airport', 0.5, 3],
    ['AVA', 'Avacha Bay', 0.5, 3],
    ['MSH', 'Mishennaya Hill', 0.5, 3],
    ['KHR', 'Khalaktyrsky Beach', 0.5, 3],
    ['FSH', 'Fish market', 0.5, 3],
    ['MUS', 'Kamchatka Regional Museum', 0.5, 3],
    ['VIT', 'Vitus Bering monument', 0.5, 3],
    ['STC', 'Three Brothers rocks', 0.5, 3],
    ['CRB', 'King crab dinner', 0.5, 3, 'pm'],
    ['SDS', 'Sled dogs', 0.5, 3],
  ],
  paratunka: [
    ['PAR', 'Paratunka hot springs', 0.5, 2, 'pm'],
    ['VCH', 'Vachkazhets', 0.5, 2],
    ['MLK', 'Malkinskie springs', 0.5, 3],
    ['FUM', 'Fumaroles of Mutnovsky foothills', 0.5, 3],
    ['SAL', 'Salmon fishing', 0.5, 2],
    ['GDN', 'Dachnye hot springs', 0.5, 3],
  ],
  nalychevo: [
    ['NLV', 'Nalychevo valley', 0.5, 2],
    ['KRY', 'Koryaksky foothills', 0.5, 3],
    ['AVP', 'Avachinsky base camp', 0.5, 3],
    ['CML', 'Camel Mountain', 0.5, 3],
    ['MTH', 'Mountain hut night sky', 0.5, 2, 'pm'],
  ],
  esso: [
    ['ESO', 'Esso', 0.5, 3],
    ['EVN', 'Even ethnographic museum', 0.5, 3],
    ['ANV', 'Anavgay', 0.5, 3],
    ['RND', 'Reindeer camp', 0.5, 3],
    ['MLB', 'Milkovo', 0.5, 3],
    ['KZV', 'Kozyrevsk', 0.5, 3],
  ],
  coast: [
    ['VLY', 'Whale watching', 0.5, 2, 'am'],
    ['SEA', 'Sea kayaking', 0.5, 3],
    ['STL', 'Starichkov Island', 0.5, 3],
    ['RUS', 'Russkaya Bay', 0.5, 3],
    ['OTR', 'Sea otter rafts', 0.5, 2],
    ['SFS', 'Sea fishing for halibut', 0.5, 2],
  ],
  dayTrips: [
    ['VOG', 'Valley of Geysers', 1, 3],
    ['KUR', 'Kurile Lake bears', 1, 3],
    ['MUT', 'Mutnovsky crater', 1, 3],
    ['GRV', 'Gorely volcano', 1, 3],
    ['AVC', 'Climb Avachinsky', 1, 3],
    ['UZN', 'Uzon Caldera', 1, 3],
    ['TLB', 'Tolbachik lava fields', 1, 3],
    ['KLY', 'Klyuchevskaya Sopka', 1, 3],
    ['KDR', 'Khodutka hot springs', 1, 3],
  ],
  transport: [
    ['$HEL', 'Mi-8 helicopter', 0.5, 2],
    ['$KMZ', 'KAMAZ truck', 0.5, 2],
    ['$BUS', 'Bus to Esso', 0.5, 2],
    ['$BOT', 'Boat from Avacha Bay', 0.5, 2],
  ],
};

export const links = [
  // the city and around
  ['PKC', 'PAR'], ['PKC', 'MLK'], ['PKC', 'KRY'], ['MSH', 'AVP'], ['KHR', 'NLV'], ['SDS', 'KRY'], ['AVA', 'SEA'],
  ['STC', 'VLY'], ['FSH', 'SEA'],
  // north to Esso
  ['MLK', 'MLB'], ['PKC', 'MLB'],
  // day trips
  ['VOG', 'PKC'], ['VOG', 'UZN'], ['VOG', 'KZV'], ['KUR', 'PKC'], ['KUR', 'KDR'], ['MUT', 'GDN'], ['MUT', 'FUM'],
  ['MUT', 'GRV'], ['GRV', 'PAR'], ['GRV', 'GDN'], ['AVC', 'AVP'], ['AVC', 'CML'], ['UZN', 'PKC'], ['TLB', 'KZV'],
  ['TLB', 'KLY'], ['TLB', 'ESO'], ['KLY', 'KZV'], ['KDR', 'PKC'], ['KDR', 'PAR'],
  // transport
  ['$HEL', 'PKC'], ['$HEL', 'ESO'], ['$HEL', 'KZV'], ['$HEL', 'PAR'], ['$KMZ', 'AVP'], ['$KMZ', 'FUM'], ['$KMZ', 'KZV'],
  ['$KMZ', 'GDN'], ['$BUS', 'PKC'], ['$BUS', 'MLB'], ['$BUS', 'ESO'], ['$BUS', 'MLK'], ['$BOT', 'AVA'], ['$BOT', 'STC'],
  ['$BOT', 'STL'], ['$BOT', 'RUS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
