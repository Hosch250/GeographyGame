// Argentina destination deck (Grand Tour plan). Country deck under South America. Not balanced yet.
// Buenos Aires (EZE), Mendoza (MDZ) and El Calafate (FTE) are the airports; domestic flights and overnight buses join the regions.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ArgentinaDeck',
  title: 'Argentina',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.75, 0.1% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  buenosAires: [
    ['EZE', 'Ezeiza Airport', 0.5, 2],
    ['REC', 'Recoleta Cemetery', 0.5, 2],
    ['CAM', 'La Boca\'s Caminito', 0.5, 2],
    ['SAN', 'San Telmo fair', 0.5, 1, 'am'],
    ['PDM', 'Plaza de Mayo and Casa Rosada', 0.5, 2],
    ['COL', 'Teatro Colón', 0.5, 1, 'pm'],
    ['TAN', 'Tango show', 0.5, 1, 'pm'],
    ['MIL', 'Milonga', 0.5, 1, 'pm'],
    ['PAL', 'Palermo', 0.5, 2],
    ['ATE', 'El Ateneo bookshop', 0.5, 2],
    ['BOC', 'Boca Juniors match', 0.5, 1, 'pm'],
    ['TIG', 'Tigre Delta', 1, 2],
    ['EST', 'Estancia gaucho day', 1, 2],
  ],
  northeast: [
    ['IGU', 'Iguazú Falls', 1, 1],
    ['GTH', 'Devil\'s Throat', 0.5, 1],
    ['IBE', 'Esteros del Iberá', 1, 1],
    ['SJM', 'San Ignacio Miní', 1, 1],
  ],
  northwest: [
    ['SLA', 'Salta', 1, 2],
    ['CAF', 'Cafayate wine', 1, 1],
    ['QDC', 'Quebrada de las Conchas', 1, 1],
    ['HUM', 'Quebrada de Humahuaca', 1, 1],
    ['PUR', 'Purmamarca\'s Hill of Seven Colours', 1, 1],
    ['HOR', 'Hornocal', 1, 1],
    ['SAL', 'Salinas Grandes', 1, 1],
    ['TRN', 'Train to the Clouds', 1, 1],
    ['TUC', 'Tucumán', 1, 2],
    ['TAL', 'Talampaya', 1, 2],
    ['ISC', 'Ischigualasto', 1, 2],
  ],
  cordoba: [
    ['COR', 'Córdoba\'s Jesuit Block', 1, 1],
    ['ALT', 'Alta Gracia', 1, 1],
    ['CHE', 'Che Guevara museum', 0.5, 1],
  ],
  cuyo: [
    ['MDZ', 'Mendoza Airport', 0.5, 2],
    ['MAL', 'Malbec winery', 1, 1],
    ['UCO', 'Uco Valley', 1, 1],
    ['ACO', 'Aconcagua viewpoint', 1, 1],
    ['PDI', 'Puente del Inca', 0.5, 1],
    ['RAF', 'Mendoza River rafting', 0.5, 1],
    ['CAC', 'Cacheuta hot springs', 0.5, 1],
  ],
  lakeDistrict: [
    ['BRC', 'Bariloche', 1, 2],
    ['CHO', 'Bariloche chocolate', 0.5, 1],
    ['CIR', 'Circuito Chico', 1, 1],
    ['CAT', 'Cerro Catedral', 1, 1],
    ['SMA', 'San Martín de los Andes', 1, 1],
    ['SLR', 'Seven Lakes Road', 1, 1],
    ['VLA', 'Villa La Angostura', 1, 1],
    ['ELB', 'El Bolsón', 1, 1],
  ],
  atlanticCoast: [
    ['PVA', 'Península Valdés whales', 1, 1],
    ['PTO', 'Punta Tombo penguins', 1, 1],
    ['MDQ', 'Mar del Plata', 1, 1],
    ['GAI', 'Gaiman Welsh tea', 0.5, 1],
  ],
  patagonia: [
    ['FTE', 'El Calafate Airport', 0.5, 2],
    ['PMO', 'Perito Moreno Glacier', 1, 1],
    ['ICE', 'Glacier ice trekking', 1, 1],
    ['UPS', 'Upsala Glacier cruise', 1, 1],
    ['CHL', 'El Chaltén', 1, 2],
    ['FTZ', 'Laguna de los Tres, Fitz Roy', 1, 1],
    ['USH', 'Ushuaia', 1, 1],
    ['TDF', 'Tierra del Fuego National Park', 1, 1],
    ['BEA', 'Beagle Channel', 1, 1],
    ['HAR', 'Martillo Island penguins', 1, 1],
  ],
  experiences: [
    ['ASA', 'Asado', 0.5, 1, 'pm'],
    ['MAT', 'Mate', 0.5, 1],
  ],
  transport: [
    ['$END', 'End of the World Train', 0.5, 1],
    ['$FER', 'Buquebus', 0.5, 1],
    ['$CAR', 'Rental car', 0.5, 1],
    ['$FBI', 'Flight Buenos Aires–Iguazú', 0.5, 1],
    ['$FBS', 'Flight Buenos Aires–Salta', 0.5, 1],
    ['$FBU', 'Flight Buenos Aires–Ushuaia', 0.5, 1],
    ['$FBC', 'Flight Bariloche–El Calafate', 0.5, 1],
    ['$BCM', 'Bus Retiro–Córdoba–Mendoza', 0.5, 2],
    ['$BAC', 'Bus down the Atlantic coast', 0.5, 2],
    ['$R40', 'Bus up the Ruta 40', 0.5, 1],
  ],
};

