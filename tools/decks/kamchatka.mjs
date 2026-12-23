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
  summary: 'not balanced yet',
};

export const areas = {
  petropavlovsk: [
    ['PKC', 'Yelizovo Airport', 0.5, 2],
    ['AVA', 'Avacha Bay', 0.5, 2],
    ['MSH', 'Mishennaya Hill', 0.5, 2],
    ['KHR', 'Khalaktyrsky Beach', 0.5, 2],
    ['FSH', 'Fish market', 0.5, 2],
    ['MUS', 'Kamchatka Regional Museum', 0.5, 2],
    ['VIT', 'Vitus Bering monument', 0.5, 2],
    ['STC', 'Three Brothers rocks', 0.5, 2],
    ['CRB', 'King crab dinner', 0.5, 2, 'pm'],
    ['SDS', 'Sled dogs', 0.5, 2],
  ],
  paratunka: [
    ['PAR', 'Paratunka hot springs', 0.5, 2, 'pm'],
    ['VCH', 'Vachkazhets', 0.5, 2],
    ['MLK', 'Malkinskie springs', 0.5, 2],
    ['FUM', 'Fumaroles of Mutnovsky foothills', 0.5, 2],
    ['SAL', 'Salmon fishing', 0.5, 2],
    ['GDN', 'Dachnye hot springs', 0.5, 2],
  ],
  nalychevo: [
    ['NLV', 'Nalychevo valley', 0.5, 2],
    ['KRY', 'Koryaksky foothills', 0.5, 2],
    ['AVP', 'Avachinsky base camp', 0.5, 2],
    ['CML', 'Camel Mountain', 0.5, 2],
    ['MTH', 'Mountain hut night sky', 0.5, 2, 'pm'],
  ],
  esso: [
    ['ESO', 'Esso', 0.5, 2],
    ['EVN', 'Even ethnographic museum', 0.5, 2],
    ['ANV', 'Anavgay', 0.5, 2],
    ['RND', 'Reindeer camp', 0.5, 2],
    ['MLB', 'Milkovo', 0.5, 2],
    ['KZV', 'Kozyrevsk', 0.5, 2],
  ],
  coast: [
    ['VLY', 'Whale watching', 0.5, 2, 'am'],
    ['SEA', 'Sea kayaking', 0.5, 2],
    ['STL', 'Starichkov Island', 0.5, 2],
    ['RUS', 'Russkaya Bay', 0.5, 2],
    ['OTR', 'Sea otter rafts', 0.5, 2],
    ['SFS', 'Sea fishing for halibut', 0.5, 2],
  ],
  dayTrips: [
    ['VOG', 'Valley of Geysers', 1, 2],
    ['KUR', 'Kurile Lake bears', 1, 2],
    ['MUT', 'Mutnovsky crater', 1, 2],
    ['GRV', 'Gorely volcano', 1, 2],
    ['AVC', 'Climb Avachinsky', 1, 2],
    ['UZN', 'Uzon Caldera', 1, 2],
    ['TLB', 'Tolbachik lava fields', 1, 2],
    ['KLY', 'Klyuchevskaya Sopka', 1, 2],
    ['KDR', 'Khodutka hot springs', 1, 2],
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
