// Honolulu (1890) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City deck
// under Oceania. Not balanced yet.
// The capital of the Kingdom of Hawaiʻi under King Kalākaua, three years before American businessmen overthrew his
// sister Queen Liliʻuokalani: ʻIolani Palace with its electric lights, hula revived at court, sugar, and the harbour.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Honolulu1890Deck',
  title: 'Honolulu',
  tripDays: 5,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.90, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1890,
};

export const areas = {
  palace: [
    ['IOL', 'ʻIolani Palace', 0.5, 1], ['LGT', 'Electric lights before the White House', 0.5, 1, 'pm'], ['THR', 'The throne room', 0.5, 2],
    ['KAL', 'King Kalākaua, the Merrie Monarch', 0.5, 2], ['BND', 'The Royal Hawaiian Band', 0.5, 1, 'pm'], ['BRK', 'The barracks', 0.5, 1],
  ],
  downtown: [
    ['ALH', 'Aliʻiōlani Hale', 0.5, 2], ['KMS', 'The Kamehameha statue', 0.5, 2], ['KWH', 'Kawaiahaʻo Church', 0.5, 2],
    ['FRT', 'Fort Street shops', 0.5, 2], ['NWS', 'Hawaiian-language newspapers', 0.5, 1], ['CHN', 'Chinatown', 0.5, 2],
  ],
  harbour: [
    ['HRB', 'Honolulu harbour', 0.5, 1], ['STM', 'Steamer day', 0.5, 1, 'am'], ['SGR', 'Sugar for San Francisco', 0.5, 1],
    ['LEI', 'Lei sellers', 0.5, 1, 'am'], ['FSH', 'The fish market', 0.5, 1, 'am'],
  ],
  culture: [
    ['HLA', 'Hula at court', 0.5, 1, 'pm'], ['MLE', 'Mele and chant', 0.5, 2], ['BSP', 'The Bishop Museum\'s first collections', 0.5, 2],
    ['LUA', 'A lūʻau', 0.5, 1, 'pm'], ['UKL', 'The new ukulele', 0.5, 1], ['QNS', 'Queen Kapiʻolani\'s hospital', 0.5, 1],
  ],
  waikiki: [
    ['WKK', 'Waikīkī beach', 0.5, 1], ['SRF', 'Surfing', 0.5, 1, 'am'], ['KPK', 'Kapiʻolani Park', 0.5, 1],
    ['AIN', 'ʻĀinahau, Princess Kaʻiulani\'s home', 0.5, 2], ['DMD', 'Lēʻahi, Diamond Head', 0.5, 1],
  ],
  valleys: [
    ['NUU', 'Nuʻuanu valley', 0.5, 2], ['RYM', 'The Royal Mausoleum', 0.5, 1], ['QEM', 'Queen Emma\'s summer palace', 0.5, 1],
    ['TRO', 'Taro patches', 0.5, 1], ['MNO', 'Mānoa falls', 0.5, 1],
  ],
  dayTrips: [
    ['PLI', 'The Pali lookout', 1, 1], ['PRL', 'Pearl Harbor\'s fishponds', 1, 2], ['KNH', 'Kāneʻohe bay', 1, 2],
    ['SGP', 'A sugar plantation', 1, 2], ['NSH', 'The North Shore', 1, 2], ['HNM', 'Hanauma Bay', 1, 2], ['WAI', 'Waimea valley', 1, 2],
    ['MKP', 'Makapuʻu point', 1, 2],
  ],
  transport: [
    ['$TRM', 'The mule tram', 0.5, 1], ['$ORR', 'The Oahu Railway', 0.5, 1], ['$HRS', 'A horse', 0.5, 2],
  ],
};

export const links = [
  ['BND', 'KMS'], ['THR', 'ALH'], ['THR', 'HLA'], ['KAL', 'MLE'], ['CHN', 'FSH'], ['FRT', 'LEI'], ['KMS', 'UKL'],
  ['KWH', 'LUA'], ['CHN', 'RYM'], ['KWH', 'TRO'], ['QNS', 'AIN'], ['LUA', 'WKK'], ['FSH', 'HLA'], ['LEI', 'MLE'],
  ['$TRM', 'ALH'], ['$TRM', 'WKK'], ['$TRM', 'NUU'], ['$ORR', 'SGR'], ['$ORR', 'PRL'], ['$ORR', 'SGP'], ['$ORR', 'WAI'],
  ['$HRS', 'PLI'], ['$HRS', 'KNH'], ['$HRS', 'NSH'], ['$HRS', 'HNM'], ['$HRS', 'MKP'], ['$HRS', 'AIN'], ['PLI', 'KNH'],
  ['HNM', 'MKP'], ['NSH', 'WAI'], ['PRL', 'SGP'], ['NUU', 'PLI'], ['DMD', 'HNM'], ['SGR', 'SGP'], ['HRB', 'PRL'],
  // retune: transport lines and new links
  ['KAL', 'HLA'], ['IOL', 'HLA'], ['THR', 'MLE'], ['LGT', 'HLA'], ['IOL', 'MLE'], ['BND', 'HLA'], ['THR', 'UKL'],
  ['BND', 'MLE'], ['KAL', 'UKL'], ['LGT', 'MLE'], ['BND', 'UKL'], ['IOL', 'UKL'],
  // retune: transport lines and new links
  ['KNH', 'NUU'], ['NSH', 'BSP'], ['WAI', 'BSP'], ['MKP', 'MNO'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['KAL', 'HLA'], ['IOL', 'HLA'], ['THR', 'MLE'], ['LGT', 'HLA'], ['IOL', 'MLE'], ['BND', 'HLA'], ['THR', 'UKL'], ['BND', 'MLE'],
  ['KAL', 'UKL'], ['LGT', 'MLE'], ['BND', 'UKL'], ['IOL', 'UKL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
