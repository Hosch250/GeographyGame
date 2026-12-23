// India in 1520 empire deck: a history deck in the Grand Tour's past (design/historical-geography.md). A starting deck
// under Asia; it gives the visas for Vijayanagara and Goa.
// The subcontinent on the eve of Babur: the Lodi sultanate, the Rajput kingdoms, Gujarat, Malwa, Bengal, the Deccan
// sultanates and Vijayanagara at its height under Krishnadevaraya, with Portuguese Goa. Each kingdom is split into its
// historic regions; borders follow the usual maps of 1520 and should be checked against an atlas.
import { pairs } from './empirelib.mjs';

export const meta = { className: 'India1520Deck', title: 'India in 1520', year: 1520, tileSet: 'India1520', summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.76), 0 of 2000 stalled (continent measure: 5 days, no full days, seed 11, 4 players); 6 of 57 tiles have 2 copies' };

export const provinces = [
  // The Lodi sultanate and the north
  ['DLH', 'Delhi', 1, 'Delhi', 'Delhi and Haryana'],
  ['AGR', 'Agra', 1, 'Agra', 'Agra, Uttar Pradesh'],
  ['DOA', 'The Doab', 1, 'Kanauj', 'western Uttar Pradesh'],
  ['JNP', 'Jaunpur', 1, 'Jaunpur', 'eastern Uttar Pradesh'],
  ['AWD', 'Awadh', 1, 'Ayodhya', 'central Uttar Pradesh'],
  ['BHA', 'Bihar', 1, 'Patna', 'Bihar'],
  ['LHR', 'Lahore', 1, 'Lahore', 'Punjab'],
  ['MUL', 'Multan', 1, 'Multan', 'southern Punjab, Pakistan'],
  ['SND', 'Sindh', 1, 'Thatta', 'Sindh, Pakistan'],
  ['KSM', 'Kashmir', 1, 'Srinagar', 'Kashmir'],
  ['KBL', 'Kabul', 1, 'Kabul', 'eastern Afghanistan, held by Babur'],
  ['KMN', 'Kumaon', 1, 'Champawat', 'Uttarakhand'],
  // Rajputana, Gujarat, Malwa
  ['MEW', 'Mewar', 1, 'Chittor', 'southern Rajasthan'],
  ['MRW', 'Marwar', 1, 'Jodhpur', 'western Rajasthan'],
  ['AMB', 'Amber', 1, 'Amber', 'Jaipur, Rajasthan'],
  ['JSL', 'Jaisalmer', 1, 'Jaisalmer', 'Jaisalmer, Rajasthan'],
  ['GWL', 'Gwalior', 1, 'Gwalior', 'Gwalior, Madhya Pradesh'],
  ['GUJ', 'Gujarat', 2, 'Ahmedabad', 'Gujarat'],
  ['KTH', 'Kathiawar', 1, 'Junagadh', 'Saurashtra, Gujarat'],
  ['MLW', 'Malwa', 1, 'Mandu', 'western Madhya Pradesh'],
  ['KND', 'Khandesh', 1, 'Burhanpur', 'northern Maharashtra'],
  ['GDW', 'Gondwana', 1, 'Garha', 'eastern Madhya Pradesh'],
  ['BND', 'Bundelkhand', 1, 'Orchha', 'Bundelkhand'],
  // The east
  ['BNG', 'Bengal', 2, 'Gaur', 'West Bengal and Bangladesh'],
  ['SNG', 'Sonargaon', 1, 'Sonargaon', 'eastern Bangladesh'],
  ['KMR', 'Kamarupa', 1, 'Kamata', 'Assam'],
  ['AHM', 'Ahom kingdom', 1, 'Charaideo', 'upper Assam'],
  ['ODS', 'Odisha', 1, 'Cuttack', 'Odisha, under the Gajapatis'],
  ['TRP', 'Tripura', 1, 'Udaipur', 'Tripura'],
  // The Deccan
  ['AHN', 'Ahmadnagar', 1, 'Ahmadnagar', 'western Maharashtra'],
  ['BRR', 'Berar', 1, 'Ellichpur', 'Vidarbha, Maharashtra'],
  ['BDR', 'Bidar', 1, 'Bidar', 'Bidar, Karnataka'],
  ['BJP', 'Bijapur', 1, 'Bijapur', 'northern Karnataka'],
  ['GLK', 'Golconda', 1, 'Golconda', 'Telangana'],
  ['KNK', 'Konkan', 1, 'Dabhol', 'the Konkan coast'],
  ['GOA', 'Goa', 1, 'Velha Goa', 'Goa, Portuguese from 1510'],
  // Vijayanagara and the south
  ['VJN', 'Vijayanagara', 1, 'Hampi', 'central Karnataka'],
  ['RCR', 'Raichur Doab', 1, 'Raichur', 'Raichur, taken from Bijapur in 1520'],
  ['ANT', 'Andhra coast', 1, 'Kondavidu', 'coastal Andhra Pradesh'],
  ['PNK', 'Penukonda', 1, 'Penukonda', 'Rayalaseema, Andhra Pradesh'],
  ['CDR', 'Chandragiri', 1, 'Chandragiri', 'Tirupati and Chittoor'],
  ['TND', 'Tondaimandalam', 1, 'Kanchipuram', 'northern Tamil Nadu'],
  ['TNJ', 'Thanjavur', 1, 'Thanjavur', 'the Kaveri delta, Tamil Nadu'],
  ['MDR', 'Madurai', 1, 'Madurai', 'southern Tamil Nadu'],
  ['MSU', 'Mysore', 2, 'Srirangapatna', 'southern Karnataka'],
  ['TLV', 'Tulu Nadu', 1, 'Barkur', 'coastal Karnataka'],
  ['CLC', 'Calicut', 1, 'Calicut', 'northern Kerala, under the Zamorin'],
  ['CCH', 'Cochin', 1, 'Cochin', 'central Kerala, Portuguese ally'],
  ['VND', 'Venad', 1, 'Kollam', 'southern Kerala'],
  ['KTE', 'Kotte', 1, 'Kotte', 'western Sri Lanka'],
  ['JFN', 'Jaffna', 1, 'Nallur', 'northern Sri Lanka'],
];

