// Fatehpur Sikri in 1580, Akbar's red sandstone capital on its ridge, a few years before it was left: the palace
// courts, the Jama Masjid with Salim Chishti's tomb, the town below the ridge, and the great lake to the north-west.
export default {
  sources: 'the palace and mosque (OpenStreetMap); the walls, lake and town after the Archaeological Survey of India plan (reconstruction)',
  water: [
    // the lake dammed below the ridge, dry since the dam broke
    '27.1130,77.6420 27.1180,77.6550 27.1110,77.6680 27.1030,77.6610 27.0980,77.6480 27.1040,77.6400',
  ],
  built: [
    // the town on the plain south-east of the ridge
    '27.1000,77.6690 27.1018,77.6760 27.0900,77.6750 27.0840,77.6630 27.0900,77.6590 27.0960,77.6660',
  ],
  squares: [
    // the Jama Masjid's courtyard, the Diwan-i-Am court, the Pachisi court
    '27.09530,77.66140 27.09530,77.66300 27.09400,77.66300 27.09400,77.66140',
    '27.09800,77.66640 27.09800,77.66780 27.09700,77.66780 27.09700,77.66640',
    '27.09730,77.66580 27.09730,77.66650 27.09660,77.66650 27.09660,77.66580',
  ],
  buildings: [
    // the Buland Darwaza (begun 1575), the mosque's prayer hall, Jodh Bai's palace, the Diwan-i-Khas, the Panch Mahal
    '27.09450,77.66260 27.09450,77.66320 27.09400,77.66320 27.09400,77.66260',
    '27.09520,77.66090 27.09520,77.66140 27.09420,77.66140 27.09420,77.66090',
    '27.09700,77.66410 27.09700,77.66510 27.09600,77.66510 27.09600,77.66410',
    '27.09800,77.66590 27.09800,77.66630 27.09760,77.66630 27.09760,77.66590',
    '27.09700,77.66520 27.09700,77.66560 27.09670,77.66560 27.09670,77.66520',
    // the Hiran Minar by the lake shore
    '27.10050,77.66480 27.10050,77.66510 27.10020,77.66510 27.10020,77.66480',
  ],
  streets: [
    // the road from the Agra Gate up through the bazaar to the palace
    '27.1018,77.6760 27.0995,77.6730 27.0975,77.6700 27.0975,77.6669',
    // the ridge road from the palace past the mosque
    '27.0975,77.6669 27.0965,77.6646 27.0946,77.6621 27.0920,77.6590',
    // the Ajmer road south-west
    '27.0920,77.6590 27.0880,77.6540 27.0850,77.6480',
  ],
  walls: [
    // the city wall on three sides, the lake on the fourth
    '27.1110,77.6680 27.1018,77.6760 27.0950,77.6770 27.0880,77.6720 27.0820,77.6600 27.0850,77.6480 27.0930,77.6430 27.0980,77.6480',
  ],
  labels: [
    [27.0946, 77.6600, 'Jama Masjid', 'place'],
    [27.0978, 77.6680, 'palace', 'place'],
    [27.1080, 77.6530, 'the lake', 'water'],
    [27.0920, 77.6700, 'bazaar town', 'quarter'],
    [27.1018, 77.6775, 'Agra Gate', 'place'],
  ],
};
