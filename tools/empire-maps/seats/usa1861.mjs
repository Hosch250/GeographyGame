// The United States in 1861: each state and territory at its capital, as lat,lon. Groups split the Union,
// the border states and the Confederacy as they stood in mid-1861.
export const groups = [
  ['New England', 'ME NH VT MA RI CT'],
  ['The Union east', 'NY NJ PA OH IN IL MI WI MN IA KS'],
  ['The border states', 'DE MD KY MO'],
  ['The Confederacy', 'VA NC SC GA FL AL MS LA TX AR TN'],
  ['The Pacific', 'CA OR WAT'],
  ['The territories', 'NET DKT COT NVT UTT NMT INT'],
];

export const seats = `
  ME 44.31,-69.78 NH 43.21,-71.54 VT 44.26,-72.58 MA 42.36,-71.06 RI 41.82,-71.41 CT 41.76,-72.67
  NY 42.65,-73.76 NJ 40.22,-74.76 PA 40.27,-76.88 DE 39.16,-75.52 MD 38.98,-76.56 VA 37.54,-77.44
  NC 35.78,-78.64 SC 34.00,-81.03 GA 33.08,-83.23 FL 30.44,-84.28 AL 32.38,-86.30 MS 32.30,-90.18
  LA 30.45,-91.19 TX 30.27,-97.74 AR 34.75,-92.29 TN 36.16,-86.78 KY 38.20,-84.87 OH 39.96,-83.00
  IN 39.77,-86.16 IL 39.80,-89.65 MI 42.73,-84.56 WI 43.07,-89.40 MN 44.95,-93.09 IA 41.59,-93.62
  MO 38.58,-92.17 KS 39.05,-95.68 CA 38.58,-121.49 OR 44.94,-123.04 WAT 47.04,-122.90 NET 41.26,-95.94
  DKT 42.87,-97.40 COT 38.85,-104.86 NVT 39.16,-119.77 UTT 38.96,-112.32 NMT 35.69,-105.94 INT 35.91,-94.97
`;

export const labels = `$ATL 36.0,-72.5 $GUL 27.0,-90.0 $MIS 34.0,-91.0 $OHR 38.4,-85.9 $GLK 44.6,-86.8 $PAC 40.0,-127.0 $ORT 42.6,-108.0 $OVL 32.7,-108.5 $PNY 40.4,-114.8`;

// names that would cover a neighbour's sit below (s), right (e) or left (w) of the dot instead of above it
export const sides = `MA e RI s CT w NJ e DE s KY s IA s CA s NET w`;
