// Morocco destination deck. The Al Boraq high-speed line runs Tangier–Rabat–Casablanca; the ONCF line links
// Casablanca to Meknes, Fes and Marrakech. The Sahara at Erg Chebbi is cut to one full day.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MoroccoDeck',
  title: 'Morocco',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.82, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  casablanca: [
    ['CMN', 'Casablanca Mohammed V Airport', 0.5, 1],
    ['HAS', 'Hassan II Mosque', 0.5, 1],
    ['COR', 'Casablanca Corniche', 0.5, 1],
    ['HAB', 'Habous quarter', 0.5, 1],
    ['RIC', 'Rick\'s Café', 0.5, 1],
    ['CMA', 'Central Market', 0.5, 1],
    ['ART', 'Art deco downtown walk', 0.5, 1],
  ],
  rabat: [
    ['KAS', 'Kasbah of the Udayas', 0.5, 1],
    ['HAT', 'Hassan Tower & Mausoleum of Mohammed V', 0.5, 1],
    ['CHL', 'Chellah', 0.5, 1],
    ['SAL', 'Salé medina', 0.5, 1],
    ['MOH', 'Mohammed VI Museum of Modern Art', 0.5, 1],
    ['RMD', 'Rabat medina', 0.5, 1],
  ],
  tangier: [
    ['TNG', 'Tangier medina & Kasbah', 0.5, 1],
    ['HER', 'Caves of Hercules & Cap Spartel', 0.5, 1],
    ['GSC', 'Grand Socco and Café Hafa', 0.5, 1],
    ['AMR', 'American Legation', 0.5, 1],
    ['PHO', 'Café Hafa', 0.5, 1],
  ],
  asilah: [['ASI', 'Asilah', 0.5, 1]],
  tetouan: [['TET', 'Tétouan medina', 0.5, 1]],
  chefchaouen: [
    ['CHE', 'Chefchaouen blue medina', 1, 1],
    ['SPM', 'Spanish Mosque at sunset', 0.5, 1, 'pm'],
    ['AKC', 'Akchour waterfalls', 1, 1],
    ['REM', 'Ras el Maa spring', 0.5, 1],
    ['KCH', 'Chefchaouen Kasbah', 0.5, 1],
  ],
  fes: [
    ['FEZ', 'Fes el-Bali medina', 0.5, 2],
    ['CHO', 'Chouara tannery', 0.5, 1, 'am'],
    ['BOU', 'Bou Inania Madrasa', 0.5, 1],
    ['ATT', 'Al-Attarine Madrasa', 0.5, 1],
    ['MEL', 'Fes Mellah', 0.5, 1],
    ['AIN', 'Ain Nokbi potteries', 0.5, 1],
    ['BJD', 'Bab Bou Jeloud', 0.5, 1],
    ['JNN', 'Jnan Sbil gardens', 0.5, 1],
    ['ROY', 'Royal Palace gates', 0.5, 1],
  ],
  merenid: [['FMT', 'Merenid Tombs at sunset', 0.5, 1, 'pm']],
  meknes: [
    ['MEK', 'Meknes & Bab Mansour', 0.5, 1],
    ['VOL', 'Volubilis Roman ruins', 0.5, 1],
    ['MOU', 'Moulay Idriss', 0.5, 1],
    ['HSG', 'Heri es-Souani granaries', 0.5, 1],
    ['PLH', 'Place el-Hedim', 0.5, 1],
  ],
  ifrane: [['IFR', 'Ifrane & the Azrou cedar forest', 1, 1]],
  merzouga: [
    ['ERG', 'Erg Chebbi camel trek & desert camp', 1, 1],
    ['KHA', 'Khamlia Gnawa music village', 0.5, 1],
    ['RIS', 'Rissani souk', 0.5, 1, 'am'],
    ['NOM', 'Nomad family visit, Erg Chebbi', 0.5, 1],
    ['DAY', 'Dayet Srij lake', 0.5, 1],
  ],
  gorges: [
    ['TOD', 'Todra Gorge', 1, 1],
    ['DAD', 'Dadès Valley', 1, 1],
    ['TIN', 'Tinghir oasis', 0.5, 1],
    ['KMG', 'Kelaat M\'Gouna rose valley', 0.5, 1],
    ['MFG', 'Monkey Fingers, Dadès', 0.5, 1],
  ],
  ouarzazate: [
    ['OUA', 'Ouarzazate film studios', 0.5, 1],
    ['AIT', 'Aït Benhaddou', 0.5, 1],
    ['TEL', 'Telouet Kasbah', 0.5, 1],
    ['TAO', 'Taourirt Kasbah', 0.5, 1],
    ['OAS', 'Fint oasis', 0.5, 1],
  ],
  marrakech: [
    ['RAK', 'Marrakech Menara Airport', 0.5, 2],
    ['JEF', 'Jemaa el-Fnaa night market', 0.5, 1, 'pm'],
    ['KOU', 'Koutoubia Mosque', 0.5, 2],
    ['SOU', 'Souks of the medina', 0.5, 2],
    ['BAH', 'Bahia Palace', 0.5, 2],
    ['SAA', 'Saadian Tombs', 0.5, 2],
    ['JSE', 'Le Jardin Secret', 0.5, 2],
    ['BYM', 'Ben Youssef Madrasa', 0.5, 2],
    ['MLH', 'Marrakech Mellah', 0.5, 2],
    ['MOC', 'Maison de la Photographie', 0.5, 2],
    ['HAM', 'Hammam scrub', 0.5, 2],
    ['COO', 'Tagine cooking class', 0.5, 2],
    ['ELB', 'El Badi Palace', 0.5, 2],
  ],
  gueliz: [
    ['MAJ', 'Jardin Majorelle & YSL Museum', 0.5, 1],
    ['MEN', 'Menara gardens', 0.5, 1],
    ['CYB', 'Cyber Park', 0.5, 1],
  ],
  palmeraie: [
    ['PAL', 'Palmeraie camel ride', 0.5, 1],
    ['BAL', 'Hot-air balloon at sunrise', 0.5, 1, 'am'],
  ],
  agafay: [['AGF', 'Agafay desert dinner', 0.5, 2, 'pm']],
  atlas: [
    ['IML', 'Imlil & the Toubkal foothills', 1, 1],
    ['OUR', 'Ourika Valley', 1, 1],
    ['TBK', 'Toubkal summit', 1, 1],
    ['SET', 'Setti Fatma waterfalls', 0.5, 1],
    ['ASN', 'Asni Saturday market', 0.5, 1],
  ],
  hoceima: [['ALH', 'Al Hoceima & the Rif coast', 1, 1]],
  elJadida: [['ELJ', 'El Jadida Portuguese cistern', 1, 1]],
  zagora: [['ZAG', 'Zagora & the Draa Valley', 1, 1]],
  skoura: [['SKO', 'Skoura palm grove & Kasbah Amridil', 1, 1]],
  legzira: [['LEG', 'Legzira arches & Sidi Ifni', 1, 1]],
  tafraoute: [['TAF', 'Tafraoute & the painted rocks', 1, 1]],
  ouzoud: [['OZD', 'Ouzoud Falls', 1, 1]],
  essaouira: [
    ['ESS', 'Essaouira medina & port', 1, 1],
    ['KIT', 'Sidi Kaouki kitesurfing', 0.5, 1],
    ['GNA', 'Gnaoua festival', 0.5, 1],
    ['SKA', 'Skala de la Ville', 0.5, 1],
    ['FPO', 'Fish grill at the port', 0.5, 1],
    ['ARG', 'Argan cooperative', 0.5, 1],
  ],
  taghazout: [
    ['TAG', 'Taghazout surf', 0.5, 1],
    ['IMS', 'Imsouane', 0.5, 1],
  ],
  agadir: [
    ['AGD', 'Agadir beach & Kasbah', 0.5, 1],
    ['PAR', 'Paradise Valley', 0.5, 1],
    ['SMN', 'Souss-Massa National Park', 0.5, 1],
    ['CRO', 'Crocoparc', 0.5, 1],
    ['AGS', 'Souk El Had', 0.5, 1],
  ],
  transport: [
    ['$AB', 'Al Boraq high-speed train', 0.5, 2],
    ['$TR', 'ONCF train (Casablanca–Fes–Marrakech)', 0.5, 2],
    ['$CTT', 'CTM over the Tizi n\'Tichka', 0.5, 2],
    ['$SUE', 'Supratours to Essaouira', 0.5, 2],
    ['$GTF', 'Grand taxi Fes–Chefchaouen', 0.5, 2],
    ['$CNB', 'CTM night bus Fes–Merzouga', 0.5, 2],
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
  // retune: transport lines and new links
  ['$CTT', 'marrakech'], ['$CTT', 'ouarzazate'], ['$CTT', 'gorges'], ['$SUE', 'marrakech'], ['$SUE', 'essaouira'], ['$GTF', 'fes'], ['$GTF', 'chefchaouen'],
  ['$CNB', 'fes'], ['$CNB', 'merzouga'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
