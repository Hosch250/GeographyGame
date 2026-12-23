// Byzantine Empire (1025) empire deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// starting deck under Europe and Asia; it gives the visas for Constantinople and the Viking road east.
// The themes at the death of Basil II, the empire's medieval high point. Theme borders shifted often and are known
// only roughly; the borders here follow the usual maps of 1025 and should be checked against an atlas.
import { pairs } from './empirelib.mjs';

export const meta = { className: 'ByzantineEmpireDeck', title: 'Byzantine Empire', year: 1025, tileSet: 'ByzantineEmpire', summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.71), 0 of 2000 stalled (continent measure: 5 days, no full days, seed 11, 4 players); 13 of 47 tiles have 2 copies' };

export const provinces = [
  // Europe
  ['TRK', 'Thrace', 1, 'Constantinople', 'European Turkey'],
  ['MKE', 'Macedonia', 1, 'Adrianople', 'south-eastern Bulgaria and Edirne'],
  ['STR', 'Strymon', 1, 'Serres', 'eastern Greek Macedonia'],
  ['TSA', 'Thessalonica', 1, 'Thessalonica', 'central Greek Macedonia'],
  ['BUL', 'Bulgaria', 2, 'Skopje', 'North Macedonia, western Bulgaria and southern Serbia'],
  ['PRS', 'Paristrion', 1, 'Dorostolon', 'north-eastern Bulgaria and Dobruja'],
  ['SIR', 'Sirmium', 1, 'Sirmium', 'northern Serbia'],
  ['DRA', 'Dyrrhachium', 1, 'Dyrrhachium', 'central Albania'],
  ['NIK', 'Nikopolis', 1, 'Naupaktos', 'Epirus and Aetolia'],
  ['HLL', 'Hellas', 2, 'Thebes', 'central Greece and Thessaly'],
  ['PEL', 'Peloponnese', 1, 'Corinth', 'the Peloponnese'],
  ['KEF', 'Kephallenia', 1, 'Kephallenia', 'the Ionian Islands'],
  ['DLM', 'Dalmatia', 1, 'Zara', 'the Dalmatian coast towns, Croatia'],
  ['CHS', 'Cherson', 1, 'Cherson', 'south-western Crimea'],
  ['LGB', 'Longobardia', 1, 'Bari', 'Apulia'],
  ['CLB', 'Calabria', 1, 'Reggio', 'Calabria'],
  ['CRT', 'Crete', 1, 'Chandax', 'Crete'],
  ['CPS', 'Cyprus', 1, 'Nicosia', 'Cyprus'],
  ['SAM', 'Samos', 1, 'Smyrna', 'Samos and the coast round İzmir'],
  ['AGE', 'Aegean Sea', 1, 'Mytilene', 'Lesbos, Chios, Lemnos and the Dardanelles'],
  // Asia Minor and the east
  ['OPT', 'Optimatoi', 1, 'Nicomedia', 'İzmit and Kocaeli'],
  ['OPS', 'Opsikion', 1, 'Nicaea', 'Bursa and İznik'],
  ['BUK', 'Boukellarion', 2, 'Ancyra', 'Ankara and Bolu'],
  ['PAP', 'Paphlagonia', 1, 'Gangra', 'Kastamonu and Sinop'],
  ['ARK', 'Armeniakon', 2, 'Amaseia', 'Amasya and Samsun'],
  ['CLD', 'Chaldia', 1, 'Trebizond', 'Trabzon'],
  ['KOL', 'Koloneia', 2, 'Koloneia', 'Şebinkarahisar'],
  ['CHR', 'Charsianon', 2, 'Caesarea', 'Kayseri and Yozgat'],
  ['CPD', 'Cappadocia', 1, 'Koron', 'Niğde and Aksaray'],
  ['ANT', 'Anatolikon', 2, 'Amorion', 'Afyon and Konya'],
  ['THK', 'Thrakesion', 2, 'Ephesus', 'western Turkey'],
  ['KIB', 'Kibyrrhaiotai', 1, 'Attaleia', 'Antalya'],
  ['SEL', 'Seleukeia', 1, 'Seleukeia', 'Silifke'],
  ['TAR', 'Tarsus', 1, 'Tarsus', 'Cilicia, round Adana'],
  ['ANC', 'Antioch', 1, 'Antioch', 'Hatay'],
  ['LYK', 'Lykandos', 1, 'Lykandos', 'Elbistan'],
  ['MLN', 'Melitene', 1, 'Melitene', 'Malatya'],
  ['MSP', 'Mesopotamia', 1, 'Kamacha', 'Erzincan'],
  ['TRN', 'Taron', 1, 'Mush', 'Muş'],
  ['IBR', 'Iberia', 1, 'Theodosiopolis', 'Erzurum and Tao'],
  ['VAS', 'Vaspurakan', 1, 'Van', 'Van, annexed in 1021'],
];

export const borders = pairs(`
  TRK-MKE MKE-STR MKE-BUL MKE-PRS STR-TSA STR-BUL TSA-BUL TSA-HLL BUL-HLL BUL-NIK BUL-DRA BUL-SIR BUL-PRS DRA-NIK NIK-HLL
  HLL-PEL LGB-CLB OPT-OPS OPT-BUK OPS-THK OPS-ANT OPS-BUK BUK-PAP BUK-ARK BUK-CHR BUK-ANT PAP-ARK ARK-CHR ARK-KOL ARK-CLD
  CLD-KOL CLD-IBR KOL-CHR KOL-MLN KOL-MSP CHR-CPD CHR-LYK CPD-ANT CPD-LYK CPD-TAR ANT-THK ANT-KIB ANT-SEL THK-KIB KIB-SEL
  SEL-TAR TAR-LYK TAR-ANC LYK-MLN MLN-MSP MLN-TRN MSP-TRN MSP-IBR TRN-VAS TRN-IBR VAS-IBR
  TRK-OPT KEF-NIK SAM-THK AGE-THK
`);

export const links = [
  ['$AEG', 'Aegean Sea', 2, ['TRK', 'STR', 'TSA', 'HLL', 'PEL', 'AGE', 'SAM', 'THK', 'CRT', 'OPS']],
  ['$MED', 'Mediterranean Sea', 2, ['PEL', 'CRT', 'CPS', 'KIB', 'SEL', 'TAR', 'ANC', 'CLB']],
  ['$ION', 'Ionian and Adriatic', 2, ['DRA', 'NIK', 'KEF', 'DLM', 'LGB', 'CLB', 'PEL']],
  ['$BLK', 'Black Sea', 2, ['TRK', 'PRS', 'CHS', 'OPT', 'PAP', 'ARK', 'CLD']],
  ['$DAN', 'Danube', 1, ['SIR', 'BUL', 'PRS']],
  ['$EGN', 'Via Egnatia', 2, ['DRA', 'BUL', 'TSA', 'STR', 'MKE', 'TRK']],
];
