// Athens in 430 BC, the second year of the Peloponnesian War: the Themistoclean circuit round the Acropolis, the
// Agora below it, and the Long Walls running down to the Piraeus with the people of Attica crowded inside them.
export default {
  sources: 'the excavated monuments (OpenStreetMap); the wall circuit after Travlos, Pictorial Dictionary of Ancient Athens (reconstruction)',
  rivers: [
    // the Eridanos through the Agora and out past the Dipylon, and the Ilissos south of the walls (both buried today)
    ['37.9768,23.7300 37.9762,23.7259 37.9768,23.7232 37.9780,23.7200 37.9788,23.7180 37.9800,23.7150 37.9830,23.7100', 8],
    ['37.9750,23.7520 37.9712,23.7440 37.9690,23.7380 37.9668,23.7335 37.9640,23.7280 37.9600,23.7200 37.9545,23.7100 37.9480,23.7000', 12],
  ],
  green: [
    // the Academy's grove, the Lyceum outside the eastern gates, and the gardens along the Ilissos
    '37.9945,23.7055 37.9945,23.7110 37.9905,23.7110 37.9905,23.7055',
    '37.9775,23.7440 37.9775,23.7500 37.9735,23.7500 37.9735,23.7440',
    '37.9690,23.7345 37.9690,23.7420 37.9655,23.7420 37.9650,23.7345',
  ],
  built: [
    '37.9786,23.7182 37.9800,23.7230 37.9811,23.7287 37.9795,23.7330 37.9760,23.7350 37.9715,23.7345 37.9675,23.7325 37.9655,23.7260 37.9658,23.7200 37.9690,23.7165 37.9740,23.7160 37.9786,23.7182',
  ],
  squares: [
    // the Agora, and the Pnyx where the assembly met
    '37.9762,23.7212 37.9762,23.7242 37.9737,23.7242 37.9735,23.7222 37.9745,23.7212',
    '37.9720,23.7190 37.9719,23.7200 37.9711,23.7200 37.9710,23.7192',
  ],
  buildings: [
    // the Acropolis rock: the Parthenon, the Erechtheion's old temple and the Propylaia, just finished
    '37.97168,23.72620 37.97182,23.72700 37.97140,23.72712 37.97126,23.72632',
    '37.97225,23.72640 37.97228,23.72672 37.97200,23.72676 37.97197,23.72644',
    '37.97170,23.72440 37.97178,23.72505 37.97150,23.72510 37.97142,23.72445',
    // the Hephaisteion above the Agora, the Royal and Painted stoas, and the Theatre of Dionysus and Odeion of Pericles
    '37.97568,23.72128 37.97572,23.72152 37.97550,23.72156 37.97546,23.72132',
    '37.97620,23.72215 37.97615,23.72240 37.97600,23.72236 37.97605,23.72212',
    '37.97660,23.72250 37.97655,23.72330 37.97640,23.72328 37.97645,23.72248',
    '37.97080,23.72720 37.97060,23.72810 37.97000,23.72810 37.96985,23.72750 37.97010,23.72705',
    '37.97100,23.72840 37.97095,23.72930 37.97030,23.72930 37.97035,23.72840',
    // the Olympieion's foundations, left unfinished since the tyrants
    '37.96980,23.73230 37.96980,23.73400 37.96880,23.73400 37.96880,23.73230',
  ],
  streets: [
    // the Panathenaic Way, from the Dipylon across the Agora and up to the Propylaia
    '37.9786,23.7182 37.9772,23.7200 37.9760,23.7215 37.9748,23.7232 37.9738,23.7244 37.9728,23.7248 37.9719,23.7246',
    // the Street of Tripods, round the Acropolis's east end to the theatre
    '37.9742,23.7270 37.9738,23.7292 37.9725,23.7305 37.9710,23.7298',
    // the road to the Academy, and the road from the Peiraic gate to the harbour
    '37.9786,23.7182 37.9820,23.7150 37.9870,23.7110 37.9910,23.7085',
    '37.9748,23.7170 37.9730,23.7140 37.9715,23.7110',
    // the roads out of the Acharnian and Diochares gates
    '37.9811,23.7287 37.9860,23.7300 37.9920,23.7310',
    '37.9765,23.7348 37.9762,23.7400 37.9758,23.7450',
  ],
  lanes: [
    '37.9748,23.7232 37.9765,23.7260 37.9790,23.7285',
    '37.9738,23.7244 37.9732,23.7280 37.9735,23.7320',
    '37.9735,23.7222 37.9722,23.7205 37.9710,23.7180',
    '37.9762,23.7259 37.9770,23.7300 37.9765,23.7345',
  ],
  walls: [
    // the Themistoclean circuit, rebuilt in haste after the Persians in 479
    '37.9786,23.7182 37.9800,23.7230 37.9811,23.7287 37.9795,23.7330 37.9762,23.7350 37.9715,23.7348 37.9690,23.7340 37.9668,23.7300 37.9655,23.7260 37.9652,23.7215 37.9665,23.7185 37.9690,23.7165 37.9720,23.7158 37.9748,23.7165 37.9786,23.7182',
    // the North and Phaleric Long Walls, setting out for the coast
    '37.9715,23.7160 37.9670,23.7080 37.9600,23.6960 37.9520,23.6820',
    '37.9655,23.7210 37.9600,23.7130 37.9530,23.7030 37.9450,23.6930',
    // the Acropolis's own wall
    '37.97240,23.72430 37.97245,23.72560 37.97220,23.72790 37.97160,23.72860 37.97080,23.72830 37.97070,23.72640 37.97110,23.72470 37.97170,23.72420 37.97240,23.72430',
  ],
  labels: [
    [37.9718, 23.7265, 'Acropolis', 'place'],
    [37.9752, 23.7226, 'Agora', 'place'],
    [37.9706, 23.7194, 'Pnyx', 'place'],
    [37.9724, 23.7236, 'Areopagus', 'place'],
    [37.9675, 23.7214, 'Mouseion hill', 'place'],
    [37.9795, 23.7195, 'Kerameikos', 'quarter'],
    [37.9770, 23.7300, 'Plaka', 'quarter'],
    [37.9767, 23.7208, 'Panathenaic Way', 'street', -42],
    [37.9640, 23.7270, 'Ilissos', 'water', 35],
    [37.9925, 23.7082, 'Academy', 'place'],
    [37.9755, 23.7470, 'Lyceum', 'place'],
    [37.9575, 23.6950, 'Long Walls to the Piraeus', 'street', 33],
  ],
};
