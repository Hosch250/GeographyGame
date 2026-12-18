// Fes destination deck (Grand Tour plan). City deck under Morocco. Not balanced yet.
// Day trips leave from Fès station, the CTM bus station or Fès-Saïss Airport (FEZ); grands taxis go to Moulay Idriss and the Middle Atlas.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'FesDeck',
  title: 'Fes',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  fesElBali: [
    ['BLU', 'Bab Boujloud, the Blue Gate', 0.5, 2],
    ['TAL', 'Talaa Kebira', 0.5, 2],
    ['BOU', 'Bou Inania Madrasa', 0.5, 2],
    ['ATT', 'Al-Attarine Madrasa', 0.5, 2],
    ['QAR', 'Al-Qarawiyyin', 0.5, 2],
    ['QLI', 'Al-Qarawiyyin library', 0.5, 2],
    ['MOU', 'Zaouia Moulay Idriss II', 0.5, 2],
    ['NEJ', 'Nejjarine woodwork museum', 0.5, 2],
    ['SEF', 'Seffarine metalworkers\' square', 0.5, 2],
    ['CHO', 'Chouara tannery', 0.5, 2, 'am'],
    ['HEN', 'Henna souk', 0.5, 2],
    ['DYE', 'Dyers\' street', 0.5, 2],
    ['KAI', 'Kissariat silk souk', 0.5, 2],
    ['RIA', 'Riad dinner', 0.5, 2, 'pm'],
    ['ROO', 'Rooftop sunset over the medina', 0.5, 2, 'pm'],
    ['HAM', 'Hammam', 0.5, 2],
    ['COO', 'Cooking class', 0.5, 2],
    ['CAM', 'Camel burger', 0.5, 2],
  ],
  andalusianQuarter: [
    ['AND', 'Andalusian Mosque', 0.5, 2],
    ['SAH', 'Sahrij Madrasa', 0.5, 2],
    ['POT', 'Pottery cooperative', 0.5, 2],
  ],
  fesElJdid: [
    ['ROY', 'Royal Palace gates', 0.5, 2],
    ['MEL', 'Mellah, the Jewish quarter', 0.5, 2],
    ['SYN', 'Ibn Danan Synagogue', 0.5, 2],
    ['CEM', 'Jewish cemetery', 0.5, 2],
    ['BAT', 'Batha Museum', 0.5, 2],
    ['JNA', 'Jnan Sbil garden', 0.5, 2],
  ],
  hills: [
    ['MER', 'Merenid Tombs at sunset', 0.5, 2, 'pm'],
    ['BOR', 'Borj Nord arms museum', 0.5, 2],
    ['BSU', 'Borj Sud', 0.5, 2],
  ],
  villeNouvelle: [
    ['VNV', 'Ville Nouvelle cafés', 0.5, 2],
    ['SAC', 'Sacred Music Festival', 0.5, 2, 'pm'],
    ['SUF', 'Sufi music night', 0.5, 2, 'pm'],
    ['ZEL', 'Zellige workshop', 0.5, 2],
    ['CAL', 'Calligraphy class', 0.5, 2],
  ],
  dayTrips: [
    ['VOL', 'Volubilis', 1, 2],
    ['MLI', 'Moulay Idriss', 1, 2],
    ['MEK', 'Meknes', 1, 2],
    ['BMA', 'Bab Mansour in Meknes', 0.5, 2],
    ['CHE', 'Chefchaouen', 1, 2],
    ['IFR', 'Ifrane', 1, 2],
    ['AZR', 'Azrou cedar forest and Barbary apes', 1, 2],
    ['SER', 'Sefrou', 1, 2],
    ['BHA', 'Bhalil cave houses', 1, 2],
    ['ITB', 'Imouzzer waterfalls', 1, 2],
    ['TAZ', 'Tazekka National Park', 1, 2],
    ['MEZ', 'Merzouga dunes', 1, 2],
    ['SID', 'Sidi Harazem springs', 0.5, 2],
    ['FEZ', 'Fès-Saïss Airport', 0.5, 2],
  ],
  transport: [
    ['$PTX', 'Petit taxi', 0.5, 2],
    ['$DON', 'Donkey cart in the medina', 0.5, 2],
    ['$ONC', 'ONCF train', 0.5, 2],
    ['$CTM', 'CTM bus', 0.5, 2],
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
