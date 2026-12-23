// The Ottoman Empire (1683) empire deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// starting deck under Europe, Asia and Africa; it gives the visa for Istanbul.
// The eyalets at the empire's widest, the year of the second siege of Vienna, with its vassal states (the Crimean
// Khanate, Moldavia, Wallachia, Transylvania and Ragusa). Eyalet names are the Ottoman ones; borders follow the usual
// maps of 1683 and should be checked against an atlas.
import { pairs } from './empirelib.mjs';

export const meta = { className: 'OttomanEmpireDeck', title: 'The Ottoman Empire', year: 1683, tileSet: 'OttomanEmpire', summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.74), 0 of 2000 stalled (continent measure: 5 days, no full days, seed 11, 4 players); 11 of 53 tiles have 2 copies' };

export const provinces = [
  // Europe
  ['RUM', 'Rumelia', 2, 'Sofia', 'Bulgaria, North Macedonia, Albania and northern Greece'],
  ['BSA', 'Bosnia', 1, 'Sarajevo', 'Bosnia and Herzegovina'],
  ['TMS', 'Temeşvar', 2, 'Temeşvar', 'the Banat, Romania and Serbia'],
  ['BUD', 'Buda', 2, 'Buda', 'central Hungary'],
  ['EGR', 'Eğri', 1, 'Eğri', 'north-eastern Hungary'],
  ['KNZ', 'Kanizsa', 1, 'Kanizsa', 'south-western Hungary'],
  ['UYV', 'Uyvar', 1, 'Uyvar', 'south-western Slovakia'],
  ['VRD', 'Varad', 1, 'Varad', 'Oradea and Crișana, Romania'],
  ['SLS', 'Silistra', 1, 'Silistra', 'north-eastern Bulgaria, Dobruja and the Black Sea steppe'],
  ['KFE', 'Kefe', 1, 'Kefe', 'the south coast of Crimea'],
  ['CEZ', 'The Archipelago', 1, 'Gallipoli', 'the Aegean islands and the Dardanelles'],
  ['MRA', 'Morea', 1, 'Mistra', 'the Peloponnese'],
  ['KND', 'Crete', 1, 'Kandiye', 'Crete, taken in 1669'],
  ['CPS', 'Cyprus', 1, 'Nicosia', 'Cyprus'],
  ['CRK', 'Crimean Khanate', 1, 'Bakhchysarai', 'Crimea and the steppe to the north'],
  ['MLD', 'Moldavia', 1, 'Iași', 'Moldova and eastern Romania'],
  ['WLC', 'Wallachia', 1, 'Bucharest', 'southern Romania'],
  ['TRS', 'Transylvania', 1, 'Gyulafehérvár', 'Transylvania'],
  ['RGS', 'Ragusa', 1, 'Ragusa', 'Dubrovnik'],
  // Asia
  ['ANA', 'Anatolia', 2, 'Kütahya', 'western and northern Turkey'],
  ['KRM', 'Karaman', 1, 'Konya', 'south-central Turkey'],
  ['SVS', 'Sivas', 2, 'Sivas', 'north-central Turkey'],
  ['ADN', 'Adana', 1, 'Adana', 'Cilicia'],
  ['DLK', 'Maraş', 2, 'Maraş', 'Kahramanmaraş and Malatya'],
  ['TRB', 'Trebizond', 1, 'Trebizond', 'the eastern Black Sea coast'],
  ['ERZ', 'Erzurum', 1, 'Erzurum', 'Erzurum'],
  ['KRS', 'Kars', 1, 'Kars', 'Kars'],
  ['CLD', 'Çıldır', 1, 'Ahıska', 'south-western Georgia and Ardahan'],
  ['VAN', 'Van', 1, 'Van', 'Van and Hakkari'],
  ['DYB', 'Diyarbekir', 2, 'Diyarbekir', 'south-eastern Turkey'],
  ['RAQ', 'Raqqa', 1, 'Urfa', 'Urfa and the Syrian Jazira'],
  ['MSL', 'Mosul', 1, 'Mosul', 'northern Iraq'],
  ['SHZ', 'Shahrizor', 1, 'Kirkuk', 'Kirkuk and Sulaymaniyah'],
  ['BAG', 'Baghdad', 1, 'Baghdad', 'central Iraq'],
  ['BSR', 'Basra', 1, 'Basra', 'southern Iraq'],
  ['LHS', 'Lahsa', 1, 'Hofuf', 'al-Ahsa, Saudi Arabia'],
  ['ALP', 'Aleppo', 2, 'Aleppo', 'northern Syria'],
  ['TRP', 'Tripoli', 1, 'Tripoli', 'northern Lebanon and coastal Syria'],
  ['SID', 'Sidon', 1, 'Sidon', 'southern Lebanon and Galilee'],
  ['DMS', 'Damascus', 2, 'Damascus', 'southern Syria, Jordan and Palestine'],
  // Africa and Arabia
  ['MIS', 'Egypt', 1, 'Cairo', 'Egypt'],
  ['HJZ', 'Hejaz', 1, 'Mecca', 'the Hejaz, Saudi Arabia'],
  ['HBS', 'Habesh', 1, 'Massawa', 'the Red Sea coast of Eritrea and Sudan'],
  ['TRL', 'Tripolitania', 1, 'Tripoli', 'Libya'],
  ['TNS', 'Tunis', 1, 'Tunis', 'Tunisia'],
  ['ALG', 'Algiers', 1, 'Algiers', 'northern Algeria'],
];

