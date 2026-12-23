// Honolulu (1890) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City deck
// under Oceania. Not balanced yet.
// The capital of the Kingdom of Hawaiʻi under King Kalākaua, three years before American businessmen overthrew his
// sister Queen Liliʻuokalani: ʻIolani Palace with its electric lights, hula revived at court, sugar, and the harbour.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Honolulu1890Deck',
  title: 'Honolulu',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.26, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1890,
};

export const areas = {
  palace: [
    ['IOL', 'ʻIolani Palace', 0.5, 3], ['LGT', 'Electric lights before the White House', 0.5, 2, 'pm'], ['THR', 'The throne room', 0.5, 3],
    ['KAL', 'King Kalākaua, the Merrie Monarch', 0.5, 3], ['BND', 'The Royal Hawaiian Band', 0.5, 2, 'pm'], ['BRK', 'The barracks', 0.5, 3],
  ],
  downtown: [
    ['ALH', 'Aliʻiōlani Hale', 0.5, 3], ['KMS', 'The Kamehameha statue', 0.5, 3], ['KWH', 'Kawaiahaʻo Church', 0.5, 3],
    ['FRT', 'Fort Street shops', 0.5, 3], ['NWS', 'Hawaiian-language newspapers', 0.5, 3], ['CHN', 'Chinatown', 0.5, 3],
  ],
  harbour: [
    ['HRB', 'Honolulu harbour', 0.5, 3], ['STM', 'Steamer day', 0.5, 2, 'am'], ['SGR', 'Sugar for San Francisco', 0.5, 3],
    ['LEI', 'Lei sellers', 0.5, 2, 'am'], ['FSH', 'The fish market', 0.5, 2, 'am'],
  ],
  culture: [
    ['HLA', 'Hula at court', 0.5, 3, 'pm'], ['MLE', 'Mele and chant', 0.5, 3], ['BSP', 'The Bishop Museum\'s first collections', 0.5, 3],
    ['LUA', 'A lūʻau', 0.5, 3, 'pm'], ['UKL', 'The new ukulele', 0.5, 3], ['QNS', 'Queen Kapiʻolani\'s hospital', 0.5, 3],
  ],
  waikiki: [
    ['WKK', 'Waikīkī beach', 0.5, 3], ['SRF', 'Surfing', 0.5, 2, 'am'], ['KPK', 'Kapiʻolani Park', 0.5, 3],
    ['AIN', 'ʻĀinahau, Princess Kaʻiulani\'s home', 0.5, 3], ['DMD', 'Lēʻahi, Diamond Head', 0.5, 3],
  ],
  valleys: [
    ['NUU', 'Nuʻuanu valley', 0.5, 3], ['RYM', 'The Royal Mausoleum', 0.5, 3], ['QEM', 'Queen Emma\'s summer palace', 0.5, 3],
    ['TRO', 'Taro patches', 0.5, 3], ['MNO', 'Mānoa falls', 0.5, 2],
  ],
  dayTrips: [
    ['PLI', 'The Pali lookout', 1, 3], ['PRL', 'Pearl Harbor\'s fishponds', 1, 3], ['KNH', 'Kāneʻohe bay', 1, 3],
    ['SGP', 'A sugar plantation', 1, 3], ['NSH', 'The North Shore', 1, 3], ['HNM', 'Hanauma Bay', 1, 3], ['WAI', 'Waimea valley', 1, 3],
    ['MKP', 'Makapuʻu point', 1, 3],
  ],
  transport: [
    ['$TRM', 'The mule tram', 0.5, 3], ['$ORR', 'The Oahu Railway', 0.5, 2], ['$HRS', 'A horse', 0.5, 3],
  ],
};

export const links = [
  ['palace', 'downtown'], ['palace', 'culture'], ['downtown', 'harbour'], ['downtown', 'culture'], ['downtown', 'valleys'],
  ['culture', 'waikiki'], ['harbour', 'culture'],
  ['$TRM', 'downtown'], ['$TRM', 'waikiki'], ['$TRM', 'valleys'], ['$ORR', 'harbour'], ['$ORR', 'PRL'], ['$ORR', 'SGP'],
  ['$ORR', 'WAI'], ['$HRS', 'PLI'], ['$HRS', 'KNH'], ['$HRS', 'NSH'], ['$HRS', 'HNM'], ['$HRS', 'MKP'], ['$HRS', 'waikiki'],
  ['PLI', 'KNH'], ['HNM', 'MKP'], ['NSH', 'WAI'], ['PRL', 'SGP'],
  // straight from a half-day place to a day trip, as the balanced decks have
  ['NUU', 'PLI'], ['DMD', 'HNM'], ['SGR', 'SGP'], ['HRB', 'PRL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
