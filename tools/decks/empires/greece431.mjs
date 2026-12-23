// Classical Greece (431 BC) empire deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// A starting deck under Europe and Asia; it gives the visas for Athens, the March of the Ten Thousand and Alexander's
// march.
// The city-states, leagues and regions of the Greek world on the eve of the Peloponnesian War, from Sicily to Ionia,
// with Persian Lydia behind the Ionian coast. Sources: Thucydides; the Athenian tribute lists.
import { pairs } from './empirelib.mjs';

export const meta = { className: 'ClassicalGreeceDeck', title: 'Classical Greece', year: -431, tileSet: 'ClassicalGreece', summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.78), 1 of 2000 stalled (continent measure: 5 days, no full days, seed 11, 4 players)' };

export const provinces = [
  ['ATT', 'Attica', 3, 'Athens', 'Attica'],
  ['MEG', 'Megaris', 2, 'Megara', 'West Attica'],
  ['BOE', 'Boeotia', 3, 'Thebes', 'Boeotia'],
  ['PHO', 'Phocis', 1, 'Delphi', 'Phocis'],
  ['LOC', 'Locris', 2, 'Opus and Amphissa', 'Phthiotis and Phocis'],
  ['EUB', 'Euboea', 1, 'Chalcis and Eretria', 'Euboea'],
  ['AET', 'Aetolia', 1, 'Thermon', 'Aetolia'],
  ['ACA', 'Acarnania', 1, 'Stratos', 'Acarnania'],
  ['EPI', 'Epirus', 2, 'Dodona', 'Epirus, Greece and southern Albania'],
  ['TSL', 'Thessaly', 2, 'Larissa and Pharsalus', 'Thessaly'],
  ['MCN', 'Macedon', 3, 'Aigai and Pella', 'Greek Macedonia'],
  ['CHA', 'Chalcidice', 1, 'Olynthus and Potidaea', 'Chalkidiki'],
  ['THR', 'Thrace', 1, 'Abdera', 'Thrace'],
  ['HEL', 'The Hellespont', 1, 'Byzantium', 'the Dardanelles and the Bosporus'],
  ['CRN', 'Corinthia', 3, 'Corinth', 'Corinthia'],
  ['SCY', 'Sicyon', 1, 'Sicyon', 'western Corinthia'],
  ['ACH', 'Achaea', 1, 'Patrae', 'Achaea'],
  ['ELI', 'Elis', 1, 'Elis and Olympia', 'Elis'],
  ['ARC', 'Arcadia', 3, 'Tegea and Mantinea', 'Arcadia'],
  ['AGS', 'Argolis', 2, 'Argos', 'Argolis'],
  ['LAC', 'Laconia', 2, 'Sparta', 'Laconia'],
  ['MES', 'Messenia', 1, '', 'Messenia, ruled by Sparta', 'Its people, the helots, farmed the land for Spartan masters and revolted whenever they could.'],
  ['AIG', 'Aegina', 1, 'Aegina', 'Aegina'],
  ['CRC', 'Corcyra', 1, 'Corcyra', 'Corfu'],
  ['CYC', 'The Cyclades', 1, 'Delos', 'the Cyclades'],
  ['CRE', 'Crete', 1, 'Gortyn and Knossos', 'Crete'],
  ['RHO', 'Rhodes', 1, 'Lindos and Ialysos', 'Rhodes'],
  ['LES', 'Lesbos', 1, 'Mytilene', 'Lesbos'],
  ['CHI', 'Chios', 1, 'Chios', 'Chios'],
  ['SAM', 'Samos', 1, 'Samos', 'Samos'],
  ['AEO', 'Aeolis', 2, 'Cyme', 'the coast round İzmir\'s gulf, Turkey'],
  ['ION', 'Ionia', 3, 'Miletus and Ephesus', 'the coast south of İzmir, Turkey'],
  ['CAR', 'Caria', 1, 'Halicarnassus', 'the Bodrum peninsula, Turkey'],
  ['LYD', 'Lydia', 1, 'Sardis', 'western Turkey, a Persian satrapy'],
  ['SRC', 'Syracuse', 1, 'Syracuse', 'eastern Sicily'],
  ['MGR', 'Magna Graecia', 1, 'Taras', 'southern Italy'],
];

export const borders = pairs(`
  ATT-MEG ATT-BOE MEG-CRN MEG-BOE BOE-PHO BOE-LOC PHO-LOC PHO-AET LOC-TSL LOC-AET AET-ACA ACA-EPI EPI-TSL EPI-MCN TSL-MCN
  MCN-CHA MCN-THR CHA-THR THR-HEL CRN-SCY CRN-AGS SCY-ACH SCY-ARC ACH-ELI ACH-ARC ELI-ARC ELI-MES ARC-AGS ARC-LAC ARC-MES
  AGS-LAC LAC-MES AEO-ION ION-CAR AEO-HEL AEO-LYD ION-LYD CAR-LYD
  BOE-EUB ATT-EUB ATT-AIG LES-AEO CHI-ION SAM-ION RHO-CAR CRC-EPI SRC-MGR
`);

export const links = [
  ['$AEG', 'Aegean Sea', 1, ['ATT', 'EUB', 'TSL', 'MCN', 'CHA', 'THR', 'HEL', 'LES', 'CHI', 'SAM', 'AEO', 'ION', 'CAR', 'CYC', 'AGS', 'LAC', 'CRE', 'RHO']],
  ['$SAR', 'Saronic Gulf', 1, ['ATT', 'AIG', 'MEG', 'CRN', 'AGS']],
  ['$GCO', 'Gulf of Corinth', 1, ['CRN', 'SCY', 'ACH', 'PHO', 'BOE', 'LOC', 'AET', 'MEG']],
  ['$IOS', 'Ionian Sea', 1, ['CRC', 'EPI', 'ACA', 'ELI', 'MES', 'SRC', 'MGR']],
];
