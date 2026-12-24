// Mesoamerica in 1519: each Aztec tribute province at its head town, and the lands beyond at their capital,
// as lat,lon.
export const groups = [
  ['The Valley of Mexico', 'TNC TXC TLP CLO ACL'],
  ['The Aztec north', 'XLT ATN AXO HXP CQT TLC OCU MLN'],
  ['The Aztec south', 'TPT QHN HXT TPA TLA CHP TLL QHC'],
  ['The Aztec east', 'TPC CXT YCT COY TCH TXT CTL QHT TZC ATL TZP XCP XCN XLP'],
  ['Free states', 'TLX HXZ CHO TZN MTZ YPZ TTP TEH CHC'],
  ['The Maya lands', 'CTN XCL MYP ECB CHT ITZ KCH KAQ CHI'],
];

export const seats = `
  TNC 19.43,-99.13 TXC 19.51,-98.88 TLP 19.46,-99.19 CLO 19.26,-98.90 XLT 19.93,-99.53 ACL 19.64,-98.91
  ATN 20.29,-98.67 AXO 20.10,-99.25 HXP 19.81,-99.07 CQT 19.70,-99.70 TLC 19.29,-99.66 OCU 18.97,-99.42
  MLN 18.95,-99.49 TPT 18.56,-99.60 QHN 18.92,-99.23 HXT 18.89,-98.98 TPA 18.00,-99.50 TLA 17.55,-98.58
  CHP 17.60,-101.15 TPC 18.96,-97.90 CXT 17.72,-97.30 YCT 18.30,-98.30 COY 16.99,-96.72 TCH 17.27,-97.68
  TXT 18.05,-96.10 CTL 18.85,-96.10 QHT 19.15,-96.95 TZC 20.95,-97.40 ATL 20.30,-97.80 TZP 19.89,-97.50
  XCP 21.80,-98.90 XCN 15.10,-92.40 TLL 17.90,-98.95 QHC 18.20,-98.80 XLP 19.54,-96.92 TLX 19.32,-98.24
  HXZ 19.17,-98.40 CHO 19.06,-98.30 TZN 19.63,-101.58 MTZ 20.60,-98.76 YPZ 16.95,-99.60 TTP 16.13,-97.62
  TEH 16.32,-95.24 CTN 18.40,-92.70 XCL 18.45,-91.45 MYP 20.47,-89.39 ECB 21.30,-88.20 CHT 18.50,-88.30
  ITZ 16.90,-89.85 KCH 15.02,-91.17 KAQ 14.73,-91.00 CHI 16.71,-93.00 CHC 22.50,-101.00
`;

export const labels = `$TXL 19.45,-99.02 $GLF 20.5,-95.6 $PAC 15.6,-98.0 $CRB 19.8,-86.6 $PCH 17.4,-94.4`;

// names that would cover a neighbour's sit below (s), right (e) or left (w) of the dot instead of above it
export const sides = `
  TNC s TXC e TLP w CLO s XLT w ACL w HXP e CQT w TLC w OCU s MLN w TPT e QHN s HXT e TLA w TPC e YCT e TLL s
  HXZ e CHO w KAQ s
`;
