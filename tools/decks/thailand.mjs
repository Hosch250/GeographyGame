// Thailand destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Bangkok (BKK), Chiang Mai (CNX), Phuket (HKT) and Samui (USM) are the hubs; sleeper trains run north and south, and ferries and long-tails reach the islands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ThailandDeck',
  title: 'Thailand',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.76, 0.1% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  bangkok: [
    ['BKK', 'Suvarnabhumi Airport', 0.5, 2],
    ['GPA', 'Grand Palace', 0.5, 1, 'am'],
    ['WPH', 'Wat Pho', 0.5, 1],
    ['ARU', 'Wat Arun at sunset', 0.5, 1, 'pm'],
    ['CHA', 'Chatuchak Weekend Market', 0.5, 1, 'am'],
    ['YAO', 'Chinatown street food', 0.5, 1, 'pm'],
    ['ROF', 'Rooftop bar', 0.5, 1, 'pm'],
    ['KSR', 'Khao San Road', 0.5, 1, 'pm'],
    ['DAM', 'Damnoen Saduak floating market', 0.5, 1, 'am'],
    ['MAE', 'Maeklong railway market', 0.5, 1],
  ],
  central: [
    ['AYU', 'Ayutthaya', 1, 1],
    ['KAN', 'Kanchanaburi and the River Kwai', 1, 1],
    ['ERW', 'Erawan Falls', 1, 1],
    ['KHY', 'Khao Yai', 1, 1],
    ['SUK', 'Sukhothai', 1, 1],
    ['LOP', 'Lopburi monkeys', 1, 1],
  ],
  north: [
    ['CNX', 'Chiang Mai Airport', 0.5, 1],
    ['DSU', 'Doi Suthep', 0.5, 1, 'am'],
    ['CMO', 'Chiang Mai old city temples', 0.5, 2],
    ['NBZ', 'Chiang Mai Night Bazaar', 0.5, 1, 'pm'],
    ['ELE', 'Elephant sanctuary', 1, 1],
    ['DIN', 'Doi Inthanon', 1, 1],
    ['WRK', 'Chiang Rai\'s White Temple', 1, 1],
    ['GOL', 'Golden Triangle', 1, 1],
    ['PAI', 'Pai', 1, 1],
    ['MHS', 'Mae Hong Son loop', 1, 1],
    ['YIP', 'Yi Peng lanterns', 0.5, 1, 'pm'],
  ],
  northeastIsan: [
    ['PHR', 'Phanom Rung', 1, 1],
    ['KHO', 'Khon Kaen', 1, 1],
    ['MEK', 'Mekong at Nong Khai', 1, 1],
  ],
  eastCoast: [
    ['PAT', 'Pattaya', 1, 1],
    ['KSA', 'Ko Samet', 1, 1],
    ['KCH', 'Ko Chang', 1, 1],
  ],
  gulfIslands: [
    ['USM', 'Koh Samui Airport', 0.5, 1],
    ['SAM', 'Koh Samui beaches', 1, 1],
    ['BIG', 'Big Buddha, Samui', 0.5, 1],
    ['FMP', 'Full Moon Party on Ko Pha Ngan', 0.5, 1, 'pm'],
    ['KTA', 'Ko Tao diving', 1, 1],
    ['ANG', 'Ang Thong Marine Park', 1, 1],
    ['HUA', 'Hua Hin', 1, 1],
  ],
  andamanCoast: [
    ['HKT', 'Phuket Airport', 0.5, 2],
    ['PAO', 'Patong Beach', 0.5, 2],
    ['PHO', 'Phuket Old Town', 0.5, 2],
    ['BBU', 'Big Buddha, Phuket', 0.5, 2],
    ['PNG', 'Phang Nga Bay and James Bond Island', 1, 2],
    ['PHI', 'Phi Phi Islands', 1, 2],
    ['MAY', 'Maya Bay', 0.5, 2],
    ['RAI', 'Railay climbing', 1, 2],
    ['KRA', 'Krabi\'s Ao Nang', 1, 2],
    ['HON', 'Hong Islands kayak', 1, 2],
    ['SIM', 'Similan Islands dive', 1, 2],
    ['KLA', 'Ko Lanta', 1, 2],
    ['KLI', 'Ko Lipe', 1, 2],
    ['KHS', 'Khao Sok jungle lake', 1, 2],
  ],
  experiences: [
    ['MUA', 'Muay Thai fight', 0.5, 1, 'pm'],
    ['COO', 'Thai cooking class', 0.5, 1],
    ['MAS', 'Thai massage', 0.5, 1],
    ['SON', 'Songkran water festival', 0.5, 1],
  ],
  transport: [
    ['$SLP', 'Sleeper train', 0.5, 1],
    ['$FER', 'Island ferry', 0.5, 1],
    ['$LTB', 'Long-tail boat', 0.5, 1],
    ['$FLT', 'Domestic flight', 0.5, 1],
    ['$TUK', 'Tuk-tuk', 0.5, 1],
    ['$DRT', 'Death Railway train', 0.5, 1],
    ['$RBA', 'River boat to Ayutthaya', 0.5, 1],
    ['$MCP', 'Minivan Chiang Mai–Pai', 0.5, 1],
  ],
};

