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
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 1.08, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1650,
};

export const areas = {
  dam: [
    ['DAM', 'The Dam', 0.5, 2], ['STH', 'The new town hall going up', 0.5, 2], ['WAG', 'The weigh house', 0.5, 1, 'am'],
    ['NKK', 'The Nieuwe Kerk', 0.5, 1], ['FSH', 'The fish market', 0.5, 1, 'am'],
  ],
  exchange: [
    ['BRS', 'The Exchange', 0.5, 1, 'am'], ['WIS', 'The Wisselbank', 0.5, 2], ['TUL', 'Tulip prices', 0.5, 1],
    ['NWS', 'The newsletters', 0.5, 2], ['COF', 'A tavern with the merchants', 0.5, 1, 'pm'],
  ],
  harbour: [
    ['VOC', 'The East India House', 0.5, 2], ['WIC', 'The West India warehouse', 0.5, 2], ['YHB', 'The IJ harbour', 0.5, 2],
    ['SCH', 'The Schreierstoren', 0.5, 2], ['OUD', 'The Oude Kerk', 0.5, 2], ['SPC', 'Spice auctions', 0.5, 1, 'am'],
  ],
  canals: [
    ['HRG', 'The Herengracht', 0.5, 2], ['KZG', 'The Keizersgracht', 0.5, 2], ['WST', 'The Westerkerk', 0.5, 2],
    ['TRP', 'The Trippenhuis', 0.5, 2], ['JOR', 'The Jordaan', 0.5, 2], ['PRN', 'A canal house garden', 0.5, 2],
  ],
  breestraat: [
    ['REM', 'Rembrandt\'s house', 0.5, 2], ['NGT', 'The Night Watch at the guild hall', 0.5, 2], ['SYN', 'The Portuguese synagogue', 0.5, 2],
    ['ANA', 'An anatomy lesson', 0.5, 2], ['PRT', 'The printers and map makers', 0.5, 2], ['BLA', 'Blaeu\'s atlas workshop', 0.5, 2],
  ],
  city: [
    ['ORP', 'The Burgerweeshuis', 0.5, 2], ['BEG', 'The Begijnhof', 0.5, 2], ['THE', 'The Schouwburg theatre', 0.5, 1, 'pm'],
    ['RSP', 'The Rasphuis', 0.5, 2], ['MNT', 'The Munttoren', 0.5, 2], ['ICE', 'Skating on the canals', 0.5, 1, 'pm'],
    ['SPH', 'The Spinhuis', 0.5, 2],
    ['HCC', 'A hidden church in an attic', 0.5, 2],
    ['HOR', 'The Hortus Botanicus', 0.5, 2],
  ],
  dayTrips: [
    ['HAA', 'Haarlem and Frans Hals', 1, 2], ['ZAA', 'Zaandam shipyards', 1, 2], ['LEI', 'Leiden', 1, 2],
    ['UTR', 'Utrecht', 1, 2], ['MKN', 'The Marken fishermen', 1, 2], ['TEX', 'Texel, where the fleets wait', 1, 2],
    ['DEL', 'Delft', 1, 2], ['BEE', 'The Beemster polder', 1, 2],
    ['MUI', 'Muiden castle', 1, 2],
    ['HRN', 'Hoorn', 1, 2],
    ['NAA', 'Naarden', 1, 2],
    ['ALK', 'Alkmaar\'s cheese market', 1, 2],
    ['HAG', 'The Hague', 1, 2],
  ],
  lastage: [
    ['MON', 'The Montelbaanstoren', 0.5, 1],
    ['LAS', 'The Lastage shipyards', 0.5, 1],
    ['ZDK', 'The Zeedijk', 0.5, 1],
    ['ZUK', 'The Zuiderkerk', 0.5, 2],
  ],
  north: [
    ['HPT', 'The Haarlemmerpoort', 0.5, 2],
    ['NOK', 'The Noorderkerk', 0.5, 1],
  ],
  haarlemTown: [
    ['BAV', 'St Bavo\'s in Haarlem', 0.5, 1],
  ],
  leidenTown: [
    ['LAT', 'Leiden\'s anatomy theatre', 0.5, 1],
  ],
  utrechtTown: [
    ['DMT', 'The Dom tower of Utrecht', 0.5, 1],
  ],
  delftTown: [
    ['DPT', 'The Delft potteries', 0.5, 1],
  ],
  hagueTown: [
    ['BIN', 'The Binnenhof', 0.5, 1],
  ],
  zaanTown: [
    ['ZWM', 'The Zaan sawmills', 0.5, 1],
  ],
  hoornTown: [
    ['HFT', 'The Hoofdtoren of Hoorn', 0.5, 2],
  ],
  alkmaarTown: [
    ['AWG', 'Alkmaar\'s weigh house', 0.5, 1],
  ],
  transport: [
    ['$TRK', 'A trekschuit barge', 0.5, 2], ['$SLD', 'A sled on the ice', 0.5, 1], ['$FRY', 'The IJ ferry', 0.5, 2],
    ['$HTS', 'The Haarlem trekschuit', 0.5, 1],
    ['$VCH', 'A Vecht barge to Utrecht', 0.5, 1],
  ],
};

