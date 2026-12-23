// Namibia destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Hosea Kutako (WDH) is the hub; a rooftop-tent 4x4 does the gravel loop, Intercape runs the paved roads, and fly-in safaris reach the Skeleton Coast.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NamibiaDeck',
  title: 'Namibia',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.74, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  windhoek: [
    ['WDH', 'Hosea Kutako Airport', 0.5, 3],
    ['CHR', 'Christuskirche', 0.5, 3],
    ['IND', 'Independence Memorial Museum', 0.5, 3],
    ['TIN', 'Tintenpalast', 0.5, 2],
    ['KAT', 'Katutura township', 0.5, 3],
    ['JOE', 'Joe\'s Beerhouse', 0.5, 2, 'pm'],
    ['KAP', 'Kapana street grill', 0.5, 3],
    ['CRA', 'Namibia Craft Centre', 0.5, 3],
    ['DAA', 'Daan Viljoen', 1, 3],
    ['OKA', 'Okapuka game farm', 1, 3],
  ],
  namibAndTheSouth: [
    ['SOS', 'Sossusvlei', 1, 3],
    ['DUN', 'Dune 45 at sunrise', 0.5, 2, 'am'],
    ['BIG', 'Big Daddy dune', 1, 2],
    ['DEA', 'Deadvlei', 0.5, 2],
    ['SES', 'Sesriem Canyon', 0.5, 3],
    ['BAL', 'Balloon over the Namib', 0.5, 2, 'am'],
    ['NAM', 'NamibRand stargazing', 0.5, 2, 'pm'],
    ['SOL', 'Solitaire apple pie', 0.5, 3],
    ['KOL', 'Kolmanskop ghost town', 1, 3],
    ['LUD', 'Lüderitz', 1, 2],
    ['HOR', 'Wild horses of Garub', 0.5, 2],
    ['FIS', 'Fish River Canyon', 1, 3],
    ['AIA', 'Ai-Ais hot springs', 1, 2],
    ['QUI', 'Quiver tree forest', 1, 3],
    ['KAL', 'Kalahari dunes', 1, 3],
    ['DUW', 'Duwisib Castle', 0.5, 3],
  ],
  coast: [
    ['SWA', 'Swakopmund', 1, 3],
    ['SAN', 'Sandboarding', 0.5, 3],
    ['QUA', 'Quad biking the dunes', 0.5, 3],
    ['LIV', 'Living Desert tour', 1, 3],
    ['WAL', 'Walvis Bay', 1, 3],
    ['KAY', 'Kayaking with seals', 1, 3],
    ['PEL', 'Pelican Point', 1, 3],
    ['SAW', 'Sandwich Harbour', 1, 3],
    ['MOO', 'Moon Landscape', 0.5, 3],
    ['WEL', 'Welwitschia drive', 1, 3],
    ['CRO', 'Cape Cross seals', 1, 3],
    ['SKE', 'Skeleton Coast', 1, 3],
  ],
  damaralandAndKaokoland: [
    ['SPI', 'Spitzkoppe', 1, 3],
    ['BRA', 'Brandberg White Lady', 1, 3],
    ['TWY', 'Twyfelfontein engravings', 1, 3],
    ['ORG', 'Organ Pipes', 0.5, 3],
    ['PET', 'Petrified forest', 0.5, 3],
    ['ELE', 'Desert elephant tracking', 1, 3],
    ['RHI', 'Rhino tracking', 1, 3],
    ['DLM', 'Damara Living Museum', 0.5, 3],
    ['HIM', 'Himba village', 1, 3],
    ['EPU', 'Epupa Falls', 1, 3],
    ['OPU', 'Opuwo', 1, 3],
    ['HAR', 'Hartmann Valley', 1, 3],
  ],
  etoshaAndTheNorth: [
    ['ETO', 'Etosha', 1, 3],
    ['OKK', 'Okaukuejo waterhole', 0.5, 2, 'pm'],
    ['HAL', 'Halali', 1, 3],
    ['NAU', 'Namutoni fort', 0.5, 3],
    ['PAN', 'Etosha Pan', 1, 3],
    ['WAT', 'Waterberg Plateau', 1, 3],
    ['CHE', 'Cheetah Conservation Fund', 1, 3],
    ['OTJ', 'Otjikoto Lake', 0.5, 3],
    ['HOB', 'Hoba meteorite', 0.5, 3],
    ['ZAM', 'Zambezi Region', 1, 3],
    ['BWA', 'Bwabwata', 1, 3],
  ],
  transport: [
    ['$ROO', 'Rooftop-tent 4x4', 1, 3],
    ['$FLY', 'Fly-in safari', 0.5, 3],
    ['$DES', 'Desert Express train', 1, 2],
    ['$INT', 'Intercape coach', 1, 3],
  ],
};

