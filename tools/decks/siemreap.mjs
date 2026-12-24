// Siem Reap destination deck (Grand Tour plan). City deck under Cambodia. Not balanced yet.
// Day trips leave from the Angkor ticket office for the temples, the Chong Kneas pier for the lake and Battambang boat, or Siem Reap Angkor Airport (REP).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SiemreapDeck',
  title: 'Siem Reap',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.4 (mean 1.05, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  angkorWat: [
    ['AWS', 'Angkor Wat at sunrise', 0.5, 1, 'am'],
    ['AWG', 'Angkor Wat galleries and bas-reliefs', 0.5, 1],
    ['BAK', 'Bakan, the upper level', 0.5, 1],
    ['AWB', 'Angkor Wat by bike', 0.5, 1],
  ],
  angkorThom: [
    ['BAY', 'Bayon\'s faces', 0.5, 1],
    ['BAP', 'Baphuon', 0.5, 1],
    ['ELT', 'Terrace of the Elephants', 0.5, 2],
    ['LEP', 'Terrace of the Leper King', 0.5, 1],
    ['PHI', 'Phimeanakas', 0.5, 1],
    ['SGT', 'South Gate', 0.5, 2],
  ],
  smallCircuit: [
    ['TAP', 'Ta Prohm', 0.5, 1],
    ['TAK', 'Ta Keo', 0.5, 1],
    ['BKH', 'Banteay Kdei', 0.5, 1],
    ['SRS', 'Srah Srang', 0.5, 2],
    ['PHB', 'Phnom Bakheng at sunset', 0.5, 1, 'pm'],
    ['CHS', 'Chau Say Tevoda', 0.5, 2],
    ['THM', 'Thommanon', 0.5, 1],
  ],
  grandCircuit: [
    ['PRK', 'Preah Khan', 0.5, 1],
    ['NEA', 'Neak Pean', 0.5, 1],
    ['TAS', 'Ta Som', 0.5, 1],
    ['EMB', 'East Mebon', 0.5, 1],
    ['PRR', 'Pre Rup at sunset', 0.5, 1, 'pm'],
  ],
  roluosGroup: [
    ['BKG', 'Bakong', 0.5, 1],
    ['PKO', 'Preah Ko', 0.5, 1],
    ['LOL', 'Lolei', 0.5, 1],
  ],
  furtherTemples: [
    ['BSR', 'Banteay Srei', 0.5, 2],
    ['KBS', 'Kbal Spean riverbed carvings', 0.5, 2],
    ['KUL', 'Phnom Kulen waterfall', 1, 2],
    ['BMA', 'Beng Mealea jungle temple', 1, 2],
    ['KOH', 'Koh Ker pyramid', 1, 1],
    ['PRV', 'Preah Vihear', 1, 2],
    ['BAT', 'Battambang and the bamboo train', 1, 2],
    ['SAM', 'Sambor Prei Kuk', 1, 1],
    ['BTS', 'Banteay Chhmar', 1, 1],
    ['KMR', 'Phnom Penh', 1, 1],
    ['ANL', 'Anlong Veng', 1, 1],
    ['TOT', 'Tonlé Sap boat to Battambang', 1, 1],
  ],
  town: [
    ['PUB', 'Pub Street', 0.5, 2, 'pm'],
    ['ONM', 'Old Market', 0.5, 2],
    ['NIG', 'Angkor Night Market', 0.5, 2, 'pm'],
    ['ART', 'Artisans Angkor', 0.5, 2],
    ['PHA', 'Phare, the Cambodian Circus', 0.5, 2, 'pm'],
    ['APS', 'Apsara dance dinner', 0.5, 2, 'pm'],
    ['ANM', 'Angkor National Museum', 0.5, 2],
    ['WAR', 'War Museum', 0.5, 2],
    ['WAT', 'Wat Preah Prom Rath', 0.5, 2],
    ['ROY', 'Royal Gardens', 0.5, 2],
    ['AMK', 'Fish amok cooking class', 0.5, 2],
    ['MAS', 'Khmer massage', 0.5, 2],
    ['PUC', 'Pub Street bars', 0.5, 2],
    ['FCC', 'Psar Leu market', 0.5, 2],
  ],
  countryside: [
    ['TON', 'Tonlé Sap floating village', 0.5, 2],
    ['KAM', 'Kampong Phluk stilt village', 0.5, 1, 'pm'],
    ['PRE', 'Prek Toal bird sanctuary', 1, 2],
    ['QUA', 'Quad bike through rice fields', 0.5, 2],
    ['SIL', 'Silk farm', 0.5, 2],
    ['LAN', 'Landmine Museum', 0.5, 2],
    ['BUT', 'Butterfly centre', 0.5, 2],
    ['REP', 'Siem Reap Angkor Airport', 0.5, 2],
  ],
  kampongThom: [
    ['KTH', 'Kampong Thom town', 0.5, 1],
  ],
  phnomPenh: [
    ['PPR', 'Phnom Penh riverside', 0.5, 1],
  ],
  tonleSap: [
    ['CKN', 'Chong Kneas boat dock', 0.5, 1],
  ],
  transport: [
    ['$TUK', 'Tuk-tuk small circuit', 0.5, 2],
    ['$TKG', 'Tuk-tuk grand circuit', 0.5, 2],
    ['$EBK', 'E-bike', 0.5, 2],
    ['$ROL', 'Tuk-tuk to Roluos', 0.5, 2],
    ['$LAK', 'Tuk-tuk to the lake', 0.5, 1],
    ['$BAL', 'Angkor balloon', 0.5, 1],
    ['$LAN', 'Driver to the Landmine Museum', 0.5, 1],
    ['$KUL', 'Driver to Kulen and Kbal Spean', 0.5, 1],
    ['$BMK', 'Driver to Beng Mealea and Koh Ker', 0.5, 1],
    ['$BOA', 'Boat across the Tonlé Sap', 0.5, 1],
    ['$GBS', 'Giant Ibis bus', 0.5, 1],
    ['$AIR', 'Taxi to the airport', 0.5, 2],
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
  // retune: transport lines and new links
  ['$TUK', 'angkorWat'], ['$TUK', 'angkorThom'], ['$TUK', 'smallCircuit'], ['$TUK', 'PUB'], ['$TKG', 'angkorThom'], ['$TKG', 'grandCircuit'], ['$TKG', 'SRS'],
  ['$EBK', 'town'], ['$EBK', 'AWB'], ['$EBK', 'SGT'], ['$EBK', 'ROY'], ['$ROL', 'town'], ['$ROL', 'roluosGroup'], ['$ROL', 'SIL'],
  ['$LAK', 'ONM'], ['$LAK', 'TON'], ['$LAK', 'KAM'], ['$LAK', 'QUA'], ['$BAL', 'AWS'], ['$BAL', 'ANM'], ['$LAN', 'PRR'],
  ['$LAN', 'LAN'], ['$LAN', 'BUT'], ['$LAN', 'BSR'], ['$KUL', 'BSR'], ['$KUL', 'KBS'], ['$KUL', 'KUL'], ['$KUL', 'ANL'],
  ['$BMK', 'BKG'], ['$BMK', 'BMA'], ['$BMK', 'KOH'], ['$BMK', 'PRV'], ['$BMK', 'BTS'], ['$BOA', 'TON'], ['$BOA', 'PRE'],
  ['$BOA', 'TOT'], ['$BOA', 'BAT'], ['$GBS', 'PUB'], ['$GBS', 'KMR'], ['$GBS', 'SAM'], ['$GBS', 'BAT'], ['$AIR', 'REP'],
  ['$AIR', 'town'],
  // retune: transport lines and new links
  ['KTH', 'SAM'], ['$GBS', 'KTH'], ['PPR', 'KMR'], ['$GBS', 'PPR'], ['CKN', 'TOT'], ['CKN', 'BAT'], ['$BOA', 'CKN'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['BAT', 'PRV'], ['BAT', 'KOH'], ['BAT', 'ANL'], ['BAT', 'BTS'], ['BAT', 'KUL'], ['BAT', 'KBS'], ['KMR', 'PRV'], ['KMR', 'KOH'],
  ['KMR', 'ANL'], ['KMR', 'BTS'], ['KMR', 'KUL'], ['KMR', 'KBS'], ['SAM', 'PRV'], ['SAM', 'KOH'], ['SAM', 'ANL'], ['SAM', 'BTS'],
  ['SAM', 'KUL'], ['SAM', 'KBS'], ['TOT', 'PRV'], ['TOT', 'KOH'], ['TOT', 'ANL'], ['TOT', 'BTS'], ['TOT', 'KUL'], ['TOT', 'KBS'],
  ['BTS', 'BMA'], ['BTS', 'KOH'], ['ANL', 'BMA'], ['ANL', 'KOH'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
