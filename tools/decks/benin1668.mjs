// Benin City (1668) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City
// deck under Africa. Not balanced yet.
// The capital of the oba of Benin as Olfert Dapper described it: the earthworks, the great palace with its bronze
// plaques and brass-cast birds, the guilds of brass casters and ivory carvers, and broad straight streets.
// Source: Olfert Dapper, Description of Africa (1668), from Dutch visitors' reports.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BeninCity1668Deck',
  title: 'Benin City',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 4.6 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1668,
};

export const areas = {
  palace: [
    ['PAL', 'The oba\'s palace', 0.5, 3], ['PLQ', 'The bronze plaques', 0.5, 3], ['BRD', 'Brass birds on the turrets', 0.5, 3],
    ['AUD', 'An audience with the oba', 0.5, 3, 'am'], ['SNK', 'The brass python', 0.5, 3], ['ALT', 'Ancestral altars', 0.5, 3],
  ],
  guilds: [
    ['IGN', 'Igun Street brass casters', 0.5, 3], ['IVR', 'Ivory carvers', 0.5, 3], ['BDS', 'Coral bead makers', 0.5, 3],
    ['WEV', 'Weavers', 0.5, 3], ['LTH', 'Leather workers', 0.5, 3],
  ],
  streets: [
    ['AVE', 'The broad avenue', 0.5, 3], ['HSE', 'Polished red-earth houses', 0.5, 3], ['MKT', 'Oba market', 0.5, 3, 'am'],
    ['CWR', 'Cowrie shells', 0.5, 3], ['DUT', 'Dutch traders', 0.5, 3], ['PEP', 'Benin pepper', 0.5, 3],
  ],
  festivals: [
    ['IGU', 'The Igue festival', 0.5, 3, 'pm'], ['UGE', 'The Ugie Oro festival', 0.5, 3], ['MSK', 'Masquerade', 0.5, 3, 'pm'],
    ['DRM', 'Drummers', 0.5, 3, 'pm'], ['DNC', 'Court dancers', 0.5, 3],
  ],
  chiefs: [
    ['IYS', 'The Iyase\'s compound', 0.5, 3], ['QMT', 'The Queen Mother\'s palace', 0.5, 3], ['WAR', 'Warrior chiefs', 0.5, 3],
    ['TWN', 'Town chiefs', 0.5, 3], ['PRS', 'Priests of Olokun', 0.5, 3],
  ],
  walls: [
    ['MOA', 'The city moat', 0.5, 3], ['WAL', 'The earth walls', 0.5, 3], ['GTE', 'The city gates', 0.5, 3],
    ['FRM', 'Farm villages', 0.5, 3], ['FOR', 'The forest edge', 0.5, 2, 'pm'], ['PLM', 'Palm wine tappers', 0.5, 3],
  ],
  dayTrips: [
    ['UGH', 'Ughoton port', 1, 3], ['RVR', 'The Benin river', 1, 2], ['OLK', 'Olokun shrine', 1, 3], ['ISH', 'Ishan villages', 1, 3],
    ['UDO', 'Udo', 1, 2], ['FRS', 'The rainforest', 1, 2], ['GTN', 'Gwato\'s Portuguese church ruins', 1, 2], ['OKM', 'Okomu forest', 1, 2],
  ],
  transport: [
    ['$CNO', 'A canoe', 0.5, 2], ['$HMK', 'Hammock carriers', 0.5, 3], ['$WLK', 'Forest paths', 0.5, 3],
  ],
};

export const links = [
  ['palace', 'guilds'], ['palace', 'streets'], ['palace', 'chiefs'], ['streets', 'guilds'], ['streets', 'festivals'],
  ['chiefs', 'festivals'], ['streets', 'walls'], ['palace', 'festivals'],
  ['$CNO', 'UGH'], ['$CNO', 'RVR'], ['$CNO', 'GTN'], ['$CNO', 'OLK'], ['$HMK', 'palace'], ['$HMK', 'streets'], ['$HMK', 'ISH'],
  ['$HMK', 'UDO'], ['$HMK', 'UGH'], ['$WLK', 'walls'], ['$WLK', 'FRS'], ['$WLK', 'OKM'], ['$WLK', 'ISH'],
  ['UGH', 'GTN'], ['UGH', 'RVR'], ['FRS', 'OKM'], ['OLK', 'PRS'], ['GTE', 'ISH'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