export const links = [
  // Bangkok
  ['BKK', 'CHA'], ['CHA', 'KSR'], ['KSR', 'GPA'], ['GPA', 'WPH'], ['WPH', 'ARU'], ['ARU', 'YAO'], ['YAO', 'ROF'],
  ['ROF', 'CHA'], ['GPA', 'YAO'], ['DAM', 'MAE'], ['MAE', 'WPH'],
  // the centre
  ['BKK', 'AYU'], ['AYU', 'LOP'], ['LOP', 'SUK'], ['DAM', 'KAN'], ['KAN', 'ERW'], ['BKK', 'KHY'], ['KHY', 'PHR'],
  // the north
  ['SUK', 'CMO'], ['CNX', 'CMO'], ['CMO', 'DSU'], ['CMO', 'NBZ'], ['NBZ', 'YIP'], ['CMO', 'ELE'], ['CNX', 'DIN'],
  ['CMO', 'WRK'], ['WRK', 'GOL'], ['CMO', 'PAI'], ['PAI', 'MHS'], ['MHS', 'DIN'],
  // Isan
  ['KHY', 'KHO'], ['KHO', 'MEK'], ['PHR', 'KHO'],
  // the east coast
  ['BKK', 'PAT'], ['PAT', 'KSA'], ['KSA', 'KCH'],
  // the Gulf islands
  ['DAM', 'HUA'], ['HUA', 'SAM'], ['SAM', 'BIG'], ['SAM', 'USM'], ['SAM', 'FMP'], ['FMP', 'KTA'], ['SAM', 'ANG'],
  // the Andaman coast
  ['HKT', 'PAO'], ['PAO', 'PHO'], ['PHO', 'BBU'], ['HKT', 'PNG'], ['PNG', 'KRA'], ['KRA', 'RAI'], ['KRA', 'HON'],
  ['KRA', 'PHI'], ['PHI', 'MAY'], ['KRA', 'KLA'], ['KLA', 'KLI'], ['HKT', 'SIM'], ['KHS', 'KRA'], ['HUA', 'KHS'],
  ['SAM', 'KHS'],
  // experiences
  ['MUA', 'PAO'], ['COO', 'CMO'], ['MAS', 'WPH'], ['SON', 'KSR'],
  // transport
  ['$SLP', 'BKK'], ['$SLP', 'AYU'], ['$SLP', 'CMO'], ['$SLP', 'HUA'], ['$SLP', 'SUK'], ['$FER', 'SAM'],
  ['$FER', 'FMP'], ['$FER', 'KTA'], ['$FER', 'PHI'], ['$FER', 'KLA'], ['$FER', 'KLI'], ['$FER', 'KSA'],
  ['$FER', 'KCH'], ['$FER', 'RAI'], ['$LTB', 'RAI'], ['$LTB', 'PHI'], ['$LTB', 'MAY'], ['$LTB', 'HON'],
  ['$LTB', 'ARU'], ['$FLT', 'BKK'], ['$FLT', 'CNX'], ['$FLT', 'HKT'], ['$FLT', 'USM'], ['$FLT', 'KRA'],
  ['$TUK', 'GPA'], ['$TUK', 'KSR'], ['$TUK', 'YAO'], ['$TUK', 'CMO'], ['$TUK', 'PHO'],
  // retune: transport lines and new links
  ['$DRT', 'bangkok'], ['$DRT', 'KAN'], ['$RBA', 'GPA'], ['$RBA', 'WPH'], ['$RBA', 'ARU'], ['$RBA', 'AYU'], ['$MCP', 'CNX'],
  ['$MCP', 'DSU'], ['$MCP', 'CMO'], ['$MCP', 'NBZ'], ['$MCP', 'PAI'], ['$MCP', 'MHS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
