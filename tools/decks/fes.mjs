// Fes destination deck (Grand Tour plan). City deck under Morocco. Not balanced yet.
// Day trips leave from Fès station, the CTM bus station or Fès-Saïss Airport (FEZ); grands taxis go to Moulay Idriss and the Middle Atlas.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'FesDeck',
  title: 'Fes',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 4.8 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  fesElBali: [
    ['BLU', 'Bab Boujloud, the Blue Gate', 0.5, 3],
    ['TAL', 'Talaa Kebira', 0.5, 3],
    ['BOU', 'Bou Inania Madrasa', 0.5, 3],
    ['ATT', 'Al-Attarine Madrasa', 0.5, 3],
    ['QAR', 'Al-Qarawiyyin', 0.5, 3],
    ['QLI', 'Al-Qarawiyyin library', 0.5, 3],
    ['MOU', 'Zaouia Moulay Idriss II', 0.5, 3],
    ['NEJ', 'Nejjarine woodwork museum', 0.5, 3],
    ['SEF', 'Seffarine metalworkers\' square', 0.5, 3],
    ['CHO', 'Chouara tannery', 0.5, 3, 'am'],
    ['HEN', 'Henna souk', 0.5, 3],
    ['DYE', 'Dyers\' street', 0.5, 3],
    ['KAI', 'Kissariat silk souk', 0.5, 3],
    ['RIA', 'Riad dinner', 0.5, 3, 'pm'],
    ['ROO', 'Rooftop sunset over the medina', 0.5, 3, 'pm'],
    ['HAM', 'Hammam', 0.5, 3],
    ['COO', 'Cooking class', 0.5, 3],
    ['CAM', 'Camel burger', 0.5, 3],
  ],
  andalusianQuarter: [
    ['AND', 'Andalusian Mosque', 0.5, 3],
    ['SAH', 'Sahrij Madrasa', 0.5, 2],
    ['POT', 'Pottery cooperative', 0.5, 3],
  ],
  fesElJdid: [
    ['ROY', 'Royal Palace gates', 0.5, 3],
    ['MEL', 'Mellah, the Jewish quarter', 0.5, 3],
    ['SYN', 'Ibn Danan Synagogue', 0.5, 3],
    ['CEM', 'Jewish cemetery', 0.5, 3],
    ['BAT', 'Batha Museum', 0.5, 3],
    ['JNA', 'Jnan Sbil garden', 0.5, 3],
  ],
  hills: [
    ['MER', 'Merenid Tombs at sunset', 0.5, 2, 'pm'],
    ['BOR', 'Borj Nord arms museum', 0.5, 3],
    ['BSU', 'Borj Sud', 0.5, 3],
  ],
  villeNouvelle: [
    ['VNV', 'Ville Nouvelle cafés', 0.5, 3],
    ['SAC', 'Sacred Music Festival', 0.5, 3, 'pm'],
    ['SUF', 'Sufi music night', 0.5, 3, 'pm'],
    ['ZEL', 'Zellige workshop', 0.5, 3],
    ['CAL', 'Calligraphy class', 0.5, 3],
  ],
  dayTrips: [
    ['VOL', 'Volubilis', 1, 3],
    ['MLI', 'Moulay Idriss', 1, 3],
    ['MEK', 'Meknes', 1, 3],
    ['BMA', 'Bab Mansour in Meknes', 0.5, 3],
    ['CHE', 'Chefchaouen', 1, 3],
    ['IFR', 'Ifrane', 1, 3],
    ['AZR', 'Azrou cedar forest and Barbary apes', 1, 3],
    ['SER', 'Sefrou', 1, 3],
    ['BHA', 'Bhalil cave houses', 1, 3],
    ['ITB', 'Imouzzer waterfalls', 1, 3],
    ['TAZ', 'Tazekka National Park', 1, 3],
    ['MEZ', 'Merzouga dunes', 1, 3],
    ['SID', 'Sidi Harazem springs', 0.5, 3],
    ['FEZ', 'Fès-Saïss Airport', 0.5, 3],
  ],
  transport: [
    ['$PTX', 'Petit taxi', 0.5, 3],
    ['$DON', 'Donkey cart in the medina', 0.5, 3],
    ['$ONC', 'ONCF train', 0.5, 3],
    ['$CTM', 'CTM bus', 0.5, 3],
  ],
};

export const links = [
  // Fes el-Bali
  ['BLU', 'TAL'], ['TAL', 'BOU'], ['TAL', 'ATT'], ['ATT', 'QAR'], ['QAR', 'QLI'], ['QAR', 'MOU'], ['MOU', 'NEJ'],
  ['NEJ', 'SEF'], ['SEF', 'CHO'], ['CHO', 'DYE'], ['HEN', 'ATT'], ['KAI', 'MOU'], ['RIA', 'BLU'], ['ROO', 'CHO'],
  ['HAM', 'BLU'], ['COO', 'RIA'], ['CAM', 'TAL'],
  // the Andalusian Quarter and Fes el-Jdid
  ['AND', 'SAH'], ['SAH', 'POT'], ['SEF', 'AND'], ['ROY', 'MEL'], ['MEL', 'SYN'], ['MEL', 'CEM'], ['BAT', 'BLU'],
  ['BAT', 'JNA'], ['JNA', 'ROY'],
  // the hills and the Ville Nouvelle
  ['MER', 'BOR'], ['BOR', 'BLU'], ['BSU', 'POT'], ['BSU', 'MEL'], ['VNV', 'ROY'], ['SAC', 'BAT'], ['SUF', 'BAT'],
  ['ZEL', 'POT'], ['CAL', 'QAR'],
  // day trips
  ['FEZ', 'VNV'], ['VOL', 'MLI'], ['MLI', 'MEK'], ['MEK', 'BMA'], ['MEK', 'VNV'], ['CHE', 'VNV'], ['IFR', 'AZR'],
  ['SER', 'BHA'], ['SER', 'VNV'], ['ITB', 'IFR'], ['TAZ', 'SER'], ['MEZ', 'AZR'], ['SID', 'FEZ'],
  // transport
  ['$PTX', 'BLU'], ['$PTX', 'VNV'], ['$PTX', 'ROY'], ['$PTX', 'BSU'], ['$PTX', 'FEZ'], ['$PTX', 'BAT'],
  ['$DON', 'BLU'], ['$DON', 'CHO'], ['$DON', 'SEF'], ['$DON', 'AND'], ['$DON', 'TAL'], ['$ONC', 'VNV'],
  ['$ONC', 'MEK'], ['$ONC', 'FEZ'], ['$CTM', 'VNV'], ['$CTM', 'CHE'], ['$CTM', 'MEZ'], ['$CTM', 'IFR'],
  ['$CTM', 'MEK'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