export const borders = pairs(`
  DLH-AGR DLH-DOA DLH-LHR DLH-AMB DLH-KMN AGR-DOA AGR-GWL AGR-AMB AGR-BND DOA-AWD DOA-KMN AWD-JNP AWD-KMN JNP-BHA JNP-BND
  BHA-BNG LHR-MUL LHR-KSM LHR-KBL MUL-SND MUL-JSL MUL-KBL SND-JSL SND-KTH
  MEW-MRW MEW-AMB MEW-GUJ MEW-MLW MEW-GWL MRW-JSL MRW-AMB MRW-GUJ AMB-GWL GWL-MLW GWL-BND GUJ-KTH GUJ-MLW GUJ-KND GUJ-AHN
  MLW-KND MLW-GDW MLW-BND KND-BRR KND-AHN GDW-BND GDW-BRR GDW-ODS GDW-JNP GDW-BHA
  BNG-SNG BNG-KMR BNG-ODS SNG-TRP SNG-KMR KMR-AHM ODS-GLK ODS-ANT
  AHN-BRR AHN-BDR AHN-BJP AHN-KNK BRR-BDR BRR-GLK BDR-GLK BDR-BJP BJP-KNK BJP-GOA BJP-RCR BJP-VJN GLK-RCR GLK-ANT GLK-PNK
  KNK-GOA GOA-VJN GOA-TLV
  VJN-RCR VJN-PNK VJN-MSU VJN-TLV RCR-PNK PNK-ANT PNK-CDR PNK-MSU CDR-ANT CDR-TND CDR-MSU TND-TNJ TND-MSU TNJ-MDR TNJ-MSU
  MDR-MSU MDR-VND MSU-TLV MSU-CLC TLV-CLC CLC-CCH CCH-VND CCH-MDR
`);

export const links = [
  ['$GNG', 'The Ganges', 1, ['DOA', 'AWD', 'JNP', 'BHA', 'BNG']],
  ['$IDS', 'The Indus', 1, ['KBL', 'LHR', 'MUL', 'SND']],
  ['$ARB', 'Arabian Sea', 2, ['SND', 'KTH', 'GUJ', 'KNK', 'GOA', 'TLV', 'CLC', 'CCH']],
  ['$BOB', 'Bay of Bengal', 2, ['SNG', 'BNG', 'ODS', 'ANT', 'TND', 'TNJ', 'JFN']],
  ['$PLK', 'Palk Strait', 1, ['MDR', 'JFN', 'KTE', 'VND']],
  ['$GTR', 'The Grand Trunk Road', 2, ['KBL', 'LHR', 'DLH', 'AGR', 'JNP', 'BHA', 'BNG']],
];
