// Morocco destination deck. The Al Boraq high-speed line runs Tangier–Rabat–Casablanca; the ONCF line links
// Casablanca to Meknes, Fes and Marrakech. The Sahara at Erg Chebbi is cut to one full day.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MoroccoDeck',
  title: 'Morocco',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.76, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  casablanca: [
    ['CMN', 'Casablanca Mohammed V Airport', 0.5, 3],
    ['HAS', 'Hassan II Mosque', 0.5, 3],
    ['COR', 'Casablanca Corniche', 0.5, 3],
  ],
  rabat: [
    ['KAS', 'Kasbah of the Udayas', 0.5, 3],
    ['HAT', 'Hassan Tower & Mausoleum of Mohammed V', 0.5, 3],
    ['CHL', 'Chellah', 0.5, 3],
  ],
  tangier: [
    ['TNG', 'Tangier medina & Kasbah', 0.5, 3],
    ['HER', 'Caves of Hercules & Cap Spartel', 0.5, 3],
  ],
  asilah: [['ASI', 'Asilah', 0.5, 2]],
  tetouan: [['TET', 'Tétouan medina', 0.5, 3]],
  chefchaouen: [
    ['CHE', 'Chefchaouen blue medina', 1, 3],
    ['SPM', 'Spanish Mosque at sunset', 0.5, 2, 'pm'],
    ['AKC', 'Akchour waterfalls', 1, 3],
  ],
  fes: [
    ['FEZ', 'Fes el-Bali medina', 0.5, 3],
    ['CHO', 'Chouara tannery', 0.5, 2, 'am'],
    ['BOU', 'Bou Inania Madrasa', 0.5, 3],
    ['ATT', 'Al-Attarine Madrasa', 0.5, 3],
  ],
  merenid: [['FMT', 'Merenid Tombs at sunset', 0.5, 2, 'pm']],
  meknes: [
    ['MEK', 'Meknes & Bab Mansour', 0.5, 3],
    ['VOL', 'Volubilis Roman ruins', 0.5, 2],
    ['MOU', 'Moulay Idriss', 0.5, 2],
  ],
  ifrane: [['IFR', 'Ifrane & the Azrou cedar forest', 1, 3]],
  merzouga: [
    ['ERG', 'Erg Chebbi camel trek & desert camp', 1, 3],
    ['KHA', 'Khamlia Gnawa music village', 0.5, 2],
    ['RIS', 'Rissani souk', 0.5, 2, 'am'],
  ],
  gorges: [
    ['TOD', 'Todra Gorge', 1, 3],
    ['DAD', 'Dadès Valley', 1, 3],
    ['TIN', 'Tinghir oasis', 0.5, 2],
  ],
  ouarzazate: [
    ['OUA', 'Ouarzazate film studios', 0.5, 3],
    ['AIT', 'Aït Benhaddou', 0.5, 3],
    ['TEL', 'Telouet Kasbah', 0.5, 2],
  ],
  marrakech: [
    ['RAK', 'Marrakech Menara Airport', 0.5, 3],
    ['JEF', 'Jemaa el-Fnaa night market', 0.5, 2, 'pm'],
    ['KOU', 'Koutoubia Mosque', 0.5, 3],
    ['SOU', 'Souks of the medina', 0.5, 3],
    ['BAH', 'Bahia Palace', 0.5, 3],
    ['SAA', 'Saadian Tombs', 0.5, 3],
  ],
  gueliz: [['MAJ', 'Jardin Majorelle & YSL Museum', 0.5, 3]],
  palmeraie: [
    ['PAL', 'Palmeraie camel ride', 0.5, 2],
    ['BAL', 'Hot-air balloon at sunrise', 0.5, 2, 'am'],
  ],
  agafay: [['AGF', 'Agafay desert dinner', 0.5, 2, 'pm']],
  atlas: [
    ['IML', 'Imlil & the Toubkal foothills', 1, 3],
    ['OUR', 'Ourika Valley', 1, 3],
  ],
  hoceima: [['ALH', 'Al Hoceima & the Rif coast', 1, 3]],
  elJadida: [['ELJ', 'El Jadida Portuguese cistern', 1, 2]],
  zagora: [['ZAG', 'Zagora & the Draa Valley', 1, 2]],
  skoura: [['SKO', 'Skoura palm grove & Kasbah Amridil', 1, 2]],
  legzira: [['LEG', 'Legzira arches & Sidi Ifni', 1, 2]],
  tafraoute: [['TAF', 'Tafraoute & the painted rocks', 1, 2]],
  ouzoud: [['OZD', 'Ouzoud Falls', 1, 2]],
  essaouira: [
    ['ESS', 'Essaouira medina & port', 1, 3],
    ['KIT', 'Sidi Kaouki kitesurfing', 0.5, 2],
  ],
  taghazout: [['TAG', 'Taghazout surf', 0.5, 3]],
  agadir: [
    ['AGD', 'Agadir beach & Kasbah', 0.5, 3],
    ['PAR', 'Paradise Valley', 0.5, 3],
  ],
  transport: [
    ['$AB', 'Al Boraq high-speed train', 0.5, 3],
    ['$TR', 'ONCF train (Casablanca–Fes–Marrakech)', 0.5, 3],
  ],
};

export const links = [
  // the Atlantic cities and the north
  ['$AB', 'casablanca'], ['$AB', 'rabat'], ['$AB', 'tangier'],
  ['CMN', 'RAK'], ['CMN', 'TNG'], ['CMN', 'AGD'],
  ['TNG', 'ASI'], ['HER', 'ASI'], ['TNG', 'TET'], ['TET', 'CHE'], ['CHE', 'FEZ'],
  // Fes, Meknes and the Middle Atlas
  ['FMT', 'FEZ'], ['FMT', 'BOU'], ['FEZ', 'MEK'], ['BOU', 'MEK'], ['IFR', 'FEZ'], ['IFR', 'ERG'],
  ['$TR', 'casablanca'], ['$TR', 'HAT'], ['$TR', 'MEK'], ['$TR', 'FEZ'], ['$TR', 'MAJ'],
  // the desert and the kasbahs
  ['TOD', 'ERG'], ['DAD', 'OUA'], ['AIT', 'KOU'], ['TEL', 'AGF'],
  // Marrakech
  ['MAJ', 'KOU'], ['MAJ', 'RAK'], ['palmeraie', 'MAJ'], ['BAL', 'AGF'], ['atlas', 'SOU'], ['OZD', 'PAL'],
  // the coast and further day trips
  ['ESS', 'KOU'], ['ESS', 'TAG'], ['TAG', 'agadir'], ['OZD', 'KOU'], ['KHA', 'TOD'],
  ['ALH', 'CHE'], ['ALH', 'AKC'], ['ALH', 'TET'], ['ELJ', 'HAS'], ['ELJ', 'ESS'], ['ZAG', 'OUA'], ['ZAG', 'ERG'],
  ['SKO', 'OUA'], ['SKO', 'DAD'], ['LEG', 'AGD'], ['LEG', 'TAF'], ['TAF', 'PAR'],
  // tours from Marrakech and Meknes
  ['IML', 'SAA'], ['OUR', 'SAA'], ['IFR', 'MEK'], ['AKC', 'TET'], ['ALH', 'SPM'], ['KIT', 'TAG'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
