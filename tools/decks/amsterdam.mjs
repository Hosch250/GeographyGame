// Amsterdam destination deck (Grand Tour plan). City deck under the Netherlands. Not balanced yet.
// Day trips leave from Centraal Station or Schiphol (AMS); the free ferries cross the IJ to Noord.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AmsterdamDeck',
  title: 'Amsterdam',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  museumplein: [
    ['RIJ', 'Rijksmuseum', 0.5, 2],
    ['VGM', 'Van Gogh Museum', 0.5, 2],
    ['STE', 'Stedelijk Museum', 0.5, 2],
    ['MOC', 'Moco Museum', 0.5, 2],
    ['CON', 'Concertgebouw concert', 0.5, 2, 'pm'],
    ['VON', 'Vondelpark', 0.5, 2],
  ],
  canalRing: [
    ['AFH', 'Anne Frank House', 0.5, 2],
    ['WES', 'Westerkerk tower', 0.5, 2],
    ['NIN', 'The Nine Streets', 0.5, 2],
    ['CAN', 'Canal House Museum', 0.5, 2],
    ['HOU', 'Houseboat Museum', 0.5, 2],
    ['TUL', 'Bloemenmarkt flower market', 0.5, 2],
    ['REM', 'Rembrandtplein', 0.5, 2, 'pm'],
    ['LEI', 'Leidseplein nightlife', 0.5, 2, 'pm'],
    ['KAT', 'Kattenkabinet', 0.5, 2],
  ],
  oldCentre: [
    ['DAM', 'Dam Square and the Royal Palace', 0.5, 2],
    ['NKE', 'Nieuwe Kerk', 0.5, 2],
    ['BEG', 'Begijnhof', 0.5, 2],
    ['OKE', 'Oude Kerk', 0.5, 2],
    ['RLD', 'Red Light District walk', 0.5, 2, 'pm'],
    ['ATT', 'Our Lord in the Attic', 0.5, 2],
    ['AMU', 'Amsterdam Museum', 0.5, 2],
    ['NIE', 'Nieuwmarkt and the Waag', 0.5, 2],
  ],
  jordaan: [
    ['JOR', 'Jordaan', 0.5, 2],
    ['NOO', 'Noordermarkt Saturday market', 0.5, 2, 'am'],
    ['BRO', 'Brown café', 0.5, 2, 'pm'],
    ['HOF', 'Jordaan hidden courtyards', 0.5, 2],
  ],
  plantageAndTheEast: [
    ['ART', 'Artis Zoo', 0.5, 2],
    ['HOR', 'Hortus Botanicus', 0.5, 2],
    ['HOL', 'Holocaust Memorial and Jewish Museum', 0.5, 2],
    ['REH', 'Rembrandt House', 0.5, 2],
    ['WAT', 'Waterlooplein flea market', 0.5, 2, 'am'],
    ['NEM', 'NEMO Science Museum', 0.5, 2],
    ['MAR', 'National Maritime Museum', 0.5, 2],
    ['BRE', 'Brouwerij \'t IJ windmill brewery', 0.5, 2, 'pm'],
  ],
  dePijp: [
    ['ALB', 'Albert Cuyp Market', 0.5, 2],
    ['HEI', 'Heineken Experience', 0.5, 2],
    ['SAR', 'Sarphatipark', 0.5, 2],
    ['RTF', 'Rijsttafel dinner', 0.5, 2, 'pm'],
  ],
  noord: [
    ['LOO', 'A\'DAM Lookout swing', 0.5, 2],
    ['EYE', 'EYE Film Museum', 0.5, 2],
    ['NDS', 'NDSM Wharf', 0.5, 2],
  ],
  dayTrips: [
    ['ZAA', 'Zaanse Schans windmills', 0.5, 2],
    ['KEU', 'Keukenhof tulip gardens', 1, 2],
    ['VOL', 'Volendam and Marken', 1, 2],
    ['HAA', 'Haarlem', 0.5, 2],
    ['UTR', 'Utrecht', 1, 2],
    ['KIN', 'Kinderdijk windmills', 1, 2],
    ['ROT', 'Rotterdam', 1, 2],
    ['GIE', 'Giethoorn', 1, 2],
    ['DHA', 'The Hague and Delft', 1, 2],
    ['ZAN', 'Zandvoort beach', 0.5, 2],
    ['AMS', 'Schiphol Airport', 0.5, 2],
  ],
  transport: [
    ['$TRM', 'Tram', 0.5, 2],
    ['$FER', 'Free ferry across the IJ', 0.5, 2],
    ['$BIK', 'Bike', 0.5, 2],
    ['$CRU', 'Canal cruise', 0.5, 2],
    ['$NSI', 'NS intercity from Centraal', 0.5, 2],
  ],
};

export const links = [
  // the centre and the canals
  ['DAM', 'AFH'], ['DAM', 'NIN'], ['DAM', 'AMU'], ['BEG', 'TUL'], ['BEG', 'AMU'], ['AFH', 'WES'], ['AFH', 'JOR'],
  ['NIN', 'JOR'], ['REM', 'TUL'], ['REM', 'WAT'], ['LEI', 'museumplein'], ['LEI', 'VON'], ['KAT', 'TUL'],
  ['HOU', 'NIN'], ['CAN', 'TUL'], ['NIE', 'WAT'], ['NIE', 'OKE'], ['NIE', 'REH'], ['RLD', 'BRE'],
  // the east and De Pijp
  ['REH', 'HOL'], ['WAT', 'HOL'], ['ART', 'HOR'], ['NEM', 'MAR'], ['NEM', 'NIE'], ['MAR', 'ART'], ['BRE', 'ART'],
  ['ALB', 'HEI'], ['ALB', 'SAR'], ['HEI', 'RIJ'], ['ALB', 'REM'], ['RTF', 'REM'],
  // the Jordaan and Noord
  ['NOO', 'WES'], ['HOF', 'JOR'], ['BRO', 'JOR'], ['LOO', 'EYE'], ['NDS', 'LOO'],
  // day trips
  ['AMS', 'museumplein'], ['AMS', 'DAM'], ['AMS', 'dayTrips'], ['ZAA', 'NDS'], ['VOL', 'ZAA'], ['HAA', 'ZAN'],
  ['UTR', 'DHA'], ['ROT', 'KIN'], ['KEU', 'HAA'],
  // transport
  ['$TRM', 'DAM'], ['$TRM', 'museumplein'], ['$TRM', 'LEI'], ['$TRM', 'REM'], ['$TRM', 'ART'], ['$TRM', 'ALB'],
  ['$TRM', 'AFH'], ['$FER', 'EYE'], ['$FER', 'LOO'], ['$FER', 'NDS'], ['$FER', 'DAM'], ['$BIK', 'VON'],
  ['$BIK', 'JOR'], ['$BIK', 'SAR'], ['$BIK', 'ART'], ['$BIK', 'NOO'], ['$BIK', 'EYE'], ['$CRU', 'AFH'],
  ['$CRU', 'DAM'], ['$CRU', 'REM'], ['$CRU', 'HOU'], ['$CRU', 'MAR'], ['$CRU', 'NEM'], ['$NSI', 'DAM'],
  ['$NSI', 'AMS'], ['$NSI', 'HAA'], ['$NSI', 'UTR'], ['$NSI', 'ROT'], ['$NSI', 'DHA'], ['$NSI', 'ZAN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
