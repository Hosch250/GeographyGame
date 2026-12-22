// Boston in the spring of 1775: the Shawmut peninsula, three hills and a narrow neck to the mainland, before the
// landfills made the Back Bay, the South End and the waterfront: Faneuil Hall, the State House, Long Wharf, the Common
// with the British camp, and the Old North church above the North End.
export default {
  sources: 'the surviving buildings (OpenStreetMap); the shoreline and streets after Page\'s map of 1775 and the Boston Atlas of landfill (reconstruction)',
  water: [
    // the Back Bay and the Charles round the West End, all land since 1820–1890
    '42.3650,-71.0700 42.3610,-71.0712 42.3575,-71.0712 42.3545,-71.0700 42.3515,-71.0680 42.3480,-71.0668 42.3440,-71.0680 42.3400,-71.0705 42.3400,-71.0950 42.3580,-71.0950 42.3650,-71.0780',
    // the South Cove, east of the neck
    '42.3510,-71.0605 42.3480,-71.0630 42.3445,-71.0660 42.3400,-71.0655 42.3400,-71.0550 42.3480,-71.0555',
    // the Mill Pond, filled about 1810
    '42.3640,-71.0645 42.3668,-71.0605 42.3690,-71.0625 42.3662,-71.0670',
    // the harbour over the waterfront east of the old wharves
    '42.3530,-71.0545 42.3570,-71.0550 42.3600,-71.0552 42.3630,-71.0533 42.3665,-71.0515 42.3695,-71.0505 42.3700,-71.0470 42.3530,-71.0480',
  ],
  green: [
    // the Common, the Granary and Copp's Hill burying grounds, the Beacon Hill pastures
    '42.35740,-71.07020 42.35740,-71.06250 42.35280,-71.06450 42.35350,-71.07020',
    '42.36000,-71.07000 42.36000,-71.06600 42.35800,-71.06600 42.35800,-71.07000',
  ],
  built: [
    '42.3690,-71.0560 42.3665,-71.0520 42.3600,-71.0555 42.3540,-71.0550 42.3510,-71.0605 42.3560,-71.0620 42.3600,-71.0640 42.3640,-71.0645 42.3668,-71.0605',
  ],
  squares: [
    // Dock Square by Faneuil Hall, the space before the Town House
    '42.36030,-71.05700 42.36030,-71.05620 42.35980,-71.05620 42.35980,-71.05700',
  ],
  buildings: [
    // the Town House (the Old State House), Faneuil Hall, the Old South, King's Chapel, Christ Church (the Old North)
    '42.35885,-71.05780 42.35885,-71.05710 42.35850,-71.05710 42.35850,-71.05780',
    '42.36015,-71.05640 42.36015,-71.05560 42.35985,-71.05560 42.35985,-71.05640',
    '42.35730,-71.05880 42.35730,-71.05820 42.35690,-71.05820 42.35690,-71.05880',
    '42.35830,-71.06060 42.35830,-71.06000 42.35790,-71.06000 42.35790,-71.06060',
    '42.36650,-71.05480 42.36650,-71.05420 42.36610,-71.05420 42.36610,-71.05480',
    // the fortification at the neck
    '42.34340,-71.06900 42.34340,-71.06700 42.34270,-71.06700 42.34270,-71.06900',
  ],
  streets: [
    // the one road off the peninsula: Cornhill, Marlborough, Newbury and Orange streets, down the neck to Roxbury
    '42.3590,-71.0577 42.3565,-71.0600 42.3530,-71.0625 42.3490,-71.0645 42.3430,-71.0680 42.3360,-71.0720',
    // King Street out onto Long Wharf, a third of a mile into the harbour
    '42.3587,-71.0575 42.3592,-71.0558 42.3598,-71.0530 42.3600,-71.0490',
    // Hanover Street to the North End, and Ship Street along its shore
    '42.3605,-71.0590 42.3620,-71.0575 42.3645,-71.0555 42.3665,-71.0540',
    // Tremont and Beacon streets past the Common
    '42.3605,-71.0600 42.3580,-71.0610 42.3550,-71.0630 42.3520,-71.0650',
    '42.3580,-71.0610 42.3585,-71.0640 42.3590,-71.0680',
  ],
  lanes: [
    '42.3565,-71.0600 42.3560,-71.0570 42.3555,-71.0550',
    '42.3610,-71.0580 42.3630,-71.0610 42.3645,-71.0625',
    '42.3645,-71.0555 42.3660,-71.0560 42.3680,-71.0560',
  ],
  labels: [
    [42.3550, -71.0660, 'the Common', 'quarter'],
    [42.3600, -71.0560, 'Faneuil Hall', 'place'],
    [42.3600, -71.0510, 'Long Wharf', 'street', -5],
    [42.3650, -71.0545, 'North End', 'quarter'],
    [42.3590, -71.0660, 'Beacon Hill', 'place'],
    [42.3500, -71.0800, 'Back Bay', 'water'],
    [42.3440, -71.0690, 'the Neck', 'place'],
    [42.3640, -71.0630, 'Mill Pond', 'water'],
  ],
};
