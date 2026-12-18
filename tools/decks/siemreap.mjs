// Siem Reap destination deck (Grand Tour plan). City deck under Cambodia. Not balanced yet.
// Day trips leave from the Angkor ticket office for the temples, the Chong Kneas pier for the lake and Battambang boat, or Siem Reap Angkor Airport (REP).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SiemreapDeck',
  title: 'Siem Reap',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 4.9 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  angkorWat: [
    ['AWS', 'Angkor Wat at sunrise', 0.5, 3, 'am'],
    ['AWG', 'Angkor Wat galleries and bas-reliefs', 0.5, 3],
    ['BAK', 'Bakan, the upper level', 0.5, 3],
    ['AWB', 'Angkor Wat by bike', 0.5, 3],
  ],
  angkorThom: [
    ['BAY', 'Bayon\'s faces', 0.5, 3],
    ['BAP', 'Baphuon', 0.5, 3],
    ['ELT', 'Terrace of the Elephants', 0.5, 4],
    ['LEP', 'Terrace of the Leper King', 0.5, 3],
    ['PHI', 'Phimeanakas', 0.5, 3],
    ['SGT', 'South Gate', 0.5, 3],
  ],
  smallCircuit: [
    ['TAP', 'Ta Prohm', 0.5, 4],
    ['TAK', 'Ta Keo', 0.5, 3],
    ['BKH', 'Banteay Kdei', 0.5, 3],
    ['SRS', 'Srah Srang', 0.5, 3],
    ['PHB', 'Phnom Bakheng at sunset', 0.5, 3, 'pm'],
    ['CHS', 'Chau Say Tevoda', 0.5, 3],
    ['THM', 'Thommanon', 0.5, 3],
  ],
  grandCircuit: [
    ['PRK', 'Preah Khan', 0.5, 3],
    ['NEA', 'Neak Pean', 0.5, 3],
    ['TAS', 'Ta Som', 0.5, 3],
    ['EMB', 'East Mebon', 0.5, 3],
    ['PRR', 'Pre Rup at sunset', 0.5, 3, 'pm'],
  ],
  roluosGroup: [
    ['BKG', 'Bakong', 0.5, 3],
    ['PKO', 'Preah Ko', 0.5, 3],
    ['LOL', 'Lolei', 0.5, 3],
  ],
  furtherTemples: [
    ['BSR', 'Banteay Srei', 0.5, 3],
    ['KBS', 'Kbal Spean riverbed carvings', 0.5, 3],
    ['KUL', 'Phnom Kulen waterfall', 1, 3],
    ['BMA', 'Beng Mealea jungle temple', 1, 3],
    ['KOH', 'Koh Ker pyramid', 1, 3],
    ['PRV', 'Preah Vihear', 1, 3],
  ],
  town: [
    ['PUB', 'Pub Street', 0.5, 3, 'pm'],
    ['ONM', 'Old Market', 0.5, 3],
    ['NIG', 'Angkor Night Market', 0.5, 3, 'pm'],
    ['ART', 'Artisans Angkor', 0.5, 3],
    ['PHA', 'Phare, the Cambodian Circus', 0.5, 3, 'pm'],
    ['APS', 'Apsara dance dinner', 0.5, 3, 'pm'],
    ['ANM', 'Angkor National Museum', 0.5, 3],
    ['WAR', 'War Museum', 0.5, 3],
    ['WAT', 'Wat Preah Prom Rath', 0.5, 3],
    ['ROY', 'Royal Gardens', 0.5, 3],
    ['AMK', 'Fish amok cooking class', 0.5, 3],
    ['MAS', 'Khmer massage', 0.5, 4],
  ],
  countryside: [
    ['TON', 'Tonlé Sap floating village', 0.5, 4],
    ['KAM', 'Kampong Phluk stilt village', 0.5, 3, 'pm'],
    ['PRE', 'Prek Toal bird sanctuary', 1, 4],
    ['QUA', 'Quad bike through rice fields', 0.5, 3],
    ['SIL', 'Silk farm', 0.5, 3],
    ['LAN', 'Landmine Museum', 0.5, 4],
    ['BUT', 'Butterfly centre', 0.5, 3],
    ['REP', 'Siem Reap Angkor Airport', 0.5, 4],
  ],
  transport: [
    ['$TUK', 'Tuk-tuk', 0.5, 4],
    ['$EBK', 'E-bike', 0.5, 3],
    ['$BAL', 'Angkor balloon', 0.5, 3],
    ['$BOA', 'Boat to Battambang', 0.5, 3],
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
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['ANM', 'PUB'], ['PUB', 'WAR'], ['ANM', 'ONM'], ['PUB', 'WAT'], ['ANM', 'NIG'], ['PUB', 'ROY'], ['ONM', 'PHA'], ['ART', 'WAR'],
  ['APS', 'MAS'], ['AMK', 'ANM'], ['ONM', 'PUB'], ['NIG', 'PHA'], ['ART', 'WAT'], ['APS', 'WAR'], ['ANM', 'ROY'], ['AMK', 'MAS'],
  ['ONM', 'TON'], ['NIG', 'PUB'], ['ART', 'PHA'], ['APS', 'WAT'], ['ANM', 'WAR'], ['AMK', 'ROY'], ['REP', 'TON'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
