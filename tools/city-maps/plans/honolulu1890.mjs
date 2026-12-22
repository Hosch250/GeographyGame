// Honolulu in 1890, under King Kalākaua, three years before the overthrow: ʻIolani Palace with its electric lights,
// Aliʻiōlani Hale across King Street, Kawaiahaʻo church, the harbour wharves and Chinatown, the streets climbing
// Nuʻuanu valley, and the shore before the harbour and Kakaʻako landfills.
export default {
  sources: 'the palace, churches and streets (OpenStreetMap); the shore and wharves after the Hawaiian Government Survey map of Honolulu (1887) (reconstruction)',
  water: [
    // the harbour and the reef flats over today's piers and Kakaʻako, filled from the 1900s
    '21.3092,-157.8682 21.3075,-157.8652 21.3058,-157.8622 21.3035,-157.8602 21.2995,-157.8572 21.2955,-157.8560 21.2940,-157.8650 21.3000,-157.8710 21.3060,-157.8725',
  ],
  built: [
    // downtown and Chinatown, and the houses up the valley
    '21.3150,-157.8680 21.3150,-157.8560 21.3040,-157.8540 21.3040,-157.8620 21.3080,-157.8670',
    '21.3250,-157.8600 21.3250,-157.8500 21.3150,-157.8540 21.3150,-157.8600',
  ],
  green: [
    // the palace grounds, Thomas Square, the Punchbowl's slopes
    '21.30770,-157.85960 21.30770,-157.85720 21.30580,-157.85720 21.30580,-157.85960',
    '21.30230,-157.85130 21.30230,-157.84960 21.30080,-157.84960 21.30080,-157.85130',
    '21.3180,-157.8520 21.3180,-157.8400 21.3080,-157.8400 21.3080,-157.8520',
  ],
  buildings: [
    // ʻIolani Palace, the barracks, Aliʻiōlani Hale, Kawaiahaʻo church, Washington Place, the custom house
    '21.30715,-157.85860 21.30715,-157.85800 21.30665,-157.85800 21.30665,-157.85860',
    '21.30770,-157.85920 21.30770,-157.85880 21.30730,-157.85880 21.30730,-157.85920',
    '21.30575,-157.85980 21.30575,-157.85910 21.30525,-157.85910 21.30525,-157.85980',
    '21.30450,-157.85840 21.30450,-157.85800 21.30410,-157.85800 21.30410,-157.85840',
    '21.30950,-157.85820 21.30950,-157.85780 21.30910,-157.85780 21.30910,-157.85820',
    '21.30880,-157.86460 21.30880,-157.86400 21.30840,-157.86400 21.30840,-157.86460',
  ],
  streets: [
    // King Street past the palace, Beretania, Queen Street along the shore, Fort Street and Nuʻuanu Avenue to the valley
    '21.3115,-157.8650 21.3069,-157.8592 21.3040,-157.8560 21.3000,-157.8520',
    '21.3120,-157.8600 21.3080,-157.8560 21.3040,-157.8510',
    '21.3095,-157.8660 21.3070,-157.8625 21.3045,-157.8600',
    '21.3088,-157.8650 21.3120,-157.8600 21.3150,-157.8560',
    '21.3120,-157.8660 21.3160,-157.8620 21.3200,-157.8580 21.3250,-157.8530',
    // the wharves at the foot of Fort and Nuʻuanu
    '21.3088,-157.8650 21.3075,-157.8668',
    '21.3105,-157.8665 21.3092,-157.8682',
  ],
  lanes: [
    '21.3100,-157.8620 21.3080,-157.8600 21.3060,-157.8580',
    '21.3130,-157.8640 21.3110,-157.8620',
    '21.3060,-157.8600 21.3080,-157.8570',
  ],
  labels: [
    [21.3069, -157.8583, 'ʻIolani Palace', 'place'],
    [21.3120, -157.8640, 'Chinatown', 'quarter'],
    [21.3043, -157.8572, 'Kawaiahaʻo', 'place'],
    [21.3030, -157.8640, 'Honolulu Harbor', 'water'],
    [21.3125, -157.8460, 'Punchbowl', 'place'],
    [21.3220, -157.8540, 'Nuʻuanu', 'quarter'],
    [21.3085, -157.8615, 'King Street', 'street', 45],
  ],
};
