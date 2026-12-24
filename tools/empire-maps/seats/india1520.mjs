// India in 1520: each kingdom or province at its capital, as lat,lon. Groups follow the great powers of the day.
export const groups = [
  ['The Lodi sultanate', 'DLH AGR DOA JNP AWD BHA GWL BND'],
  ['The north-west', 'LHR MUL SND KSM KBL KMN'],
  ['Rajputana', 'MEW MRW AMB JSL'],
  ['The western sultanates', 'GUJ KTH MLW KND GDW'],
  ['The east', 'BNG SNG KMR AHM ODS TRP'],
  ['The Deccan sultanates', 'AHN BRR BDR BJP GLK KNK GOA'],
  ['Vijayanagara and the south', 'VJN RCR ANT PNK CDR TND TNJ MDR MSU TLV CLC CCH VND KTE JFN'],
];

export const seats = `
  DLH 28.61,77.21 AGR 27.18,78.01 DOA 27.05,79.92 JNP 25.75,82.68 AWD 26.80,82.20 BHA 25.59,85.14
  LHR 31.55,74.34 MUL 30.20,71.47 SND 24.75,67.92 KSM 34.08,74.80 KBL 34.53,69.17 KMN 29.33,80.09
  MEW 24.89,74.65 MRW 26.24,73.02 AMB 26.99,75.85 JSL 26.91,70.91 GWL 26.23,78.18 GUJ 23.02,72.57
  KTH 21.52,70.46 MLW 22.35,75.39 KND 21.31,76.23 GDW 23.17,79.93 BND 25.35,78.64 BNG 24.87,88.13
  SNG 23.65,90.60 KMR 26.32,89.45 AHM 26.94,94.80 ODS 20.46,85.88 TRP 23.53,91.48 AHN 19.09,74.74
  BRR 21.26,77.51 BDR 17.91,77.52 BJP 16.83,75.71 GLK 17.38,78.40 KNK 17.57,73.18 GOA 15.50,73.91
  VJN 15.33,76.46 RCR 16.21,77.36 ANT 16.25,80.25 PNK 14.08,77.60 CDR 13.59,79.32 TND 12.83,79.70
  TNJ 10.79,79.14 MDR 9.93,78.12 MSU 12.42,76.68 TLV 13.47,74.75 CLC 11.25,75.78 CCH 9.97,76.32
  VND 8.89,76.61 KTE 6.89,79.90 JFN 9.67,80.02
`;

export const labels = `$GNG 25.4,83.5 $IDS 27.5,68.5 $ARB 17.0,69.0 $BOB 16.0,86.5 $PLK 9.9,79.6 $GTR 28.4,79.5`;

// names that would cover a neighbour's sit below (s), right (e) or left (w) of the dot instead of above it
export const sides = `KND s SNG w TRP s GLK s JFN s`;
