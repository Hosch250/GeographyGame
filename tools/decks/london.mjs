// London destination deck (Grand Tour plan). City deck under the United Kingdom. Not balanced yet.
// Day trips leave from Paddington for Bath and Oxford, King's Cross for Cambridge, Waterloo for Windsor, or Heathrow (LHR).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'LondonDeck',
  title: 'London',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.51, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  westminster: [
    ['BIG', 'Big Ben and the Houses of Parliament', 0.5, 3],
    ['WAB', 'Westminster Abbey', 0.5, 3],
    ['CWR', 'Churchill War Rooms', 0.5, 3],
    ['BUC', 'Buckingham Palace', 0.5, 3],
    ['GUA', 'Changing of the Guard', 0.5, 2, 'am'],
    ['STJ', 'St James\'s Park', 0.5, 3],
    ['HOR', 'Horse Guards Parade', 0.5, 3],
  ],
  trafalgarAndTheWestEnd: [
    ['NGA', 'National Gallery', 0.5, 3],
    ['NPG', 'National Portrait Gallery', 0.5, 3],
    ['COV', 'Covent Garden', 0.5, 3],
    ['SHO', 'West End show', 0.5, 2, 'pm'],
    ['SOH', 'Soho dinner', 0.5, 2, 'pm'],
    ['CHI', 'Chinatown', 0.5, 3],
    ['PIC', 'Piccadilly Circus and Fortnum & Mason', 0.5, 3],
    ['TEA', 'Afternoon tea', 0.5, 2, 'pm'],
  ],
  bloomsburyAndKingSCross: [
    ['BMU', 'British Museum', 0.5, 3],
    ['BLI', 'British Library', 0.5, 2],
    ['PLA', 'Platform 9¾ at King\'s Cross', 0.5, 3],
    ['CDS', 'Coal Drops Yard', 0.5, 3],
  ],
  southBank: [
    ['EYE', 'London Eye', 0.5, 3],
    ['TAT', 'Tate Modern', 0.5, 3],
    ['GLO', 'Shakespeare\'s Globe', 0.5, 3],
    ['BOR', 'Borough Market', 0.5, 2, 'am'],
    ['SHA', 'The Shard', 0.5, 3],
    ['IWM', 'Imperial War Museum', 0.5, 3],
  ],
  theCityAndTheTower: [
    ['TOW', 'Tower of London and the Crown Jewels', 0.5, 3],
    ['TBR', 'Tower Bridge walkway', 0.5, 3],
    ['SPC', 'St Paul\'s Cathedral', 0.5, 3],
    ['SKY', 'Sky Garden', 0.5, 3],
    ['LEA', 'Leadenhall Market', 0.5, 3],
  ],
  kensington: [
    ['NHM', 'Natural History Museum', 0.5, 3],
    ['VAM', 'Victoria and Albert Museum', 0.5, 3],
    ['SCI', 'Science Museum', 0.5, 3],
    ['HYD', 'Hyde Park and the Serpentine', 0.5, 3],
    ['KPA', 'Kensington Palace', 0.5, 3],
    ['HAR', 'Harrods', 0.5, 3],
  ],
  camdenAndTheNorth: [
    ['CAM', 'Camden Market', 0.5, 3],
    ['PRH', 'Primrose Hill at sunset', 0.5, 2, 'pm'],
    ['ZOO', 'London Zoo', 0.5, 2],
    ['HAM', 'Hampstead Heath', 0.5, 2],
    ['ABB', 'Abbey Road crossing', 0.5, 3],
  ],
  eastLondon: [
    ['SRT', 'Shoreditch street art', 0.5, 2],
    ['BRI', 'Brick Lane curry', 0.5, 2, 'pm'],
    ['COL', 'Columbia Road flower market', 0.5, 3, 'am'],
  ],
  greenwichAndTheRiver: [
    ['GRE', 'Greenwich and the Royal Observatory', 0.5, 3],
    ['CUT', 'Cutty Sark', 0.5, 3],
    ['KEW', 'Kew Gardens', 0.5, 3],
    ['HCP', 'Hampton Court Palace', 0.5, 3],
  ],
  windsor: [
    ['WIN', 'Windsor Castle', 0.5, 3],
  ],
  stonehenge: [
    ['STO', 'Stonehenge', 1, 3],
  ],
  bath: [
    ['BAT', 'Bath', 1, 3],
  ],
  oxford: [
    ['OXF', 'Oxford', 1, 3],
  ],
  cambridge: [
    ['CAB', 'Cambridge', 1, 3],
  ],
  warnerBrosStudio: [
    ['WBS', 'Warner Bros. Studio Tour', 0.5, 3],
  ],
  cotswolds: [
    ['CTS', 'Cotswolds villages', 1, 3],
  ],
  heathrow: [
    ['LHR', 'Heathrow Airport', 0.5, 3],
  ],
  transport: [
    ['$TUB', 'The Tube', 0.5, 3],
    ['$BUS', 'Red double-decker bus', 0.5, 3],
    ['$CLI', 'Thames Clipper', 0.5, 3],
    ['$GWR', 'Great Western train from Paddington', 0.5, 2],
    ['$EXP', 'Heathrow Express', 0.5, 2],
  ],
};

