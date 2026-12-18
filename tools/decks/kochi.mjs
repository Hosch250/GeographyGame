// Kochi destination deck (Grand Tour plan). City deck under South India. Not balanced yet.
// Day trips leave from Ernakulam Junction, the Vyttila hub or Cochin Airport (COK); the ferries join Fort Kochi, the islands and Ernakulam.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'KochiDeck',
  title: 'Kochi',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  fortKochi: [
    ['NET', 'Chinese fishing nets at sunset', 0.5, 2, 'pm'],
    ['SFC', 'St Francis Church', 0.5, 2],
    ['SCB', 'Santa Cruz Basilica', 0.5, 2],
    ['PRB', 'Princess Street', 0.5, 2],
    ['DUT', 'Dutch Cemetery', 0.5, 2],
    ['IND', 'Indo-Portuguese Museum', 0.5, 2],
    ['BEA', 'Fort Kochi beach', 0.5, 2],
    ['BIE', 'Kochi-Muziris Biennale', 0.5, 2],
    ['CAF', 'Kashi Art Café', 0.5, 2],
    ['STR', 'Street art walk', 0.5, 2],
    ['KAT', 'Kathakali show', 0.5, 2, 'pm'],
    ['KAL', 'Kalaripayattu martial arts', 0.5, 2, 'pm'],
    ['COO', 'Kerala cooking class', 0.5, 2],
    ['FIS', 'Fish curry lunch', 0.5, 2],
  ],
  mattancherry: [
    ['PAL', 'Mattancherry Palace murals', 0.5, 2],
    ['SYN', 'Paradesi Synagogue', 0.5, 2],
    ['JEW', 'Jew Town antiques', 0.5, 2],
    ['SPI', 'Spice warehouses', 0.5, 2],
    ['GIN', 'Ginger market', 0.5, 2, 'am'],
    ['DHO', 'Dhobi Khana laundry', 0.5, 2, 'am'],
  ],
  ernakulam: [
    ['MAR', 'Marine Drive', 0.5, 2, 'pm'],
    ['HIL', 'Hill Palace Museum', 0.5, 2],
    ['LUL', 'Lulu Mall', 0.5, 2],
    ['BRO', 'Broadway market', 0.5, 2],
    ['KER', 'Kerala Folklore Museum', 0.5, 2],
    ['ART', 'Durbar Hall art centre', 0.5, 2],
    ['TOD', 'Toddy shop', 0.5, 2, 'pm'],
  ],
  islandsAndBackwaters: [
    ['VYP', 'Vypeen Island', 0.5, 2],
    ['CHE', 'Cherai Beach', 1, 2],
    ['BOL', 'Bolgatty Island', 0.5, 2],
    ['MAN', 'Mangalavanam bird sanctuary', 0.5, 2, 'am'],
    ['KUM', 'Kumbalangi village', 1, 2],
    ['KAY', 'Backwater kayak at dawn', 0.5, 2, 'am'],
  ],
  dayTrips: [
    ['ALL', 'Alleppey houseboat', 1, 2],
    ['KBS', 'Kumarakom bird sanctuary', 1, 2],
    ['VEM', 'Vembanad Lake', 1, 2],
    ['MUN', 'Munnar tea gardens', 1, 2],
    ['ERV', 'Eravikulam and the Nilgiri tahr', 1, 2],
    ['ATH', 'Athirappilly Falls', 1, 2],
    ['THR', 'Thrissur Pooram', 1, 2],
    ['GUR', 'Guruvayur elephants', 1, 2],
    ['THE', 'Thekkady and Periyar', 1, 2],
    ['SPF', 'Spice plantation', 1, 2],
    ['MAA', 'Marari Beach', 1, 2],
    ['VAR', 'Varkala cliffs', 1, 2],
    ['KOV', 'Kovalam', 1, 2],
    ['AYU', 'Ayurvedic retreat', 1, 2],
    ['COK', 'Kochi Airport', 0.5, 2],
  ],
  transport: [
    ['$WTM', 'Water Metro', 0.5, 2],
    ['$FER', 'Government ferry', 0.5, 2],
    ['$MET', 'Kochi Metro', 0.5, 2],
    ['$RIC', 'Auto-rickshaw', 0.5, 2],
    ['$TRN', 'Train to Trivandrum', 0.5, 2],
  ],
};

export const links = [
  // Fort Kochi
  ['NET', 'BEA'], ['BEA', 'SFC'], ['SFC', 'DUT'], ['SFC', 'IND'], ['IND', 'SCB'], ['SCB', 'PRB'], ['PRB', 'CAF'],
  ['CAF', 'BIE'], ['STR', 'PRB'], ['KAT', 'PRB'], ['KAL', 'KAT'], ['COO', 'CAF'], ['FIS', 'NET'], ['STR', 'BIE'],
  // Mattancherry
  ['PAL', 'SYN'], ['SYN', 'JEW'], ['JEW', 'SPI'], ['SPI', 'GIN'], ['GIN', 'DHO'], ['PAL', 'PRB'], ['DHO', 'SCB'],
  // Ernakulam
  ['MAR', 'BRO'], ['BRO', 'ART'], ['ART', 'HIL'], ['MAR', 'LUL'], ['KER', 'HIL'], ['TOD', 'MAR'], ['MAR', 'MAN'],
  // the islands and backwaters
  ['VYP', 'CHE'], ['MAN', 'BOL'], ['KUM', 'KAY'], ['KUM', 'NET'], ['VYP', 'BEA'],
  // day trips
  ['COK', 'ATH'], ['ATH', 'THR'], ['THR', 'GUR'], ['COK', 'MUN'], ['MUN', 'ERV'], ['MUN', 'THE'], ['THE', 'SPF'],
  ['ALL', 'KBS'], ['KBS', 'VEM'], ['ALL', 'MAA'], ['ALL', 'VAR'], ['VAR', 'KOV'], ['KOV', 'AYU'], ['HIL', 'ALL'],
  ['CHE', 'COK'],
  // transport
  ['$WTM', 'VYP'], ['$WTM', 'BOL'], ['$WTM', 'MAR'], ['$WTM', 'DHO'], ['$WTM', 'KUM'], ['$FER', 'NET'],
  ['$FER', 'VYP'], ['$FER', 'MAR'], ['$FER', 'BOL'], ['$MET', 'MAR'], ['$MET', 'LUL'], ['$MET', 'HIL'],
  ['$MET', 'COK'], ['$RIC', 'NET'], ['$RIC', 'PAL'], ['$RIC', 'PRB'], ['$RIC', 'MAR'], ['$RIC', 'BRO'],
  ['$RIC', 'DHO'], ['$TRN', 'MAR'], ['$TRN', 'ALL'], ['$TRN', 'VAR'], ['$TRN', 'KOV'], ['$TRN', 'THR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
