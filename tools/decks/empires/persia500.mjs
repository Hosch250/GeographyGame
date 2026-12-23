// Achaemenid Persia (500 BC) empire deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// starting deck under Asia; it gives the visas for Babylon, Persepolis, the Royal Road and Alexander's march.
// The lands Darius lists at Behistun and in his later inscriptions, from the Aegean to the Indus. Satrapy borders are
// known only roughly; these follow the usual maps and should be checked against an atlas.
// Sources: the Behistun inscription; Herodotus 3.89–97.
import { pairs } from './empirelib.mjs';

export const meta = { className: 'AchaemenidPersiaDeck', title: 'Achaemenid Persia', year: -500, tileSet: 'AchaemenidPersia', summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.84), 4 of 2000 stalled (continent measure: 5 days, no full days, seed 11, 4 players)' };

export const provinces = [
  ['PRS', 'Persis (Pārsa)', 2, 'Persepolis and Pasargadae', 'Fars, Iran'],
  ['ELM', 'Elam', 2, 'Susa', 'Khuzestan, Iran'],
  ['BAB', 'Babylonia', 2, 'Babylon', 'southern and central Iraq'],
  ['ASY', 'Assyria (Athura)', 3, 'Arbela', 'northern Iraq and Syria'],
  ['EBR', 'Across the River (Ebir-nari)', 1, 'Damascus', 'Lebanon, Israel, Palestine and western Syria'],
  ['ARB', 'Arabia', 2, '', 'northern Arabia and Sinai', 'Arabs helped Cambyses cross the desert to Egypt and gave frankincense as a gift, not tribute, Herodotus says.'],
  ['EGT', 'Egypt (Mudraya)', 2, 'Memphis', 'Egypt'],
  ['LIB', 'Libya (Putaya)', 1, 'Barca', 'eastern Libya'],
  ['KUS', 'Kush', 1, '', 'northern Sudan', 'The Kushites south of Egypt sent gifts of gold, ebony and ivory every other year.'],
  ['CIL', 'Cilicia', 2, 'Tarsus', 'south-eastern Turkey'],
  ['CPD', 'Cappadocia (Katpatuka)', 3, 'Mazaca', 'central Turkey'],
  ['ARN', 'Armenia (Armina)', 1, 'Tushpa', 'Armenia and eastern Turkey'],
  ['MED', 'Media (Mada)', 3, 'Ecbatana', 'north-western Iran'],
  ['SPA', 'Lydia (Sparda)', 2, 'Sardis', 'western Turkey'],
  ['YAU', 'Ionia (Yauna)', 1, 'Miletus', 'the Aegean coast of Turkey'],
  ['PHR', 'Hellespontine Phrygia', 1, 'Daskyleion', 'north-western Turkey'],
  ['SKU', 'Thrace (Skudra)', 1, '', 'Thrace', 'Persia\'s foothold in Europe, won by Darius around 513 BC.'],
  ['PTH', 'Parthia', 2, '', 'north-eastern Iran and Turkmenistan', 'A province of the north-eastern frontier, later home of the Parthian empire.'],
  ['HYR', 'Hyrcania', 1, 'Zadrakarta', 'Golestan and Mazandaran, Iran'],
  ['ARI', 'Aria (Haraiva)', 2, 'Artacoana', 'Herat, Afghanistan'],
  ['DRN', 'Drangiana', 1, '', 'Sistan, Iran and Afghanistan', 'The lands round the Helmand river and its lakes.'],
  ['KHW', 'Chorasmia', 1, '', 'Khorezm, Uzbekistan and Turkmenistan', 'An oasis land on the lower Oxus.'],
  ['BAC', 'Bactria', 2, 'Bactra', 'northern Afghanistan'],
  ['SOG', 'Sogdia', 1, 'Maracanda', 'Uzbekistan and Tajikistan'],
  ['SKA', 'The Saka', 1, '', 'the steppe of Kazakhstan', 'Iranian-speaking nomads of the steppe. Cyrus the Great died fighting a steppe people in 530 BC.'],
  ['GAN', 'Gandhara', 1, 'Taxila', 'northern Pakistan'],
  ['STG', 'Sattagydia', 1, '', 'eastern Afghanistan', 'A land of the far east of the empire, named in Darius\'s inscriptions.'],
  ['ARC', 'Arachosia', 2, 'Kandahar', 'southern Afghanistan'],
  ['MAK', 'Maka', 1, '', 'Makran, Iran and Pakistan', 'The dry coast of the Gulf of Oman.'],
  ['HIN', 'India (Hindush)', 1, '', 'the Indus valley, Pakistan', 'The richest province, paying 360 talents of gold dust a year, Herodotus says.'],
];

export const borders = pairs(`
  PRS-ELM PRS-MED PRS-MAK ELM-BAB ELM-MED BAB-ASY BAB-ARB BAB-MED ASY-MED ASY-ARN ASY-CPD ASY-CIL ASY-EBR ASY-ARB EBR-ARB
  EBR-EGT EBR-CIL ARB-EGT EGT-LIB EGT-KUS CIL-CPD CIL-SPA CPD-ARN CPD-PHR CPD-SPA ARN-MED MED-PTH MED-HYR SPA-YAU SPA-PHR
  YAU-PHR PTH-HYR PTH-ARI PTH-KHW HYR-KHW ARI-DRN ARI-BAC ARI-ARC DRN-ARC DRN-MAK KHW-SOG KHW-SKA BAC-SOG BAC-GAN BAC-ARC
  SOG-SKA GAN-STG GAN-HIN STG-ARC STG-HIN ARC-MAK MAK-HIN PHR-SKU
`);

export const links = [
  ['$ROY', 'The Royal Road', 1, ['SPA', 'CPD', 'CIL', 'ARN', 'ASY', 'ELM']],
  ['$PGF', 'The Persian Gulf', 1, ['PRS', 'ELM', 'BAB', 'ARB', 'MAK']],
  ['$MED', 'The Mediterranean', 1, ['YAU', 'SPA', 'CIL', 'EBR', 'EGT', 'LIB', 'SKU']],
  ['$CNL', 'Darius\'s canal to the Red Sea', 1, ['EGT', 'ARB']],
  ['$OXU', 'The Oxus', 1, ['BAC', 'SOG', 'KHW']],
  ['$IND', 'The Indus', 1, ['GAN', 'STG', 'HIN']],
  ['$CAS', 'The Caspian Sea', 1, ['HYR', 'ARN', 'KHW', 'MED']],
];
