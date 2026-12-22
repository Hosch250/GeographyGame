// Cairo in 1340, under the Mamluk sultan al-Nasir Muhammad, the largest city west of China: the walled Fatimid city
// with the Bayn al-Qasrayn and its new madrasas, the Citadel on its spur, the Khalij canal, the ponds, and the Nile's
// bank further east than today's.
export default {
  sources: 'the Mamluk monuments and the Fatimid gates (OpenStreetMap); the Nile bank, the Khalij and the ponds after Raymond, Le Caire, and the Description de l\'Égypte (reconstruction)',
  water: [
    // the Nile, wider and further east: Bulaq and Garden City were river and new silt
    '30.0700,31.2370 30.0600,31.2370 30.0450,31.2355 30.0350,31.2345 30.0250,31.2320 30.0200,31.2290 30.0700,31.2290',
    // the Birkat al-Fil and the Ezbekiyya pond
    '30.0380,31.2470 30.0380,31.2540 30.0320,31.2540 30.0320,31.2470',
    '30.0560,31.2440 30.0560,31.2500 30.0510,31.2500 30.0510,31.2440',
  ],
  canals: [
    // the Khalij, the canal from the Nile along the city's west side
    '30.0250,31.2330 30.0300,31.2440 30.0360,31.2495 30.0440,31.2530 30.0530,31.2545 30.0620,31.2570 30.0720,31.2590',
  ],
  built: [
    // the walled city and its suburbs south to the Citadel
    '30.0560,31.2560 30.0560,31.2670 30.0420,31.2670 30.0420,31.2560',
    '30.0420,31.2520 30.0420,31.2650 30.0300,31.2640 30.0270,31.2480 30.0330,31.2450',
  ],
  green: [
    // the Qarafa cemeteries east of the city
    '30.0550,31.2700 30.0550,31.2780 30.0350,31.2780 30.0300,31.2680',
  ],
  squares: [
    // the Bayn al-Qasrayn, the square between the old Fatimid palaces; the Rumayla below the Citadel
    '30.05060,31.26100 30.05060,31.26200 30.04940,31.26200 30.04940,31.26100',
    '30.03250,31.25700 30.03250,31.25900 30.03050,31.25900 30.03050,31.25700',
  ],
  buildings: [
    // the Citadel and al-Nasir Muhammad's mosque in it
    '30.03050,31.25750 30.03050,31.26250 30.02600,31.26250 30.02600,31.25750',
    // the Qalawun complex, al-Azhar, al-Hakim's mosque, the mosque of Ibn Tulun
    '30.05050,31.26050 30.05050,31.26130 30.04960,31.26130 30.04960,31.26050',
    '30.04620,31.26210 30.04620,31.26330 30.04510,31.26330 30.04510,31.26210',
    '30.05520,31.26260 30.05520,31.26380 30.05410,31.26380 30.05410,31.26260',
    '30.02940,31.24880 30.02940,31.25030 30.02800,31.25030 30.02800,31.24880',
  ],
  streets: [
    // the Qasaba, from the Bab al-Futuh through the Bayn al-Qasrayn to the Bab Zuwayla, and on south to the Citadel
    '30.0549,31.2630 30.0520,31.2620 30.0500,31.2612 30.0477,31.2620 30.0457,31.2605 30.0430,31.2577',
    '30.0430,31.2577 30.0390,31.2580 30.0350,31.2585 30.0315,31.2590',
    // the road from the Bab al-Nasr, and the road west to the Khalij and the Nile ports
    '30.0547,31.2650 30.0510,31.2640',
    '30.0470,31.2600 30.0470,31.2550 30.0480,31.2480 30.0500,31.2400',
    // the Saliba street from the Citadel to Ibn Tulun
    '30.0315,31.2580 30.0300,31.2540 30.0290,31.2503',
  ],
  walls: [
    // the walls of Badr al-Jamali (1087–92) with the Bab al-Futuh, Bab al-Nasr and Bab Zuwayla
    '30.0549,31.2560 30.0549,31.2670 30.0440,31.2670 30.0430,31.2577 30.0440,31.2560 30.0549,31.2560',
    // the Citadel's walls
    '30.03080,31.25700 30.03080,31.26300 30.02560,31.26300 30.02560,31.25700 30.03080,31.25700',
  ],
  labels: [
    [30.0505, 31.2590, 'Bayn al-Qasrayn', 'place'],
    [30.0287, 31.2599, 'Citadel', 'place'],
    [30.0457, 31.2640, 'al-Azhar', 'place'],
    [30.0450, 31.2577, 'Bab Zuwayla', 'place'],
    [30.0287, 31.2480, 'Ibn Tulun', 'place'],
    [30.0450, 31.2310, 'Nile', 'water', -75],
    [30.0470, 31.2525, 'Khalij', 'water', -65],
    [30.0450, 31.2730, 'Qarafa', 'quarter'],
  ],
};
