// The Abbasid Caliphate (850) empire deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// starting deck under Asia and Africa; it gives the visas for Baghdad and Samarra.
// The provinces from Ifriqiya to Farghana under al-Mutawakkil, ruled from Samarra. Province borders are known only
// roughly, from the geographers (al-Yaʿqubi, Ibn Khurradadhbih); these follow the usual maps and should be checked
// against an atlas.
import { pairs } from './empirelib.mjs';

export const meta = { className: 'AbbasidCaliphateDeck', title: 'The Abbasid Caliphate', year: 850, tileSet: 'AbbasidCaliphate', summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.76), 0 of 2000 stalled (continent measure: 5 days, no full days, seed 11, 4 players); 13 of 48 tiles have 2 copies' };

export const provinces = [
  ['SWD', 'Iraq (the Sawad)', 2, 'Samarra and Baghdad', 'central Iraq'],
  ['BSR', 'Basra', 1, 'Basra', 'southern Iraq'],
  ['JIB', 'Jibal', 2, 'Hamadan', 'western Iran'],
  ['AZR', 'Azerbaijan', 2, 'Ardabil', 'north-western Iran'],
  ['ARN', 'Arminiya', 1, 'Dvin', 'Armenia'],
  ['ARR', 'Arran', 1, 'Barda\'a', 'the Republic of Azerbaijan'],
  ['TFL', 'Tiflis', 1, 'Tiflis', 'eastern Georgia', 'An emirate on the caliphate\'s northern edge; the general Bugha burned it in 853 for refusing tribute.'],
  ['JAZ', 'Jazira', 2, 'Mosul', 'northern Iraq'],
  ['DMU', 'Diyar Mudar', 2, 'Raqqa', 'north-eastern Syria'],
  ['DBK', 'Diyar Bakr', 1, 'Amid', 'south-eastern Turkey'],
  ['QIN', 'Qinnasrin', 1, 'Aleppo', 'northern Syria'],
  ['THG', 'The Thughur', 1, 'Tarsus', 'Cilicia, the frontier with Byzantium'],
  ['HMS', 'Hims', 1, 'Hims', 'central Syria'],
  ['DMS', 'Damascus', 1, 'Damascus', 'southern Syria'],
  ['URD', 'Urdunn', 1, 'Tiberias', 'Galilee and Jordan'],
  ['FIL', 'Filastin', 1, 'Ramla', 'Palestine and Israel'],
  ['MIS', 'Egypt', 1, 'Fustat', 'Egypt'],
  ['BRQ', 'Barqa', 1, 'Barqa', 'Cyrenaica, Libya'],
  ['IFR', 'Ifriqiya', 1, 'Kairouan', 'Tunisia, under the Aghlabids'],
  ['HJZ', 'Hijaz', 1, 'Mecca', 'the Hijaz, Saudi Arabia'],
  ['YMM', 'Yamama', 1, 'Hajr', 'central Arabia'],
  ['YMN', 'Yemen', 1, 'Sanaa', 'Yemen'],
  ['HDR', 'Hadramawt', 1, 'Tarim', 'eastern Yemen'],
  ['BAH', 'Bahrayn', 1, 'Hajar', 'eastern Arabia'],
  ['UMN', 'Oman', 1, 'Nizwa', 'Oman'],
  ['KHZ', 'Khuzistan', 1, 'Ahwaz', 'Khuzestan, Iran'],
  ['FRS', 'Fars', 1, 'Shiraz', 'Fars, Iran'],
  ['KRM', 'Kirman', 1, 'Sirjan', 'Kerman, Iran'],
  ['SIS', 'Sistan', 1, 'Zaranj', 'Sistan, Iran and Afghanistan'],
  ['MKR', 'Makran', 1, '', 'Makran, Iran and Pakistan', 'A dry, thinly peopled frontier on the road to India.'],
  ['SND', 'Sind', 1, 'Mansura', 'Sindh, Pakistan'],
  ['KHU', 'Khurasan', 2, 'Nishapur and Merv', 'north-eastern Iran and Turkmenistan'],
  ['HRT', 'Herat', 1, 'Herat', 'western Afghanistan'],
  ['TKH', 'Tukharistan', 1, 'Balkh', 'northern Afghanistan'],
  ['TRX', 'Transoxiana', 2, 'Samarkand and Bukhara', 'central Uzbekistan and Tajikistan'],
  ['SHS', 'Shash', 1, 'Binkath', 'the Tashkent region, Uzbekistan'],
  ['FRG', 'Farghana', 1, 'Akhsikath', 'the Fergana Valley'],
  ['KHW', 'Khwarazm', 1, 'Kath', 'Khorezm, Uzbekistan'],
  ['TAB', 'Tabaristan', 1, 'Amol', 'Mazandaran, Iran'],
  ['JRJ', 'Jurjan', 1, 'Gorgan', 'Golestan, Iran'],
  ['QUM', 'Qumis', 1, 'Damghan', 'Semnan, Iran'],
];

export const borders = pairs(`
  SWD-JIB SWD-JAZ SWD-KHZ SWD-BSR SWD-DMU SWD-HJZ BSR-KHZ BSR-BAH JIB-JAZ JIB-AZR JIB-KHZ JIB-FRS JIB-QUM JIB-TAB
  AZR-JAZ AZR-ARN AZR-ARR AZR-TAB JAZ-ARN JAZ-DMU JAZ-DBK DMU-DBK DMU-QIN DMU-THG DBK-THG DBK-ARN ARN-ARR ARN-TFL ARR-TFL
  QIN-THG QIN-HMS HMS-DMS DMS-URD DMS-HJZ URD-FIL FIL-MIS MIS-BRQ BRQ-IFR HJZ-YMN HJZ-YMM YMN-HDR HDR-UMN YMM-BAH BAH-UMN
  KHZ-FRS FRS-KRM KRM-SIS KRM-MKR SIS-MKR SIS-KHU SIS-HRT MKR-SND QUM-TAB QUM-JRJ QUM-KHU KHU-HRT KHU-TKH KHU-TRX
  KHU-KHW KHU-JRJ HRT-TKH TKH-TRX TRX-KHW TRX-SHS TRX-FRG SHS-FRG TAB-JRJ
`);

export const links = [
  ['$TIG', 'Tigris and Euphrates', 2, ['DBK', 'JAZ', 'DMU', 'QIN', 'SWD', 'BSR']],
  ['$PGF', 'Persian Gulf', 2, ['BSR', 'KHZ', 'FRS', 'KRM', 'BAH', 'UMN', 'MKR']],
  ['$MED', 'Mediterranean Sea', 2, ['THG', 'QIN', 'URD', 'FIL', 'MIS', 'BRQ', 'IFR']],
  ['$RED', 'Red Sea', 1, ['MIS', 'HJZ', 'YMN']],
  ['$ARS', 'Arabian Sea', 2, ['YMN', 'HDR', 'UMN', 'MKR', 'SND']],
  ['$KHR', 'The Khurasan Road', 2, ['SWD', 'JIB', 'QUM', 'KHU', 'TRX']],
  ['$CAS', 'Caspian Sea', 2, ['ARR', 'AZR', 'TAB', 'JRJ', 'KHW']],
];
