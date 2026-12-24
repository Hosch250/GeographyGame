// Europe in 1648, after Westphalia: each state at its capital, as lat,lon. Groups colour the tiles' bands.
export const groups = [
  ['The British Isles', 'ENG SCO IRE'],
  ['The west', 'FRC SPN PTG SNL DUT FCH LOR'],
  ['Italy and the Alps', 'SWI SAV MIL GEN VNC TUS PAP NAP SCL SAR RAG'],
  ['The Empire', 'ATR BOH BAV FRK SWB PAL RHI HES SAX BRU BRD MEC'],
  ['The north', 'SPO DPR DEN NRW SWD CRL'],
  ['The east', 'PLN LIT MSC CRM OTT HNG TRA MOL WAL'],
];

export const seats = `
  ENG 51.51,-0.13 SCO 55.95,-3.19 IRE 53.35,-6.26 FRC 48.86,2.35 SPN 40.42,-3.70 PTG 38.72,-9.14 SNL 50.85,4.35
  DUT 52.08,4.30 FCH 47.09,5.49 LOR 48.69,6.18 SWI 46.95,7.45 SAV 45.07,7.69 MIL 45.46,9.19 GEN 44.41,8.93
  VNC 45.44,12.33 TUS 43.77,11.26 PAP 41.90,12.50 NAP 40.85,14.27 SCL 38.12,13.36 SAR 39.22,9.11 ATR 48.21,16.37
  BOH 50.08,14.42 BAV 48.14,11.58 FRK 49.79,9.95 SWB 48.78,9.18 PAL 49.40,8.69 RHI 50.94,6.96 HES 51.31,9.48
  SAX 51.05,13.74 BRU 52.62,10.08 BRD 52.52,13.40 MEC 53.63,11.41 SPO 53.43,14.55 DPR 54.71,20.51 DEN 55.68,12.57
  NRW 59.91,10.75 SWD 59.33,18.07 PLN 52.23,21.01 LIT 54.69,25.28 CRL 56.65,23.72 MSC 55.75,37.62 CRM 44.75,33.86
  OTT 41.01,28.98 HNG 48.15,17.11 TRA 46.07,23.58 MOL 47.16,27.59 WAL 44.93,25.46 RAG 42.65,18.09
`;

export const labels = `$ATL 46.0,-10.0 $NSE 56.0,3.5 $BAL 56.5,18.5 $MED 38.5,5.5 $BLK 43.2,34.0 $DAN 47.8,18.8 $RHN 50.3,7.6`;

// names that would cover a neighbour's sit below (s), right (e) or left (w) of the dot instead of above it
export const sides = `SNL w SWI s ATR s FRK e SWB s PAL e RHI e BRU s MEC w`;
