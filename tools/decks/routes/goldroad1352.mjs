// The Trans-Saharan gold road (1352) journey deck: a history deck in the Grand Tour's past
// (design/historical-geography.md). A journey under the Mali Empire.
// Ibn Battuta's last journey: from Sijilmasa across the Sahara by the salt mines of Taghaza to Walata, on to the
// capital of Mali, and home by Timbuktu, Gao and Takedda in 1353–54.
// Source: Ibn Battuta, the Rihla, the only eyewitness account of Mali's court.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'TransSaharanGoldRoadDeck',
  title: 'The Trans-Saharan gold road',
  kind: 'journey',
  countries: ['MAR', 'MRT', 'MLI'],
  tileSet: 'TransSaharanGoldRoad',
  era: 'then',
  year: 1352,
  summary: 'not balanced yet',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Sijilmasa', days: 2, full: [], places: [
      p('DTS', 'The finest dates'), p('MNT', 'The gold mint'), p('WLL', 'The town walls'),
      p('ZIZ', 'The Ziz oasis'), p('CML', 'Buying camels'), p('CRV', 'Joining the caravan'),
      p('MRK', 'The market'), p('KSR', 'The ksour'), g('SGT', 'The south gate'), g('OAS', 'The oasis edge'),
    ],
  },
  {
    name: 'Walata', days: 2, full: [], places: [
      p('FRB', 'The farba\'s welcome'), p('MLK', 'Millet in a gourd'), p('WMN', 'The women of Walata'),
      p('MSF', 'The Massufa'), p('SLT', 'Salt for gold'), p('PNT', 'Painted walls'),
      p('MSQ', 'The mosque'), p('HEA', 'Waiting out the heat'), g('CMP', 'The caravan camp'), g('SRD', 'The south road'),
    ],
  },
  {
    name: 'Mali', days: 2, full: [], places: [
      p('MNS', 'Mansa Sulayman'), p('AUD', 'The audience pavilion'), p('DUS', 'Dust on the head'),
      p('FST', 'The festival of the Breaking of the Fast', 'pm'), p('GRT', 'The griot Dugha'), p('GFT', 'A disappointing gift'),
      p('JUS', 'Safety on the roads'), p('QRN', 'Children chained to learn the Quran'), g('RVR', 'The Niger crossing'), g('EST', 'The east road'),
    ],
  },
  {
    name: 'Timbuktu', days: 2, full: [], places: [
      p('DJG', 'The Djinguereber mosque'), p('SNK', 'The Sankore quarter'), p('SAH', 'Abu Ishaq al-Sahili\'s tomb'),
      p('BKS', 'Scholars and books'), p('TGS', 'Salt slabs from Taghaza'), p('KBR', 'Kabara port'),
      p('MSM', 'Massufa merchants'), p('HIP', 'Hippos in the river'), g('NGR', 'The Niger quay'), g('GAO', 'The Gao road'),
    ],
  },
];

export const travel = [
  ['$TGZ', 'By the salt mines of Taghaza', 'SGT', 'CMP', 2],
  ['$TSR', 'Across the waterless Tasarahla', 'OAS', 'CMP', 2],
  ['$SAV', 'Through the savanna', 'SRD', 'RVR', 2],
  ['$BAO', 'Past the baobabs', 'CMP', 'EST', 2],
  ['$CNO', 'By canoe down the Niger', 'RVR', 'NGR', 2],
  ['$OVL', 'Overland by the Niger bend', 'EST', 'GAO', 2],
];

export const weather = [
  ['~SAN', 'Sandstorm', 3],
  ['~RAN', 'The rains', 9],
];

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
