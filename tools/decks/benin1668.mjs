// Benin City (1668) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City
// deck under Africa. Not balanced yet.
// The capital of the oba of Benin as Olfert Dapper described it: the earthworks, the great palace with its bronze
// plaques and brass-cast birds, the guilds of brass casters and ivory carvers, and broad straight streets.
// Source: Olfert Dapper, Description of Africa (1668), from Dutch visitors' reports.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BeninCity1668Deck',
  title: 'Benin City',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.9 (mean 1.02, 1.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1668,
};

export const areas = {
  palace: [
    ['PAL', 'The oba\'s palace', 0.5, 2], ['PLQ', 'The bronze plaques', 0.5, 2], ['BRD', 'Brass birds on the turrets', 0.5, 2],
    ['AUD', 'An audience with the oba', 0.5, 1, 'am'], ['SNK', 'The brass python', 0.5, 2], ['ALT', 'Ancestral altars', 0.5, 2],
  ],
  guilds: [
    ['IGN', 'Igun Street brass casters', 0.5, 1], ['IVR', 'Ivory carvers', 0.5, 2], ['BDS', 'Coral bead makers', 0.5, 2],
    ['WEV', 'Weavers', 0.5, 1], ['LTH', 'Leather workers', 0.5, 1],
  ],
  streets: [
    ['AVE', 'The broad avenue', 0.5, 1], ['HSE', 'Polished red-earth houses', 0.5, 2], ['MKT', 'Oba market', 0.5, 2, 'am'],
    ['CWR', 'Cowrie shells', 0.5, 2], ['DUT', 'Dutch traders', 0.5, 1], ['PEP', 'Benin pepper', 0.5, 1],
  ],
  festivals: [
    ['IGU', 'The Igue festival', 0.5, 1, 'pm'], ['UGE', 'The Ugie Oro festival', 0.5, 2], ['MSK', 'Masquerade', 0.5, 1, 'pm'],
    ['DRM', 'Drummers', 0.5, 1, 'pm'], ['DNC', 'Court dancers', 0.5, 2],
  ],
  chiefs: [
    ['IYS', 'The Iyase\'s compound', 0.5, 1], ['QMT', 'The Queen Mother\'s palace', 0.5, 1], ['WAR', 'Warrior chiefs', 0.5, 2],
    ['TWN', 'Town chiefs', 0.5, 2], ['PRS', 'Priests of Olokun', 0.5, 2],
    ['USL', 'Uselu', 0.5, 1],
  ],
  walls: [
    ['MOA', 'The city moat', 0.5, 2], ['WAL', 'The earth walls', 0.5, 2], ['GTE', 'The city gates', 0.5, 2],
    ['FRM', 'Farm villages', 0.5, 2], ['FOR', 'The forest edge', 0.5, 1, 'pm'], ['PLM', 'Palm wine tappers', 0.5, 2],
    ['IKP', 'The Ikpoba river', 0.5, 2],
    ['EKW', 'The Ekenwan road', 0.5, 2],
  ],
  dayTrips: [
    ['UGH', 'Ughoton port', 1, 2], ['RVR', 'The Benin river', 1, 2], ['ISH', 'Ishan villages', 1, 2],
    ['UDO', 'Udo', 1, 2], ['FRS', 'The rainforest', 1, 2], ['GTN', 'Gwato\'s Portuguese church ruins', 1, 2], ['OKM', 'Okomu forest', 1, 2],
  ],
  olk: [['OLK', 'Olokun shrine', 1, 1]],
  transport: [
    ['$CNO', 'A canoe', 0.5, 1], ['$HMK', 'Hammock carriers', 0.5, 2], ['$WLK', 'Forest paths', 0.5, 1],
  ],
};

export const links = [
  ['ALT', 'BDS'], ['PLQ', 'IVR'], ['SNK', 'MKT'], ['PLQ', 'CWR'], ['ALT', 'PRS'], ['SNK', 'WAR'], ['MKT', 'BDS'],
  ['CWR', 'IVR'], ['MKT', 'DRM'], ['CWR', 'UGE'], ['WAR', 'MSK'], ['TWN', 'DNC'], ['MKT', 'GTE'], ['CWR', 'MOA'],
  ['BRD', 'IGU'], ['SNK', 'UGE'], ['$CNO', 'UGH'], ['$CNO', 'RVR'], ['$CNO', 'GTN'], ['$CNO', 'OLK'], ['$HMK', 'BRD'],
  ['$HMK', 'HSE'], ['$HMK', 'ISH'], ['$HMK', 'UDO'], ['$HMK', 'UGH'], ['$WLK', 'FRM'], ['$WLK', 'FRS'], ['$WLK', 'OKM'],
  ['$WLK', 'ISH'], ['UGH', 'GTN'], ['UGH', 'RVR'], ['FRS', 'OKM'], ['OLK', 'PRS'], ['GTE', 'ISH'], ['OLK', 'FRM'],
  // retune: transport lines and new links
  ['BRD', 'UGE'], ['PAL', 'IGU'], ['SNK', 'IGU'], ['AUD', 'IGU'], ['SNK', 'DRM'], ['BRD', 'DRM'], ['PLQ', 'IGU'],
  ['PAL', 'UGE'], ['BRD', 'DNC'], ['SNK', 'DNC'], ['ALT', 'IGU'], ['BRD', 'MSK'],
  // retune: transport lines and new links
  ['RVR', 'GTE'], ['UDO', 'GTE'], ['FRS', 'FOR'], ['GTN', 'GTE'], ['OKM', 'FOR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
