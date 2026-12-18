// South India destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Chennai (MAA), Bengaluru (BLR) and Kochi (COK) are the hubs; Indian Railways and KSRTC buses join the states, and Kerala ferries do the backwaters.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SouthindiaDeck',
  title: 'South India',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  kerala: [
    ['COK', 'Kochi Airport', 0.5, 2],
    ['FTK', 'Fort Kochi', 1, 2],
    ['NET', 'Chinese fishing nets', 0.5, 2],
    ['KAT', 'Kathakali show', 0.5, 2, 'pm'],
    ['ALL', 'Alleppey backwaters', 1, 2],
    ['HOU', 'Houseboat night', 1, 2],
    ['KUM', 'Kumarakom', 1, 2],
    ['MUN', 'Munnar tea hills', 1, 2],
    ['ERA', 'Eravikulam', 1, 2],
    ['THE', 'Thekkady', 1, 2],
    ['PER', 'Periyar boat', 0.5, 2],
    ['SPI', 'Spice plantation', 0.5, 2],
    ['VAR', 'Varkala cliffs', 1, 2],
    ['KOV', 'Kovalam', 1, 2],
    ['TRV', 'Thiruvananthapuram', 1, 2],
    ['PAD', 'Padmanabhaswamy Temple', 0.5, 2],
    ['AYU', 'Ayurveda retreat', 1, 2],
    ['WAY', 'Wayanad', 1, 2],
    ['KAL', 'Kalaripayattu', 0.5, 2],
    ['SAD', 'Sadya on a banana leaf', 0.5, 2],
    ['THR', 'Thrissur Pooram', 1, 2],
  ],
  tamilNadu: [
    ['MAA', 'Chennai Airport', 0.5, 2],
    ['CHE', 'Chennai', 1, 2],
    ['MAR', 'Marina Beach', 0.5, 2],
    ['KAP', 'Kapaleeshwarar Temple', 0.5, 2],
    ['MAH', 'Mahabalipuram', 1, 2],
    ['SHO', 'Shore Temple', 0.5, 2],
    ['KAN', 'Kanchipuram silk', 1, 2],
    ['PON', 'Pondicherry', 1, 2],
    ['AUR', 'Auroville', 1, 2],
    ['TAN', 'Thanjavur Brihadeeswarar', 1, 2],
    ['CHT', 'Chettinad mansions', 1, 2],
    ['MAD', 'Madurai', 1, 2],
    ['MEE', 'Meenakshi Temple', 0.5, 2],
    ['RAM', 'Rameswaram', 1, 2],
    ['KAY', 'Kanyakumari', 1, 2],
    ['OOT', 'Ooty', 1, 2],
    ['NIL', 'Nilgiri toy train', 1, 2],
    ['KOD', 'Kodaikanal', 1, 2],
    ['TRI', 'Trichy Rock Fort', 1, 2],
    ['SRI', 'Srirangam', 1, 2],
    ['DOS', 'Dosa breakfast', 0.5, 2],
  ],
  karnataka: [
    ['BLR', 'Bengaluru Airport', 0.5, 2],
    ['BAN', 'Bengaluru', 1, 2],
    ['CRA', 'Craft brewery crawl', 0.5, 2, 'pm'],
    ['MYS', 'Mysore', 1, 2],
    ['PAL', 'Mysore Palace lit up', 0.5, 2, 'pm'],
    ['DEV', 'Devaraja Market', 0.5, 2],
    ['COO', 'Coorg coffee', 1, 2],
    ['HAM', 'Hampi', 1, 2],
    ['VIR', 'Virupaksha Temple', 0.5, 2],
    ['BAD', 'Badami caves', 1, 2],
    ['PAT', 'Pattadakal', 1, 2],
    ['HAL', 'Hoysala temples', 1, 2],
    ['GOK', 'Gokarna', 1, 2],
    ['JOG', 'Jog Falls', 1, 2],
    ['BAI', 'Bandipur tigers', 1, 2],
    ['KAB', 'Kabini', 1, 2],
  ],
  andhraAndTelangana: [
    ['HYD', 'Hyderabad', 1, 2],
    ['CHA', 'Charminar', 0.5, 2],
    ['BIR', 'Hyderabadi biryani', 0.5, 2],
    ['GOL', 'Golconda Fort', 1, 2],
    ['TIR', 'Tirupati', 1, 2],
    ['ARA', 'Araku Valley', 1, 2],
  ],
  transport: [
    ['$TRN', 'Indian Railways', 1, 2],
    ['$AUT', 'Auto-rickshaw', 0.5, 2],
    ['$BOA', 'Kerala ferry', 0.5, 2],
    ['$KSR', 'KSRTC bus', 1, 2],
    ['$DOM', 'Domestic flight', 0.5, 2],
  ],
};

