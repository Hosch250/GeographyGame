// Cambodia destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Siem Reap (SAI) and Phnom Penh (PNH) are the airports; buses, boats and the railway join the regions.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CambodiaDeck',
  title: 'Cambodia',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 0.2 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  siemReapAndAngkor: [
    ['SAI', 'Siem Reap Angkor Airport', 0.5, 2],
    ['ANG', 'Angkor Wat', 1, 2],
    ['SUN', 'Angkor Wat sunrise', 0.5, 2, 'am'],
    ['BAY', 'Bayon', 0.5, 2],
    ['TAP', 'Ta Prohm', 0.5, 2],
    ['ANT', 'Angkor Thom', 0.5, 2],
    ['BAN', 'Banteay Srei', 1, 2],
    ['PRE', 'Preah Khan', 0.5, 2],
    ['GRC', 'Grand Circuit', 1, 2],
    ['BAK', 'Phnom Bakheng sunset', 0.5, 2, 'pm'],
    ['KUL', 'Phnom Kulen', 1, 2],
    ['BMS', 'Beng Mealea', 1, 2],
    ['KOH', 'Koh Ker', 1, 2],
    ['ROL', 'Roluos Group', 0.5, 2],
    ['PRA', 'Preah Vihear', 1, 2],
    ['TON', 'Tonlé Sap floating village', 1, 2],
    ['KAM', 'Kampong Phluk', 0.5, 2],
    ['PHA', 'Phare circus', 0.5, 2, 'pm'],
    ['PUB', 'Pub Street', 0.5, 2, 'pm'],
    ['ART', 'Artisans Angkor', 0.5, 2],
    ['AMO', 'Fish amok', 0.5, 2],
  ],
  phnomPenh: [
    ['PNH', 'Techo Airport', 0.5, 2],
    ['ROY', 'Royal Palace', 0.5, 2],
    ['SIL', 'Silver Pagoda', 0.5, 2],
    ['NMC', 'National Museum', 0.5, 2],
    ['TUO', 'Tuol Sleng', 0.5, 2],
    ['CHO', 'Choeung Ek', 0.5, 2],
    ['RUS', 'Russian Market', 0.5, 2],
    ['CEN', 'Central Market', 0.5, 2],
    ['RIV', 'Riverside promenade', 0.5, 2, 'pm'],
    ['WAT', 'Wat Phnom', 0.5, 2],
    ['MSC', 'Mekong sunset cruise', 0.5, 2, 'pm'],
    ['SIK', 'Silk Island', 1, 2],
    ['TOL', 'Tonlé Bati', 1, 2],
    ['ODO', 'Oudong', 1, 2],
  ],
  southCoast: [
    ['SHV', 'Sihanoukville', 1, 2],
    ['RON', 'Koh Rong', 1, 2],
    ['RSM', 'Koh Rong Samloem', 1, 2],
    ['BIO', 'Bioluminescent plankton', 0.5, 1, 'pm'],
    ['REA', 'Ream National Park', 1, 2],
    ['KAP', 'Kampot', 1, 2],
    ['PEP', 'Kampot pepper farm', 0.5, 2],
    ['BOK', 'Bokor Mountain', 1, 2],
    ['KEP', 'Kep', 1, 2],
    ['CRA', 'Kep crab market', 0.5, 2],
    ['RAB', 'Rabbit Island', 1, 2],
    ['CAR', 'Cardamom Mountains', 1, 2],
    ['CHI', 'Chi Phat', 1, 2],
  ],
  northAndEast: [
    ['BAT', 'Battambang', 1, 2],
    ['BAM', 'Bamboo train', 0.5, 2],
    ['BAS', 'Phnom Sampeau bat cave', 0.5, 1, 'pm'],
    ['KCH', 'Kampong Cham', 1, 2],
    ['KRA', 'Kratie dolphins', 1, 2],
    ['MON', 'Mondulkiri', 1, 2],
    ['ELE', 'Elephant Valley Project', 1, 2],
    ['BOU', 'Bousra waterfall', 0.5, 2],
    ['RAT', 'Ratanakiri', 1, 2],
    ['YEA', 'Yeak Laom crater lake', 1, 2],
    ['SAM', 'Sambor Prei Kuk', 1, 2],
  ],
  transport: [
    ['$TUK', 'Tuk-tuk', 0.5, 1],
    ['$REM', 'Remork', 0.5, 1],
    ['$BUS', 'Giant Ibis bus', 1, 2],
    ['$BOT', 'Siem Reap–Battambang boat', 1, 1],
    ['$TRN', 'Royal Railway', 1, 1],
  ],
};

export const links = [
  // Siem Reap and Angkor
  ['SAI', 'PUB'], ['PUB', 'ART'], ['PUB', 'AMO'], ['PHA', 'PUB'], ['ANG', 'SUN'], ['ANG', 'ANT'], ['ANT', 'BAY'],
  ['ANT', 'TAP'], ['ANT', 'PRE'], ['ANG', 'BAK'], ['ANT', 'GRC'], ['GRC', 'BAN'], ['BAN', 'KUL'], ['KUL', 'BMS'],
  ['BMS', 'KOH'], ['KOH', 'PRA'], ['ROL', 'SAI'], ['TON', 'KAM'], ['KAM', 'ROL'], ['SAI', 'ANG'],
  // Phnom Penh
  ['PNH', 'RUS'], ['ROY', 'SIL'], ['SIL', 'NMC'], ['NMC', 'RIV'], ['RIV', 'WAT'], ['WAT', 'CEN'], ['TUO', 'RUS'],
  ['CHO', 'TUO'], ['MSC', 'RIV'], ['SIK', 'RIV'], ['TOL', 'PNH'], ['ODO', 'PNH'], ['CEN', 'PNH'],
  // the south coast
  ['SHV', 'RON'], ['SHV', 'RSM'], ['RON', 'BIO'], ['SHV', 'REA'], ['REA', 'KAP'], ['KAP', 'PEP'], ['KAP', 'BOK'],
  ['KAP', 'KEP'], ['KEP', 'CRA'], ['KEP', 'RAB'], ['CAR', 'CHI'], ['CHI', 'SHV'], ['TOL', 'KEP'], ['SHV', 'PNH'],
  // the north and east
  ['BAT', 'BAM'], ['BAT', 'BAS'], ['BAT', 'SAI'], ['BAT', 'PNH'], ['KCH', 'PNH'], ['KCH', 'KRA'], ['KRA', 'MON'],
  ['MON', 'ELE'], ['MON', 'BOU'], ['KRA', 'RAT'], ['RAT', 'YEA'], ['SAM', 'KCH'], ['SAM', 'SAI'],
  // transport
  ['$TUK', 'SAI'], ['$TUK', 'ANG'], ['$TUK', 'PUB'], ['$TUK', 'PNH'], ['$TUK', 'ROY'], ['$TUK', 'RUS'],
  ['$REM', 'KAP'], ['$REM', 'KEP'], ['$REM', 'BAT'], ['$REM', 'BAM'], ['$BUS', 'SAI'], ['$BUS', 'PNH'],
  ['$BUS', 'KAP'], ['$BUS', 'SHV'], ['$BUS', 'BAT'], ['$BUS', 'KRA'], ['$BOT', 'SAI'], ['$BOT', 'BAT'],
  ['$BOT', 'TON'], ['$TRN', 'PNH'], ['$TRN', 'KAP'], ['$TRN', 'SHV'], ['$TRN', 'BAT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
