// The Abbasid Caliphate (850): each province at its capital, or its rough centre where it had none, as lat,lon.
// Groups colour the tiles' bands.
export const groups = [
  ['Iraq and the Jazira', 'SWD BSR JAZ DMU DBK KHZ'],
  ['Syria and the frontier', 'QIN THG HMS DMS URD FIL'],
  ['Africa', 'MIS BRQ IFR'],
  ['Arabia', 'HJZ YMM YMN HDR BAH UMN'],
  ['Iran and the Caucasus', 'JIB AZR ARN ARR TFL FRS KRM TAB JRJ QUM'],
  ['The east', 'SIS MKR SND KHU HRT TKH TRX SHS FRG KHW'],
];

export const seats = `
  SWD 33.34,44.40 JIB 34.80,48.52 AZR 38.25,48.29 ARN 40.00,44.58 JAZ 36.34,43.13 QIN 36.20,37.16 THG 36.92,34.89
  HMS 34.73,36.72 DMS 33.51,36.29 URD 32.79,35.53 FIL 31.93,34.87 MIS 30.01,31.23 BRQ 32.50,20.90 IFR 35.68,10.10
  HJZ 21.42,39.83 YMM 24.60,46.70 YMN 15.35,44.21 BAH 25.40,49.60 UMN 22.93,57.53 KHZ 31.32,48.67 FRS 29.61,52.53
  KRM 29.45,55.68 SIS 30.96,61.86 MKR 26.0,62.0 SND 25.89,68.78 KHU 36.21,58.80 TRX 39.65,66.98 KHW 41.70,60.75
  TAB 36.47,52.35 JRJ 36.84,54.43 BSR 30.51,47.81 DMU 35.95,39.01 DBK 37.91,40.24 ARR 40.38,47.12 TFL 41.69,44.80
  HDR 16.05,49.00 HRT 34.35,62.20 TKH 36.76,66.90 SHS 41.30,69.24 FRG 40.95,71.45 QUM 36.17,54.34
`;

export const labels = `$TIG 32.4,45.4 $PGF 27.0,51.0 $MED 33.5,31.0 $RED 22.0,38.0 $KHR 35.5,56.0 $CAS 41.0,51.0 $ARS 20.0,62.0`;

// names that would cover a neighbour's sit below (s), right (e) or left (w) of the dot instead of above it
export const sides = `BSR w ARN w DMU s QIN w THG w HMS w DMS e URD e FIL w HJZ s KHZ e SHS w FRG s TAB w QUM e`;
