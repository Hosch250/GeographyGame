// Cahokia in 1100, the largest city north of Mexico, on the Mississippi's American Bottom: Monks Mound over the Grand
// Plaza, the new palisade round the central precinct, the woodhenge sun circles to the west, Mound 72, and the house
// neighbourhoods and borrow pits around.
export default {
  sources: 'the mounds (OpenStreetMap; Cahokia Mounds State Historic Site); the palisade, plazas and woodhenges after Fowler, The Cahokia Atlas, and Pauketat',
  water: [
    // borrow pits, dug for the mounds' earth and left as ponds
    '38.65750,-90.06850 38.65750,-90.06720 38.65660,-90.06720 38.65660,-90.06850',
    '38.65500,-90.05800 38.65500,-90.05650 38.65400,-90.05650 38.65400,-90.05800',
  ],
  rivers: [
    // Cahokia Creek, north of Monks Mound, before it was straightened into the canal
    ['38.6700,-90.0900 38.6680,-90.0780 38.6660,-90.0680 38.6650,-90.0600 38.6640,-90.0500 38.6620,-90.0400', 25],
  ],
  built: [
    // the house neighbourhoods round the precinct, the Tract 15A and Ramey fields
    '38.6650,-90.0800 38.6650,-90.0450 38.6450,-90.0450 38.6450,-90.0800',
  ],
  green: [
    // maize fields on the Bottom
    '38.6450,-90.0800 38.6450,-90.0450 38.6380,-90.0450 38.6380,-90.0800',
  ],
  squares: [
    // the Grand Plaza, levelled with fill, and the West Plaza
    '38.65900,-90.06500 38.65900,-90.05950 38.65500,-90.05950 38.65500,-90.06500',
    '38.66150,-90.07000 38.66150,-90.06750 38.65850,-90.06750 38.65850,-90.07000',
  ],
  buildings: [
    // Monks Mound's terraces, with the great building on its summit
    '38.66170,-90.06370 38.66170,-90.06100 38.65910,-90.06100 38.65910,-90.06370',
    // the Twin Mounds, Mound 72, Mound 48, Merrell Mound, Murdock Mound, Mound 34, Rattlesnake Mound
    '38.65480,-90.06500 38.65480,-90.06260 38.65390,-90.06260 38.65390,-90.06500',
    '38.65150,-90.06400 38.65150,-90.06310 38.65060,-90.06310 38.65060,-90.06400',
    '38.65850,-90.06630 38.65850,-90.06480 38.65720,-90.06480 38.65720,-90.06630',
    '38.66040,-90.06930 38.66040,-90.06820 38.65960,-90.06820 38.65960,-90.06930',
    '38.65640,-90.06020 38.65640,-90.05970 38.65610,-90.05970 38.65610,-90.06020',
    '38.66110,-90.05720 38.66110,-90.05660 38.66050,-90.05660 38.66050,-90.05720',
    '38.64460,-90.06380 38.64460,-90.06300 38.64380,-90.06300 38.64380,-90.06380',
  ],
  streets: [
    // the Rattlesnake causeway, south from the Twin Mounds
    '38.6539,-90.0638 38.6500,-90.0636 38.6470,-90.0635 38.6446,-90.0634',
  ],
  canals: [
    // the woodhenge's post circle, west of Monks Mound
    '38.66050,-90.07500 38.66035,-90.07440 38.65990,-90.07415 38.65945,-90.07440 38.65930,-90.07500 38.65945,-90.07560 38.65990,-90.07585 38.66035,-90.07560 38.66050,-90.07500',
  ],
  walls: [
    // the palisade with its bastions, first built about 1100 and rebuilt three times
    '38.66250,-90.06800 38.66250,-90.05750 38.65300,-90.05700 38.65300,-90.06800 38.66250,-90.06800',
  ],
  labels: [
    [38.6604, -90.0624, 'Monks Mound', 'place'],
    [38.6570, -90.0622, 'Grand Plaza', 'place'],
    [38.6610, -90.0750, 'Woodhenge', 'place'],
    [38.6505, -90.0620, 'Mound 72', 'place'],
    [38.6660, -90.0640, 'Cahokia Creek', 'water', -8],
    [38.6470, -90.0720, 'neighbourhoods', 'quarter'],
    [38.6420, -90.0560, 'maize fields', 'quarter'],
  ],
};
