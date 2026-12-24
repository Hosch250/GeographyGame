// The Ottoman empire in 1683, the year of the siege of Vienna: each eyalet at its seat, and the vassal lands
// at their capital, as lat,lon.
export const groups = [
  ['Rumelia and the Danube', 'RUM BSA TMS BUD EGR KNZ UYV VRD SLS'],
  ['The vassal states', 'CRK MLD WLC TRS RGS'],
  ['The islands and the Aegean', 'KFE CEZ MRA KND CPS'],
  ['Anatolia', 'ANA KRM SVS ADN DLK TRB ERZ KRS CLD VAN DYB'],
  ['Iraq and the Gulf', 'RAQ MSL SHZ BAG BSR LHS'],
  ['Syria, Egypt and Arabia', 'ALP TRP SID DMS MIS HJZ HBS'],
  ['North Africa', 'TRL TNS ALG'],
];

export const seats = `
  RUM 42.70,23.32 BSA 43.86,18.41 TMS 45.75,21.23 BUD 47.50,19.04 EGR 47.90,20.38 KNZ 46.45,16.99
  UYV 47.98,18.16 VRD 47.07,21.93 SLS 44.12,27.26 KFE 45.03,35.38 CEZ 40.72,26.75 MRA 37.07,22.37
  KND 35.34,25.13 CPS 35.17,33.36 CRK 44.75,33.86 MLD 47.16,27.59 WLC 44.43,26.10 TRS 46.07,23.58
  RGS 42.66,18.13 ANA 39.42,29.98 KRM 37.87,32.48 SVS 39.75,37.02 ADN 37.00,35.32 DLK 37.58,36.94
  TRB 41.00,39.72 ERZ 39.90,41.27 KRS 40.60,43.10 CLD 41.64,42.98 VAN 38.49,43.38 DYB 37.91,40.24
  RAQ 37.16,38.79 MSL 36.34,43.13 SHZ 35.47,44.39 BAG 33.31,44.36 BSR 30.51,47.81 LHS 25.38,49.59
  ALP 36.20,37.16 TRP 34.44,35.84 SID 33.56,35.37 DMS 33.51,36.29 MIS 30.04,31.24 HJZ 21.42,39.83
  HBS 15.55,39.38 TRL 32.89,13.19 TNS 36.81,10.18 ALG 36.75,3.06
`;

export const labels = `$MED 34.3,20.0 $BLK 43.3,34.0 $DAN 44.0,24.5 $RED 20.5,38.6 $TIG 34.5,42.4 $PGF 27.4,51.0 $HAJ 27.5,37.5`;

// names that would cover a neighbour's sit below (s), right (e) or left (w) of the dot instead of above it
export const sides = `TMS s BUD s SLS s KFE s CRK w RAQ e SHZ e SID s DMS e`;
