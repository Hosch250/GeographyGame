// Amsterdam destination deck (Grand Tour plan). City deck under the Netherlands. Not balanced yet.
// Day trips leave from Centraal Station or Schiphol (AMS); the free ferries cross the IJ to Noord.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AmsterdamDeck',
  title: 'Amsterdam',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 0.92, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  museumplein: [
    ['RIJ', 'Rijksmuseum', 0.5, 2],
    ['VGM', 'Van Gogh Museum', 0.5, 2],
    ['STE', 'Stedelijk Museum', 0.5, 2],
    ['MOC', 'Moco Museum', 0.5, 2],
    ['CON', 'Concertgebouw concert', 0.5, 1, 'pm'],
    ['VON', 'Vondelpark', 0.5, 2],
    ['ZUI', 'Amsterdam Zuid station', 0.5, 2],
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
    ['RLD', 'Red Light District walk', 0.5, 1, 'pm'],
    ['ATT', 'Our Lord in the Attic', 0.5, 2],
    ['AMU', 'Amsterdam Museum', 0.5, 2],
    ['NIE', 'Nieuwmarkt and the Waag', 0.5, 2],
    ['CEN', 'Amsterdam Centraal', 0.5, 2],
    ['SPU', 'Spui book market', 0.5, 2],
  ],
  jordaan: [
    ['JOR', 'Jordaan', 0.5, 2],
    ['NOO', 'Noordermarkt Saturday market', 0.5, 1, 'am'],
    ['BRO', 'Brown café', 0.5, 1, 'pm'],
    ['HOF', 'Jordaan hidden courtyards', 0.5, 1],
    ['SLO', 'Sloterdijk station', 0.5, 1],
  ],
  plantageAndTheEast: [
    ['ART', 'Artis Zoo', 0.5, 2],
    ['HOR', 'Hortus Botanicus', 0.5, 2],
    ['HOL', 'Holocaust Memorial and Jewish Museum', 0.5, 2],
    ['REH', 'Rembrandt House', 0.5, 2],
    ['WAT', 'Waterlooplein flea market', 0.5, 1, 'am'],
    ['NEM', 'NEMO Science Museum', 0.5, 2],
    ['MAR', 'National Maritime Museum', 0.5, 2],
    ['BRE', 'Brouwerij \'t IJ windmill brewery', 0.5, 1, 'pm'],
  ],
  dePijp: [
    ['ALB', 'Albert Cuyp Market', 0.5, 1],
    ['HEI', 'Heineken Experience', 0.5, 1],
    ['SAR', 'Sarphatipark', 0.5, 1],
    ['RTF', 'Rijsttafel dinner', 0.5, 1, 'pm'],
  ],
  noord: [
    ['LOO', 'A\'DAM Lookout swing', 0.5, 1],
    ['EYE', 'EYE Film Museum', 0.5, 1],
    ['NDS', 'NDSM Wharf', 0.5, 1],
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
    ['ZAN', 'Zandvoort beach', 0.5, 1],
    ['AMS', 'Schiphol Airport', 0.5, 2],
    ['MAA', 'Maastricht', 1, 2],
    ['TEX', 'Texel', 1, 1],
    ['HOV', 'Hoge Veluwe and the Kröller-Müller', 1, 2],
    ['ANT', 'Antwerp', 1, 2],
  ],
  southHolland: [
    ['DMK', 'Delft Markt', 0.5, 1],
    ['MKH', 'Markthal, Rotterdam', 0.5, 1],
  ],
  utrechtAndGelderland: [
    ['DOM', 'Dom Tower, Utrecht', 0.5, 1],
    ['ARN', 'Arnhem station', 0.5, 1],
  ],
  overijssel: [
    ['ZWO', 'Zwolle', 0.5, 1],
  ],
  limburg: [
    ['VRJ', 'Vrijthof, Maastricht', 0.5, 1],
  ],
  north: [
    ['DHF', 'Den Helder ferry', 0.5, 1],
    ['EDM', 'Edam cheese market', 0.5, 1],
  ],
  belgium: [
    ['ANC', 'Antwerp Central', 0.5, 1],
  ],
  transport: [
    ['$T2', 'Tram 2', 0.5, 2],
    ['$T14', 'Tram 14', 0.5, 2],
    ['$M52', 'Metro 52', 0.5, 2],
    ['$GVB', 'Free ferry across the IJ', 0.5, 1],
    ['$BIK', 'Rental bike', 0.5, 2],
    ['$CRU', 'Canal cruise', 0.5, 2],
    
    
    
    ['$SCH', 'Train to Schiphol', 0.5, 1],
    ['$IC', 'Intercity south', 0.5, 2],
    ['$ICU', 'Intercity east', 0.5, 2],
    ['$NSH', 'Train to Haarlem', 0.5, 1],
    ['$NSZ', 'Train to Zaandam', 0.5, 1],
    ['$EBS', 'Bus to Volendam', 0.5, 1],
    ['$NOR', 'Train to Den Helder', 0.5, 1],
    ['$ZWT', 'Train to Zwolle', 0.5, 1],
    ['$KBS', 'Bus to Keukenhof', 0.5, 1],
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
  ['UTR', 'DHA'], ['ROT', 'KIN'], ['KEU', 'HAA'], ['ROT', 'DHA'], ['KEU', 'DHA'],
  // transport
  // Centraal: trains to Haarlem, Zandvoort, Utrecht, Rotterdam, The Hague, Giethoorn (via Steenwijk) and the Zaanse Schans; bus 316 to Volendam
  ['CEN', 'NEM'], ['CEN', 'HAA'],
  ['CEN', 'ZAN'], ['CEN', 'UTR'], ['CEN', 'ROT'], ['CEN', 'DHA'], ['CEN', 'GIE'], ['CEN', 'ZAA'], ['CEN', 'VOL'],
  // retune: transport lines and new links
  ['$T2', 'CEN'], ['$T2', 'DAM'], ['$T2', 'SPU'], ['$T2', 'canalRing'], ['$T2', 'museumplein'], ['$T14', 'DAM'], ['$T14', 'plantageAndTheEast'],
  ['$T14', 'REM'], ['$M52', 'noord'], ['$M52', 'CEN'], ['$M52', 'dePijp'], ['$GVB', 'CEN'], ['$GVB', 'noord'], ['$BIK', 'jordaan'],
  ['$BIK', 'canalRing'], ['$BIK', 'VON'], ['$BIK', 'SAR'], ['$BIK', 'oldCentre'], ['$CRU', 'canalRing'], ['$CRU', 'oldCentre'], ['$CRU', 'MAR'],
  ['$CRU', 'NEM'], ['$CRU', 'HOU'], 
  
  ['$SCH', 'CEN'], ['$SCH', 'AMS'],
  // retune: transport lines and new links
  ['DMK', 'DHA'], ['MKH', 'ROT'], ['MKH', 'KIN'], ['DOM', 'UTR'], ['ARN', 'HOV'], ['ZWO', 'GIE'], ['VRJ', 'MAA'],
  ['DHF', 'TEX'], ['EDM', 'VOL'], ['ANC', 'ANT'], ['$IC', 'ZUI'], ['$IC', 'AMS'], ['$IC', 'DMK'], ['$IC', 'DHA'],
  ['$IC', 'MKH'], ['$IC', 'ROT'], ['$IC', 'KIN'], ['$IC', 'ANC'], ['$IC', 'ANT'], ['$ICU', 'ZUI'], ['$ICU', 'DOM'],
  ['$ICU', 'UTR'], ['$ICU', 'ARN'], ['$ICU', 'HOV'], ['$ICU', 'VRJ'], ['$ICU', 'MAA'], ['$NSH', 'SLO'], ['$NSH', 'HAA'],
  ['$NSH', 'ZAN'], ['$NSZ', 'SLO'], ['$NSZ', 'ZAA'], ['$EBS', 'CEN'], ['$EBS', 'EDM'], ['$EBS', 'VOL'], ['$NOR', 'CEN'],
  ['$NOR', 'DHF'], ['$NOR', 'TEX'], ['$ZWT', 'CEN'], ['$ZWT', 'ZWO'], ['$ZWT', 'GIE'], ['$KBS', 'AMS'], ['$KBS', 'KEU'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['TEX', 'MAA'], ['TEX', 'ANT'], ['TEX', 'KIN'], ['TEX', 'ROT'], ['TEX', 'DHA'], ['TEX', 'UTR'], ['TEX', 'HOV'], ['TEX', 'GIE'],
  ['MAA', 'ZAA'], ['MAA', 'VOL'], ['MAA', 'GIE'], ['MAA', 'HAA'], ['MAA', 'ZAN'], ['MAA', 'KEU'], ['ANT', 'ZAA'], ['ANT', 'VOL'],
  ['ANT', 'GIE'], ['ANT', 'HAA'], ['ANT', 'ZAN'], ['ANT', 'KEU'], ['GIE', 'KIN'], ['GIE', 'ROT'], ['GIE', 'DHA'], ['GIE', 'ZAN'],
  ['GIE', 'KEU'], ['GIE', 'HAA'], ['DMK', 'MKH'], ['DOM', 'ARN'], ['DHF', 'EDM'], ['ZAA', 'KEU'], ['ZAA', 'UTR'], ['ZAA', 'KIN'],
  ['ZAA', 'ROT'], ['ZAA', 'GIE'], ['ZAA', 'DHA'], ['ZAA', 'TEX'], ['ZAA', 'HOV'], ['HAA', 'VOL'], ['HAA', 'UTR'], ['HAA', 'KIN'],
  ['HAA', 'ROT'], ['HAA', 'DHA'], ['HAA', 'TEX'], ['HAA', 'HOV'], ['ZAN', 'VOL'], ['ZAN', 'UTR'], ['ZAN', 'KIN'], ['ZAN', 'ROT'],
  ['ZAN', 'DHA'], ['ZAN', 'TEX'], ['ZAN', 'HOV'], ['AMS', 'VOL'], ['AMS', 'KIN'], ['AMS', 'GIE'], ['AMS', 'MAA'], ['AMS', 'TEX'],
  ['AMS', 'HOV'], ['AMS', 'ANT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
