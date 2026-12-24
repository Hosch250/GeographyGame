// Mexico destination deck (Grand Tour plan). Country deck under North America. Not balanced yet.
// Mexico City (MEX) and Cancún (CUN) are the hubs; ADO buses join the cities, the Tren Maya loops the Yucatán, and flights reach Baja and the Pacific.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MexicoDeck',
  title: 'Mexico',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.72, 0.3% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  mexicoCity: [
    ['MEX', 'Mexico City Airport', 0.5, 1],
    ['ZOC', 'Zócalo and the cathedral', 0.5, 1],
    ['TEM', 'Templo Mayor', 0.5, 1],
    ['ANT', 'National Museum of Anthropology', 0.5, 1],
    ['CHA', 'Chapultepec Castle', 0.5, 1],
    ['FRI', 'Frida Kahlo\'s Blue House', 0.5, 1],
    ['XOC', 'Xochimilco trajineras', 0.5, 1],
    ['LUC', 'Lucha libre', 0.5, 1, 'pm'],
    ['TEO', 'Teotihuacán', 1, 1],
    ['BAL', 'Teotihuacán balloon at dawn', 0.5, 1, 'am'],
    ['PBA', 'Palacio de Bellas Artes', 0.5, 1],
    ['CYC', 'Coyoacán', 0.5, 1],
    ['ROM', 'Roma & Condesa', 0.5, 1],
    ['SOU', 'Museo Soumaya', 0.5, 1],
    ['MCD', 'Mercado de la Merced', 0.5, 1],
    ['TLA', 'Torre Latinoamericana', 0.5, 1],
    ['BAR', 'Casa Luis Barragán', 0.5, 1],
    ['CHU', 'Churros at El Moro', 0.5, 1],
  ],
  centralHighlands: [
    ['PUE', 'Puebla', 1, 1],
    ['CHO', 'Cholula pyramid', 0.5, 1],
    ['TAX', 'Taxco silver town', 1, 1],
    ['SMA', 'San Miguel de Allende', 1, 1],
    ['GTO', 'Guanajuato', 1, 1],
    ['QRO', 'Querétaro', 1, 1],
    ['MON', 'Monarch butterfly reserve', 1, 1],
    ['PAT', 'Pátzcuaro Day of the Dead', 1, 1],
    ['TEQ', 'Tequila town and agave fields', 1, 1],
    ['GDL', 'Guadalajara', 1, 1],
    ['MOR', 'Morelia\'s cathedral and aqueduct', 0.5, 1],
    ['RDC', 'Real de Catorce', 1, 1],
  ],
  oaxacaAndChiapas: [
    ['OAX', 'Oaxaca city', 1, 1],
    ['MAL', 'Monte Albán', 0.5, 1],
    ['HIE', 'Hierve el Agua', 1, 1],
    ['MEZ', 'Mezcal distillery', 0.5, 1],
    ['PEN', 'Puerto Escondido', 1, 1],
    ['PAL', 'Palenque', 1, 1],
    ['SCC', 'San Cristóbal de las Casas', 1, 1],
    ['SUM', 'Sumidero Canyon', 1, 1],
    ['AGU', 'Agua Azul waterfalls', 1, 1],
    ['MZT', 'Mazunte', 0.5, 1],
    ['STD', 'Santo Domingo, Oaxaca', 0.5, 1],
    ['ARB', 'El Tule tree', 0.5, 1],
  ],
  yucatan: [
    ['CUN', 'Cancún Airport', 0.5, 2],
    ['CHI', 'Chichén Itzá', 1, 1],
    ['TUL', 'Tulum', 1, 1],
    ['COB', 'Cobá', 0.5, 1],
    ['CEN', 'Cenote swim', 0.5, 1],
    ['VAL', 'Valladolid', 0.5, 2],
    ['MER', 'Mérida', 1, 2],
    ['UXM', 'Uxmal', 1, 1],
    ['BAC', 'Bacalar lagoon', 1, 1],
    ['HOL', 'Holbox', 1, 1],
    ['ISM', 'Isla Mujeres', 1, 1],
    ['COZ', 'Cozumel diving', 1, 1],
    ['XCA', 'Xcaret', 1, 1],
    ['PDC', 'Playa del Carmen', 0.5, 1],
    ['CAM', 'Campeche', 1, 1],
    ['IZA', 'Izamal, the yellow city', 0.5, 1],
    ['EKB', 'Ek Balam', 0.5, 1],
    ['CEL', 'Celestún flamingos', 0.5, 2],
    ['AKU', 'Akumal turtles', 0.5, 1],
    ['SIA', 'Sian Ka\'an', 0.5, 1],
    ['PMO', 'Puerto Morelos reef', 0.5, 1],
    ['PMJ', 'Paseo de Montejo', 0.5, 1],
    ['PRO', 'Progreso beach', 0.5, 1],
    ['CUZ', 'Cuzamá cenotes', 0.5, 1],
    ['EDZ', 'Edzná', 0.5, 1],
    ['COL', 'Las Coloradas pink lakes', 0.5, 1],
  ],
  pacificCoast: [
    ['PVR', 'Puerto Vallarta', 1, 1],
    ['SAY', 'Sayulita surf', 1, 1],
    ['ACA', 'Acapulco cliff divers', 0.5, 1],
    ['ZIH', 'Zihuatanejo', 1, 1],
    ['MAZ', 'Mazatlán', 1, 1],
  ],
  northAndBaja: [
    ['CCN', 'Copper Canyon', 1, 1],
    ['CAB', 'Cabo San Lucas\'s arch', 1, 1],
    ['SJD', 'Los Cabos Airport', 0.5, 1],
    ['LAP', 'La Paz whale sharks', 1, 1],
    ['ESP', 'Espíritu Santo sea lions', 1, 1],
    ['VDG', 'Valle de Guadalupe wine', 1, 1],
    ['GWW', 'Gray whales in San Ignacio', 1, 1],
    ['MTY', 'Monterrey\'s Grutas de García', 1, 1],
    ['TOS', 'Todos Santos', 0.5, 1],
  ],
  food: [
    ['TAC', 'Tacos al pastor', 0.5, 1, 'pm'],
    ['MOL', 'Mole tasting', 0.5, 1],
    ['MAR', 'Mariachi in Plaza Garibaldi', 0.5, 1, 'pm'],
  ],
  transport: [
    ['$CHP', 'El Chepe train', 0.5, 1],
    ['$TRM', 'Tren Maya', 0.5, 1],
    ['$FER', 'Ferry to Cozumel', 0.5, 1],
    ['$FCU', 'Flight to Cancún', 0.5, 1],
    ['$FOA', 'Flight to Oaxaca', 0.5, 1],
    ['$FLC', 'Flight to Los Cabos', 0.5, 1],
    ['$ADY', 'ADO bus across the Yucatán', 0.5, 1],
  ],
};

