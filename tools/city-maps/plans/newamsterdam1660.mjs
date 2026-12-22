// New Amsterdam in 1660, as drawn on the Castello Plan four years before the English took it: Fort Amsterdam on the
// point, the Heere Gracht canal up Broad Street, the Stadt Huys on the waterfront, the gardens behind, and the palisade
// along Wall Street. The tip of Manhattan has grown since: the shore ran along Pearl and Greenwich streets.
export default {
  sources: 'the Castello Plan (1660; the Redraft of 1916); the shoreline after Hutchins, New York City landfill maps',
  water: [
    // the East River over Water, Front and South streets and the Battery, all landfill since
    '40.7025,-74.0145 40.7028,-74.0125 40.7035,-74.0107 40.7045,-74.0090 40.7060,-74.0070 40.7075,-74.0050 40.7095,-74.0025 40.7080,-74.0005 40.7040,-74.0050 40.7010,-74.0100 40.6995,-74.0150 40.7010,-74.0180',
    // the Hudson over Greenwich Street's west side and Battery Park City
    '40.7048,-74.0152 40.7090,-74.0137 40.7140,-74.0113 40.7140,-74.0180 40.7060,-74.0190 40.7025,-74.0170',
  ],
  canals: [
    // the Heere Gracht, the canal up Broad Street (filled in 1676), and the Beaver Gracht
    '40.7035,-74.0110 40.7045,-74.0113 40.7055,-74.0116',
    '40.7045,-74.0113 40.7048,-74.0125',
  ],
  green: [
    // the company's and the burghers' gardens and orchards west of Broadway, the bouweries beyond the wall
    '40.7055,-74.0145 40.7090,-74.0135 40.7090,-74.0125 40.7055,-74.0130',
    '40.7120,-74.0120 40.7120,-74.0020 40.7070,-74.0060 40.7070,-74.0120',
  ],
  built: [
    '40.7065,-74.0130 40.7065,-74.0080 40.7045,-74.0090 40.7030,-74.0115 40.7035,-74.0130',
  ],
  squares: [
    // the Marckvelt (the Bowling Green) before the fort's gate
    '40.70540,-74.01390 40.70540,-74.01330 40.70480,-74.01330 40.70480,-74.01390',
  ],
  buildings: [
    // Fort Amsterdam with St Nicholas church inside
    '40.70480,-74.01480 40.70480,-74.01280 40.70330,-74.01280 40.70330,-74.01480',
    // the Stadt Huys (the old City Tavern), Stuyvesant's Whitehall, the windmill
    '40.70375,-74.01095 40.70375,-74.01060 40.70345,-74.01060 40.70345,-74.01095',
    '40.70265,-74.01265 40.70265,-74.01230 40.70235,-74.01230 40.70235,-74.01265',
    '40.70360,-74.01460 40.70360,-74.01440 40.70340,-74.01440 40.70340,-74.01460',
  ],
  streets: [
    // the Heere Wegh (Broadway) from the fort to the land gate in the wall
    '40.7048,-74.0135 40.7058,-74.0127 40.7065,-74.0122 40.7090,-74.0110 40.7120,-74.0095',
    // the Paerel Straet along the shore, the Hoogh Straet (Stone Street), the Brugh Straet
    '40.7028,-74.0128 40.7035,-74.0107 40.7045,-74.0092 40.7060,-74.0072',
    '40.7042,-74.0125 40.7041,-74.0110 40.7045,-74.0095',
    // the road to the ferry and the Breede Wegh's lanes
    '40.7065,-74.0085 40.7090,-74.0055 40.7110,-74.0030',
  ],
  lanes: [
    '40.7048,-74.0125 40.7055,-74.0100',
    '40.7058,-74.0127 40.7062,-74.0095',
  ],
  walls: [
    // the palisade of 1653 along today's Wall Street, river to river, with its land and water gates
    '40.7066,-74.0132 40.7065,-74.0110 40.7063,-74.0090 40.7062,-74.0075',
  ],
  labels: [
    [40.7041, -74.0137, 'Fort Amsterdam', 'place'],
    [40.7048, -74.0118, 'Heere Gracht', 'water', -70],
    [40.7072, -74.0100, 'the Wall', 'street', -5],
    [40.7085, -74.0117, 'Heere Wegh', 'street', -60],
    [40.7036, -74.0098, 'Stadt Huys', 'place'],
    [40.7020, -74.0080, 'East River', 'water', 35],
    [40.7100, -74.0150, 'North River', 'water', -65],
    [40.7095, -74.0070, 'bouweries', 'quarter'],
  ],
};
