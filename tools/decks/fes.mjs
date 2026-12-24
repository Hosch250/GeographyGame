// Fes destination deck (Grand Tour plan). City deck under Morocco. Not balanced yet.
// Day trips leave from Fès station, the CTM bus station or Fès-Saïss Airport (FEZ); grands taxis go to Moulay Idriss and the Middle Atlas.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'FesDeck',
  title: 'Fes',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.4 (mean 1.14, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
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
    ['CHR', 'Cherratine madrasa', 0.5, 2],
    ['BGU', 'Bab Guissa', 0.5, 2],
    ['CLK', 'Café Clock', 0.5, 2],
    ['BIS', 'Bissara breakfast', 0.5, 2],
    ['PAS', 'Pastilla', 0.5, 2],
  ],
  andalusianQuarter: [
    ['AND', 'Andalusian Mosque', 0.5, 2],
    ['SAH', 'Sahrij Madrasa', 0.5, 1],
    ['POT', 'Pottery cooperative', 0.5, 2],
    ['BFT', 'Bab Ftouh cemetery', 0.5, 1],
    ['RCF', 'Er-Rcif square', 0.5, 2],
  ],
  fesElJdid: [
    ['ROY', 'Royal Palace gates', 0.5, 2],
    ['MEL', 'Mellah, the Jewish quarter', 0.5, 2],
    ['SYN', 'Ibn Danan Synagogue', 0.5, 2],
    ['CEM', 'Jewish cemetery', 0.5, 2],
    ['BAT', 'Batha Museum', 0.5, 2],
    ['JNA', 'Jnan Sbil garden', 0.5, 2],
    ['MEC', 'Old Mechouar', 0.5, 2],
  ],
  hills: [
    ['MER', 'Merenid Tombs at sunset', 0.5, 1, 'pm'],
    ['BOR', 'Borj Nord arms museum', 0.5, 1],
    ['BSU', 'Borj Sud', 0.5, 1],
    ['ZAL', 'Jbel Zalagh hike', 0.5, 1],
  ],
  villeNouvelle: [
    ['VNV', 'Ville Nouvelle cafés', 0.5, 2],
    ['SAC', 'Sacred Music Festival', 0.5, 2, 'pm'],
    ['SUF', 'Sufi music night', 0.5, 1, 'pm'],
    ['ZEL', 'Zellige workshop', 0.5, 2],
    ['CAL', 'Calligraphy class', 0.5, 2],
    ['CMV', 'Central market', 0.5, 2],
    ['SCC', 'Sacré-Cœur church', 0.5, 2],
    ['HAS', 'Avenue Hassan II fountains', 0.5, 2],
    ['FST', 'Fès railway station', 0.5, 2],
    ['CTS', 'CTM bus station', 0.5, 2],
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
    ['MEZ', 'Merzouga dunes', 1, 1],
    ['SID', 'Sidi Harazem springs', 0.5, 1],
    ['FEZ', 'Fès-Saïss Airport', 0.5, 1],
  ],
  chefchaouen: [
    ['OEH', 'Outa el Hammam square', 0.5, 1],
    ['RAM', 'Ras el Ma spring', 0.5, 1],
  ],
  middleAtlas: [
    ['LIO', 'Ifrane\'s stone lion', 0.5, 2],
    ['DAO', 'Dayet Aoua lake', 0.5, 1],
  ],
  sefrou: [
    ['SMH', 'Sefrou mellah', 0.5, 1],
  ],
  taza: [
    ['TZO', 'Taza old medina', 0.5, 1],
    ['FRI', 'Friouato cave', 0.5, 1],
  ],
  sahara: [
    ['RIS', 'Rissani market', 0.5, 1],
    ['KHL', 'Khamlia Gnawa village', 0.5, 1],
  ],
  meknes: [
    ['LHD', 'Lahdim square, Meknes', 0.5, 1],
  ],
  volubilis: [
    ['MLT', 'Moulay Idriss terrace', 0.5, 1],
  ],
  transport: [
    ['$DON', 'Donkey cart in the medina', 0.5, 1],
    ['$ONC', 'Train to Meknes', 0.5, 1],
    ['$CTM', 'Bus to Chefchaouen', 0.5, 1],
    ['$IFB', 'Bus to Ifrane and Azrou', 0.5, 2],
    ['$SFB', 'Grand taxi to Sefrou', 0.5, 1],
    ['$TZB', 'Train to Taza', 0.5, 1],
    ['$MZB', 'Bus to Merzouga', 0.5, 1],
    ['$VOT', 'Grand taxi to Volubilis', 0.5, 1],
    ['$PTX', 'Petit taxi', 0.5, 2],
    ['$SID', 'Bus to Sidi Harazem', 0.5, 1],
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
  ['$DON', 'BLU'], ['$DON', 'CHO'], ['$DON', 'SEF'], ['$DON', 'AND'], ['$DON', 'TAL'], 
  // retune: transport lines and new links
  // retune: transport lines and new links
  ['OEH', 'CHE'], ['LIO', 'IFR'], ['LIO', 'AZR'], ['LIO', 'ITB'], ['SMH', 'SER'], ['SMH', 'BHA'], ['TZO', 'TAZ'],
  ['RIS', 'MEZ'], ['$ONC', 'FST'], ['$ONC', 'BMA'], ['$ONC', 'MEK'], ['$CTM', 'CTS'], ['$CTM', 'OEH'], ['$CTM', 'CHE'],
  ['$IFB', 'CTS'], ['$IFB', 'LIO'], ['$IFB', 'IFR'], ['$IFB', 'AZR'], ['$IFB', 'ITB'], ['$SFB', 'RCF'], ['$SFB', 'SMH'],
  ['$SFB', 'SER'], ['$SFB', 'BHA'], ['$TZB', 'FST'], ['$TZB', 'TZO'], ['$TZB', 'TAZ'], ['$MZB', 'CTS'], ['$MZB', 'LIO'],
  ['$MZB', 'RIS'], ['$MZB', 'MEZ'], ['$VOT', 'BMA'], ['$VOT', 'MLI'], ['$VOT', 'VOL'], ['$PTX', 'BLU'], ['$PTX', 'BGU'],
  ['$PTX', 'RCF'], ['$PTX', 'ROY'], ['$PTX', 'VNV'], ['$PTX', 'FST'], ['$PTX', 'FEZ'], ['$SID', 'RCF'], ['$SID', 'SID'],
  // retune: transport lines and new links
  ['LHD', 'MEK'], ['LHD', 'VOL'], ['LHD', 'MLI'], ['RAM', 'CHE'], ['KHL', 'MEZ'], ['FRI', 'TAZ'], ['DAO', 'ITB'],
  ['DAO', 'IFR'], ['MLT', 'MLI'], ['MLT', 'VOL'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['MEZ', 'VOL'], ['MEZ', 'MLI'], ['MEZ', 'MEK'], ['MEZ', 'BMA'], ['MEZ', 'CHE'], ['MEZ', 'IFR'], ['MEZ', 'AZR'], ['MEZ', 'SER'],
  ['MEZ', 'BHA'], ['MEZ', 'ITB'], ['MEZ', 'TAZ'], ['MEZ', 'SID'], ['CHE', 'IFR'], ['CHE', 'AZR'], ['CHE', 'SER'], ['CHE', 'BHA'],
  ['CHE', 'ITB'], ['CHE', 'TAZ'], ['CHE', 'MEK'], ['CHE', 'BMA'], ['SID', 'VOL'], ['SID', 'MLI'], ['SID', 'MEK'], ['SID', 'CHE'],
  ['SID', 'IFR'], ['SID', 'AZR'], ['SID', 'SER'], ['SID', 'BHA'], ['SID', 'ITB'], ['SID', 'TAZ'], ['FEZ', 'VOL'], ['FEZ', 'MLI'],
  ['FEZ', 'MEK'], ['FEZ', 'CHE'], ['FEZ', 'IFR'], ['FEZ', 'AZR'], ['FEZ', 'SER'], ['FEZ', 'BHA'], ['FEZ', 'ITB'], ['FEZ', 'TAZ'],
  ['FEZ', 'MEZ'], ['BMA', 'IFR'], ['BMA', 'AZR'], ['BMA', 'SER'], ['BMA', 'BHA'], ['BMA', 'ITB'], ['BMA', 'TAZ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
