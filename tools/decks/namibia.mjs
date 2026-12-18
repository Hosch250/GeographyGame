// Namibia destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Hosea Kutako (WDH) is the hub; a rooftop-tent 4x4 does the gravel loop, Intercape runs the paved roads, and fly-in safaris reach the Skeleton Coast.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NamibiaDeck',
  title: 'Namibia',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  windhoek: [
    ['WDH', 'Hosea Kutako Airport', 0.5, 2],
    ['CHR', 'Christuskirche', 0.5, 2],
    ['IND', 'Independence Memorial Museum', 0.5, 2],
    ['TIN', 'Tintenpalast', 0.5, 2],
    ['KAT', 'Katutura township', 0.5, 2],
    ['JOE', 'Joe\'s Beerhouse', 0.5, 2, 'pm'],
    ['KAP', 'Kapana street grill', 0.5, 2],
    ['CRA', 'Namibia Craft Centre', 0.5, 2],
    ['DAA', 'Daan Viljoen', 1, 2],
    ['OKA', 'Okapuka game farm', 1, 2],
  ],
  namibAndTheSouth: [
    ['SOS', 'Sossusvlei', 1, 2],
    ['DUN', 'Dune 45 at sunrise', 0.5, 2, 'am'],
    ['BIG', 'Big Daddy dune', 1, 2],
    ['DEA', 'Deadvlei', 0.5, 2],
    ['SES', 'Sesriem Canyon', 0.5, 2],
    ['BAL', 'Balloon over the Namib', 0.5, 2, 'am'],
    ['NAM', 'NamibRand stargazing', 0.5, 2, 'pm'],
    ['SOL', 'Solitaire apple pie', 0.5, 2],
    ['KOL', 'Kolmanskop ghost town', 1, 2],
    ['LUD', 'Lüderitz', 1, 2],
    ['HOR', 'Wild horses of Garub', 0.5, 2],
    ['FIS', 'Fish River Canyon', 1, 2],
    ['AIA', 'Ai-Ais hot springs', 1, 2],
    ['QUI', 'Quiver tree forest', 1, 2],
    ['KAL', 'Kalahari dunes', 1, 2],
    ['DUW', 'Duwisib Castle', 0.5, 2],
  ],
  coast: [
    ['SWA', 'Swakopmund', 1, 2],
    ['SAN', 'Sandboarding', 0.5, 2],
    ['QUA', 'Quad biking the dunes', 0.5, 2],
    ['LIV', 'Living Desert tour', 1, 2],
    ['WAL', 'Walvis Bay', 1, 2],
    ['KAY', 'Kayaking with seals', 1, 2],
    ['PEL', 'Pelican Point', 1, 2],
    ['SAW', 'Sandwich Harbour', 1, 2],
    ['MOO', 'Moon Landscape', 0.5, 2],
    ['WEL', 'Welwitschia drive', 1, 2],
    ['CRO', 'Cape Cross seals', 1, 2],
    ['SKE', 'Skeleton Coast', 1, 2],
  ],
  damaralandAndKaokoland: [
    ['SPI', 'Spitzkoppe', 1, 2],
    ['BRA', 'Brandberg White Lady', 1, 2],
    ['TWY', 'Twyfelfontein engravings', 1, 2],
    ['ORG', 'Organ Pipes', 0.5, 2],
    ['PET', 'Petrified forest', 0.5, 2],
    ['ELE', 'Desert elephant tracking', 1, 2],
    ['RHI', 'Rhino tracking', 1, 2],
    ['DLM', 'Damara Living Museum', 0.5, 2],
    ['HIM', 'Himba village', 1, 2],
    ['EPU', 'Epupa Falls', 1, 2],
    ['OPU', 'Opuwo', 1, 2],
    ['HAR', 'Hartmann Valley', 1, 2],
  ],
  etoshaAndTheNorth: [
    ['ETO', 'Etosha', 1, 2],
    ['OKK', 'Okaukuejo waterhole', 0.5, 2, 'pm'],
    ['HAL', 'Halali', 1, 2],
    ['NAU', 'Namutoni fort', 0.5, 2],
    ['PAN', 'Etosha Pan', 1, 2],
    ['WAT', 'Waterberg Plateau', 1, 2],
    ['CHE', 'Cheetah Conservation Fund', 1, 2],
    ['OTJ', 'Otjikoto Lake', 0.5, 2],
    ['HOB', 'Hoba meteorite', 0.5, 2],
    ['ZAM', 'Zambezi Region', 1, 2],
    ['BWA', 'Bwabwata', 1, 2],
  ],
  transport: [
    ['$ROO', 'Rooftop-tent 4x4', 1, 2],
    ['$FLY', 'Fly-in safari', 0.5, 2],
    ['$DES', 'Desert Express train', 1, 2],
    ['$INT', 'Intercape coach', 1, 2],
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

export const buildDeck = (counts) => makeDeck(areas, links, counts);
