// Siem Reap destination deck (Grand Tour plan). City deck under Cambodia. Not balanced yet.
// Day trips leave from the Angkor ticket office for the temples, the Chong Kneas pier for the lake and Battambang boat, or Siem Reap Angkor Airport (REP).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SiemreapDeck',
  title: 'Siem Reap',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.60, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  angkorWat: [
    ['AWS', 'Angkor Wat at sunrise', 0.5, 2, 'am'],
    ['AWG', 'Angkor Wat galleries and bas-reliefs', 0.5, 2],
    ['BAK', 'Bakan, the upper level', 0.5, 2],
    ['AWB', 'Angkor Wat by bike', 0.5, 2],
  ],
  angkorThom: [
    ['BAY', 'Bayon\'s faces', 0.5, 1],
    ['BAP', 'Baphuon', 0.5, 2],
    ['ELT', 'Terrace of the Elephants', 0.5, 2],
    ['LEP', 'Terrace of the Leper King', 0.5, 2],
    ['PHI', 'Phimeanakas', 0.5, 2],
    ['SGT', 'South Gate', 0.5, 2],
  ],
  smallCircuit: [
    ['TAP', 'Ta Prohm', 0.5, 2],
    ['TAK', 'Ta Keo', 0.5, 2],
    ['BKH', 'Banteay Kdei', 0.5, 2],
    ['SRS', 'Srah Srang', 0.5, 2],
    ['PHB', 'Phnom Bakheng at sunset', 0.5, 1, 'pm'],
    ['CHS', 'Chau Say Tevoda', 0.5, 2],
    ['THM', 'Thommanon', 0.5, 2],
  ],
  grandCircuit: [
    ['PRK', 'Preah Khan', 0.5, 2],
    ['NEA', 'Neak Pean', 0.5, 2],
    ['TAS', 'Ta Som', 0.5, 2],
    ['EMB', 'East Mebon', 0.5, 1],
    ['PRR', 'Pre Rup at sunset', 0.5, 2, 'pm'],
  ],
  roluosGroup: [
    ['BKG', 'Bakong', 0.5, 2],
    ['PKO', 'Preah Ko', 0.5, 2],
    ['LOL', 'Lolei', 0.5, 2],
  ],
  furtherTemples: [
    ['BSR', 'Banteay Srei', 0.5, 2],
    ['KBS', 'Kbal Spean riverbed carvings', 0.5, 2],
    ['KUL', 'Phnom Kulen waterfall', 1, 2],
    ['BMA', 'Beng Mealea jungle temple', 1, 2],
    ['KOH', 'Koh Ker pyramid', 1, 2],
    ['PRV', 'Preah Vihear', 1, 2],
  ],
  town: [
    ['PUB', 'Pub Street', 0.5, 2, 'pm'],
    ['ONM', 'Old Market', 0.5, 3],
    ['NIG', 'Angkor Night Market', 0.5, 2, 'pm'],
    ['ART', 'Artisans Angkor', 0.5, 2],
    ['PHA', 'Phare, the Cambodian Circus', 0.5, 2, 'pm'],
    ['APS', 'Apsara dance dinner', 0.5, 2, 'pm'],
    ['ANM', 'Angkor National Museum', 0.5, 3],
    ['WAR', 'War Museum', 0.5, 3],
    ['WAT', 'Wat Preah Prom Rath', 0.5, 3],
    ['ROY', 'Royal Gardens', 0.5, 3],
    ['AMK', 'Fish amok cooking class', 0.5, 3],
    ['MAS', 'Khmer massage', 0.5, 3],
  ],
  countryside: [
    ['TON', 'Tonlé Sap floating village', 0.5, 3],
    ['KAM', 'Kampong Phluk stilt village', 0.5, 2, 'pm'],
    ['PRE', 'Prek Toal bird sanctuary', 1, 2],
    ['QUA', 'Quad bike through rice fields', 0.5, 2],
    ['SIL', 'Silk farm', 0.5, 2],
    ['LAN', 'Landmine Museum', 0.5, 2],
    ['BUT', 'Butterfly centre', 0.5, 2],
    ['REP', 'Siem Reap Angkor Airport', 0.5, 3],
  ],
  transport: [
    ['$TUK', 'Tuk-tuk', 0.5, 3],
    ['$EBK', 'E-bike', 0.5, 2],
    ['$BAL', 'Angkor balloon', 0.5, 2],
    ['$BOA', 'Boat to Battambang', 0.5, 2],
    ['$CAR', 'Car and driver for the far temples', 0.5, 2],
  ],
};

export const links = [
  // Angkor Wat
  ['AWS', 'AWG'], ['AWG', 'BAK'], ['AWS', 'AWB'],
  // Angkor Thom
  ['SGT', 'BAY'], ['BAY', 'BAP'], ['BAP', 'PHI'], ['PHI', 'ELT'], ['ELT', 'LEP'], ['AWS', 'SGT'], ['PHB', 'SGT'],
  // the Small Circuit
  ['ELT', 'CHS'], ['CHS', 'THM'], ['THM', 'TAK'], ['TAK', 'TAP'], ['TAP', 'BKH'], ['BKH', 'SRS'], ['PHB', 'AWS'],
  // the Grand Circuit
  ['ELT', 'PRK'], ['PRK', 'NEA'], ['NEA', 'TAS'], ['TAS', 'EMB'], ['EMB', 'PRR'], ['PRR', 'SRS'],
  // the Roluos group
  ['BKG', 'PKO'], ['PKO', 'LOL'],
  // the further temples
  ['PRR', 'BSR'], ['BSR', 'KBS'], ['KBS', 'KUL'], ['KUL', 'BMA'], ['BMA', 'KOH'], ['KOH', 'PRV'], ['BSR', 'LAN'],
  // the town
  ['PUB', 'ONM'], ['ONM', 'NIG'], ['NIG', 'ART'], ['ART', 'ONM'], ['PUB', 'AMK'], ['MAS', 'PUB'], ['ROY', 'WAT'],
  ['WAT', 'ONM'], ['ROY', 'ANM'], ['ANM', 'AWS'], ['APS', 'ANM'], ['PHA', 'WAR'], ['WAR', 'REP'], ['NIG', 'PHA'],
  // the countryside
  ['ONM', 'TON'], ['TON', 'PRE'], ['TON', 'KAM'], ['KAM', 'LOL'], ['QUA', 'SIL'], ['SIL', 'BUT'], ['BUT', 'LAN'],
  ['QUA', 'PUB'], ['REP', 'SIL'],
  // transport
  ['$TUK', 'PUB'], ['$TUK', 'ANM'], ['$TUK', 'AWS'], ['$TUK', 'SGT'], ['$TUK', 'TAP'], ['$TUK', 'PRK'],
  ['$TUK', 'BKG'], ['$TUK', 'REP'], ['$TUK', 'TON'], ['$EBK', 'PUB'], ['$EBK', 'AWS'], ['$EBK', 'TAP'],
  ['$EBK', 'SRS'], ['$EBK', 'BKG'], ['$BAL', 'AWS'], ['$BAL', 'ANM'], ['$BOA', 'TON'], ['$BOA', 'PRE'],
  ['$CAR', 'ONM'], ['$CAR', 'PUB'], ['$CAR', 'BSR'], ['$CAR', 'KUL'], ['$CAR', 'BMA'], ['$CAR', 'KOH'], ['$CAR', 'PRV'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
