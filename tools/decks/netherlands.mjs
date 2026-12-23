// Netherlands destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Schiphol (AMS) is the hub; NS intercity trains reach every city, bikes do the bulb fields, and a ferry crosses to Texel.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NetherlandsDeck',
  title: 'Netherlands',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.71, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  amsterdam: [
    ['AMS', 'Schiphol Airport', 0.5, 2],
    ['RIJ', 'Rijksmuseum', 0.5, 2],
    ['VGM', 'Van Gogh Museum', 0.5, 2],
    ['AFH', 'Anne Frank House', 0.5, 2],
    ['CAN', 'Canal cruise', 0.5, 2],
    ['JOR', 'Jordaan', 0.5, 2],
    ['DAM', 'Dam Square', 0.5, 2],
    ['RLD', 'Red Light District', 0.5, 2, 'pm'],
    ['VON', 'Vondelpark', 0.5, 2],
    ['HEI', 'Heineken Experience', 0.5, 2],
    ['LOO', 'A\'DAM Lookout', 0.5, 2],
    ['BRO', 'Brown café', 0.5, 2, 'pm'],
  ],
  northHolland: [
    ['ZAA', 'Zaanse Schans windmills', 0.5, 2],
    ['VOL', 'Volendam and Marken', 1, 2],
    ['EDM', 'Edam cheese market', 0.5, 2, 'am'],
    ['ALK', 'Alkmaar cheese market', 0.5, 2, 'am'],
    ['HAA', 'Haarlem', 0.5, 2],
    ['ZAN', 'Zandvoort beach', 0.5, 2],
    ['TEX', 'Texel', 1, 2],
    ['HOO', 'Hoorn', 1, 2],
  ],
  tulipCountry: [
    ['KEU', 'Keukenhof', 1, 2],
    ['BUL', 'Bulb fields by bike', 0.5, 2],
    ['AAL', 'Aalsmeer flower auction', 0.5, 2, 'am'],
    ['LEI', 'Leiden', 1, 2],
  ],
  southHolland: [
    ['DHA', 'The Hague\'s Mauritshuis', 0.5, 2],
    ['BIN', 'Binnenhof', 0.5, 2],
    ['SCH', 'Scheveningen beach', 0.5, 2],
    ['MAD', 'Madurodam', 0.5, 2],
    ['DEL', 'Delft and Delftware', 1, 2],
    ['GOU', 'Gouda cheese', 1, 2],
    ['KIN', 'Kinderdijk windmills', 1, 2],
    ['RTM', 'Rotterdam\'s Markthal', 0.5, 2],
    ['CUB', 'Cube Houses', 0.5, 2],
    ['ERA', 'Erasmus Bridge', 0.5, 2],
    ['EUR', 'Euromast', 0.5, 2],
    ['HAR', 'Rotterdam harbour tour', 0.5, 2],
    ['DEP', 'Depot Boijmans', 0.5, 2],
    ['DOR', 'Dordrecht', 1, 2],
  ],
  utrechtAndTheCentre: [
    ['UTR', 'Utrecht canals', 1, 2],
    ['DOM', 'Dom Tower', 0.5, 2],
    ['DHC', 'De Haar Castle', 1, 2],
    ['HOG', 'Hoge Veluwe and the Kröller-Müller', 1, 2],
    ['APE', 'Apenheul', 1, 2],
    ['HET', 'Het Loo Palace', 1, 2],
    ['EFT', 'Efteling', 1, 2],
    ['AMF', 'Amersfoort', 1, 2],
  ],
  northAndEast: [
    ['GIE', 'Giethoorn', 1, 2],
    ['GRO', 'Groningen', 1, 2],
    ['WAD', 'Wadden Sea mudflat walk', 1, 2],
    ['AFS', 'Afsluitdijk', 0.5, 2],
    ['DEV', 'Deventer', 1, 2],
    ['BOU', 'Bourtange star fort', 1, 2],
  ],
  south: [
    ['MAA', 'Maastricht', 1, 2],
    ['VAL', 'Valkenburg caves', 1, 2],
    ['DEN', 'Den Bosch', 1, 2],
    ['EIN', 'Eindhoven', 1, 2],
    ['ZEE', 'Zeeland\'s Delta Works', 1, 2],
    ['MID', 'Middelburg', 1, 2],
  ],
  experiences: [
    ['STR', 'Stroopwafel and herring', 0.5, 2],
    ['KIG', 'King\'s Day', 1, 2],
  ],
  transport: [
    ['$NSI', 'NS intercity', 0.5, 2],
    ['$BIK', 'Bike', 0.5, 2],
    ['$FER', 'Ferry to Texel', 0.5, 2],
    ['$TRM', 'Tram', 0.5, 2],
  ],
};

