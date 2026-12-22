// The Mali Empire (1324) empire deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// starting deck under Africa; it gives the visas for Timbuktu and Mansa Musa's pilgrimage.
// Mali the year Mansa Musa went to Mecca. Mali left few records of its own: what we know comes from al-Umari, Ibn
// Battuta and the oral tradition of the griots, so its provinces aren't documented the way Rome's are. The tiles are
// the regions, towns and subject peoples those sources name, with borders that are rough guesses, and the deck is
// thinner on fact than most.
// Sources: al-Umari, Masalik al-absar (1330s); Ibn Battuta, Rihla (1350s); the Sunjata epic.
import { pairs } from './empirelib.mjs';

export const meta = { className: 'MaliEmpireDeck', title: 'The Mali Empire', year: 1324, tileSet: 'MaliEmpire' };

export const provinces = [
  // The heartland
  ['MND', 'Manden', 2, 'Niani', 'the Mande heartland, south-western Mali and north-eastern Guinea'],
  ['KNG', 'Kangaba', 1, 'Kangaba', 'Kangaba, Mali'],
  ['SGB', 'Sangaran', 1, '', 'upper Niger, Guinea'],
  ['BMB', 'Bambuk', 2, '', 'the Bambuk goldfields, Senegal and Mali'],
  ['BUR', 'Bure', 2, 'Siguiri', 'the Bure goldfields, Guinea'],
  ['WNG', 'Wangara', 1, '', 'the gold traders\' lands of the upper Niger'],
  ['KRT', 'Kri', 1, '', 'south of the Manden'],
  ['DOD', 'Dodugu', 1, '', 'round Bamako'],
  ['SGU', 'Segu', 1, 'Segou', 'Segou, Mali'],
  ['BLD', 'Beledugu', 1, '', 'north of Bamako'],
  // The Niger bend
  ['DJN', 'Jenne', 2, 'Jenne', 'Djenné, Mali'],
  ['MAS', 'Masina', 1, '', 'the inland Niger delta'],
  ['TMB', 'Timbuktu', 2, 'Timbuktu', 'Timbuktu, Mali'],
  ['GAO', 'Gao', 2, 'Gao', 'Gao, Mali'],
  ['DND', 'Dendi', 1, '', 'the Niger below Gao, Niger'],
  ['ARW', 'Araouane', 1, 'Araouane', 'the Sahara north of Timbuktu'],
  ['TDK', 'Tadmekka', 1, 'Tadmekka', 'the Adrar des Ifoghas, Mali'],
  ['AIR', 'Takedda', 1, 'Takedda', 'the copper town near Aïr, Niger'],
  ['DGN', 'Dogon country', 1, '', 'the Bandiagara escarpment'],
  ['MSS', 'Mossi lands', 1, '', 'Burkina Faso, never conquered'],
  // The west
  ['GHN', 'Ghana', 2, 'Kumbi Saleh', 'south-eastern Mauritania, the old kingdom of Wagadu'],
  ['WLT', 'Walata', 2, 'Walata', 'Oualata, Mauritania'],
  ['AWD', 'Awdaghust', 1, 'Awdaghust', 'southern Mauritania'],
  ['DIA', 'Diara', 1, 'Diara', 'western Mali'],
  ['KRB', 'Kaarta', 1, '', 'western Mali'],
  ['TKR', 'Takrur', 1, '', 'the Senegal valley'],
  ['JLF', 'Jolof', 1, '', 'northern Senegal'],
  ['SIN', 'Sine-Saloum', 1, '', 'central Senegal'],
  ['GMR', 'The Gambia river', 1, '', 'the Gambia'],
  ['KAB', 'Kaabu', 1, '', 'Guinea-Bissau, a Mali frontier province'],
  ['FTJ', 'Futa Jallon', 1, '', 'the highlands of Guinea'],
  ['SSO', 'Susu lands', 1, '', 'coastal Guinea'],
  // The south and the desert roads
  ['KNK', 'Kong', 1, '', 'northern Côte d\'Ivoire'],
  ['BGH', 'Bighu', 1, 'Begho', 'the gold town, Ghana'],
  ['KSA', 'Kissi forest', 1, '', 'the forest edge, Guinea and Sierra Leone'],
  ['TGZ', 'Taghaza', 1, 'Taghaza', 'the salt mines, northern Mali'],
  ['TWT', 'Tuwat', 1, '', 'the Touat oases, Algeria'],
  ['ADR', 'Adrar', 1, '', 'the Adrar of Mauritania'],
  ['AZW', 'Azawad', 1, '', 'the Sahel north of the Niger bend'],
  ['HOD', 'Hodh', 1, '', 'the Hodh basin, Mauritania'],
  ['SAH', 'Sahel of Nioro', 1, 'Nioro', 'Nioro du Sahel, Mali'],
  ['BND', 'Bendugu', 1, '', 'between the Bani and the Niger'],
  ['KBA', 'Koulikoro', 1, 'Koulikoro', 'Koulikoro, Mali'],
  ['WAS', 'Wasulu', 1, '', 'southern Mali'],
  ['FAL', 'Faleme valley', 1, '', 'the Falémé, Senegal and Mali'],
];

export const borders = pairs(`
  MND-KNG MND-SGB MND-BUR MND-KRT MND-WAS KNG-DOD KNG-BUR KNG-BLD SGB-BUR SGB-FTJ SGB-KSA BUR-WNG BUR-FTJ BUR-WAS WNG-BMB
  WNG-KRT KRT-WAS KRT-KSA DOD-BLD DOD-KBA DOD-WAS KBA-SGU KBA-BLD SGU-BND SGU-SAH BLD-SAH BLD-KRB BND-DJN BND-WAS BND-KNK
  DJN-MAS DJN-DGN MAS-TMB MAS-DGN MAS-SAH MAS-HOD TMB-ARW TMB-AZW TMB-GAO AZW-GAO AZW-ARW AZW-TDK GAO-DND GAO-TDK GAO-DGN
  TDK-AIR DND-AIR DND-MSS DGN-MSS MSS-KNK KNK-BGH KNK-WAS ARW-TGZ TGZ-TWT TGZ-ADR TWT-TDK
  GHN-WLT GHN-DIA GHN-HOD GHN-AWD GHN-SAH WLT-HOD WLT-AWD WLT-ADR AWD-ADR AWD-TKR DIA-KRB DIA-SAH KRB-FAL KRB-BMB FAL-BMB
  FAL-TKR TKR-JLF JLF-SIN SIN-GMR GMR-KAB KAB-FTJ KAB-SSO FTJ-SSO FTJ-FAL BMB-FTJ GMR-FAL HOD-SAH SSO-KSA
`);

export const links = [
  ['$NGR', 'The Niger', 1, ['SGB', 'MND', 'KNG', 'KBA', 'SGU', 'DJN', 'MAS', 'TMB', 'GAO', 'DND']],
  ['$SEN', 'The Senegal', 1, ['BMB', 'FAL', 'TKR', 'KRB']],
  ['$SAL', 'The salt road', 1, ['TMB', 'ARW', 'TGZ', 'TWT']],
  ['$WLR', 'The Walata road', 1, ['WLT', 'ADR', 'TGZ', 'MND']],
  ['$KLA', 'The kola road', 1, ['DJN', 'KNK', 'BGH']],
  ['$ATL', 'Atlantic coast', 1, ['JLF', 'SIN', 'GMR', 'KAB', 'SSO']],
];
