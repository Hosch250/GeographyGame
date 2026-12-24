// The Inca empire (1532): each province at its Inca centre, or its rough middle where none is known, as lat,lon.
// Groups follow the four suyus of Tawantinsuyu.
export const groups = [
  ['Cusco', 'CUZ SVL PCT VLB'],
  ['Chinchaysuyu (north)', 'ABN ADH VLC JAU TRM PUM HNU CNC HYL CJM CHP CHM LMB TMB PYT TMP QIT CRA PRH CRN PAS PNA AYM'],
  ['Cuntisuyu (south-west)', 'PCM CNH NZC CND ARQ CLC ARC'],
  ['Antisuyu (forest)', 'MDD'],
  ['Collasuyu (south)', 'CNS LUP QLL TWK PCJ CHR CCB LPZ PRC CHC ATC DGT TCM CLE'],
];

export const seats = `
  CUZ -13.52,-71.97 SVL -13.26,-72.26 ABN -13.63,-72.88 ADH -13.66,-73.38 VLC -13.65,-73.95 JAU -11.78,-75.50
  TRM -11.42,-75.69 PUM -11.00,-76.05 HNU -9.87,-76.73 CNC -8.60,-77.40 HYL -9.30,-77.65 CJM -7.16,-78.51
  CHP -6.23,-77.87 CHM -8.11,-79.07 LMB -6.52,-79.86 TMB -3.57,-80.45 PCM -12.26,-76.90 CNH -13.42,-76.13
  NZC -14.83,-74.94 TMP -2.90,-79.00 QIT -0.22,-78.51 CRA -2.55,-78.88 PRH -1.67,-78.65 CRN 0.33,-78.13
  PAS 0.82,-77.72 PNA -2.75,-80.15 PYT -5.24,-79.45 VLB -13.10,-72.95 PCT -13.32,-71.60 MDD -12.60,-70.10
  CNS -14.15,-71.43 LUP -15.89,-69.89 QLL -15.62,-70.09 TWK -16.55,-68.67 PCJ -17.00,-68.50 CHR -19.05,-65.26
  CCB -17.40,-65.70 LPZ -16.50,-68.13 PRC -19.83,-65.97 CHC -21.45,-65.72 ATC -22.91,-68.20 DGT -28.50,-70.80
  TCM -25.50,-65.80 CLE -33.45,-70.67 CND -15.40,-72.70 ARQ -16.40,-71.54 CLC -15.62,-71.85 ARC -19.50,-70.10
  AYM -14.30,-73.20
`;

export const labels = `$QNN -10.3,-76.4 $CST -12.8,-77.4 $TTC -15.85,-69.4 $PAC -9.0,-81.5`;

// names that would cover a neighbour's sit below (s), right (e) or left (w) of the dot instead of above it
export const sides = `
  CUZ e ABN s ADH w JAU s TRM e PUM w HNU e HYL e CJM e CHP s TMB s PCM w NZC w TMP s QIT s CRN e PNA w PCT e
  CNS e LUP s TWK s PCJ s LPZ e PRC s CND w ARQ s CLC s AYM s
`;
