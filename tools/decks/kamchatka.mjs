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
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 0.96, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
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
    ['VMU', 'Volcano Museum', 0.5, 2],
    ['CTH', 'Holy Trinity Cathedral', 0.5, 2],
    ['CRF', 'Craft market', 0.5, 2],
    ['HEL', 'Khalaktyrka helipad', 0.5, 2],
  ],
  paratunka: [
    ['PAR', 'Paratunka hot springs', 0.5, 1, 'pm'],
    ['VCH', 'Vachkazhets', 0.5, 2],
    ['MLK', 'Malkinskie springs', 0.5, 2],
    ['FUM', 'Fumaroles of Mutnovsky foothills', 0.5, 2],
    ['SAL', 'Salmon fishing', 0.5, 2],
    ['GDN', 'Dachnye hot springs', 0.5, 2],
    ['ZEL', 'Zelenovskie Ozerki pools', 0.5, 2],
    ['VIL', 'Vilyuchinsky waterfall', 0.5, 2],
  ],
  nalychevo: [
    ['NLV', 'Nalychevo valley', 0.5, 1],
    ['KRY', 'Koryaksky foothills', 0.5, 1],
    ['AVP', 'Avachinsky base camp', 0.5, 1],
    ['CML', 'Camel Mountain', 0.5, 1],
    ['MTH', 'Mountain hut night sky', 0.5, 1, 'pm'],
  ],
  esso: [
    ['ESO', 'Esso', 0.5, 2],
    ['EVN', 'Even ethnographic museum', 0.5, 2],
    ['ANV', 'Anavgay', 0.5, 2],
    ['RND', 'Reindeer camp', 0.5, 2],
    ['MLB', 'Milkovo', 0.5, 2],
    ['KZV', 'Kozyrevsk', 0.5, 2],
    ['EHP', 'Esso hot pool', 0.5, 2],
    ['BYS', 'Bystrinsky park hike', 0.5, 2],
    ['BBR', 'Bears on the Bystraya', 0.5, 2],
  ],
  coast: [
    ['VLY', 'Whale watching', 0.5, 1, 'am'],
    ['SEA', 'Sea kayaking', 0.5, 2],
    ['STL', 'Starichkov Island', 0.5, 1],
    ['RUS', 'Russkaya Bay', 0.5, 1],
    ['OTR', 'Sea otter rafts', 0.5, 1],
    ['SFS', 'Sea fishing for halibut', 0.5, 1],
  ],
  dayTrips: [
    ['VOG', 'Valley of Geysers', 1, 1],
    ['KUR', 'Kurile Lake bears', 1, 2],
    ['MUT', 'Mutnovsky crater', 1, 2],
    ['GRV', 'Gorely volcano', 1, 2],
    ['AVC', 'Climb Avachinsky', 1, 2],
    ['UZN', 'Uzon Caldera', 1, 1],
    ['TLB', 'Tolbachik lava fields', 1, 1],
    ['KLY', 'Klyuchevskaya Sopka', 1, 1],
    ['KDR', 'Khodutka hot springs', 1, 2],
    ['KSU', 'Ksudach caldera', 1, 2],
    ['VLC', 'Climb Vilyuchinsky', 1, 2],
  ],
  south: [
    ['OZN', 'Ozernovsky village', 0.5, 1],
    ['VLT', 'Vilyuchinsk', 0.5, 1],
  ],
  mutnovsky: [
    ['MGS', 'Mutnovsky geothermal plant', 0.5, 1],
  ],
  north: [
    ['KLC', 'Klyuchi', 0.5, 1],
  ],
  transport: [
    ['$PTB', 'Bus to Paratunka', 0.5, 2],
    
    ['$KMZ', 'Kamaz truck to the volcanoes', 0.5, 2],
    ['$AVB', '6x6 to Avachinsky base camp', 0.5, 2],
    ['$BUS', 'Bus north to Esso', 0.5, 2],
    ['$TLB', 'Truck to Tolbachik', 0.5, 1],
    ['$BOT', 'Boat trip from Avacha Bay', 0.5, 1],
    ['$HKL', 'Helicopter south', 0.5, 1],
    ['$HVG', 'Helicopter to the geysers', 0.5, 1],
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
  // retune: transport lines and new links
  ['$PTB', 'petropavlovsk'], ['$PTB', 'paratunka'], 
  ['$KMZ', 'paratunka'], ['$KMZ', 'MUT'], ['$KMZ', 'GRV'], ['$KMZ', 'KDR'], ['$KMZ', 'VLC'], ['$AVB', 'petropavlovsk'],
  ['$AVB', 'nalychevo'], ['$AVB', 'AVC'], ['$BUS', 'petropavlovsk'], ['$BUS', 'MLB'], ['$BUS', 'esso'], ['$TLB', 'KZV'], ['$TLB', 'TLB'],
  ['$TLB', 'KLY'], ['$BOT', 'AVA'], ['$BOT', 'coast'],
  // retune: transport lines and new links
  ['OZN', 'KUR'], ['OZN', 'KSU'], ['VLT', 'VLC'], ['MGS', 'MUT'], ['MGS', 'GRV'], ['$KMZ', 'MGS'], ['KLC', 'KLY'],
  ['KLC', 'TLB'], ['$TLB', 'KLC'], ['$HKL', 'HEL'], ['$HKL', 'OZN'], ['$HKL', 'KUR'], ['$HKL', 'KSU'], ['$HVG', 'PKC'],
  ['$HVG', 'HEL'], ['$HVG', 'VOG'], ['$HVG', 'UZN'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['TLB', 'MUT'], ['TLB', 'GRV'], ['TLB', 'KDR'], ['TLB', 'KUR'], ['TLB', 'VOG'], ['TLB', 'UZN'], ['TLB', 'AVC'], ['KLY', 'MUT'],
  ['KLY', 'GRV'], ['KLY', 'KDR'], ['KLY', 'KUR'], ['KLY', 'VOG'], ['KLY', 'UZN'], ['KLY', 'AVC'], ['MUT', 'VOG'], ['MUT', 'UZN'],
  ['GRV', 'VOG'], ['GRV', 'UZN'], ['KDR', 'VOG'], ['KDR', 'UZN'], ['KUR', 'VOG'], ['KUR', 'UZN'], ['AVC', 'KUR'], ['AVC', 'VOG'],
  ['AVC', 'UZN'], ['TLB', 'KSU'], ['KLY', 'KSU'], ['KSU', 'VOG'], ['KSU', 'UZN'], ['AVC', 'KSU'], ['TLB', 'VLC'], ['KLY', 'VLC'],
  ['VLC', 'VOG'], ['VLC', 'UZN'], ['OZN', 'VLT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
