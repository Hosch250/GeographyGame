// Lalibela (Roha) in 1200, the Zagwe capital while King Lalibela had churches carved down into the rock as a new
// Jerusalem: the northern and eastern church groups either side of the channel named the Jordan, and Bete Giyorgis
// alone to the west, with the town of round houses on the slopes round them.
export default {
  sources: 'the rock-hewn churches (OpenStreetMap; UNESCO site plan); the trenches and the town after Phillipson, Ancient Churches of Ethiopia (reconstruction)',
  canals: [
    // the Yordanos, the "Jordan", the cut channel between the two groups
    '12.0335,39.0400 12.0325,39.0410 12.0314,39.0420 12.0305,39.0428 12.0295,39.0435',
  ],
  built: [
    // the town of round stone houses on the terraces
    '12.0345,39.0400 12.0345,39.0460 12.0320,39.0470 12.0290,39.0450 12.0295,39.0410 12.0320,39.0395',
  ],
  green: [
    '12.0300,39.0380 12.0300,39.0400 12.0285,39.0400 12.0285,39.0380',
  ],
  squares: [
    // the trenches cut round each group, the courts the churches stand in
    '12.03260,39.04060 12.03260,39.04190 12.03140,39.04190 12.03140,39.04060',
    '12.03120,39.04260 12.03120,39.04380 12.02970,39.04380 12.02970,39.04260',
    '12.03140,39.03985 12.03140,39.04075 12.03060,39.04075 12.03060,39.03985',
  ],
  buildings: [
    // the northern group: Bete Medhane Alem, Bete Maryam, Bete Meskel, Bete Danaghel, Bete Golgotha
    '12.03235,39.04080 12.03235,39.04125 12.03205,39.04125 12.03205,39.04080',
    '12.03210,39.04130 12.03210,39.04155 12.03190,39.04155 12.03190,39.04130',
    '12.03185,39.04080 12.03185,39.04100 12.03165,39.04100 12.03165,39.04080',
    // the eastern group: Bete Amanuel, Bete Merkorios, Bete Abba Libanos, Bete Gabriel-Rufael
    '12.03060,39.04285 12.03060,39.04315 12.03040,39.04315 12.03040,39.04285',
    '12.03010,39.04270 12.03010,39.04300 12.02990,39.04300 12.02990,39.04270',
    '12.03030,39.04330 12.03030,39.04355 12.03010,39.04355 12.03010,39.04330',
    '12.03090,39.04290 12.03090,39.04315 12.03070,39.04315 12.03070,39.04290',
    // Bete Giyorgis, the cross cut in its pit
    '12.03115,39.04020 12.03115,39.04045 12.03090,39.04045 12.03090,39.04020',
  ],
  streets: [
    // the processional ways between the groups, through tunnels and trenches
    '12.0318,39.0419 12.0315,39.0422 12.0312,39.0426',
    '12.0314,39.0406 12.0312,39.0405 12.0311,39.0404',
    // the road up to the king's house and the market
    '12.0312,39.0426 12.0320,39.0440 12.0330,39.0450',
  ],
  lanes: [
    '12.0322,39.0410 12.0330,39.0420 12.0335,39.0425',
    '12.0305,39.0430 12.0300,39.0445',
  ],
  labels: [
    [12.0328, 39.0412, 'northern group', 'quarter'],
    [12.0297, 39.0432, 'eastern group', 'quarter'],
    [12.0310, 39.0398, 'Bete Giyorgis', 'place'],
    [12.0314, 39.0423, 'Yordanos', 'water', -45],
    [12.0330, 39.0452, 'market', 'place'],
    [12.0320, 39.0441, "king's house", 'place'],
  ],
};
