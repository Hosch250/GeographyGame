// Fes destination deck (Grand Tour plan). City deck under Morocco. Not balanced yet.
// Day trips leave from Fès station, the CTM bus station or Fès-Saïss Airport (FEZ); grands taxis go to Moulay Idriss and the Middle Atlas.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'FesDeck',
  title: 'Fes',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 15.3 (mean 7.64, 45.8% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  fesElBali: [
    ['BLU', 'Bab Boujloud, the Blue Gate', 0.5, 4],
    ['TAL', 'Talaa Kebira', 0.5, 4],
    ['BOU', 'Bou Inania Madrasa', 0.5, 4],
    ['ATT', 'Al-Attarine Madrasa', 0.5, 4],
    ['QAR', 'Al-Qarawiyyin', 0.5, 4],
    ['QLI', 'Al-Qarawiyyin library', 0.5, 4],
    ['MOU', 'Zaouia Moulay Idriss II', 0.5, 4],
    ['NEJ', 'Nejjarine woodwork museum', 0.5, 4],
    ['SEF', 'Seffarine metalworkers\' square', 0.5, 4],
    ['CHO', 'Chouara tannery', 0.5, 4, 'am'],
    ['HEN', 'Henna souk', 0.5, 4],
    ['DYE', 'Dyers\' street', 0.5, 4],
    ['KAI', 'Kissariat silk souk', 0.5, 4],
    ['RIA', 'Riad dinner', 0.5, 4, 'pm'],
    ['ROO', 'Rooftop sunset over the medina', 0.5, 4, 'pm'],
    ['HAM', 'Hammam', 0.5, 4],
    ['COO', 'Cooking class', 0.5, 4],
    ['CAM', 'Camel burger', 0.5, 4],
  ],
  andalusianQuarter: [
    ['AND', 'Andalusian Mosque', 0.5, 4],
    ['SAH', 'Sahrij Madrasa', 0.5, 3],
    ['POT', 'Pottery cooperative', 0.5, 4],
  ],
  fesElJdid: [
    ['ROY', 'Royal Palace gates', 0.5, 4],
    ['MEL', 'Mellah, the Jewish quarter', 0.5, 4],
    ['SYN', 'Ibn Danan Synagogue', 0.5, 4],
    ['CEM', 'Jewish cemetery', 0.5, 4],
    ['BAT', 'Batha Museum', 0.5, 4],
    ['JNA', 'Jnan Sbil garden', 0.5, 4],
  ],
  hills: [
    ['MER', 'Merenid Tombs at sunset', 0.5, 3, 'pm'],
    ['BOR', 'Borj Nord arms museum', 0.5, 4],
    ['BSU', 'Borj Sud', 0.5, 4],
  ],
  villeNouvelle: [
    ['VNV', 'Ville Nouvelle cafés', 0.5, 4],
    ['SAC', 'Sacred Music Festival', 0.5, 4, 'pm'],
    ['SUF', 'Sufi music night', 0.5, 4, 'pm'],
    ['ZEL', 'Zellige workshop', 0.5, 4],
    ['CAL', 'Calligraphy class', 0.5, 4],
  ],
  dayTrips: [
    ['VOL', 'Volubilis', 1, 4],
    ['MLI', 'Moulay Idriss', 1, 4],
    ['MEK', 'Meknes', 1, 4],
    ['BMA', 'Bab Mansour in Meknes', 0.5, 4],
    ['CHE', 'Chefchaouen', 1, 4],
    ['IFR', 'Ifrane', 1, 4],
    ['AZR', 'Azrou cedar forest and Barbary apes', 1, 4],
    ['SER', 'Sefrou', 1, 4],
    ['BHA', 'Bhalil cave houses', 1, 4],
    ['ITB', 'Imouzzer waterfalls', 1, 4],
    ['TAZ', 'Tazekka National Park', 1, 4],
    ['MEZ', 'Merzouga dunes', 1, 4],
    ['SID', 'Sidi Harazem springs', 0.5, 4],
    ['FEZ', 'Fès-Saïss Airport', 0.5, 4],
  ],
  transport: [
    ['$PTX', 'Petit taxi', 0.5, 4],
    ['$DON', 'Donkey cart in the medina', 0.5, 4],
    ['$ONC', 'ONCF train', 0.5, 4],
    ['$CTM', 'CTM bus', 0.5, 4],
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
