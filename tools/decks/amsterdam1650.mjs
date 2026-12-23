// Amsterdam (1650) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City deck
// under Europe of 1648. Not balanced yet.
// The Golden Age city two years after the Peace of Münster: the new canal ring, the Exchange and the VOC warehouses,
// the new town hall going up on the Dam, and Rembrandt in his house on the Breestraat.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Amsterdam1650Deck',
  title: 'Amsterdam',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.2 (mean 0.16, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1650,
};

export const areas = {
  dam: [
    ['DAM', 'The Dam', 0.5, 3], ['STH', 'The new town hall going up', 0.5, 3], ['WAG', 'The weigh house', 0.5, 3, 'am'],
    ['NKK', 'The Nieuwe Kerk', 0.5, 2], ['FSH', 'The fish market', 0.5, 3, 'am'],
  ],
  exchange: [
    ['BRS', 'The Exchange', 0.5, 2, 'am'], ['WIS', 'The Wisselbank', 0.5, 3], ['TUL', 'Tulip prices', 0.5, 3],
    ['NWS', 'The newsletters', 0.5, 3], ['COF', 'A tavern with the merchants', 0.5, 2, 'pm'],
  ],
  harbour: [
    ['VOC', 'The East India House', 0.5, 3], ['WIC', 'The West India warehouse', 0.5, 3], ['YHB', 'The IJ harbour', 0.5, 3],
    ['SCH', 'The Schreierstoren', 0.5, 3], ['OUD', 'The Oude Kerk', 0.5, 3], ['SPC', 'Spice auctions', 0.5, 2, 'am'],
  ],
  canals: [
    ['HRG', 'The Herengracht', 0.5, 3], ['KZG', 'The Keizersgracht', 0.5, 3], ['WST', 'The Westerkerk', 0.5, 2],
    ['TRP', 'The Trippenhuis', 0.5, 3], ['JOR', 'The Jordaan', 0.5, 3], ['PRN', 'A canal house garden', 0.5, 3],
  ],
  breestraat: [
    ['REM', 'Rembrandt\'s house', 0.5, 3], ['NGT', 'The Night Watch at the guild hall', 0.5, 3], ['SYN', 'The Portuguese synagogue', 0.5, 3],
    ['ANA', 'An anatomy lesson', 0.5, 3], ['PRT', 'The printers and map makers', 0.5, 3], ['BLA', 'Blaeu\'s atlas workshop', 0.5, 3],
  ],
  city: [
    ['ORP', 'The Burgerweeshuis', 0.5, 3], ['BEG', 'The Begijnhof', 0.5, 1], ['THE', 'The Schouwburg theatre', 0.5, 2, 'pm'],
    ['RSP', 'The Rasphuis', 0.5, 3], ['MNT', 'The Munttoren', 0.5, 3], ['ICE', 'Skating on the canals', 0.5, 1, 'pm'],
  ],
  dayTrips: [
    ['HAA', 'Haarlem and Frans Hals', 1, 3], ['ZAA', 'Zaandam shipyards', 1, 2], ['LEI', 'Leiden', 1, 2],
    ['UTR', 'Utrecht', 1, 1], ['MKN', 'The Marken fishermen', 1, 4], ['TEX', 'Texel, where the fleets wait', 1, 2],
    ['DEL', 'Delft', 1, 2], ['BEE', 'The Beemster polder', 1, 2],
  ],
  transport: [
    ['$TRK', 'A trekschuit barge', 0.5, 3], ['$SLD', 'A sled on the ice', 0.5, 3], ['$FRY', 'The IJ ferry', 0.5, 2],
  ],
};

export const links = [
  ['dam', 'exchange'], ['dam', 'harbour'], ['dam', 'canals'], ['dam', 'city'], ['exchange', 'harbour'], ['canals', 'city'],
  ['breestraat', 'harbour'], ['breestraat', 'city'], ['breestraat', 'exchange'],
  ['$TRK', 'HAA'], ['$TRK', 'LEI'], ['$TRK', 'UTR'], ['$TRK', 'DEL'], ['$TRK', 'canals'], ['$TRK', 'BEE'], ['$SLD', 'canals'],
  ['$SLD', 'city'], ['$SLD', 'ICE'], ['$FRY', 'harbour'], ['$FRY', 'ZAA'], ['$FRY', 'MKN'], ['$FRY', 'TEX'],
  ['HAA', 'LEI'], ['LEI', 'DEL'], ['ZAA', 'BEE'], ['YHB', 'ZAA'], ['VOC', 'TEX'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
