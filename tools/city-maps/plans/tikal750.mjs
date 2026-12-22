// Tikal in 750, under Yik'in Chan K'awiil's successors: the Great Plaza between Temples I and II, the North and Central
// acropolises, Temple IV rising at the west end of the Tozzer causeway, the reservoirs, and the house groups in the
// forest around.
export default {
  sources: 'the temples and plazas (OpenStreetMap); causeways, reservoirs and house groups after the University of Pennsylvania Tikal Project map (Carr and Hazard, 1961)',
  water: [
    // the Palace, Temple and Corriental reservoirs
    '17.22140,-89.62330 17.22140,-89.62240 17.22060,-89.62240 17.22060,-89.62330',
    '17.22080,-89.62600 17.22080,-89.62520 17.22020,-89.62520 17.22020,-89.62600',
    '17.21600,-89.62300 17.21600,-89.62180 17.21500,-89.62180 17.21500,-89.62300',
  ],
  built: ['17.2280,-89.6320 17.2280,-89.6140 17.2140,-89.6140 17.2140,-89.6320'],
  squares: [
    // the Great Plaza, the East Plaza, the plaza of the Lost World
    '17.22240,-89.62450 17.22240,-89.62350 17.22180,-89.62350 17.22180,-89.62450',
    '17.22260,-89.62300 17.22260,-89.62200 17.22160,-89.62200 17.22160,-89.62300',
    '17.22080,-89.62700 17.22080,-89.62600 17.22000,-89.62600 17.22000,-89.62700',
  ],
  buildings: [
    // Temple I (the Great Jaguar), Temple II, the North Acropolis, the Central Acropolis
    '17.22225,-89.62385 17.22225,-89.62355 17.22195,-89.62355 17.22195,-89.62385',
    '17.22235,-89.62495 17.22235,-89.62465 17.22205,-89.62465 17.22205,-89.62495',
    '17.22300,-89.62460 17.22300,-89.62380 17.22250,-89.62380 17.22250,-89.62460',
    '17.22180,-89.62420 17.22180,-89.62300 17.22130,-89.62300 17.22130,-89.62420',
    // Temple III, Temple IV, Temple V, the Lost World pyramid, Temple VI (the Temple of the Inscriptions)
    '17.22265,-89.62690 17.22265,-89.62650 17.22235,-89.62650 17.22235,-89.62690',
    '17.22340,-89.62970 17.22340,-89.62910 17.22290,-89.62910 17.22290,-89.62970',
    '17.22010,-89.62420 17.22010,-89.62380 17.21970,-89.62380 17.21970,-89.62420',
    '17.22070,-89.62680 17.22070,-89.62630 17.22030,-89.62630 17.22030,-89.62680',
    '17.21670,-89.61720 17.21670,-89.61680 17.21630,-89.61680 17.21630,-89.61720',
    // the Twin Pyramid groups
    '17.22480,-89.62180 17.22480,-89.62100 17.22420,-89.62100 17.22420,-89.62180',
  ],
  streets: [
    // the Tozzer causeway west to Temple IV, the Maudslay causeway north-east to Group H
    '17.2222,-89.6250 17.2226,-89.6267 17.2232,-89.6290',
    '17.2232,-89.6290 17.2260,-89.6250 17.2290,-89.6210',
    // the Maler causeway north from the East Plaza, the Mendez causeway south-east to Temple VI
    '17.2225,-89.6225 17.2250,-89.6215 17.2290,-89.6210',
    '17.2215,-89.6222 17.2195,-89.6200 17.2165,-89.6170',
  ],
  lanes: [
    '17.2190,-89.6250 17.2180,-89.6280 17.2170,-89.6300',
    '17.2240,-89.6200 17.2250,-89.6170',
    '17.2200,-89.6230 17.2180,-89.6210 17.2160,-89.6200',
  ],
  labels: [
    [17.2222, -89.6240, 'Great Plaza', 'place'],
    [17.2240, -89.6294, 'Temple IV', 'place'],
    [17.2210, -89.6270, 'Lost World', 'place'],
    [17.2165, -89.6160, 'Temple VI', 'place'],
    [17.2295, -89.6215, 'Group H', 'place'],
    [17.2180, -89.6190, 'house groups in the forest', 'quarter'],
  ],
};
