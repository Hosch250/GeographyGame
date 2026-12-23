// The Roman Empire (AD 117) empire deck: a history deck in the Grand Tour's past (design/historical-geography.md,
// design/historical-geography-mockup.html). A starting deck under Europe, Africa and Asia; it gives the visas for
// Pompeii, Rome, Londinium, Hadrian's Wall and the Amber Road.
// The provinces at the empire's widest, the year Trajan died. Played like a continent: a 10-tile chain of provinces
// that border each other, with seas and rivers as "$" links. Codes are made up for the deck and never match a real
// ISO 3166 code, so nothing mistakes a province for today's country (Aegyptus is AEG, not EGY).
// Sources: the Barrington Atlas of the Greek and Roman World (Talbert, 2000) and the Pleiades gazetteer.
// Write the C# with: node export-cs.mjs romanempire
export const meta = {
  className: 'RomanEmpireDeck',
  title: 'Roman Empire',
  year: 117,
  tileSet: 'RomanEmpire', summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.74), 0 of 2000 stalled (continent measure: 5 days, no full days, seed 11, 4 players); 9 of 53 tiles have 2 copies'
};

// [code, name, copies, capital, today, note?]
export const provinces = [
  ['BRI', 'Britannia', 1, 'Londinium', 'England, Wales and southern Scotland'],
  ['GBE', 'Gallia Belgica', 1, 'Durocortorum', 'Belgium, Luxembourg and north-eastern France'],
  ['LUG', 'Gallia Lugdunensis', 1, 'Lugdunum', 'central and northern France'],
  ['AQU', 'Aquitania', 1, 'Mediolanum Santonum', 'south-western France'],
  ['NAR', 'Gallia Narbonensis', 2, 'Narbo Martius', 'southern France'],
  ['TAR', 'Hispania Tarraconensis', 1, 'Tarraco', 'northern, central and eastern Spain'],
  ['LUS', 'Lusitania', 1, 'Emerita Augusta', 'Portugal and western Spain'],
  ['BAE', 'Baetica', 1, 'Corduba', 'Andalusia, Spain'],
  ['GEI', 'Germania Inferior', 1, 'Colonia Agrippinensium', 'the southern Netherlands and the lower Rhineland'],
  ['GES', 'Germania Superior', 1, 'Mogontiacum', 'south-western Germany, Alsace and western Switzerland'],
  ['RAE', 'Raetia', 1, 'Augusta Vindelicum', 'Bavaria, eastern Switzerland and Tyrol'],
  ['NRC', 'Noricum', 1, 'Virunum', 'Austria and Slovenia'],
  ['ITL', 'Italia', 2, 'Roma', 'Italy'],
  ['ALM', 'Alpes Maritimae', 1, 'Cemenelum', 'the Alpes-Maritimes, France'],
  ['ACO', 'Alpes Cottiae', 1, 'Segusio', 'the Susa valley, Italy, and the Hautes-Alpes, France'],
  ['APN', 'Alpes Poeninae', 1, 'Forum Claudii Vallensium', 'the Valais, Switzerland'],
  ['PSU', 'Pannonia Superior', 1, 'Carnuntum', 'eastern Austria, western Hungary, Slovenia and Croatia'],
  ['PIN', 'Pannonia Inferior', 1, 'Aquincum', 'eastern Hungary, Croatia and Serbia'],
  ['DAL', 'Dalmatia', 1, 'Salona', 'Croatia, Bosnia, Montenegro and northern Albania'],
  ['MSU', 'Moesia Superior', 2, 'Viminacium', 'Serbia and North Macedonia'],
  ['MIN', 'Moesia Inferior', 1, '', 'northern Bulgaria and Dobruja, Romania'],
  ['DAC', 'Dacia', 1, 'Ulpia Traiana Sarmizegetusa', 'Romania', 'Conquered by Trajan in 106.'],
  ['THR', 'Thracia', 1, 'Perinthus', 'southern Bulgaria, north-eastern Greece and European Turkey'],
  ['MCD', 'Macedonia', 2, 'Thessalonica', 'northern Greece, North Macedonia and Albania'],
  ['EPI', 'Epirus', 1, 'Nicopolis', 'north-western Greece and southern Albania'],
  ['ACH', 'Achaea', 1, 'Corinthus', 'central and southern Greece'],
  ['SIC', 'Sicilia', 1, 'Syracusae', 'Sicily'],
  ['SAR', 'Sardinia', 1, 'Carales', 'Sardinia'],
  ['COR', 'Corsica', 1, 'Aleria', 'Corsica'],
  ['MTI', 'Mauretania Tingitana', 1, 'Tingis', 'northern Morocco'],
  ['MCA', 'Mauretania Caesariensis', 1, 'Caesarea', 'northern Algeria'],
  ['AFR', 'Africa Proconsularis', 1, 'Carthago', 'Tunisia, eastern Algeria and western Libya'],
  ['CYR', 'Creta et Cyrenaica', 1, 'Gortyn', 'Crete and eastern Libya'],
  ['AEG', 'Aegyptus', 1, 'Alexandria', 'Egypt'],
  ['ASI', 'Asia', 1, 'Ephesus', 'western Turkey'],
  ['BIT', 'Bithynia et Pontus', 1, 'Nicomedia', 'northern Turkey'],
  ['GAL', 'Galatia', 1, 'Ancyra', 'central Turkey'],
  ['LYC', 'Lycia et Pamphylia', 1, '', 'southern Turkey'],
  ['CIL', 'Cilicia', 1, 'Tarsus', 'south-eastern Turkey'],
  ['CAP', 'Cappadocia', 2, 'Caesarea', 'eastern Turkey'],
  ['SYA', 'Syria', 2, 'Antiochia', 'Syria, Lebanon and south-eastern Turkey'],
  ['JUD', 'Iudaea', 1, 'Caesarea Maritima', 'Israel and the Palestinian territories'],
  ['ARA', 'Arabia Petraea', 1, 'Bostra', 'Jordan, southern Syria and Sinai', 'Annexed by Trajan in 106.'],
  ['CPR', 'Cyprus', 1, 'Paphos', 'Cyprus'],
  ['AMN', 'Armenia', 1, 'Artaxata', 'Armenia', 'Trajan\'s province of 114; Hadrian gave it up within the year.'],
  ['MES', 'Mesopotamia', 1, '', 'northern Iraq and north-eastern Syria', 'Trajan\'s province of 116; Hadrian gave it up within the year.'],
];