export const links = [
  // Buenos Aires
  ['EZE', 'PDM'], ['EZE', 'PAL'], ['REC', 'ATE'], ['PDM', 'COL'], ['CAM', 'BOC'], ['SAN', 'PDM'], ['TAN', 'SAN'],
  ['MIL', 'PAL'], ['TIG', 'PAL'], ['EST', 'EZE'], ['ASA', 'EST'], ['MAT', 'SAN'],
  // the north
  ['EZE', 'IGU'], ['IGU', 'GTH'], ['IGU', 'SJM'], ['SJM', 'IBE'], ['SLA', 'CAF'], ['CAF', 'QDC'], ['SLA', 'HUM'],
  ['HUM', 'PUR'], ['PUR', 'HOR'], ['PUR', 'SAL'], ['SLA', 'TRN'], ['TUC', 'SLA'], ['TUC', 'CAF'], ['TAL', 'ISC'],
  // Córdoba and Cuyo
  ['COR', 'EZE'], ['COR', 'ALT'], ['ALT', 'CHE'], ['COR', 'TUC'], ['MDZ', 'EZE'], ['MDZ', 'MAL'], ['MAL', 'UCO'],
  ['MDZ', 'ACO'], ['ACO', 'PDI'], ['MDZ', 'RAF'], ['RAF', 'CAC'], ['ISC', 'MDZ'], ['TAL', 'COR'],
  // Patagonia and the coast
  ['BRC', 'CHO'], ['BRC', 'CIR'], ['BRC', 'CAT'], ['BRC', 'SLR'], ['SLR', 'SMA'], ['SLR', 'VLA'], ['BRC', 'ELB'],
  ['PVA', 'GAI'], ['GAI', 'PTO'], ['MDQ', 'EZE'], ['SMA', 'MDZ'], ['CHL', 'ELB'], ['FTE', 'USH'], ['BRC', 'EZE'],
  ['FTE', 'PMO'], ['PMO', 'ICE'], ['FTE', 'UPS'], ['FTE', 'CHL'], ['CHL', 'FTZ'], ['USH', 'TDF'], ['USH', 'BEA'],
  ['BEA', 'HAR'],
  // transport
  
  ['$END', 'USH'],
  ['$END', 'TDF'], ['$FER', 'EZE'], ['$FER', 'PDM'], ['$CAR', 'SLA'], ['$CAR', 'MDZ'], ['$CAR', 'BRC'],
  ['$CAR', 'PVA'], ['$CAR', 'FTE'],
  // retune: transport lines and new links
  ['$FBI', 'EZE'], ['$FBI', 'IGU'], ['$FBS', 'EZE'], ['$FBS', 'SLA'], ['$FBU', 'EZE'], ['$FBU', 'USH'], ['$FBC', 'BRC'],
  ['$FBC', 'FTE'], ['$BCM', 'buenosAires'], ['$BCM', 'cordoba'], ['$BCM', 'cuyo'], ['$BAC', 'buenosAires'], ['$BAC', 'MDQ'], ['$BAC', 'PVA'],
  ['$BAC', 'GAI'], ['$R40', 'lakeDistrict'], ['$R40', 'CHL'], ['$R40', 'FTZ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