export const links = [
  ['DAM', 'WIS'], ['FSH', 'TUL'], ['WAG', 'OUD'], ['FSH', 'VOC'], ['STH', 'HRG'], ['WAG', 'TRP'], ['WAG', 'SPH'],
  ['FSH', 'ORP'], ['COF', 'OUD'], ['BRS', 'VOC'], ['KZG', 'THE'], ['HRG', 'BEG'], ['ANA', 'SPC'], ['REM', 'VOC'],
  ['NGT', 'MNT'], ['ANA', 'HCC'], ['PRT', 'NWS'], ['NGT', 'BRS'], ['$TRK', 'HAA'], ['$TRK', 'LEI'], ['$TRK', 'UTR'],
  ['$TRK', 'DEL'], ['$TRK', 'JOR'], ['$TRK', 'BEE'], ['$SLD', 'KZG'], ['$SLD', 'ICE'], ['$FRY', 'YHB'], ['$FRY', 'ZAA'],
  ['$FRY', 'MKN'], ['$FRY', 'TEX'], ['HAA', 'LEI'], ['LEI', 'DEL'], ['ZAA', 'BEE'], ['YHB', 'ZAA'], ['VOC', 'TEX'],
  ['ZUK', 'VOC'], ['LAS', 'WIC'], ['ZUK', 'REM'], ['ZDK', 'ANA'], ['NOK', 'JOR'], ['HPT', 'WST'], ['HPT', 'YHB'],
  ['NOK', 'OUD'], ['HPT', 'HAA'], ['HPT', '$TRK'], ['MUI', '$TRK'], ['NAA', 'MUI'], ['NAA', '$TRK'], ['HRN', '$FRY'],
  ['HRN', 'MKN'], ['ALK', 'ZAA'], ['ALK', '$TRK'], ['HAG', 'DEL'], ['HAG', 'LEI'], ['SYN', 'HOR'],
  // retune: transport lines and new links
  ['LEI', 'HPT'], ['DEL', 'HPT'], ['HAG', 'HPT'], ['UTR', 'MNT'], ['MUI', 'HOR'], ['NAA', 'HOR'], ['MKN', 'SCH'],
  ['HRN', 'YHB'], ['BEE', 'YHB'], ['ALK', 'YHB'],
  // retune: transport lines and new links
  ['VOC', 'TRP'], ['SPC', 'TRP'], ['STH', 'WIS'], ['FSH', 'WIS'], ['HCC', 'ZDK'], ['WAG', 'WIS'], ['NKK', 'WIS'],
  ['OUD', 'HCC'], ['HRG', 'ORP'], ['PRN', 'RSP'], ['STH', 'NWS'], ['PRN', 'BEG'], ['SPC', 'ZUK'], ['WAG', 'TUL'],
  ['FSH', 'COF'], ['DAM', 'TUL'], ['STH', 'PRT'], ['TRP', 'ZUK'], ['FSH', 'BRS'], ['WAG', 'COF'],
  // retune: transport lines and new links
  ['BAV', 'HAA'], ['LAT', 'LEI'], ['DMT', 'UTR'], ['DPT', 'DEL'], ['BIN', 'HAG'], ['BIN', 'DPT'], ['LAT', 'BIN'],
  ['ZWM', 'ZAA'], ['ZWM', '$FRY'], ['HFT', 'HRN'], ['AWG', 'ALK'], ['AWG', 'ZWM'], ['$HTS', 'HPT'], ['$HTS', 'BAV'],
  ['$HTS', 'HAA'], ['$VCH', 'MON'], ['$VCH', 'MUI'], ['$VCH', 'DMT'], ['$VCH', 'UTR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
