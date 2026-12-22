// Amsterdam in 1650, the Golden Age at its height: the western half of the canal ring dug, the new Town Hall rising on
// the Dam, the Damrak still an open harbour to the IJ, and no station island yet, behind bastioned walls.
export default {
  sources: 'the canals, churches and gates that survive (OpenStreetMap); the walls, the Damrak and the IJ shore after Blaeu\'s map of 1649',
  water: [
    // the IJ shore ran along today's Prins Hendrikkade: the station island is land made in the 1870s
    '52.3782,4.8890 52.3810,4.8890 52.3820,4.9000 52.3805,4.9120 52.3780,4.9120 52.3772,4.9010 52.3776,4.8940',
    // the Damrak harbour, open water to the Dam; the Rokin, the Amstel's last reach
    '52.3780,4.8935 52.3780,4.8962 52.3740,4.8950 52.3738,4.8932',
    '52.3720,4.8928 52.3722,4.8940 52.3675,4.8932 52.3675,4.8920',
  ],
  built: [
    '52.3855,4.8810 52.3790,4.8755 52.3710,4.8772 52.3652,4.8815 52.3660,4.8900 52.3667,4.9000 52.3700,4.9050 52.3740,4.9085 52.3775,4.9050 52.3790,4.8940',
  ],
  squares: [
    // the Dam, and the Nieuwmarkt round the Waag
    '52.37355,4.89180 52.37350,4.89400 52.37285,4.89400 52.37290,4.89190',
    '52.37310,4.89960 52.37305,4.90100 52.37235,4.90100 52.37240,4.89960',
  ],
  buildings: [
    // the new Town Hall (begun 1648), the Nieuwe Kerk, the Oude Kerk, the Westerkerk
    '52.37340,4.89060 52.37340,4.89190 52.37275,4.89190 52.37275,4.89060',
    '52.37445,4.89080 52.37445,4.89190 52.37395,4.89190 52.37395,4.89080',
    '52.37480,4.89740 52.37480,4.89860 52.37420,4.89860 52.37420,4.89740',
    '52.37500,4.88330 52.37500,4.88430 52.37445,4.88430 52.37445,4.88330',
    // Hendrick de Keyser's Exchange over the Rokin, the East India House, the West India House
    '52.37235,4.89280 52.37235,4.89380 52.37190,4.89380 52.37190,4.89280',
    '52.37070,4.90010 52.37070,4.90110 52.37030,4.90110 52.37030,4.90010',
    '52.38120,4.88860 52.38120,4.88950 52.38080,4.88950 52.38080,4.88860',
  ],
  streets: [
    // Nieuwendijk and Kalverstraat through the Dam, Haarlemmerstraat to the Haarlem gate
    '52.3790,4.8930 52.3765,4.8930 52.3740,4.8925 52.3731,4.8926 52.3720,4.8920 52.3700,4.8912 52.3675,4.8905',
    '52.3790,4.8930 52.3805,4.8900 52.3822,4.8865 52.3840,4.8835 52.3855,4.8810',
    // Warmoesstraat and the Zeedijk to the Schreierstoren
    '52.3735,4.8945 52.3750,4.8962 52.3762,4.8980 52.3765,4.9005',
    // Sint Antoniesbreestraat and Jodenbreestraat east past the Waag
    '52.3727,4.9003 52.3718,4.9015 52.3705,4.9030 52.3690,4.9045',
    // the Leidsestraat line south to the Leiden gate
    '52.3672,4.8935 52.3665,4.8885 52.3655,4.8840',
  ],
  walls: [
    // the walls of 1612–1650: west along the Singelgracht, south to the Amstel, east round the islands
    '52.3870,4.8880 52.3855,4.8810 52.3830,4.8770 52.3790,4.8752 52.3750,4.8758 52.3710,4.8772 52.3675,4.8790 52.3652,4.8815 52.3655,4.8860 52.3660,4.8900 52.3664,4.8960 52.3667,4.9000 52.3685,4.9030 52.3700,4.9050 52.3720,4.9070 52.3740,4.9085 52.3765,4.9080',
  ],
  labels: [
    [52.3732, 4.8930, 'Dam', 'place'],
    [52.3760, 4.8948, 'Damrak', 'water', -80],
    [52.3800, 4.9000, 'IJ', 'water'],
    [52.3770, 4.8800, 'Jordaan', 'quarter'],
    [52.3710, 4.8860, 'canal ring', 'quarter'],
    [52.3745, 4.8995, 'old side', 'quarter'],
    [52.3690, 4.9050, 'Vlooienburg', 'quarter'],
  ],
};
