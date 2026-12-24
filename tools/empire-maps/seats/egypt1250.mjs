// Egypt of the pharaohs (1250 BC): each nome at its capital along the Nile, and the lands beyond at their chief
// place or rough centre, as lat,lon. Groups colour the tiles' bands.
export const groups = [
  ['Upper Egypt', 'U01 U02 U03 U04 U05 U06 U07 U08 U09 U10 U11'],
  ['Middle Egypt', 'U12 U13 U14 U15 U16 U17 U18 U19 U20 U21 U22 FAY'],
  ['The Delta', 'L01 L02 L03 L04 L05 L06 L07 L08 L09 L10 L11 L12 L13 L14 L15 L16 L17 L18 L19 L20'],
  ['Nubia, the oases and the deserts', 'WAW KSH KHA DKH FRF BAH EDS THN'],
  ['Sinai and Canaan', 'SIN KNN UPE AMR'],
];

export const seats = `
  U01 24.09,32.89 U02 24.98,32.87 U03 25.10,32.78 U04 25.70,32.64 U05 25.99,32.82 U06 26.14,32.67 U07 26.03,32.28
  U08 26.18,31.92 U09 26.56,31.75 U10 26.90,31.52 U11 27.12,31.22 U12 27.33,31.08 U13 27.18,31.18 U14 27.44,30.82
  U15 27.78,30.80 U16 27.93,30.87 U17 28.43,30.82 U18 28.80,30.92 U19 28.54,30.66 U20 29.09,30.93 U21 29.39,31.16
  U22 29.42,31.25 L01 29.85,31.25 L02 30.12,31.13 L03 31.04,30.47 L04 30.79,31.00 L05 30.97,30.77 L06 31.09,30.95
  L07 31.20,30.55 L08 30.55,32.10 L09 30.90,31.20 L10 30.47,31.18 L11 30.70,31.38 L12 30.97,31.25 L13 30.13,31.31
  L14 30.94,32.30 L15 30.95,31.42 L16 30.96,31.52 L17 31.26,31.57 L18 30.57,31.51 L19 30.80,31.83 L20 30.55,31.62
  FAY 29.31,30.84 WAW 22.65,32.05 KSH 18.53,31.82 KHA 25.45,30.55 DKH 25.50,29.00 FRF 27.06,27.97 BAH 28.35,28.86
  EDS 25.5,34.0 SIN 29.04,33.46 THN 31.0,28.0 KNN 31.50,34.45 UPE 33.62,35.82 AMR 34.6,36.1
`;

export const labels = `$NUP 25.35,32.55 $NMD 28.1,30.95 $DLT 31.25,31.0 $MED 31.9,30.5 $WHR 31.05,33.2 $RED 26.5,34.6`;

// names that would cover a neighbour's sit below (s), right (e) or left (w) of the dot instead of above it
export const sides = `
  U02 s U03 w U04 s U05 e U07 w U08 w U09 e U10 e U11 e U12 e U13 w U14 w U15 w U17 e U18 e U20 e U21 e L01 e
  L02 w L03 w L04 w L05 w L06 w L08 e L09 s L10 w L11 w L12 e L13 e L14 e L18 s L19 e L20 s FAY w DKH s BAH w
`;
