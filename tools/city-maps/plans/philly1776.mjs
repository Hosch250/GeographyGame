// Philadelphia in the summer of 1776, the largest city in the colonies: William Penn's grid from the Delaware, built
// up to about Seventh Street, the State House where Congress met, the market sheds down High Street, and Dock Creek
// still open to the river.
const ew = [[39.9555, 'Vine'], [39.9540, 'Race'], [39.9525, 'Arch'], [39.9500, 'High'], [39.9490, 'Chestnut'], [39.9475, 'Walnut'], [39.9460, 'Spruce'], [39.9445, 'Pine'], [39.9415, 'South']];
const ns = [-75.1420, -75.1435, -75.1455, -75.1470, -75.1490, -75.1510, -75.1530, -75.1550, -75.1570];
const [E, W, N, S] = [-75.1415, -75.1575, 39.9580, 39.9410];
const line = (pts) => pts.map(([a, b]) => `${a},${b}`).join(' ');
export default {
  sources: 'the State House, churches and grid (OpenStreetMap); Dock Creek and the built-up area after Scull and Heap\'s map of 1762 and Faden\'s of 1777',
  rivers: [
    // Dock Creek, covered over in the 1780s
    ['39.9445,-75.1405 39.9455,-75.1420 39.9465,-75.1435 39.9472,-75.1450 39.9478,-75.1462', 12],
  ],
  built: [`${N},${E} ${N},-75.1520 39.9500,-75.1545 ${S},-75.1530 ${S},${E}`],
  green: [
    // the State House yard, the Southeast Square (the potter's field), the hospital grounds
    '39.94850,-75.15100 39.94850,-75.14900 39.94780,-75.14900 39.94780,-75.15100',
    '39.94780,-75.15400 39.94780,-75.15100 39.94620,-75.15100 39.94620,-75.15400',
    '39.94560,-75.15700 39.94560,-75.15450 39.94380,-75.15450 39.94380,-75.15700',
  ],
  buildings: [
    // the State House, Carpenters' Hall, Christ Church, the City Tavern, the new Walnut Street jail, the hospital
    '39.94905,-75.15040 39.94905,-75.14960 39.94875,-75.14960 39.94875,-75.15040',
    '39.94825,-75.14740 39.94825,-75.14700 39.94800,-75.14700 39.94800,-75.14740',
    '39.95065,-75.14400 39.95065,-75.14360 39.95035,-75.14360 39.95035,-75.14400',
    '39.94755,-75.14475 39.94755,-75.14445 39.94730,-75.14445 39.94730,-75.14475',
    '39.94810,-75.15240 39.94810,-75.15170 39.94780,-75.15170 39.94780,-75.15240',
    '39.94480,-75.15620 39.94480,-75.15520 39.94440,-75.15520 39.94440,-75.15620',
    // the market sheds down the middle of High Street, Front to Fourth
    '39.95010,-75.14700 39.95010,-75.14200 39.94990,-75.14200 39.94990,-75.14700',
  ],
  streets: [
    line([[39.9500, E], [39.9500, W]]),
    line([[39.9490, E], [39.9490, W]]),
    line([[N, -75.1420], [S, -75.1420]]),
    line([[N, -75.1435], [S, -75.1435]]),
  ],
  lanes: [
    ...ew.filter(([y]) => y !== 39.9500 && y !== 39.9490).map(([y]) => line([[y, E], [y, W]])),
    ...ns.filter((x) => x < -75.1440).map((x) => line([[N, x], [S, x]])),
  ],
  labels: [
    [39.9493, -75.1520, 'State House', 'place'],
    [39.9502, -75.1560, 'High Street', 'street'],
    [39.9470, -75.1425, 'Dock Creek', 'water', -40],
    [39.9520, -75.1400, 'Delaware', 'water', -85],
    [39.9550, -75.1480, 'Northern Liberties road', 'street'],
    [39.9430, -75.1480, 'Society Hill', 'quarter'],
  ],
};