export const links = [
  // Westminster
  ['BIG', 'WAB'], ['WAB', 'CWR'], ['CWR', 'HOR'], ['HOR', 'STJ'], ['STJ', 'BUC'], ['BUC', 'GUA'], ['BIG', 'HOR'],
  // Trafalgar and the West End
  ['NGA', 'NPG'], ['NGA', 'HOR'], ['NGA', 'COV'], ['COV', 'SHO'], ['SHO', 'SOH'], ['SOH', 'CHI'], ['CHI', 'PIC'],
  ['PIC', 'TEA'], ['PIC', 'STJ'],
  // Bloomsbury and King's Cross
  ['BMU', 'COV'], ['BLI', 'PLA'], ['PLA', 'CDS'], ['BMU', 'BLI'],
  // the South Bank
  ['EYE', 'BIG'], ['EYE', 'IWM'], ['EYE', 'TAT'], ['TAT', 'GLO'], ['GLO', 'BOR'], ['BOR', 'SHA'], ['SHA', 'TBR'],
  // the City and the Tower
  ['TOW', 'TBR'], ['TOW', 'SKY'], ['SKY', 'LEA'], ['LEA', 'SPC'], ['SPC', 'TAT'],
  // Kensington
  ['NHM', 'VAM'], ['VAM', 'SCI'], ['SCI', 'HYD'], ['HYD', 'KPA'], ['VAM', 'HAR'], ['HAR', 'HYD'], ['HYD', 'BUC'],
  // Camden and the north
  ['CAM', 'PRH'], ['PRH', 'ZOO'], ['PRH', 'HAM'], ['ABB', 'ZOO'], ['CAM', 'CDS'],
  // east London
  ['SRT', 'BRI'], ['BRI', 'COL'], ['SRT', 'LEA'],
  // Greenwich and the river
  ['CUT', 'GRE'], ['TOW', 'CUT'], ['KEW', 'HCP'], ['KEW', 'LHR'],
  // day trips
  ['LHR', 'WIN'], ['WIN', 'HCP'], ['WIN', 'WBS'], ['BAT', 'STO'], ['BAT', 'CTS'], ['CTS', 'OXF'], ['OXF', 'WBS'], ['CAB', 'PLA'],
  // transport
  ['$TUB', 'BIG'], ['$TUB', 'PIC'], ['$TUB', 'PLA'], ['$TUB', 'SPC'], ['$TUB', 'TOW'], ['$TUB', 'NHM'],
  ['$TUB', 'CAM'], ['$TUB', 'SRT'], ['$TUB', 'LHR'], ['$TUB', 'KEW'], ['$BUS', 'BIG'], ['$BUS', 'PIC'],
  ['$BUS', 'TOW'], ['$BUS', 'HAR'], ['$BUS', 'CAM'], ['$BUS', 'BRI'], ['$CLI', 'BIG'], ['$CLI', 'EYE'],
  ['$CLI', 'TOW'], ['$CLI', 'GRE'], ['$CLI', 'KEW'], ['$GWR', 'KPA'], ['$GWR', 'BAT'], ['$GWR', 'OXF'],
  ['$EXP', 'KPA'], ['$EXP', 'LHR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
