// Potosí in 1600, the silver city at 4,000 metres below the Cerro Rico, then as big as London: the Spanish grid round
// the plaza and the first mint, the Ribera channel lined with water-driven refining mills, the Indian parishes beyond
// it, and the mountain itself, honeycombed with mines.
const lat = [-19.5830, -19.5845, -19.5860, -19.5875, -19.5890, -19.5905, -19.5920];
const lon = [-65.7600, -65.7580, -65.7560, -65.7540, -65.7520, -65.7500, -65.7480];
const line = (pts) => pts.map(([a, b]) => `${a},${b}`).join(' ');
export default {
  sources: 'the plaza, churches and Cerro Rico (OpenStreetMap); the Ribera mills and parishes after Bakewell, Miners of the Red Mountain, and Cobb\'s plans (reconstruction)',
  canals: [
    // the Ribera de la Vera Cruz, the channel from the Kari Kari lakes that drove the mills
    '-19.6300,-65.7200 -19.6100,-65.7330 -19.6000,-65.7380 -19.5960,-65.7440 -19.5935,-65.7500 -19.5925,-65.7560 -19.5920,-65.7620',
  ],
  built: [
    // the Spanish town north of the Ribera, and the Indian parishes (rancherías) south of it towards the mountain
    '-19.5820,-65.7620 -19.5820,-65.7460 -19.5925,-65.7450 -19.5930,-65.7620',
    '-19.5945,-65.7620 -19.5945,-65.7400 -19.6080,-65.7430 -19.6080,-65.7600',
  ],
  squares: [
    // the Plaza del Regocijo and the market square
    '-19.58850,-65.75420 -19.58850,-65.75280 -19.58950,-65.75280 -19.58950,-65.75420',
  ],
  buildings: [
    // the first mint (1572) on the plaza, the main church, the cabildo
    '-19.58800,-65.75500 -19.58800,-65.75420 -19.58870,-65.75420 -19.58870,-65.75500',
    '-19.58860,-65.75350 -19.58860,-65.75300 -19.58920,-65.75300 -19.58920,-65.75350',
    // the refining mills (ingenios) along the Ribera
    '-19.59520,-65.74520 -19.59520,-65.74440 -19.59580,-65.74440 -19.59580,-65.74520',
    '-19.59420,-65.74850 -19.59420,-65.74770 -19.59480,-65.74770 -19.59480,-65.74850',
    '-19.59330,-65.75200 -19.59330,-65.75120 -19.59390,-65.75120 -19.59390,-65.75200',
    '-19.59650,-65.74250 -19.59650,-65.74170 -19.59710,-65.74170 -19.59710,-65.74250',
    // the mine mouths on the Cerro Rico
    '-19.61700,-65.75000 -19.61700,-65.74900 -19.61800,-65.74900 -19.61800,-65.75000',
  ],
  streets: [
    line([[-19.5890, -65.7620], [-19.5890, -65.7460]]),
    line([[-19.5820, -65.7540], [-19.5930, -65.7540]]),
    // the road up to the mountain, past the parishes
    '-19.5930,-65.7500 -19.6000,-65.7490 -19.6080,-65.7485 -19.6170,-65.7495',
    // the Camino Real north to La Plata and south to the coast
    '-19.5820,-65.7540 -19.5760,-65.7560 -19.5700,-65.7580',
    '-19.5890,-65.7620 -19.5880,-65.7700 -19.5870,-65.7800',
  ],
  lanes: [
    ...lat.filter((y) => y !== -19.5890).map((y) => line([[y, -65.7620], [y, -65.7460]])),
    ...lon.filter((x) => x !== -65.7540).map((x) => line([[-19.5820, x], [-19.5930, x]])),
  ],
  labels: [
    [-19.5890, -65.7535, 'the plaza', 'place'],
    [-19.5925, -65.7470, 'the Ribera', 'water', -25],
    [-19.6000, -65.7520, 'Indian parishes', 'quarter'],
    [-19.6190, -65.7490, 'Cerro Rico', 'place'],
    [-19.5850, -65.7580, 'Spanish town', 'quarter'],
    [-19.5960, -65.7440, 'ingenios', 'place'],
  ],
};