// land borders, and short sea crossings between close neighbours (Messina, Bonifacio, Gibraltar, the Bosporus)
export const borders = `
  GBE-LUG GBE-GEI GBE-GES LUG-AQU LUG-NAR LUG-GES AQU-NAR AQU-TAR NAR-TAR NAR-ALM NAR-ACO NAR-APN NAR-GES
  TAR-LUS TAR-BAE LUS-BAE GEI-GES GES-RAE GES-APN RAE-NRC RAE-ITL RAE-APN NRC-ITL NRC-PSU
  ITL-ALM ITL-ACO ITL-APN ITL-PSU ITL-DAL ALM-ACO ACO-APN
  PSU-PIN PSU-DAL PIN-DAL PIN-MSU DAL-MSU DAL-MCD MSU-MIN MSU-DAC MSU-MCD MSU-THR MIN-DAC MIN-THR
  THR-MCD MCD-EPI MCD-ACH EPI-ACH
  MTI-MCA MCA-AFR AFR-CYR CYR-AEG AEG-JUD AEG-ARA JUD-SYA JUD-ARA ARA-SYA
  SYA-CIL SYA-CAP SYA-MES CIL-CAP CIL-GAL CIL-LYC CAP-GAL CAP-BIT CAP-AMN ASI-BIT ASI-GAL ASI-LYC BIT-GAL AMN-MES
  ITL-SIC SAR-COR BAE-MTI THR-BIT
`.trim().split(/\s+/).map((s) => s.split('-'));

// [code, name, copies, provinces on it]
export const links = [
  ['$OCE', 'Oceanus', 2, ['BRI', 'GBE', 'GEI', 'LUG', 'AQU', 'TAR', 'LUS', 'BAE', 'MTI']],
  ['$INT', 'Mare Internum', 2, ['TAR', 'NAR', 'BAE', 'MTI', 'MCA', 'AFR', 'SAR', 'COR', 'SIC', 'ITL', 'ALM', 'CYR', 'AEG', 'JUD', 'SYA', 'CIL', 'LYC', 'CPR', 'ACH']],
  ['$AGM', 'Mare Aegaeum', 1, ['ACH', 'MCD', 'THR', 'ASI', 'CYR']],
  ['$ADR', 'Mare Hadriaticum', 1, ['ITL', 'DAL', 'EPI', 'MCD']],
  ['$PON', 'Pontus Euxinus', 1, ['THR', 'MIN', 'BIT', 'CAP']],
  ['$DAN', 'Danubius', 2, ['RAE', 'NRC', 'PSU', 'PIN', 'MSU', 'MIN', 'DAC']],
  ['$EUP', 'Euphrates', 1, ['CAP', 'SYA', 'MES', 'AMN']],
];
