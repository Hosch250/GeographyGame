// The Byzantine Empire (1025): each theme at its seat, as lat,lon. Groups colour the tiles' bands.
export const groups = [
  ['The Balkans', 'TRK MKE STR TSA BUL PRS SIR DRA NIK HLL PEL DLM'],
  ['The seas and overseas', 'KEF CHS LGB CLB CRT CPS SAM AGE'],
  ['Western Anatolia', 'OPT OPS BUK THK ANT KIB SEL'],
  ['Northern Anatolia', 'PAP ARK CLD KOL CHR CPD'],
  ['The eastern frontier', 'TAR ANC LYK MLN MSP TRN IBR VAS'],
];

export const seats = `
  TRK 41.01,28.98 MKE 41.68,26.56 STR 41.09,23.55 TSA 40.64,22.94 BUL 42.00,21.43 PRS 44.12,27.26 SIR 44.97,19.61
  DRA 41.32,19.45 NIK 38.39,21.83 HLL 38.32,23.32 PEL 37.91,22.88 KEF 38.18,20.49 DLM 44.12,15.23 CHS 44.61,33.49
  LGB 41.12,16.87 CLB 38.11,15.65 CRT 35.34,25.13 CPS 35.17,33.36 SAM 38.42,27.14 AGE 39.10,26.55 OPT 40.77,29.92
  OPS 40.43,29.72 BUK 39.93,32.86 PAP 40.60,33.62 ARK 40.65,35.83 CLD 41.00,39.72 KOL 40.27,38.42 CHR 38.73,35.48
  CPD 38.37,34.03 ANT 39.02,31.29 THK 37.94,27.34 KIB 36.89,30.71 SEL 36.38,33.93 TAR 36.92,34.89 ANC 36.20,36.16
  LYK 38.21,37.20 MLN 38.35,38.31 MSP 39.60,39.03 TRN 38.74,41.50 IBR 39.91,41.27 VAS 38.50,43.38
`;

export const labels = `$AEG 39.0,25.0 $MED 34.5,29.5 $ION 39.5,18.5 $BLK 43.2,34.5 $DAN 43.75,25.0 $EGN 40.9,21.6`;

// names that would cover a neighbour's sit below (s), right (e) or left (w) of the dot instead of above it
export const sides = `TRK w TSA s PEL s KEF s OPS s PAP w THK s LYK s`;
