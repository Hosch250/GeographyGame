// Classical Greece (431 BC) empire deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// A starting deck under Europe and Asia; it gives the visas for Athens, the March of the Ten Thousand and Alexander's
// march.
// The city-states, leagues and regions of the Greek world on the eve of the Peloponnesian War, from Sicily to Ionia,
// with Persian Lydia behind the Ionian coast. Sources: Thucydides; the Athenian tribute lists.
import { pairs } from './empirelib.mjs';

export const meta = { className: 'ClassicalGreeceDeck', title: 'Classical Greece', year: -431, tileSet: 'ClassicalGreece', summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.74), 0 of 2000 stalled (continent measure: 5 days, no full days, seed 11, 4 players); 14 of 48 tiles have 2 copies' };

export const provinces = [
  ['ATT', 'Attica', 2, 'Athens', 'Attica'],
  ['MEG', 'Megaris', 1, 'Megara', 'West Attica'],
  ['BOE', 'Boeotia', 2, 'Thebes', 'Boeotia'],
  ['PHO', 'Phocis', 1, 'Delphi', 'Phocis'],
  ['LOC', 'Locris', 2, 'Opus and Amphissa', 'Phthiotis and Phocis'],
  ['DRS', 'Doris', 1, 'Kytinion', 'Dorida, Phocis', 'The small upland the Spartans honoured as the homeland of the Dorians.'],
  ['MLS', 'Malis', 1, 'Trachis', 'the Spercheios valley, Phthiotis', 'Its coast held the pass of Thermopylae.'],
  ['EUB', 'Euboea', 1, 'Chalcis and Eretria', 'Euboea'],
  ['AET', 'Aetolia', 2, 'Thermon', 'Aetolia'],
  ['ACA', 'Acarnania', 1, 'Stratos', 'Acarnania'],
  ['EPI', 'Epirus', 1, 'Dodona', 'Epirus, Greece and southern Albania'],
  ['TSL', 'Thessaly', 1, 'Larissa and Pharsalus', 'Thessaly'],
  ['MCN', 'Macedon', 1, 'Aigai and Pella', 'Greek Macedonia'],
  ['CHA', 'Chalcidice', 1, 'Olynthus and Potidaea', 'Chalkidiki'],
  ['AMP', 'Amphipolis', 1, 'Amphipolis', 'the lower Strymon, eastern Macedonia', 'An Athenian colony founded in 437 BC; the historian Thucydides was exiled for losing it in 424 BC.'],
  ['THR', 'Thrace', 1, 'Abdera', 'Thrace'],
  ['HEL', 'The Hellespont', 1, 'Byzantium', 'the Dardanelles and the Bosporus'],
  ['CHS', 'The Chersonese', 1, 'Sestos', 'the Gallipoli peninsula, Turkey', 'Settled by Athenians since Miltiades ruled it in the sixth century BC.'],
  ['CRN', 'Corinthia', 2, 'Corinth', 'Corinthia'],
  ['SCY', 'Sicyon', 1, 'Sicyon', 'western Corinthia'],
  ['ACH', 'Achaea', 1, 'Patrae', 'Achaea'],
  ['ELI', 'Elis', 1, 'Elis and Olympia', 'Elis'],
  ['ARC', 'Arcadia', 2, 'Tegea and Mantinea', 'Arcadia'],
  ['AGS', 'Argolis', 2, 'Argos', 'Argolis'],
  ['LAC', 'Laconia', 1, 'Sparta', 'Laconia'],
  ['MES', 'Messenia', 1, '', 'Messenia, ruled by Sparta', 'Its people, the helots, farmed the land for Spartan masters and revolted whenever they could.'],
  ['AIG', 'Aegina', 1, 'Aegina', 'Aegina'],
  ['CRC', 'Corcyra', 1, 'Corcyra', 'Corfu'],
  ['KPH', 'Kephallenia and Zakynthos', 1, 'Same', 'Kefalonia and Zakynthos'],
  ['CYC', 'The Cyclades', 1, 'Delos', 'the Cyclades'],
  ['CRE', 'Crete', 1, 'Gortyn and Knossos', 'Crete'],
  ['RHO', 'Rhodes', 1, 'Lindos and Ialysos', 'Rhodes'],
  ['KOS', 'Kos', 1, 'Astypalaia', 'Kos', 'Home of Hippocrates, who was teaching medicine there at about this time.'],
  ['THS', 'Thasos', 1, 'Thasos', 'Thasos', 'An island rich in gold mines, which Athens forced back into its league in 463 BC.'],
  ['LMN', 'Lemnos and Imbros', 1, 'Myrina', 'Lemnos, Greece, and Gökçeada, Turkey', 'Islands held by Athenian settlers, on the grain route from the Black Sea.'],
  ['LES', 'Lesbos', 1, 'Mytilene', 'Lesbos'],
  ['CHI', 'Chios', 1, 'Chios', 'Chios'],
  ['SAM', 'Samos', 1, 'Samos', 'Samos'],
  ['AEO', 'Aeolis', 2, 'Cyme', 'the coast round İzmir\'s gulf, Turkey'],
  ['ION', 'Ionia', 2, 'Miletus and Ephesus', 'the coast south of İzmir, Turkey'],
  ['CAR', 'Caria', 2, 'Halicarnassus', 'the Bodrum peninsula, Turkey'],
  ['LYD', 'Lydia', 1, 'Sardis', 'western Turkey, a Persian satrapy'],
  ['SRC', 'Syracuse', 1, 'Syracuse', 'eastern Sicily'],
  ['MGR', 'Magna Graecia', 1, 'Taras', 'southern Italy'],
];

export const borders = pairs(`
  ATT-MEG ATT-BOE MEG-CRN MEG-BOE BOE-PHO BOE-LOC PHO-LOC PHO-AET LOC-TSL LOC-AET AET-ACA ACA-EPI EPI-TSL EPI-MCN TSL-MCN
  MCN-CHA MCN-AMP CHA-AMP AMP-THR THR-HEL THR-CHS HEL-CHS THR-THS CHS-LMN DRS-PHO DRS-LOC DRS-MLS DRS-AET MLS-LOC MLS-TSL
  MLS-AET KPH-ACA KPH-ELI KOS-CAR CRN-SCY CRN-AGS SCY-ACH SCY-ARC ACH-ELI ACH-ARC ELI-ARC ELI-MES ARC-AGS ARC-LAC ARC-MES
  AGS-LAC LAC-MES AEO-ION ION-CAR AEO-HEL AEO-LYD ION-LYD CAR-LYD
  BOE-EUB ATT-EUB ATT-AIG LES-AEO CHI-ION SAM-ION RHO-CAR CRC-EPI SRC-MGR
`);

export const links = [
  ['$AEG', 'Aegean Sea', 2, ['ATT', 'EUB', 'TSL', 'MCN', 'CHA', 'AMP', 'THR', 'THS', 'CHS', 'LMN', 'HEL', 'LES', 'CHI', 'SAM', 'AEO', 'ION', 'CAR', 'KOS', 'CYC', 'AGS', 'LAC', 'CRE', 'RHO', 'MLS']],
  ['$SAR', 'Saronic Gulf', 2, ['ATT', 'AIG', 'MEG', 'CRN', 'AGS']],
  ['$GCO', 'Gulf of Corinth', 2, ['CRN', 'SCY', 'ACH', 'PHO', 'BOE', 'LOC', 'AET', 'MEG']],
  ['$IOS', 'Ionian Sea', 2, ['CRC', 'EPI', 'ACA', 'KPH', 'ELI', 'MES', 'SRC', 'MGR']],
];
