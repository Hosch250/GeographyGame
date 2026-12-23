// The Abbasid Caliphate (850) empire deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// starting deck under Asia and Africa; it gives the visas for Baghdad and Samarra.
// The provinces from Ifriqiya to Khurasan under al-Mutawakkil, ruled from Samarra. Province borders are known only
// roughly, from the geographers (al-Yaʿqubi, Ibn Khurradadhbih); these follow the usual maps and should be checked
// against an atlas.
import { pairs } from './empirelib.mjs';

export const meta = { className: 'AbbasidCaliphateDeck', title: 'The Abbasid Caliphate', year: 850, tileSet: 'AbbasidCaliphate', summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.79), 0 of 2000 stalled (continent measure: 5 days, no full days, seed 11, 4 players)' };

export const provinces = [
  ['SWD', 'Iraq (the Sawad)', 3, 'Samarra and Baghdad', 'central and southern Iraq'],
  ['JIB', 'Jibal', 3, 'Hamadan', 'western Iran'],
  ['AZR', 'Azerbaijan', 3, 'Ardabil', 'north-western Iran'],
  ['ARN', 'Arminiya', 1, 'Dvin', 'Armenia and the southern Caucasus'],
  ['JAZ', 'Jazira', 3, 'Mosul', 'northern Iraq, north-eastern Syria and south-eastern Turkey'],
  ['QIN', 'Qinnasrin', 3, 'Aleppo', 'northern Syria'],
  ['THG', 'The Thughur', 1, 'Tarsus', 'Cilicia, the frontier with Byzantium'],
  ['HMS', 'Hims', 1, 'Hims', 'central Syria'],
  ['DMS', 'Damascus', 2, 'Damascus', 'southern Syria'],
  ['URD', 'Urdunn', 1, 'Tiberias', 'Galilee and Jordan'],
  ['FIL', 'Filastin', 1, 'Ramla', 'Palestine and Israel'],
  ['MIS', 'Egypt', 2, 'Fustat', 'Egypt'],
  ['BRQ', 'Barqa', 1, 'Barqa', 'Cyrenaica, Libya'],
  ['IFR', 'Ifriqiya', 2, 'Kairouan', 'Tunisia, under the Aghlabids'],
  ['HJZ', 'Hijaz', 3, 'Mecca', 'the Hijaz, Saudi Arabia'],
  ['YMM', 'Yamama', 1, 'Hajr', 'central Arabia'],
  ['YMN', 'Yemen', 1, 'Sanaa', 'Yemen'],
  ['BAH', 'Bahrayn', 1, 'Hajar', 'eastern Arabia'],
  ['UMN', 'Oman', 1, 'Nizwa', 'Oman'],
  ['KHZ', 'Khuzistan', 2, 'Ahwaz', 'Khuzestan, Iran'],
  ['FRS', 'Fars', 2, 'Shiraz', 'Fars, Iran'],
  ['KRM', 'Kirman', 1, 'Sirjan', 'Kerman, Iran'],
  ['SIS', 'Sistan', 1, 'Zaranj', 'Sistan, Iran and Afghanistan'],
  ['MKR', 'Makran', 1, '', 'Makran, Iran and Pakistan', 'A dry, thinly peopled frontier on the road to India.'],
  ['SND', 'Sind', 1, 'Mansura', 'Sindh, Pakistan'],
  ['KHU', 'Khurasan', 3, 'Nishapur and Merv', 'north-eastern Iran, Turkmenistan and northern Afghanistan'],
  ['TRX', 'Transoxiana', 2, 'Samarkand', 'Uzbekistan and Tajikistan'],
  ['KHW', 'Khwarazm', 1, 'Kath', 'Khorezm, Uzbekistan'],
  ['TAB', 'Tabaristan', 1, 'Amol', 'Mazandaran, Iran'],
  ['JRJ', 'Jurjan', 1, 'Gorgan', 'Golestan, Iran'],
];

export const borders = pairs(`
  SWD-JIB SWD-JAZ SWD-KHZ SWD-BAH SWD-HJZ JIB-JAZ JIB-AZR JIB-KHZ JIB-FRS JIB-KHU JIB-TAB AZR-JAZ AZR-ARN AZR-TAB JAZ-ARN
  JAZ-QIN JAZ-THG QIN-THG QIN-HMS HMS-DMS DMS-URD DMS-HJZ URD-FIL FIL-MIS MIS-BRQ BRQ-IFR HJZ-YMN HJZ-YMM YMN-UMN YMM-BAH
  BAH-UMN KHZ-FRS FRS-KRM KRM-SIS KRM-MKR SIS-MKR SIS-KHU MKR-SND KHU-TRX KHU-KHW KHU-JRJ TRX-KHW TAB-JRJ
`);

export const links = [
  ['$TIG', 'Tigris and Euphrates', 1, ['JAZ', 'SWD', 'QIN']],
  ['$PGF', 'Persian Gulf', 1, ['SWD', 'KHZ', 'FRS', 'KRM', 'BAH', 'UMN', 'MKR']],
  ['$MED', 'Mediterranean Sea', 1, ['THG', 'QIN', 'URD', 'FIL', 'MIS', 'BRQ', 'IFR']],
  ['$RED', 'Red Sea', 1, ['MIS', 'HJZ', 'YMN']],
  ['$KHR', 'The Khurasan Road', 1, ['SWD', 'JIB', 'KHU', 'TRX']],
  ['$CAS', 'Caspian Sea', 1, ['AZR', 'TAB', 'JRJ', 'KHW']],
];
