// Europe in 1914, on the eve of the First World War: each state at its capital, as lat,lon. Groups colour the
// tiles' bands.
export const groups = [
  ['The west', 'UKG ERN FRC SPN PTG GBT ANR MNC BLG NTH LXB'],
  ['Central Europe', 'SWI LCH GER BAV ALS OST BHM GAL HNG CRT BSN ITY SMA MLA'],
  ['The north', 'ICL DNM NRW SWD FNL'],
  ['The Russian Empire', 'RSE BLT CPL'],
  ['The Balkans', 'ROM BUL SER MTG ALN GRE OTT'],
];

export const seats = `
  UKG 51.51,-0.13 FRC 48.86,2.35 SPN 40.42,-3.70 PTG 38.72,-9.14 ANR 42.51,1.52 MNC 43.73,7.42 BLG 50.85,4.35
  NTH 52.37,4.90 LXB 49.61,6.13 SWI 46.95,7.45 LCH 47.14,9.52 GER 52.52,13.40 OST 48.21,16.37 HNG 47.50,19.04
  BSN 43.86,18.41 ITY 41.90,12.50 SMA 43.94,12.45 DNM 55.68,12.57 NRW 59.91,10.75 SWD 59.33,18.07 FNL 60.17,24.94
  RSE 59.94,30.32 CPL 52.23,21.01 ROM 44.43,26.10 BUL 42.70,23.32 SER 44.82,20.46 MTG 42.39,18.92 ALN 41.32,19.45
  GRE 37.98,23.73 OTT 41.01,28.98 ERN 53.35,-6.26 ICL 64.15,-21.94 GBT 36.14,-5.35 MLA 35.90,14.51 BHM 50.09,14.42
  GAL 49.84,24.03 CRT 45.81,15.98 BAV 48.14,11.58 ALS 48.58,7.75 BLT 56.95,24.11
`;

export const labels = `$ATL 46.0,-10.0 $NSE 56.0,3.5 $BAL 56.5,18.5 $MED 38.0,5.0 $ADR 43.0,15.0 $BLK 43.2,34.0 $DAN 44.0,24.5 $ORX 45.3,21.6 $NRD 52.6,17.0`;

// names that would cover a neighbour's sit below (s), right (e) or left (w) of the dot instead of above it
export const sides = `SWI w LCH e GER s FNL s CPL s SER e MTG w`;
