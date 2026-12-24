// Kochi destination deck (Grand Tour plan). City deck under South India. Not balanced yet.
// Day trips leave from Ernakulam Junction, the Vyttila hub or Cochin Airport (COK); the ferries join Fort Kochi, the islands and Ernakulam.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'KochiDeck',
  title: 'Kochi',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 1.04, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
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
    ['KAT', 'Kathakali show', 0.5, 1, 'pm'],
    ['KAL', 'Kalaripayattu martial arts', 0.5, 1, 'pm'],
    ['COO', 'Kerala cooking class', 0.5, 2],
    ['FIS', 'Fish curry lunch', 0.5, 2],
    ['VAS', 'Vasco House', 0.5, 2],
    ['PAR', 'Parade Ground football', 0.5, 2],
    ['DAV', 'David Hall gallery', 0.5, 2],
    ['PEP', 'Pepper House', 0.5, 2],
    ['LOA', 'Loafer\'s Corner', 0.5, 2],
    ['SAD', 'Kerala sadya', 0.5, 2],
    ['BIK', 'Fort Kochi bicycle tour', 0.5, 2],
    ['APP', 'Appam and stew breakfast', 0.5, 2],
    ['KAR', 'Karimeen pollichathu', 0.5, 2],
  ],
  mattancherry: [
    ['PAL', 'Mattancherry Palace murals', 0.5, 1],
    ['SYN', 'Paradesi Synagogue', 0.5, 1],
    ['JEW', 'Jew Town antiques', 0.5, 1],
    ['SPI', 'Spice warehouses', 0.5, 1],
    ['GIN', 'Ginger market', 0.5, 1, 'am'],
    ['DHO', 'Dhobi Khana laundry', 0.5, 1, 'am'],
    ['JAI', 'Jain temple pigeons', 0.5, 1],
  ],
  ernakulam: [
    ['MAR', 'Marine Drive', 0.5, 1, 'pm'],
    ['HIL', 'Hill Palace Museum', 0.5, 2],
    ['LUL', 'Lulu Mall', 0.5, 2],
    ['BRO', 'Broadway market', 0.5, 2],
    ['KER', 'Kerala Folklore Museum', 0.5, 2],
    ['ART', 'Durbar Hall art centre', 0.5, 2],
    ['TOD', 'Toddy shop', 0.5, 1, 'pm'],
    ['SHV', 'Ernakulathappan temple', 0.5, 2],
    ['STM', 'St Mary\'s Basilica', 0.5, 2],
    ['QWW', 'Queen\'s Walkway', 0.5, 2],
    ['MKH', 'Museum of Kerala History', 0.5, 2],
    ['WON', 'Wonderla', 0.5, 2],
    ['ERS', 'Ernakulam Junction station', 0.5, 2],
    ['VYT', 'Vyttila bus hub', 0.5, 2],
  ],
  islandsAndBackwaters: [
    ['VYP', 'Vypeen Island', 0.5, 1],
    ['CHE', 'Cherai Beach', 1, 1],
    ['BOL', 'Bolgatty Island', 0.5, 1],
    ['MAN', 'Mangalavanam bird sanctuary', 0.5, 1, 'am'],
    ['KUM', 'Kumbalangi village', 1, 1],
    ['KAY', 'Backwater kayak at dawn', 0.5, 1, 'am'],
    ['KAD', 'Kadamakkudy islands', 0.5, 1],
    ['WIL', 'Willingdon Island', 0.5, 1],
    ['LIG', 'Fort Vypeen lighthouse', 0.5, 1],
  ],
  dayTrips: [
    ['ALL', 'Alleppey houseboat', 1, 2],
    ['KBS', 'Kumarakom bird sanctuary', 1, 2],
    ['VEM', 'Vembanad Lake', 1, 2],
    ['MUN', 'Munnar tea gardens', 1, 2],
    ['ERV', 'Eravikulam and the Nilgiri tahr', 1, 2],
    ['ATH', 'Athirappilly Falls', 1, 2],
    ['THR', 'Thrissur Pooram', 1, 1],
    ['GUR', 'Guruvayur elephants', 1, 2],
    ['THE', 'Thekkady and Periyar', 1, 2],
    ['SPF', 'Spice plantation', 1, 2],
    ['MAA', 'Marari Beach', 1, 2],
    ['VAR', 'Varkala cliffs', 1, 1],
    ['KOV', 'Kovalam', 1, 1],
    ['AYU', 'Ayurvedic retreat', 1, 1],
    ['COK', 'Kochi Airport', 0.5, 1],
  ],
  alleppey: [
    ['ALB', 'Alappuzha beach', 0.5, 1],
    ['KTJ', 'Kottayam boat jetty', 0.5, 1],
  ],
  hills: [
    ['MNM', 'Munnar town market', 0.5, 1],
    ['KML', 'Kumily spice market', 0.5, 1],
  ],
  thrissur: [
    ['VAD', 'Vadakkunnathan temple', 0.5, 1],
    ['CHL', 'Chalakudy town', 0.5, 1],
  ],
  south: [
    ['PAD', 'Padmanabhaswamy temple', 0.5, 1],
  ],
  transport: [
    ['$WTM', 'Water Metro', 0.5, 1],
    ['$FER', 'Government ferry', 0.5, 1],
    ['$RIC', 'Auto-rickshaw', 0.5, 1],
    ['$TRN', 'Train south', 0.5, 1],
    ['$NTR', 'Train north', 0.5, 1],
    ['$KSB', 'Bus to Munnar', 0.5, 1],
    ['$KTB', 'Bus to Thekkady', 0.5, 1],
    ['$ALP', 'Bus to Alleppey', 0.5, 1],
    ['$KTM', 'Bus to Kumarakom', 0.5, 1],
    ['$GUB', 'Bus to Guruvayur', 0.5, 1],
    ['$MET', 'Kochi Metro', 0.5, 1],
    ['$AIR', 'Airport bus', 0.5, 1],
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
  ['$FER', 'VYP'], ['$FER', 'MAR'], ['$FER', 'BOL'], 
  ['$RIC', 'NET'], ['$RIC', 'PAL'], ['$RIC', 'PRB'], ['$RIC', 'MAR'], ['$RIC', 'BRO'],
  ['$RIC', 'DHO'], 
  // retune: transport lines and new links
  ['ALB', 'ALL'], ['ALB', 'MAA'], ['ALB', 'VEM'], ['KTJ', 'KBS'], ['KTJ', 'VEM'], ['MNM', 'MUN'], ['MNM', 'ERV'],
  ['KML', 'THE'], ['KML', 'SPF'], ['VAD', 'THR'], ['VAD', 'GUR'], ['CHL', 'ATH'], ['PAD', 'KOV'], ['PAD', 'VAR'],
  ['PAD', 'AYU'], ['$TRN', 'ERS'], ['$TRN', 'ALB'], ['$TRN', 'PAD'], ['$NTR', 'ERS'], ['$NTR', 'CHL'], ['$NTR', 'VAD'],
  ['$KSB', 'VYT'], ['$KSB', 'MNM'], ['$KSB', 'MUN'], ['$KSB', 'ERV'], ['$KTB', 'VYT'], ['$KTB', 'KML'], ['$KTB', 'THE'],
  ['$KTB', 'SPF'], ['$ALP', 'VYT'], ['$ALP', 'ALB'], ['$ALP', 'MAA'], ['$ALP', 'ALL'], ['$KTM', 'VYT'], ['$KTM', 'KTJ'],
  ['$KTM', 'KBS'], ['$KTM', 'VEM'], ['$GUB', 'VAD'], ['$GUB', 'GUR'], ['$MET', 'LUL'], ['$MET', 'MAR'], ['$MET', 'ERS'],
  ['$MET', 'VYT'], ['$MET', 'HIL'], ['$AIR', 'COK'], ['$AIR', 'ERS'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['VAR', 'THR'], ['VAR', 'GUR'], ['VAR', 'ATH'], ['VAR', 'MUN'], ['VAR', 'ERV'], ['VAR', 'CHE'], ['KOV', 'THR'], ['KOV', 'GUR'],
  ['KOV', 'ATH'], ['KOV', 'MUN'], ['KOV', 'ERV'], ['KOV', 'CHE'], ['AYU', 'THR'], ['AYU', 'GUR'], ['AYU', 'ATH'], ['AYU', 'MUN'],
  ['AYU', 'ERV'], ['AYU', 'CHE'], ['COK', 'ALL'], ['COK', 'KBS'], ['COK', 'VEM'], ['COK', 'MUN'], ['COK', 'ERV'], ['COK', 'ATH'],
  ['COK', 'THR'], ['COK', 'GUR'], ['COK', 'THE'], ['COK', 'SPF'], ['COK', 'MAA'], ['COK', 'VAR'], ['COK', 'KOV'], ['COK', 'AYU'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
