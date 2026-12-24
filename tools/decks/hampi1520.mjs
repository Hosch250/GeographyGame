// Vijayanagara (1520) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The capital of Krishnadevaraya at its height, as large as Rome to the Portuguese visitors who saw it: the royal
// enclosure and the Mahanavami festival, the Virupaksha temple and its bazaar, the boulders and the Tungabhadra.
// Sources: Domingo Paes and Fernão Nunes; the Hampi excavations.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Vijayanagara1520Deck',
  title: 'Vijayanagara',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 3.2 (mean 1.00, 1.8% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1520,
};

export const areas = {
  royalCentre: [
    ['MHN', 'The Mahanavami platform', 0.5, 2], ['FST', 'The Mahanavami festival', 0.5, 1, 'pm'], ['STP', 'The stepped tank', 0.5, 2],
    ['QBT', 'The queen\'s bath', 0.5, 2], ['AUD', 'The king\'s audience hall', 0.5, 1, 'am'], ['KDR', 'Krishnadevaraya\'s court', 0.5, 2],
    ['UST', 'The underground Shiva temple', 0.5, 2],
  ],
  zenana: [
    ['LTS', 'The Lotus Mahal', 0.5, 2], ['ELS', 'The elephant stables', 0.5, 1], ['WCH', 'The watchtowers', 0.5, 1],
    ['TRS', 'The treasury', 0.5, 2], ['HZR', 'The Hazara Rama temple', 0.5, 2],
  ],
  sacredCentre: [
    ['VRP', 'The Virupaksha temple', 0.5, 1], ['BZR', 'The Virupaksha bazaar', 0.5, 1, 'am'], ['HMK', 'Hemakuta hill', 0.5, 1],
    ['GNS', 'The giant Ganesha', 0.5, 2], ['NRS', 'The Lakshmi Narasimha', 0.5, 2], ['DVD', 'Temple dancers', 0.5, 1, 'pm'],
  ],
  krishna: [
    ['KRT', 'The Krishna temple', 0.5, 2], ['KBZ', 'The Krishna bazaar', 0.5, 1], ['HRS', 'Horse traders from Arabia', 0.5, 1],
    ['GEM', 'Gems sold by the measure', 0.5, 1], ['PTG', 'Portuguese merchants', 0.5, 2],
  ],
  river: [
    ['VTL', 'The Vitthala temple', 0.5, 2], ['CHR', 'The stone chariot', 0.5, 2], ['MSP', 'The musical pillars', 0.5, 2],
    ['TNG', 'The Tungabhadra', 0.5, 2], ['CRC', 'Coracle crossing', 0.5, 2], ['KDN', 'The king\'s balance', 0.5, 2],
    ['TGG', 'The Talarigatta gate', 0.5, 2],
  ],
  hills: [
    ['MTG', 'Matanga hill', 0.5, 1, 'am'], ['ACH', 'Achyutaraya site', 0.5, 2], ['BLD', 'The boulder fields', 0.5, 2],
    ['AQU', 'The aqueducts', 0.5, 2], ['WAL', 'The seven rings of walls', 0.5, 2], ['SNS', 'Sunset over the boulders', 0.5, 1, 'pm'],
    ['MRT', 'The Malyavanta Raghunatha temple', 0.5, 2],
    ['BHG', 'Bhima\'s gateway', 0.5, 2],
    ['GJT', 'The Ganigitti Jain temple', 0.5, 2],
  ],
  dayTrips: [
    ['ANG', 'Anegundi', 1, 2], ['HSP', 'Hospet\'s new town', 1, 2],
    ['PTK', 'Pattadakal', 1, 2], ['AIH', 'Aihole', 1, 2], ['BDM', 'Badami', 1, 2], ['TNK', 'The great tank at Nagalapura', 1, 2],
  ],
  kml: [['KML', 'Kamalapura', 0.5, 1]],
  anj: [['ANJ', 'Anjanadri hill', 0.5, 1]],
  transport: [
    ['$PLQ', 'A palanquin', 0.5, 1], ['$ELE', 'An elephant', 0.5, 2], ['$CRC', 'A coracle', 0.5, 1],
  ],
};

export const links = [
  ['FST', 'HZR'], ['MHN', 'TRS'], ['AUD', 'AQU'], ['UST', 'BLD'], ['LTS', 'GEM'], ['TRS', 'PTG'], ['KRT', 'GNS'],
  ['HRS', 'NRS'], ['BZR', 'TNG'], ['DVD', 'CRC'], ['CRC', 'ACH'], ['TNG', 'MTG'], ['PTG', 'MTG'], ['KRT', 'SNS'],
  ['$PLQ', 'QBT'], ['$PLQ', 'NRS'], ['$PLQ', 'KML'], ['$PLQ', 'HSP'], ['$ELE', 'LTS'], ['$ELE', 'PTK'], ['$ELE', 'AIH'],
  ['$ELE', 'BDM'], ['$CRC', 'TGG'], ['$CRC', 'ANG'], ['$CRC', 'ANJ'], ['$CRC', 'TNK'], ['BHG', 'KML'], ['BHG', '$PLQ'],
  ['TGG', 'ANG'], ['GJT', 'KML'], ['MRT', 'HSP'],
  // retune: transport lines and new links
  ['HMK', 'SNS'], ['GNS', 'SNS'], ['TRS', 'AQU'], ['HZR', 'AQU'], ['MHN', 'HZR'], ['AUD', 'HZR'], ['KDR', 'HZR'],
  ['BZR', 'MTG'], ['NRS', 'KRT'], ['STP', 'HZR'], ['FST', 'TRS'], ['AUD', 'TRS'],
  // retune: transport lines and new links
  ['ANJ', 'TGG'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
