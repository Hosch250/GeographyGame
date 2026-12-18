// Mexico destination deck (Grand Tour plan). Country deck under North America. Not balanced yet.
// Mexico City (MEX) and Cancún (CUN) are the hubs; ADO buses join the cities, the Tren Maya loops the Yucatán, and flights reach Baja and the Pacific.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MexicoDeck',
  title: 'Mexico',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 4.9 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  mexicoCity: [
    ['MEX', 'Mexico City Airport', 0.5, 2],
    ['ZOC', 'Zócalo and the cathedral', 0.5, 2],
    ['TEM', 'Templo Mayor', 0.5, 2],
    ['ANT', 'National Museum of Anthropology', 0.5, 2],
    ['CHA', 'Chapultepec Castle', 0.5, 2],
    ['FRI', 'Frida Kahlo\'s Blue House', 0.5, 2],
    ['XOC', 'Xochimilco trajineras', 0.5, 2],
    ['LUC', 'Lucha libre', 0.5, 2, 'pm'],
    ['TEO', 'Teotihuacán', 1, 2],
    ['BAL', 'Teotihuacán balloon at dawn', 0.5, 2, 'am'],
  ],
  centralHighlands: [
    ['PUE', 'Puebla', 1, 2],
    ['CHO', 'Cholula pyramid', 0.5, 2],
    ['TAX', 'Taxco silver town', 1, 2],
    ['SMA', 'San Miguel de Allende', 1, 2],
    ['GTO', 'Guanajuato', 1, 2],
    ['QRO', 'Querétaro', 1, 2],
    ['MON', 'Monarch butterfly reserve', 1, 2],
    ['PAT', 'Pátzcuaro Day of the Dead', 1, 2],
    ['TEQ', 'Tequila town and agave fields', 1, 2],
    ['GDL', 'Guadalajara', 1, 2],
  ],
  oaxacaAndChiapas: [
    ['OAX', 'Oaxaca city', 1, 2],
    ['MAL', 'Monte Albán', 0.5, 2],
    ['HIE', 'Hierve el Agua', 1, 2],
    ['MEZ', 'Mezcal distillery', 0.5, 2],
    ['PEN', 'Puerto Escondido', 1, 2],
    ['PAL', 'Palenque', 1, 2],
    ['SCC', 'San Cristóbal de las Casas', 1, 2],
    ['SUM', 'Sumidero Canyon', 1, 2],
    ['AGU', 'Agua Azul waterfalls', 1, 2],
  ],
  yucatan: [
    ['CUN', 'Cancún Airport', 0.5, 3],
    ['CHI', 'Chichén Itzá', 1, 2],
    ['TUL', 'Tulum', 1, 2],
    ['COB', 'Cobá', 0.5, 2],
    ['CEN', 'Cenote swim', 0.5, 2],
    ['VAL', 'Valladolid', 0.5, 2],
    ['MER', 'Mérida', 1, 3],
    ['UXM', 'Uxmal', 1, 2],
    ['BAC', 'Bacalar lagoon', 1, 2],
    ['HOL', 'Holbox', 1, 2],
    ['ISM', 'Isla Mujeres', 1, 2],
    ['COZ', 'Cozumel diving', 1, 2],
    ['XCA', 'Xcaret', 1, 2],
    ['PDC', 'Playa del Carmen', 0.5, 2],
    ['CAM', 'Campeche', 1, 3],
  ],
  pacificCoast: [
    ['PVR', 'Puerto Vallarta', 1, 2],
    ['SAY', 'Sayulita surf', 1, 2],
    ['ACA', 'Acapulco cliff divers', 0.5, 2],
    ['ZIH', 'Zihuatanejo', 1, 2],
    ['MAZ', 'Mazatlán', 1, 2],
  ],
  northAndBaja: [
    ['CCN', 'Copper Canyon', 1, 2],
    ['CAB', 'Cabo San Lucas\'s arch', 1, 2],
    ['SJD', 'Los Cabos Airport', 0.5, 2],
    ['LAP', 'La Paz whale sharks', 1, 2],
    ['ESP', 'Espíritu Santo sea lions', 1, 2],
    ['VDG', 'Valle de Guadalupe wine', 1, 2],
    ['GWW', 'Gray whales in San Ignacio', 1, 2],
    ['MTY', 'Monterrey\'s Grutas de García', 1, 2],
  ],
  food: [
    ['TAC', 'Tacos al pastor', 0.5, 2, 'pm'],
    ['MOL', 'Mole tasting', 0.5, 2],
    ['MAR', 'Mariachi in Plaza Garibaldi', 0.5, 2, 'pm'],
  ],
  transport: [
    ['$ADO', 'ADO bus', 0.5, 2],
    ['$CHP', 'El Chepe train', 0.5, 2],
    ['$TRM', 'Tren Maya', 0.5, 2],
    ['$FLT', 'Domestic flight', 0.5, 2],
    ['$FER', 'Ferry to Cozumel', 0.5, 2],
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
  ['$ADO', 'MEX'], ['$ADO', 'PUE'], ['$ADO', 'OAX'], ['$ADO', 'SCC'], ['$ADO', 'MER'], ['$ADO', 'CUN'],
  ['$ADO', 'PDC'], ['$ADO', 'GTO'], ['$CHP', 'CCN'], ['$CHP', 'MAZ'], ['$TRM', 'CUN'], ['$TRM', 'TUL'],
  ['$TRM', 'BAC'], ['$TRM', 'PAL'], ['$TRM', 'MER'], ['$TRM', 'VAL'], ['$TRM', 'CAM'], ['$FLT', 'MEX'],
  ['$FLT', 'CUN'], ['$FLT', 'SJD'], ['$FLT', 'GDL'], ['$FLT', 'OAX'], ['$FLT', 'PVR'], ['$FLT', 'MTY'],
  ['$FLT', 'MER'], ['$FER', 'PDC'], ['$FER', 'COZ'], ['$FER', 'ISM'], ['$FER', 'HOL'], ['$FER', 'LAP'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