export const links = [
  // Amsterdam
  ['RIJ', 'VGM'], ['VGM', 'VON'], ['RIJ', 'HEI'], ['AFH', 'JOR'], ['JOR', 'CAN'], ['CAN', 'DAM'], ['DAM', 'RLD'],
  ['AFH', 'DAM'], ['BRO', 'JOR'], ['LOO', 'DAM'], ['AMS', 'VON'],
  // North Holland
  ['ZAA', 'AMS'], ['ZAA', 'ALK'], ['ALK', 'EDM'], ['EDM', 'VOL'], ['VOL', 'HOO'], ['HOO', 'ALK'], ['ALK', 'TEX'],
  ['HAA', 'ZAN'], ['HAA', 'AMS'], ['LOO', 'ZAA'],
  // tulip country
  ['HAA', 'KEU'], ['KEU', 'BUL'], ['BUL', 'LEI'], ['AAL', 'AMS'], ['LEI', 'KEU'],
  // South Holland
  ['LEI', 'DHA'], ['DHA', 'BIN'], ['BIN', 'SCH'], ['SCH', 'MAD'], ['DHA', 'DEL'], ['DEL', 'RTM'], ['RTM', 'CUB'],
  ['CUB', 'ERA'], ['ERA', 'EUR'], ['EUR', 'DEP'], ['DEP', 'HAR'], ['HAR', 'ERA'], ['KIN', 'RTM'], ['KIN', 'DOR'],
  ['DOR', 'GOU'], ['GOU', 'UTR'],
  // Utrecht and the centre
  ['UTR', 'DOM'], ['DOM', 'DHC'], ['DHC', 'AMS'], ['UTR', 'AMF'], ['AMF', 'HOG'], ['HOG', 'APE'], ['APE', 'HET'],
  ['HOG', 'DEV'],
  // the north and east
  ['DEV', 'GIE'], ['GIE', 'GRO'], ['GRO', 'WAD'], ['GRO', 'BOU'], ['AFS', 'HOO'], ['AFS', 'GRO'],
  // the south
  ['DOR', 'ZEE'], ['ZEE', 'MID'], ['DOR', 'DEN'], ['DEN', 'EFT'], ['DEN', 'EIN'], ['EIN', 'MAA'], ['MAA', 'VAL'],
  // experiences
  ['STR', 'DAM'], ['KIG', 'DAM'],
  // transport
  ['$NSI', 'AMS'], ['$NSI', 'DAM'], ['$NSI', 'UTR'], ['$NSI', 'RTM'], ['$NSI', 'DHA'], ['$NSI', 'GRO'],
  ['$NSI', 'MAA'], ['$NSI', 'EIN'], ['$NSI', 'DEV'], ['$NSI', 'LEI'], ['$BIK', 'VON'], ['$BIK', 'JOR'],
  ['$BIK', 'BUL'], ['$BIK', 'KEU'], ['$BIK', 'KIN'], ['$BIK', 'HOG'], ['$BIK', 'ZAA'], ['$FER', 'TEX'],
  ['$FER', 'HOO'], ['$TRM', 'DAM'], ['$TRM', 'RIJ'], ['$TRM', 'VON'], ['$TRM', 'DHA'], ['$TRM', 'SCH'],
  ['$TRM', 'RTM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
