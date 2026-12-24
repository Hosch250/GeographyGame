// The Achaemenid Persian Empire (500 BC): each satrapy at its capital, or its rough centre where it had none, as
// lat,lon. Groups colour the tiles' bands.
export const groups = [
  ['The heartland', 'PRS ELM MED CRM SAG'],
  ['Mesopotamia and Syria', 'BAB ASY EBR ARB KYP'],
  ['Africa', 'EGT LIB KUS'],
  ['Anatolia and Thrace', 'CIL CPD ARN SPA YAU KRA LYC PHR PAP CLC SKU'],
  ['The upper satrapies', 'PTH HYR ARI MRG DRN KHW BAC SOG SKA'],
  ['The Indian frontier', 'GAN STG ARC MAK HIN'],
];

export const seats = `
  PRS 29.93,52.89 ELM 32.19,48.25 BAB 32.54,44.42 ASY 36.19,44.01 EBR 33.51,36.29 ARB 28.5,37.5 EGT 29.85,31.25
  LIB 32.50,20.90 KUS 18.53,31.82 CIL 36.92,34.89 CPD 38.72,35.48 ARN 38.50,43.35 MED 34.80,48.52 SPA 38.48,28.04
  YAU 37.53,27.28 PHR 40.25,28.00 SKU 41.7,26.5 PTH 37.0,58.0 HYR 36.84,54.43 ARI 34.35,62.20 DRN 31.0,61.6
  KHW 41.5,60.5 BAC 36.76,66.90 SOG 39.65,66.98 SKA 44.0,68.0 GAN 33.75,72.83 STG 34.5,69.2 ARC 31.62,65.71
  MAK 26.5,61.5 HIN 26.0,68.5 CRM 30.29,57.08 SAG 33.0,55.0 KYP 35.18,33.90 PAP 41.3,33.8 CLC 42.2,42.3
  KRA 37.32,27.78 LYC 36.36,29.32 MRG 37.66,62.19
`;

export const labels = `$ROY 38.0,38.0 $PGF 27.5,51.5 $MED 34.0,31.5 $CNL 30.4,32.3 $OXU 39.5,63.6 $IND 27.5,68.2 $CAS 41.0,51.0 $BLS 42.6,35.0`;

// names that would cover a neighbour's sit below (s), right (e) or left (w) of the dot instead of above it
export const sides = `EBR s EGT s CIL s YAU w KRA e LYC s`;
