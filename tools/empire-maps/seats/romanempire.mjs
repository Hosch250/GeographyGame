// Where each province of the Roman Empire (AD 117) sits on its map: the province's rough centre, as lat,lon. Groups
// colour the tiles' bands, in order. Links ($ codes) put their name where `labels` says.
export const groups = [
  ['Britain, Gaul and the Rhine', 'BRI GBE LUG AQU NAR GEI GES'],
  ['Hispania', 'TAR LUS BAE'],
  ['Italy, the Alps and the islands', 'ITL ALM ACO APN RAE NRC SIC SAR COR'],
  ['The Danube', 'PSU PIN DAL MSU MIN DAC'],
  ['Greece and Thrace', 'THR MCD EPI ACH'],
  ['Africa and Egypt', 'MTI MCA AFR CYR AEG'],
  ['Asia Minor', 'ASI BIT GAL LYC CIL CAP CPR'],
  ['The East', 'SYA JUD ARA AMN MES'],
];

export const seats = `
  BRI 52.5,-1.5 GBE 50,4.5 LUG 47.5,0.5 AQU 45,0 NAR 43.8,4.5 GEI 51.3,6.5 GES 48.5,8 TAR 41.5,-2 LUS 39.5,-7
  BAE 37.5,-5 ITL 42.5,12.5 ALM 44,7 ACO 45,6.8 APN 46.1,7.5 RAE 47.8,10.8 NRC 47,14 SIC 37.5,14 SAR 40,9
  COR 42.2,9.1 PSU 47,16.5 PIN 45.8,19 DAL 43.5,17.5 MSU 43.5,21.5 MIN 43.8,26 DAC 45.8,23.5 THR 41.8,26
  MCD 40.8,22 EPI 39.5,20.8 ACH 37.8,22.3 MTI 34.5,-5.5 MCA 35.8,2 AFR 35,10 CYR 32.3,22 AEG 27,31 ASI 38.5,28.5
  BIT 41.2,33 GAL 39.5,33 LYC 36.8,30.5 CIL 37,35 CAP 39,38 CPR 35,33 SYA 35,37.5 JUD 31.7,35.2 ARA 30.5,36
  AMN 40.2,44.5 MES 36.5,41
`;

export const labels = `
  $OCE 46.5,-6.5 $INT 36.2,17.5 $AGM 38.6,25.2 $ADR 42.8,15.8 $PON 43.3,34.5 $DAN 44.6,24.5 $EUP 36.0,39.3
`;

// names that would cover a neighbour's sit below (s), right (e) or left (w) of the dot instead of above it
export const sides = `NAR s NRC s ITL s DAL e MSU s MIN e ACH s SYA s`;
