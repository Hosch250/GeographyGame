// Venice in 1500, the year of de' Barbari's bird's-eye view: the city of islands round the Grand Canal, with the wooden
// Rialto bridge, the Arsenal's walled yards, and open lagoon where the station, Piazzale Roma and Tronchetto are now.
export default {
  sources: 'the canals, churches and squares that survive (OpenStreetMap); the shoreline and the Arsenal after Jacopo de\' Barbari\'s view of 1500',
  water: [
    // Tronchetto and the Marittima docks, filled in the nineteenth and twentieth centuries
    '45.4455,12.3000 45.4458,12.3088 45.4415,12.3095 45.4398,12.3040 45.4410,12.3000',
    '45.4388,12.3105 45.4380,12.3190 45.4338,12.3182 45.4346,12.3100',
  ],
  squares: [
    // the Piazza and Piazzetta, Campo Santi Giovanni e Paolo, Campo San Polo
    '45.43440,12.33650 45.43460,12.33910 45.43380,12.33920 45.43360,12.33660',
    '45.43400,12.33920 45.43400,12.33980 45.43310,12.33990 45.43310,12.33930',
    '45.43910,12.34140 45.43910,12.34210 45.43860,12.34210 45.43860,12.34140',
    '45.43750,12.32970 45.43750,12.33080 45.43690,12.33080 45.43690,12.32970',
  ],
  buildings: [
    // San Marco and the Doge's Palace
    '45.43475,12.33930 45.43475,12.34020 45.43420,12.34020 45.43420,12.33930',
    '45.43420,12.34000 45.43420,12.34090 45.43330,12.34090 45.43330,12.34000',
    // the Arsenal's yards and basin walls
    '45.43760,12.34700 45.43760,12.35450 45.43300,12.35450 45.43300,12.34700',
    // the Fondaco dei Tedeschi by the Rialto, the Frari, Santi Giovanni e Paolo
    '45.43870,12.33620 45.43870,12.33690 45.43830,12.33690 45.43830,12.33620',
    '45.43730,12.32610 45.43730,12.32720 45.43660,12.32720 45.43660,12.32610',
    '45.43970,12.34150 45.43970,12.34240 45.43920,12.34240 45.43920,12.34150',
  ],
  streets: [
    // the Mercerie from San Marco to the Rialto, and the wooden Rialto bridge
    '45.4345,12.3385 45.4352,12.3382 45.4362,12.3375 45.4372,12.3368 45.4380,12.3362',
    '45.4381,12.3362 45.4379,12.3355',
    // the Ruga on the far side, through the Rialto markets to Campo San Polo
    '45.4379,12.3355 45.4385,12.3348 45.4378,12.3330 45.4372,12.3308',
    // the Riva degli Schiavoni to the Arsenal
    '45.4336,12.3410 45.4337,12.3440 45.4340,12.3470 45.4345,12.3495',
  ],
  labels: [
    [45.4341, 12.3378, 'San Marco', 'place'],
    [45.4380, 12.3359, 'Rialto', 'place'],
    [45.4352, 12.3505, 'Arsenale', 'place'],
    [45.4310, 12.3290, 'Canale della Giudecca', 'water'],
    [45.4420, 12.3260, 'Canal Grande', 'water', 35],
    [45.4430, 12.3310, 'Cannaregio', 'quarter'],
    [45.4370, 12.3470, 'Castello', 'quarter'],
    [45.4310, 12.3240, 'Dorsoduro', 'quarter'],
    [45.4370, 12.3290, 'San Polo', 'quarter'],
    [45.4278, 12.3260, 'Giudecca', 'quarter'],
    [45.4430, 12.3040, 'open lagoon', 'water'],
  ],
};