export const borders = pairs(`
  RUM-BSA RUM-TMS RUM-SLS RUM-MRA RUM-CEZ RUM-WLC BSA-TMS BSA-BUD BSA-KNZ BSA-RGS TMS-BUD TMS-VRD TMS-TRS TMS-WLC BUD-KNZ
  BUD-EGR BUD-UYV EGR-UYV EGR-VRD VRD-TRS TRS-WLC TRS-MLD WLC-MLD WLC-SLS MLD-SLS MLD-CRK SLS-CRK CRK-KFE
  RUM-ANA CEZ-ANA ANA-KRM ANA-SVS KRM-SVS KRM-ADN KRM-DLK SVS-DLK SVS-TRB SVS-ERZ SVS-DYB ADN-DLK ADN-ALP DLK-ALP DLK-RAQ
  DLK-DYB TRB-ERZ TRB-CLD ERZ-DYB ERZ-VAN ERZ-KRS ERZ-CLD KRS-CLD VAN-DYB VAN-MSL VAN-SHZ DYB-RAQ DYB-MSL RAQ-MSL RAQ-ALP
  MSL-SHZ MSL-BAG SHZ-BAG RAQ-BAG BAG-BSR BSR-LHS ALP-TRP ALP-DMS TRP-DMS TRP-SID SID-DMS DMS-MIS DMS-HJZ MIS-TRL TRL-TNS
  TNS-ALG
`);

export const links = [
  ['$MED', 'Mediterranean Sea', 2, ['RUM', 'MRA', 'CEZ', 'KND', 'CPS', 'ANA', 'ADN', 'TRP', 'SID', 'MIS', 'TRL', 'TNS', 'ALG']],
  ['$BLK', 'Black Sea', 2, ['RUM', 'SLS', 'CRK', 'KFE', 'ANA', 'SVS', 'TRB']],
  ['$DAN', 'Danube', 1, ['BUD', 'TMS', 'RUM', 'WLC', 'SLS']],
  ['$RED', 'Red Sea', 1, ['MIS', 'HJZ', 'HBS']],
  ['$TIG', 'Tigris and Euphrates', 1, ['DYB', 'MSL', 'RAQ', 'BAG', 'BSR']],
  ['$PGF', 'Persian Gulf', 1, ['BSR', 'LHS']],
  ['$HAJ', 'The pilgrim caravan', 1, ['ALP', 'DMS', 'HJZ', 'MIS']],
];
