// Classical Greece (431 BC): each region at its chief town, as lat,lon. Groups colour the tiles' bands.
export const groups = [
  ['Central Greece', 'ATT MEG BOE PHO LOC DRS MLS EUB AIG'],
  ['The north-west', 'AET ACA EPI CRC KPH'],
  ['The north', 'TSL MCN CHA AMP THR CHS HEL'],
  ['The Peloponnese', 'CRN SCY ACH ELI ARC AGS LAC MES'],
  ['The islands', 'CYC CRE RHO KOS THS LMN LES CHI SAM'],
  ['Asia Minor', 'AEO ION CAR LYD'],
  ['The west', 'SRC MGR'],
];

export const seats = `
  ATT 37.98,23.73 MEG 38.00,23.34 BOE 38.32,23.32 PHO 38.48,22.50 LOC 38.68,22.85 EUB 38.46,23.60 AET 38.62,21.52
  ACA 38.68,21.32 EPI 39.55,20.79 TSL 39.64,22.42 MCN 40.76,22.52 CHA 40.36,23.30 THR 40.95,24.98 HEL 41.01,28.94
  CRN 37.91,22.88 SCY 37.98,22.71 ACH 38.20,21.85 ELI 37.80,21.45 ARC 37.50,22.38 AGS 37.63,22.73 LAC 37.08,22.43
  MES 37.17,21.92 AIG 37.75,23.43 CRC 39.62,19.92 CYC 37.40,25.27 CRE 35.06,24.95 RHO 36.25,28.00 LES 39.10,26.55
  CHI 38.38,26.04 SAM 37.73,26.83 AEO 38.77,26.95 ION 37.85,27.30 CAR 37.04,27.42 LYD 38.48,28.04 SRC 37.07,15.29
  MGR 40.47,17.24 DRS 38.66,22.43 MLS 38.80,22.48 AMP 40.82,23.85 CHS 40.23,26.40 KPH 38.25,20.65 KOS 36.89,27.29
  THS 40.78,24.71 LMN 39.87,25.06
`;

export const labels = `$AEG 39.0,25.0 $SAR 37.42,23.90 $GCO 38.16,22.50 $IOS 38.5,19.6`;

// names that would cover a neighbour's sit below (s), right (e) or left (w) of the dot instead of above it
export const sides = `MEG s BOE w PHO e LOC e DRS w EUB e AET s CRN w SCY w ARC w LAC s AIG s KPH w KOS s THS s SAM s`;
