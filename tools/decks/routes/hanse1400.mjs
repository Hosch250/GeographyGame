// The Hanseatic League (1400) journey deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// journey under Europe of 1453.
// A Hanse merchant's round of the four great kontors' world around 1400: Bruges, Lübeck at the league's heart, Visby
// on Gotland, and the Peterhof in Novgorod, carrying cloth east and furs and wax west.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'HanseaticLeagueDeck',
  title: 'The Hanseatic League',
  kind: 'journey',
  countries: ['BEL', 'DEU', 'SWE', 'RUS'],
  tileSet: 'HanseaticLeague',
  era: 'then',
  year: 1400,
  summary: 'not balanced yet',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Bruges', days: 2, full: [], places: [
      p('KNT', 'The Hanse kontor'), p('BRS', 'The Bourse inn'), p('CLH', 'The cloth hall'),
      p('BLF', 'The belfry'), p('CRN', 'The great crane'), p('ITL', 'Italian bankers'),
      p('TAV', 'A Flemish tavern', 'pm'), p('BEG', 'The beguinage'), g('DAM', 'Damme'), g('SLS', 'Sluis'),
    ],
  },
  {
    name: 'Lübeck', days: 2, full: [], places: [
      p('HLT', 'The Holsten gate'), p('RTH', 'The town hall'), p('MAR', 'St Mary\'s'),
      p('DIE', 'The Hansetag'), p('SLT', 'The salt warehouses'), p('HSP', 'The Holy Spirit hospital'),
      p('SCH', 'The Schiffergesellschaft', 'pm'), p('CGH', 'A cog on the slip'), g('TRV', 'The Trave quay'), g('HMB', 'The road to Hamburg'),
    ],
  },
  {
    name: 'Visby', days: 2, full: [], places: [
      p('WLL', 'The ring wall'), p('KRT', 'The Kruttornet'), p('STM', 'St Mary\'s of the Germans'),
      p('WRH', 'Stone warehouses'), p('GTL', 'Gotland farmers\' market'), p('LAW', 'The Visby sea law'),
      p('VTL', 'The Victual Brothers', 'pm'), p('RUN', 'Church ruins'), g('HAV', 'The harbour'), g('ALM', 'Almedalen'),
    ],
  },
  {
    name: 'Novgorod', days: 2, full: [], places: [
      p('PTH', 'The Peterhof'), p('STP', 'St Peter\'s church storehouse'), p('KRM', 'The Kremlin'),
      p('SOF', 'St Sophia'), p('VCH', 'The veche bell'), p('FUR', 'Fur and wax market'),
      p('BRB', 'Birch-bark letters'), p('YRS', 'Yaroslav\'s court'), g('VLK', 'The Volkhov wharf'), g('NVA', 'The Neva mouth'),
    ],
  },
];

export const travel = [
  ['$ZND', 'Round Skagen', 'SLS', 'TRV', 2],
  ['$OVR', 'Overland by Hamburg', 'DAM', 'HMB', 2],
  ['$COG', 'A cog to Gotland', 'TRV', 'HAV', 2],
  ['$BAL', 'Along the Baltic coast', 'HMB', 'ALM', 2],
  ['$GLF', 'Up the Gulf of Finland', 'HAV', 'NVA', 2],
  ['$LDG', 'Up the Volkhov by Ladoga', 'ALM', 'VLK', 2],
];

export const weather = [
  ['~STM', 'North Sea storm', 3],
  ['~PIR', 'Pirates in the Baltic', 9],
];

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