export const links = [
  // Mexico City
  ['MEX', 'ZOC'], ['ZOC', 'TEM'], ['ZOC', 'LUC'], ['ANT', 'CHA'], ['FRI', 'XOC'], ['XOC', 'ANT'], ['ZOC', 'ANT'],
  ['TEO', 'BAL'], ['TEO', 'ZOC'], ['MAR', 'ZOC'], ['TAC', 'ZOC'],
  // the central highlands
  ['MEX', 'PUE'], ['PUE', 'CHO'], ['MEX', 'TAX'], ['MEX', 'QRO'], ['QRO', 'SMA'], ['SMA', 'GTO'], ['GTO', 'GDL'],
  ['GDL', 'TEQ'], ['MEX', 'MON'], ['MON', 'PAT'], ['PAT', 'GDL'], ['MOL', 'PUE'],
  // Oaxaca and Chiapas
  ['PUE', 'OAX'], ['OAX', 'MAL'], ['OAX', 'HIE'], ['OAX', 'MEZ'], ['OAX', 'PEN'], ['OAX', 'SCC'], ['SCC', 'SUM'],
  ['SCC', 'AGU'], ['AGU', 'PAL'],
  // the Yucatán
  ['CUN', 'ISM'], ['CUN', 'PDC'], ['PDC', 'XCA'], ['PDC', 'COZ'], ['PDC', 'TUL'], ['TUL', 'CEN'], ['TUL', 'COB'],
  ['COB', 'VAL'], ['VAL', 'CHI'], ['CHI', 'MER'], ['MER', 'UXM'], ['UXM', 'CAM'], ['CAM', 'PAL'], ['TUL', 'BAC'],
  ['CUN', 'HOL'],
  // the Pacific coast
  ['GDL', 'PVR'], ['PVR', 'SAY'], ['PEN', 'ZIH'], ['ZIH', 'ACA'], ['ACA', 'TAX'], ['MAZ', 'PVR'],
  // the north and Baja
  ['SJD', 'CAB'], ['CAB', 'LAP'], ['LAP', 'ESP'], ['LAP', 'GWW'], ['GWW', 'VDG'], ['CCN', 'MAZ'], ['MTY', 'QRO'],
  // transport
  ['$CHP', 'CCN'], ['$CHP', 'MAZ'], ['$TRM', 'CUN'], ['$TRM', 'TUL'],
  ['$TRM', 'BAC'], ['$TRM', 'PAL'], ['$TRM', 'MER'], ['$TRM', 'VAL'], ['$TRM', 'CAM'], 
  ['$FER', 'PDC'], ['$FER', 'COZ'], ['$FER', 'ISM'], ['$FER', 'HOL'], ['$FER', 'LAP'],
  // retune: transport lines and new links
  ['$FCU', 'MEX'], ['$FCU', 'CUN'], ['$FOA', 'MEX'], ['$FOA', 'OAX'], ['$FLC', 'MEX'], ['$FLC', 'SJD'], ['$ADY', 'CUN'],
  ['$ADY', 'VAL'], ['$ADY', 'MER'], ['$ADY', 'CAM'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['CAM', 'CUN'], ['CAM', 'TUL'], ['CAM', 'COB'], ['CAM', 'CEN'], ['CAM', 'BAC'], ['CAM', 'HOL'], ['CAM', 'ISM'], ['CAM', 'COZ'],
  ['CAM', 'XCA'], ['CAM', 'PDC'], ['UXM', 'CUN'], ['UXM', 'TUL'], ['UXM', 'COB'], ['UXM', 'CEN'], ['UXM', 'BAC'], ['UXM', 'HOL'],
  ['UXM', 'ISM'], ['UXM', 'COZ'], ['UXM', 'XCA'], ['UXM', 'PDC'], ['CAM', 'AKU'], ['UXM', 'AKU'], ['CAM', 'SIA'], ['UXM', 'SIA'],
  ['CAM', 'PMO'], ['UXM', 'PMO'], ['EDZ', 'CUN'], ['EDZ', 'TUL'], ['EDZ', 'COB'], ['EDZ', 'CEN'], ['EDZ', 'BAC'], ['EDZ', 'HOL'],
  ['EDZ', 'ISM'], ['EDZ', 'COZ'], ['EDZ', 'XCA'], ['EDZ', 'PDC'], ['CAM', 'COL'], ['UXM', 'COL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
