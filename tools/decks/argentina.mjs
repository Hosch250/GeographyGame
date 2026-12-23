// Argentina destination deck (Grand Tour plan). Country deck under South America. Not balanced yet.
// Buenos Aires (EZE), Mendoza (MDZ) and El Calafate (FTE) are the airports; domestic flights and overnight buses join the regions.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ArgentinaDeck',
  title: 'Argentina',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.70, 0.3% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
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
    ['CAF', 'Cafayate wine', 1, 2],
    ['QDC', 'Quebrada de las Conchas', 1, 2],
    ['HUM', 'Quebrada de Humahuaca', 1, 2],
    ['PUR', 'Purmamarca\'s Hill of Seven Colours', 1, 2],
    ['HOR', 'Hornocal', 1, 2],
    ['SAL', 'Salinas Grandes', 1, 2],
    ['TRN', 'Train to the Clouds', 1, 2],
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
    ['ELB', 'El Bolsón', 1, 2],
  ],
  atlanticCoast: [
    ['PVA', 'Península Valdés whales', 1, 1],
    ['PTO', 'Punta Tombo penguins', 1, 1],
    ['MDQ', 'Mar del Plata', 1, 1],
    ['GAI', 'Gaiman Welsh tea', 0.5, 1],
  ],
  patagonia: [
    ['FTE', 'El Calafate Airport', 0.5, 2],
    ['PMO', 'Perito Moreno Glacier', 1, 2],
    ['ICE', 'Glacier ice trekking', 1, 2],
    ['UPS', 'Upsala Glacier cruise', 1, 2],
    ['CHL', 'El Chaltén', 1, 2],
    ['FTZ', 'Laguna de los Tres, Fitz Roy', 1, 2],
    ['USH', 'Ushuaia', 1, 2],
    ['TDF', 'Tierra del Fuego National Park', 1, 2],
    ['BEA', 'Beagle Channel', 1, 2],
    ['HAR', 'Martillo Island penguins', 1, 2],
  ],
  experiences: [
    ['ASA', 'Asado', 0.5, 1, 'pm'],
    ['MAT', 'Mate', 0.5, 1],
  ],
  transport: [
    ['$FLT', 'Domestic flight', 0.5, 2],
    ['$BUS', 'Overnight bus', 0.5, 2],
    ['$END', 'End of the World Train', 0.5, 1],
    ['$FER', 'Buquebus', 0.5, 1],
    ['$CAR', 'Rental car', 0.5, 1],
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
  ['$FLT', 'EZE'], ['$FLT', 'MDZ'], ['$FLT', 'FTE'], ['$FLT', 'USH'], ['$FLT', 'BRC'], ['$FLT', 'IGU'],
  ['$FLT', 'SLA'], ['$FLT', 'COR'], ['$FLT', 'PVA'], ['$BUS', 'EZE'], ['$BUS', 'MDZ'], ['$BUS', 'COR'],
  ['$BUS', 'SLA'], ['$BUS', 'BRC'], ['$BUS', 'MDQ'], ['$BUS', 'CHL'], ['$BUS', 'PVA'], ['$END', 'USH'],
  ['$END', 'TDF'], ['$FER', 'EZE'], ['$FER', 'PDM'], ['$CAR', 'SLA'], ['$CAR', 'MDZ'], ['$CAR', 'BRC'],
  ['$CAR', 'PVA'], ['$CAR', 'FTE'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
