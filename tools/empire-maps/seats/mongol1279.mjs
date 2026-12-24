// The Mongol empire in 1279: each land at its seat, or its rough middle where it had none, as lat,lon.
// Groups follow the four khanates.
export const groups = [
  ['Mongolia', 'KRK KNT ALT TVA BKL'],
  ['The Yuan', 'ZHL SHD LYG HNN SXI GNS SCN YUN JZH JXI HGG TBT GRY'],
  ['The Chagatai khanate', 'UYG KSH ALM ZTS MWN FRG BLK'],
  ['The Ilkhanate', 'KHR AZB IRJ IRA FRS KRN DYB RUM GRG ARN MZN'],
  ['The Golden Horde', 'SRY BLG CRM DSK KHZ WHH SBR VLD NVG KYV RYZ DRB'],
];

export const seats = `
  KRK 47.20,102.80 KNT 47.60,109.80 ALT 48.00,91.60 TVA 51.70,94.40 BKL 52.30,107.20 ZHL 39.90,116.40
  SHD 42.36,116.18 LYG 41.27,123.17 HNN 34.80,114.31 SXI 34.26,108.94 GNS 38.93,100.45 SCN 30.66,104.07
  YUN 25.04,102.71 JZH 30.27,120.15 JXI 28.68,115.86 HGG 30.55,114.30 TBT 28.91,88.02 GRY 37.97,126.55
  UYG 42.85,89.53 KSH 39.47,75.99 ALM 44.10,80.50 ZTS 42.75,75.25 MWN 39.65,66.96 FRG 40.78,72.34
  BLK 36.76,66.90 KHR 36.21,58.80 AZB 38.08,46.29 IRJ 32.65,51.67 IRA 33.31,44.36 FRS 29.59,52.58
  KRN 30.28,57.08 DYB 37.31,40.74 RUM 37.87,32.48 GRG 41.72,44.79 ARN 40.51,43.57 MZN 36.47,52.35
  SRY 47.43,47.25 BLG 54.98,49.06 CRM 45.04,35.10 DSK 47.00,34.00 KHZ 42.33,59.15 WHH 44.20,67.30
  SBR 55.00,68.00 VLD 56.13,40.40 NVG 58.52,31.27 KYV 50.45,30.52 RYZ 54.63,39.74 DRB 42.06,48.29
`;

export const labels = `$YAM 45.6,98.0 $SLK 40.2,80.0 $CAS 42.0,50.8 $BLS 43.2,34.5 $VLG 50.5,45.6 $GCN 34.6,117.6`;

// names that would cover a neighbour's sit below (s), right (e) or left (w) of the dot instead of above it
export const sides = `ZHL e SXI s KSH s KHR s DYB s GRG w ARN e KHZ s RYZ s`;
