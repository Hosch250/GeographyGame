// Vijayanagara (1520) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The capital of Krishnadevaraya at its height, as large as Rome to the Portuguese visitors who saw it: the royal
// enclosure and the Mahanavami festival, the Virupaksha temple and its bazaar, the boulders and the Tungabhadra.
// Sources: Domingo Paes and Fernão Nunes; the Hampi excavations.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Vijayanagara1520Deck',
  title: 'Vijayanagara',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.28, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1520,
};

export const areas = {
  royalCentre: [
    ['MHN', 'The Mahanavami platform', 0.5, 3], ['FST', 'The Mahanavami festival', 0.5, 4, 'pm'], ['STP', 'The stepped tank', 0.5, 3],
    ['QBT', 'The queen\'s bath', 0.5, 3], ['AUD', 'The king\'s audience hall', 0.5, 4, 'am'], ['KDR', 'Krishnadevaraya\'s court', 0.5, 3],
  ],
  zenana: [
    ['LTS', 'The Lotus Mahal', 0.5, 3], ['ELS', 'The elephant stables', 0.5, 3], ['WCH', 'The watchtowers', 0.5, 3],
    ['TRS', 'The treasury', 0.5, 3], ['HZR', 'The Hazara Rama temple', 0.5, 3],
  ],
  sacredCentre: [
    ['VRP', 'The Virupaksha temple', 0.5, 3], ['BZR', 'The Virupaksha bazaar', 0.5, 3, 'am'], ['HMK', 'Hemakuta hill', 0.5, 3],
    ['GNS', 'The giant Ganesha', 0.5, 3], ['NRS', 'The Lakshmi Narasimha', 0.5, 3], ['DVD', 'Temple dancers', 0.5, 2, 'pm'],
  ],
  krishna: [
    ['KRT', 'The Krishna temple', 0.5, 3], ['KBZ', 'The Krishna bazaar', 0.5, 3], ['HRS', 'Horse traders from Arabia', 0.5, 3],
    ['GEM', 'Gems sold by the measure', 0.5, 1], ['PTG', 'Portuguese merchants', 0.5, 2],
  ],
  river: [
    ['VTL', 'The Vitthala temple', 0.5, 3], ['CHR', 'The stone chariot', 0.5, 3], ['MSP', 'The musical pillars', 0.5, 3],
    ['TNG', 'The Tungabhadra', 0.5, 3], ['CRC', 'Coracle crossing', 0.5, 3], ['KDN', 'The king\'s balance', 0.5, 2],
  ],
  hills: [
    ['MTG', 'Matanga hill', 0.5, 3, 'am'], ['ACH', 'Achyutaraya site', 0.5, 1], ['BLD', 'The boulder fields', 0.5, 1],
    ['AQU', 'The aqueducts', 0.5, 2], ['WAL', 'The seven rings of walls', 0.5, 3], ['SNS', 'Sunset over the boulders', 0.5, 3, 'pm'],
  ],
  dayTrips: [
    ['ANG', 'Anegundi', 1, 2], ['ANJ', 'Anjanadri hill', 1, 2], ['KML', 'Kamalapura', 1, 2], ['HSP', 'Hospet\'s new town', 1, 2],
    ['PTK', 'Pattadakal', 1, 4], ['AIH', 'Aihole', 1, 3], ['BDM', 'Badami', 1, 2], ['TNK', 'The great tank at Nagalapura', 1, 2],
  ],
  transport: [
    ['$PLQ', 'A palanquin', 0.5, 3], ['$ELE', 'An elephant', 0.5, 2], ['$CRC', 'A coracle', 0.5, 3],
  ],
};

export const links = [
  ['royalCentre', 'zenana'], ['royalCentre', 'hills'], ['zenana', 'krishna'], ['krishna', 'sacredCentre'], ['sacredCentre', 'river'],
  ['river', 'hills'], ['krishna', 'hills'],
  ['$PLQ', 'royalCentre'], ['$PLQ', 'sacredCentre'], ['$PLQ', 'KML'], ['$PLQ', 'HSP'], ['$ELE', 'zenana'], ['$ELE', 'PTK'],
  ['$ELE', 'AIH'], ['$ELE', 'BDM'], ['$CRC', 'river'], ['$CRC', 'ANG'], ['$CRC', 'ANJ'], ['$CRC', 'TNK'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
