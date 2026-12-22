// Angkor in 1296, the year the Chinese envoy Zhou Daguan arrived: Angkor Thom's square walls and moat round the Bayon,
// the palace and its terraces, Angkor Wat to the south, the great reservoirs, and the temple-cities of the plain.
export default {
  sources: 'the temples, moats and barays (OpenStreetMap); the city grid and the East Baray after the Greater Angkor Project\'s lidar survey (Evans et al.)',
  water: [
    // the East Baray, dry today, and the Jayatataka round Neak Pean
    '13.4560,103.8840 13.4560,103.9160 13.4410,103.9160 13.4410,103.8840',
    '13.4680,103.8790 13.4680,103.8990 13.4580,103.8990 13.4580,103.8790',
  ],
  canals: [
    // the channel south from Angkor Thom's moat past Angkor Wat
    '13.4253,103.8590 13.4200,103.8600 13.4100,103.8600',
  ],
  built: ['13.4547,103.8448 13.4547,103.8731 13.4277,103.8731 13.4277,103.8448'],
  green: [
    // rice fields and houses on mounds between the temples
    '13.4250,103.8750 13.4250,103.9050 13.4150,103.9050 13.4150,103.8750',
  ],
  squares: [
    // the royal square before the Terrace of the Elephants
    '13.44700,103.85950 13.44700,103.86300 13.44300,103.86300 13.44300,103.85950',
  ],
  buildings: [
    // the Bayon, the Baphuon, the royal palace with the Phimeanakas
    '13.44200,103.85820 13.44200,103.85980 13.44040,103.85980 13.44040,103.85820',
    '13.44380,103.85500 13.44380,103.85760 13.44220,103.85760 13.44220,103.85500',
    '13.44800,103.85690 13.44800,103.85910 13.44340,103.85910 13.44340,103.85690',
    // the Terrace of the Elephants and of the Leper King
    '13.44700,103.85900 13.44700,103.85930 13.44400,103.85930 13.44400,103.85900',
    // Angkor Wat within its moat
    '13.41450,103.86500 13.41450,103.86900 13.41050,103.86900 13.41050,103.86500',
    // Ta Prohm, Preah Khan, Phnom Bakheng, Ta Keo
    '13.43650,103.88750 13.43650,103.89050 13.43350,103.89050 13.43350,103.88750',
    '13.46400,103.86950 13.46400,103.87350 13.46100,103.87350 13.46100,103.86950',
    '13.42500,103.85550 13.42500,103.85700 13.42380,103.85700 13.42380,103.85550',
    '13.44450,103.87500 13.44450,103.87700 13.44350,103.87700 13.44350,103.87500',
  ],
  streets: [
    // the five gate causeways meeting at the Bayon
    '13.4277,103.8590 13.4412,103.8590 13.4547,103.8590',
    '13.4412,103.8590 13.4412,103.8448',
    '13.4447,103.8593 13.4447,103.8731',
    '13.4412,103.8590 13.4412,103.8731',
    // the road from the south gate to Angkor Wat, and the Victory Gate road east past Ta Keo to the East Baray
    '13.4277,103.8590 13.4190,103.8620 13.4145,103.8670',
    '13.4447,103.8731 13.4445,103.8760 13.4440,103.8840',
  ],
  lanes: [
    // the lidar grid inside the walls
    '13.4500,103.8450 13.4500,103.8740',
    '13.4350,103.8450 13.4350,103.8740',
    '13.4300,103.8450 13.4300,103.8740',
    '13.4540,103.8520 13.4280,103.8520',
    '13.4540,103.8670 13.4280,103.8670',
  ],
  walls: ['13.4547,103.8448 13.4547,103.8731 13.4277,103.8731 13.4277,103.8448 13.4547,103.8448'],
  labels: [
    [13.4412, 103.8600, 'Bayon', 'place'],
    [13.4470, 103.8540, 'royal palace', 'place'],
    [13.4500, 103.8620, 'Angkor Thom', 'quarter'],
    [13.4125, 103.8670, 'Angkor Wat', 'place'],
    [13.4485, 103.9000, 'East Baray', 'water'],
    [13.4470, 103.8100, 'West Baray', 'water'],
    [13.4350, 103.8890, 'Ta Prohm', 'place'],
    [13.4625, 103.8714, 'Preah Khan', 'place'],
  ],
};
