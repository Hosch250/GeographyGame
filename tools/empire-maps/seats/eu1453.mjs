// Europe in 1453: each realm at its capital, as lat,lon. Groups colour the tiles' bands.
export const groups = [
  ['The British Isles', 'ENG SCO IRE'],
  ['France and Burgundy', 'FRC BRE BUR LOR'],
  ['The Empire', 'RHI PAL SWB SWI ATR BAV SAX BRU BRD POM BOH'],
  ['Italy', 'SAV MIL GEN VNC FLO PAP NAP SCL'],
  ['Iberia', 'CAS ARA PTG NAV GRA'],
  ['The north', 'DEN SWD NRW TEU LIV'],
  ['The east', 'HNG PLN LIT NOV MSC KZN HOR CRM'],
  ['The Balkans and the Levant', 'MOL WAL SER BOS LEZ OTT MOR TRE KAR CYK RHD'],
];

export const seats = `
  ENG 51.51,-0.13 SCO 55.95,-3.19 IRE 53.35,-6.26 FRC 48.86,2.35 BRE 47.22,-1.55 BUR 50.85,4.35 LOR 48.69,6.18
  RHI 50.94,6.96 PAL 49.40,8.69 SWB 48.78,9.18 SWI 47.05,8.31 SAV 45.57,5.92 MIL 45.46,9.19 GEN 44.41,8.93
  VNC 45.44,12.33 FLO 43.77,11.26 PAP 41.90,12.50 NAP 40.85,14.27 SCL 38.12,13.36 CAS 41.65,-4.72 ARA 41.65,-0.88
  PTG 38.72,-9.14 NAV 42.82,-1.64 GRA 37.18,-3.60 ATR 48.21,16.37 BAV 48.14,11.58 SAX 51.05,13.74 BRU 52.27,10.52
  BRD 52.52,13.40 POM 53.43,14.55 BOH 50.08,14.42 HNG 47.50,19.04 PLN 50.06,19.94 LIT 54.69,25.28 TEU 54.04,19.03
  LIV 56.95,24.11 NOV 58.52,31.27 MSC 55.75,37.62 KZN 55.79,49.12 HOR 47.8,46.5 CRM 44.75,33.87 MOL 47.65,26.26
  WAL 44.93,25.46 SER 44.66,20.93 BOS 44.10,18.20 LEZ 41.51,19.79 OTT 41.01,28.98 MOR 37.07,22.37 TRE 41.00,39.72
  KAR 37.87,32.48 CYK 35.17,33.36 RHD 36.43,28.22 DEN 55.68,12.57 SWD 59.33,18.07 NRW 59.91,10.75
`;

export const labels = `$ATL 46.0,-10.0 $NSE 56.0,3.5 $BAL 56.5,18.5 $MED 38.5,5.5 $ADR 43.0,15.0 $BLK 43.2,34.0 $DAN 43.9,24.5`;

// names that would cover a neighbour's sit below (s), right (e) or left (w) of the dot instead of above it
export const sides = `BUR w LOR s CAS s BRU w BRD e BOH s WAL s`;
