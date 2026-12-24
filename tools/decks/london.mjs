// London destination deck (Grand Tour plan). City deck under the United Kingdom. Not balanced yet.
// Day trips leave from Paddington for Bath and Oxford, King's Cross for Cambridge, Waterloo for Windsor, or Heathrow (LHR).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'LondonDeck',
  title: 'London',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 1.05, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  westminster: [
    ['BIG', 'Big Ben and the Houses of Parliament', 0.5, 2],
    ['WAB', 'Westminster Abbey', 0.5, 2],
    ['CWR', 'Churchill War Rooms', 0.5, 2],
    ['BUC', 'Buckingham Palace', 0.5, 2],
    ['GUA', 'Changing of the Guard', 0.5, 1, 'am'],
    ['STJ', 'St James\'s Park', 0.5, 2],
    ['HOR', 'Horse Guards Parade', 0.5, 2],
    ['WCA', 'Westminster Cathedral', 0.5, 2],
    ['TBT', 'Tate Britain', 0.5, 2],
    ['VIC', 'Victoria station', 0.5, 2],
  ],
  trafalgarAndTheWestEnd: [
    ['NGA', 'National Gallery', 0.5, 2],
    ['NPG', 'National Portrait Gallery', 0.5, 2],
    ['COV', 'Covent Garden', 0.5, 2],
    ['SHO', 'West End show', 0.5, 1, 'pm'],
    ['SOH', 'Soho dinner', 0.5, 1, 'pm'],
    ['CHI', 'Chinatown', 0.5, 2],
    ['PIC', 'Piccadilly Circus and Fortnum & Mason', 0.5, 2],
    ['TEA', 'Afternoon tea', 0.5, 1, 'pm'],
    ['SDI', 'Seven Dials', 0.5, 2],
    ['LIB', 'Liberty department store', 0.5, 2],
    ['FOR', 'Fortnum & Mason', 0.5, 2],
  ],
  bloomsburyAndKingSCross: [
    ['BMU', 'British Museum', 0.5, 2],
    ['BLI', 'British Library', 0.5, 2],
    ['PLA', 'Platform 9¾ at King\'s Cross', 0.5, 2],
    ['CDS', 'Coal Drops Yard', 0.5, 2],
    ['WEL', 'Wellcome Collection', 0.5, 2],
    ['DIC', 'Charles Dickens Museum', 0.5, 2],
    ['GSQ', 'Granary Square fountains', 0.5, 2],
    ['SPX', 'St Pancras International', 0.5, 2],
  ],
  southBank: [
    ['EYE', 'London Eye', 0.5, 2],
    ['TAT', 'Tate Modern', 0.5, 2],
    ['GLO', 'Shakespeare\'s Globe', 0.5, 2],
    ['BOR', 'Borough Market', 0.5, 2, 'am'],
    ['SHA', 'The Shard', 0.5, 2],
    ['IWM', 'Imperial War Museum', 0.5, 2],
    ['SBC', 'Southbank Centre book market', 0.5, 2],
    ['LKS', 'Leake Street graffiti tunnel', 0.5, 2],
    ['GMU', 'Garden Museum', 0.5, 2],
    ['WLO', 'Waterloo station', 0.5, 2],
  ],
  theCityAndTheTower: [
    ['TOW', 'Tower of London and the Crown Jewels', 0.5, 2],
    ['TBR', 'Tower Bridge walkway', 0.5, 2],
    ['SPC', 'St Paul\'s Cathedral', 0.5, 2],
    ['SKY', 'Sky Garden', 0.5, 2],
    ['LEA', 'Leadenhall Market', 0.5, 2],
    ['BAR', 'Barbican conservatory', 0.5, 2],
    ['PPK', 'Postman\'s Park', 0.5, 2],
    ['SDE', 'St Dunstan in the East', 0.5, 2],
  ],
  kensington: [
    ['NHM', 'Natural History Museum', 0.5, 2],
    ['VAM', 'Victoria and Albert Museum', 0.5, 2],
    ['SCI', 'Science Museum', 0.5, 2],
    ['HYD', 'Hyde Park and the Serpentine', 0.5, 2],
    ['KPA', 'Kensington Palace', 0.5, 2],
    ['HAR', 'Harrods', 0.5, 2],
    ['SER', 'Serpentine Gallery', 0.5, 2],
    ['RAH', 'Royal Albert Hall', 0.5, 2],
    ['PAD', 'Paddington station', 0.5, 2],
  ],
  camdenAndTheNorth: [
    ['CAM', 'Camden Market', 0.5, 2],
    ['PRH', 'Primrose Hill at sunset', 0.5, 1, 'pm'],
    ['ZOO', 'London Zoo', 0.5, 2],
    ['HAM', 'Hampstead Heath', 0.5, 2],
    ['ABB', 'Abbey Road crossing', 0.5, 2],
    ['RCW', 'Regent\'s Canal walk', 0.5, 2],
    ['KEA', 'Keats House', 0.5, 2],
  ],
  eastLondon: [
    ['SRT', 'Shoreditch street art', 0.5, 1],
    ['BRI', 'Brick Lane curry', 0.5, 2, 'pm'],
    ['COL', 'Columbia Road flower market', 0.5, 1, 'am'],
    ['SPI', 'Old Spitalfields Market', 0.5, 2],
    ['DSH', 'Dennis Severs\' House', 0.5, 1],
  ],
  greenwichAndTheRiver: [
    ['GRE', 'Greenwich and the Royal Observatory', 0.5, 2],
    ['CUT', 'Cutty Sark', 0.5, 2],
    ['KEW', 'Kew Gardens', 0.5, 1],
    ['HCP', 'Hampton Court Palace', 0.5, 1],
    ['ROB', 'Royal Observatory', 0.5, 1],
    ['GMK', 'Greenwich Market', 0.5, 2],
    ['PHA', 'Painted Hall', 0.5, 1],
  ],
  windsor: [
    ['WIN', 'Windsor Castle', 0.5, 1],
  ],
  stonehenge: [
    ['STO', 'Stonehenge', 1, 1],
    ['SCA', 'Salisbury Cathedral', 0.5, 1],
  ],
  bath: [
    ['BAT', 'Bath', 1, 1],
    ['PUL', 'Pulteney Bridge', 0.5, 1],
  ],
  oxford: [
    ['OXF', 'Oxford', 1, 1],
    ['OCM', 'Oxford Covered Market', 0.5, 1],
  ],
  cambridge: [
    ['CAB', 'Cambridge', 1, 1],
    ['PCA', 'Punting on the Cam', 0.5, 1],
  ],
  warnerBrosStudio: [
    ['WBS', 'Warner Bros. Studio Tour', 0.5, 1],
  ],
  cotswolds: [
    ['CTS', 'Cotswolds villages', 1, 2],
    ['BTN', 'Brighton', 1, 2],
    ['CAT2', 'Canterbury', 1, 2],
    ['DOV', 'White Cliffs of Dover', 1, 2],
    ['YRK', 'York', 1, 2],
    ['MIM', 'Moreton-in-Marsh', 0.5, 2],
  ],
  heathrow: [
    ['LHR', 'Heathrow Airport', 0.5, 1],
  ],
  brighton: [
    ['BPP', 'Brighton Palace Pier', 0.5, 1],
  ],
  kent: [
    ['CWG', 'Canterbury Westgate', 0.5, 1],
    ['DCA', 'Dover Castle', 0.5, 1],
  ],
  york: [
    ['SHM', 'The Shambles, York', 0.5, 1],
  ],
  transport: [
    ['$CEN', 'Central line', 0.5, 2],
    ['$PIC', 'Piccadilly line', 0.5, 2],
    ['$JUB', 'Jubilee line', 0.5, 1],
    ['$NOR', 'Northern line', 0.5, 2],
    ['$DIS', 'District line', 0.5, 2],
    ['$DLR', 'Docklands Light Railway', 0.5, 1],
    ['$OVG', 'Overground', 0.5, 1],
    ['$ELZ', 'Elizabeth line', 0.5, 1],
    ['$B24', 'Bus 24', 0.5, 2],
    ['$B15', 'Heritage bus 15', 0.5, 1],
    ['$CLI', 'Thames Clipper', 0.5, 1],
    ['$WPS', 'Boat up the Thames', 0.5, 1],
    ['$EXP', 'Heathrow Express', 0.5, 1],
    
    ['$SWR', 'Train to Windsor', 0.5, 1],
    
    ['$WAT', 'Train to Watford', 0.5, 1],
    ['$SAL', 'Train to Salisbury', 0.5, 1],
    ['$GWB', 'Train to Bath', 0.5, 1],
    ['$GWO', 'Train to Oxford', 0.5, 2],
    ['$CAM', 'Train to Cambridge', 0.5, 1],
    ['$BTR', 'Train to Brighton', 0.5, 1],
    ['$CNT', 'High-speed train to Canterbury', 0.5, 1],
    ['$DOV', 'High-speed train to Dover', 0.5, 1],
    ['$YRK', 'Train to York', 0.5, 1],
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
  // retune: transport lines and new links
  
  // retune: transport lines and new links
  // retune: transport lines and new links
  ['$CEN', 'HYD'], ['$CEN', 'LIB'], ['$CEN', 'BMU'], ['$CEN', 'SPC'], ['$CEN', 'SPI'], ['$PIC', 'LHR'], ['$PIC', 'HAR'],
  ['$PIC', 'PIC'], ['$PIC', 'COV'], ['$PIC', 'PLA'], ['$JUB', 'ABB'], ['$JUB', 'BIG'], ['$JUB', 'WLO'], ['$JUB', 'BOR'],
  ['$JUB', 'GRE'], ['$NOR', 'HAM'], ['$NOR', 'CAM'], ['$NOR', 'PLA'], ['$NOR', 'CHI'], ['$NOR', 'WLO'], ['$NOR', 'BOR'],
  ['$DIS', 'KEW'], ['$DIS', 'NHM'], ['$DIS', 'VIC'], ['$DIS', 'BIG'], ['$DIS', 'TOW'], ['$DLR', 'TOW'], ['$DLR', 'CUT'],
  ['$DLR', 'GMK'], ['$DLR', 'PHA'], ['$OVG', 'COL'], ['$OVG', 'SRT'], ['$OVG', 'CAM'], ['$OVG', 'HAM'], ['$OVG', 'KEW'],
  ['$ELZ', 'LHR'], ['$ELZ', 'PAD'], ['$ELZ', 'SOH'], ['$ELZ', 'SPI'], ['$B24', 'HAM'], ['$B24', 'CAM'], ['$B24', 'NGA'],
  ['$B24', 'BIG'], ['$B24', 'VIC'], ['$B15', 'NGA'], ['$B15', 'SPC'], ['$B15', 'TOW'], ['$CLI', 'EYE'], ['$CLI', 'TAT'],
  ['$CLI', 'TBR'], ['$CLI', 'CUT'], ['$WPS', 'BIG'], ['$WPS', 'KEW'], ['$WPS', 'HCP'], ['$EXP', 'LHR'], ['$EXP', 'PAD'],
  ['$SWR', 'WLO'], ['$SWR', 'WIN'],
  ['$WAT', 'BLI'], ['$WAT', 'WBS'], 
  // retune: transport lines and new links
  ['SCA', 'STO'], ['PUL', 'BAT'], ['OCM', 'OXF'], ['PCA', 'CAB'], ['MIM', 'CTS'], ['BPP', 'BTN'], ['CWG', 'CAT2'],
  ['DCA', 'DOV'], ['SHM', 'YRK'], ['HOR', 'NGA'], ['BIG', 'EYE'], ['SDI', 'BMU'], ['TAT', 'SPC'], ['TBR', 'SHA'],
  ['HYD', 'BUC'], ['RCW', 'GSQ'], ['SPI', 'LEA'], ['COV', 'SDI'], ['$SAL', 'WLO'], ['$SAL', 'SCA'], ['$SAL', 'STO'],
  ['$GWB', 'PAD'], ['$GWB', 'PUL'], ['$GWB', 'BAT'], ['$GWO', 'PAD'], ['$GWO', 'OCM'], ['$GWO', 'OXF'], ['$GWO', 'MIM'],
  ['$GWO', 'CTS'], ['$CAM', 'PLA'], ['$CAM', 'PCA'], ['$CAM', 'CAB'], ['$BTR', 'VIC'], ['$BTR', 'BPP'], ['$BTR', 'BTN'],
  ['$CNT', 'SPX'], ['$CNT', 'CWG'], ['$CNT', 'CAT2'], ['$DOV', 'SPX'], ['$DOV', 'DCA'], ['$DOV', 'DOV'], ['$YRK', 'PLA'],
  ['$YRK', 'SHM'], ['$YRK', 'YRK'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['GRE', 'KEW'], ['GRE', 'HCP'], ['CUT', 'KEW'], ['CUT', 'HCP'], ['ROB', 'KEW'], ['ROB', 'HCP'], ['GMK', 'KEW'], ['GMK', 'HCP'],
  ['PHA', 'KEW'], ['PHA', 'HCP'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