export const links = [
  // Kerala
  ['COK', 'FTK'], ['FTK', 'NET'], ['NET', 'KAT'], ['COK', 'THR'], ['FTK', 'ALL'], ['ALL', 'HOU'], ['HOU', 'KUM'],
  ['KUM', 'THE'], ['THE', 'PER'], ['PER', 'SPI'], ['THE', 'MUN'], ['MUN', 'ERA'], ['ALL', 'VAR'], ['VAR', 'TRV'],
  ['TRV', 'PAD'], ['TRV', 'KOV'], ['KOV', 'AYU'], ['KAL', 'TRV'], ['SAD', 'ALL'], ['THR', 'WAY'],
  // Tamil Nadu
  ['MAA', 'CHE'], ['CHE', 'MAR'], ['MAR', 'KAP'], ['CHE', 'MAH'], ['MAH', 'SHO'], ['MAH', 'PON'], ['PON', 'AUR'],
  ['CHE', 'KAN'], ['TAN', 'TRI'], ['TRI', 'SRI'], ['TAN', 'CHT'], ['CHT', 'MAD'], ['MAD', 'MEE'], ['MAD', 'RAM'],
  ['MAD', 'KOD'], ['KAY', 'TRV'], ['KAY', 'MAD'], ['OOT', 'NIL'], ['PON', 'TAN'], ['DOS', 'CHE'], ['MUN', 'KOD'],
  // Karnataka
  ['BLR', 'BAN'], ['BAN', 'CRA'], ['BAN', 'MYS'], ['MYS', 'PAL'], ['PAL', 'DEV'], ['MYS', 'COO'], ['COO', 'WAY'],
  ['MYS', 'BAI'], ['BAI', 'KAB'], ['BAI', 'OOT'], ['HAM', 'VIR'], ['HAM', 'BAD'], ['BAD', 'PAT'], ['BAN', 'HAL'],
  ['HAL', 'JOG'], ['JOG', 'GOK'],
  // Andhra and Telangana
  ['HYD', 'CHA'], ['CHA', 'BIR'], ['HYD', 'GOL'], ['HAM', 'HYD'], ['TIR', 'CHE'], ['TIR', 'BAN'], ['ARA', 'HYD'],
  // transport
  ['$TRN', 'CHE'], ['$TRN', 'BAN'], ['$TRN', 'MYS'], ['$TRN', 'COK'], ['$TRN', 'TRV'], ['$TRN', 'MAD'],
  ['$TRN', 'HYD'], ['$TRN', 'HAM'], ['$TRN', 'OOT'], ['$AUT', 'CHE'], ['$AUT', 'BAN'], ['$AUT', 'FTK'],
  ['$AUT', 'MYS'], ['$AUT', 'MAD'], ['$AUT', 'PON'], ['$AUT', 'HYD'], ['$BOA', 'FTK'], ['$BOA', 'ALL'],
  ['$BOA', 'KUM'], ['$BOA', 'PER'], ['$KSR', 'COK'], ['$KSR', 'MUN'], ['$KSR', 'THE'], ['$KSR', 'COO'],
  ['$KSR', 'MYS'], ['$KSR', 'KOD'], ['$KSR', 'GOK'], ['$DOM', 'MAA'], ['$DOM', 'BLR'], ['$DOM', 'COK'],
  ['$DOM', 'HYD'], ['$DOM', 'TRV'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