export const links = [
  // Windhoek
  ['WDH', 'CHR'], ['CHR', 'TIN'], ['TIN', 'IND'], ['IND', 'CHR'], ['CHR', 'CRA'], ['CRA', 'KAP'], ['KAP', 'KAT'],
  ['JOE', 'CHR'], ['DAA', 'KAT'], ['OKA', 'WDH'],
  // the Namib and the south
  ['DAA', 'SOL'], ['SOL', 'SES'], ['SES', 'SOS'], ['SOS', 'DUN'], ['SOS', 'BIG'], ['BIG', 'DEA'], ['SES', 'BAL'],
  ['SES', 'NAM'], ['NAM', 'DUW'], ['DUW', 'HOR'], ['HOR', 'KOL'], ['KOL', 'LUD'], ['QUI', 'FIS'], ['FIS', 'AIA'],
  ['KAL', 'QUI'], ['KAL', 'WDH'], ['DUW', 'QUI'],
  // the coast
  ['SOL', 'WAL'], ['WAL', 'PEL'], ['PEL', 'KAY'], ['WAL', 'SAW'], ['WAL', 'SWA'], ['SWA', 'SAN'], ['SWA', 'QUA'],
  ['SWA', 'LIV'], ['SWA', 'MOO'], ['MOO', 'WEL'], ['SWA', 'CRO'], ['CRO', 'SKE'],
  // Damaraland and Kaokoland
  ['SWA', 'SPI'], ['SPI', 'BRA'], ['BRA', 'TWY'], ['TWY', 'ORG'], ['ORG', 'PET'], ['TWY', 'ELE'], ['TWY', 'DLM'],
  ['ELE', 'RHI'], ['RHI', 'OPU'], ['OPU', 'HIM'], ['OPU', 'EPU'], ['EPU', 'HAR'], ['CRO', 'BRA'],
  // Etosha and the north
  ['OKK', 'ETO'], ['ETO', 'HAL'], ['HAL', 'NAU'], ['NAU', 'OTJ'], ['OTJ', 'HOB'], ['OKK', 'PAN'], ['PAN', 'HAL'],
  ['WAT', 'CHE'], ['CHE', 'OKA'], ['OTJ', 'WAT'], ['OPU', 'OKK'], ['ZAM', 'BWA'], ['BWA', 'HOB'],
  // transport
  ['$ROO', 'SOS'], ['$ROO', 'SWA'], ['$ROO', 'TWY'], ['$ROO', 'ETO'], ['$ROO', 'FIS'], ['$ROO', 'OPU'],
  ['$ROO', 'LUD'], ['$FLY', 'WDH'], ['$FLY', 'SKE'], ['$FLY', 'SOS'], ['$FLY', 'HAR'], ['$FLY', 'ZAM'],
  ['$DES', 'WDH'], ['$DES', 'SWA'], ['$INT', 'WDH'], ['$INT', 'SWA'], ['$INT', 'WAL'], ['$INT', 'KAL'],
  ['$INT', 'OTJ'], ['$INT', 'ZAM'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['SOL', 'SOS'], ['FIS', 'KAL'], ['LUD', 'SOS'], ['KAL', 'SOL'], ['DUN', 'SOS'], ['BIG', 'DEA'], ['SES', 'SOL'], ['BAL', 'NAM'],
  ['KOL', 'LUD'], ['HOR', 'QUI'], ['AIA', 'FIS'], ['DUW', 'KAL'], ['DUN', 'SES'], ['BIG', 'SOS'], ['DEA', 'NAM'], ['BAL', 'SOL'],
  ['KOL', 'QUI'], ['HOR', 'LUD'], ['AIA', 'KAL'], ['DUW', 'FIS'], ['SWA', 'WAL'], ['DUN', 'NAM'], ['BIG', 'SES'], ['DEA', 'SOS'],
  ['BAL', 'KOL'], ['LUD', 'SOL'], ['HOR', 'KAL'], ['FIS', 'QUI'], ['AIA', 'DUW'], ['CRO', 'SWA'], ['KAL', 'WDH'], ['SKE', 'SWA'],
  ['BRA', 'OPU'], ['DUN', 'SOL'], ['BIG', 'NAM'], ['DEA', 'SES'], ['BAL', 'SOS'], ['LUD', 'QUI'], ['HOR', 'KOL'], ['SPI', 'TWY'],
  ['HAR', 'OPU'], ['DUN', 'FIS'], ['BIG', 'DUW'], ['SOL', 'WAL'], ['AIA', 'SOS'], ['SWA', 'WEL'], ['ETO', 'ZAM'], ['DAA', 'WDH'],
  ['DEA', 'KOL'], ['BAL', 'SES'], ['NAM', 'QUI'], ['FIS', 'LUD'], ['AIA', 'HOR'], ['SAN', 'SWA'], ['QUA', 'WAL'], ['LIV', 'PEL'],
  ['KAY', 'SAW'], ['MOO', 'SKE'], ['BRA', 'SPI'], ['ORG', 'TWY'], ['PET', 'RHI'], ['ELE', 'HIM'], ['DLM', 'EPU'], ['OKK', 'OTJ'],
  ['CHE', 'ZAM'], ['OKA', 'WDH'], ['DUN', 'KAL'], ['DEA', 'DUW'], ['CRO', 'SAN'], ['BRA', 'HAR'], ['ELE', 'OPU'], ['BIG', 'SOL'],
  ['SES', 'SOS'], ['BAL', 'LUD'], ['KOL', 'NAM'], ['FIS', 'HOR'], ['AIA', 'QUI'], ['QUA', 'SWA'], ['LIV', 'WAL'], ['KAY', 'PEL'],
  ['SAW', 'WEL'], ['CRO', 'MOO'], ['ORG', 'SPI'], ['PET', 'TWY'], ['DLM', 'RHI'], ['HIM', 'OPU'], ['EPU', 'HAR'], ['ETO', 'OKK'],
  ['HAL', 'NAU'], ['PAN', 'WAT'], ['CHE', 'OTJ'], ['HOB', 'ZAM'], ['CHR', 'WDH'], ['DUN', 'DUW'], ['BIG', 'KAL'], ['SAN', 'SKE'],
  ['BWA', 'ETO'], ['IND', 'WDH'], ['KAT', 'TIN'], ['JOE', 'KAP'], ['CRA', 'DAA'], ['DEA', 'SOL'], ['BAL', 'HOR'], ['NAM', 'SOS'],
  ['KOL', 'SES'], ['AIA', 'LUD'], ['KAL', 'QUI'], ['QUA', 'SAW'], ['LIV', 'SWA'], ['WAL', 'WEL'], ['KAY', 'MOO'], ['PEL', 'SKE'],
  ['BRA', 'TWY'], ['ORG', 'PET'], ['ELE', 'SPI'], ['DLM', 'HIM'], ['EPU', 'RHI'], ['OKK', 'PAN'], ['HAL', 'WAT'], ['NAU', 'OTJ'],
  ['CHE', 'HOB'], ['BWA', 'ZAM'], ['CHR', 'OKA'], ['BIG', 'FIS'], ['BAL', 'DUW'], ['CRO', 'QUA'], ['ELE', 'HAR'], ['DLM', 'OPU'],
  ['IND', 'TIN'], ['KAT', 'WDH'], ['JOE', 'OKA'], ['CRA', 'KAP'], ['DAA', 'SOL'], ['DUN', 'KOL'], ['DEA', 'LUD'], ['NAM', 'SES'],
  ['HOR', 'SOS'], ['DUW', 'QUI'], ['SAN', 'WAL'], ['LIV', 'SAW'], ['KAY', 'SWA'], ['PEL', 'WEL'], ['CRO', 'SKE'], ['BRA', 'ORG'],
  ['PET', 'SPI'], ['RHI', 'TWY'], ['EPU', 'HIM'], ['ETO', 'HAL'], ['OKK', 'WAT'], ['NAU', 'PAN'], ['OTJ', 'ZAM'], ['BWA', 'CHE'],
  ['DEA', 'FIS'], ['BAL', 'KAL'], ['AIA', 'DUN'], ['LIV', 'MOO'], ['DLM', 'HAR'], ['EPU', 'OPU'], ['ETO', 'HOB'], ['CHR', 'IND'],
  ['TIN', 'WDH'], ['KAT', 'OKA'], ['CRA', 'JOE'], ['DAA', 'KAP'], ['BIG', 'KOL'], ['NAM', 'SOL'], ['LUD', 'SES'], ['FIS', 'SOS'],
  ['DUW', 'HOR'], ['SAN', 'SAW'], ['QUA', 'WEL'], ['KAY', 'WAL'], ['PEL', 'SWA'], ['BRA', 'PET'], ['ORG', 'RHI'], ['ELE', 'TWY'],
  ['HIM', 'SPI'], ['OKK', 'ZAM'], ['HAL', 'PAN'], ['NAU', 'WAT'], ['HOB', 'OTJ'], ['$ROO', 'OPU'], ['DUN', 'QUI'], ['DEA', 'KAL'],
  ['AIA', 'BIG'], ['QUA', 'SKE'], ['MOO', 'SWA'], ['CRO', 'LIV'], ['HAR', 'SPI'], ['CHE', 'ETO'], ['BWA', 'OKK'], ['CHR', 'TIN'],
  ['IND', 'KAT'], ['JOE', 'WDH'], ['KAP', 'OKA'], ['BAL', 'FIS'], ['KOL', 'SOS'], ['LUD', 'NAM'], ['HOR', 'SES'], ['AIA', 'SOL'],
  ['SAN', 'WEL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
