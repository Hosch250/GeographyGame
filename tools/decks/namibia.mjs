// Namibia destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Hosea Kutako (WDH) is the hub; a rooftop-tent 4x4 does the gravel loop, Intercape runs the paved roads, and fly-in safaris reach the Skeleton Coast.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NamibiaDeck',
  title: 'Namibia',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.69, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  windhoek: [
    ['WDH', 'Hosea Kutako Airport', 0.5, 2],
    ['CHR', 'Christuskirche', 0.5, 1],
    ['IND', 'Independence Memorial Museum', 0.5, 1],
    ['TIN', 'Tintenpalast', 0.5, 1],
    ['KAT', 'Katutura township', 0.5, 1],
    ['JOE', 'Joe\'s Beerhouse', 0.5, 1, 'pm'],
    ['KAP', 'Kapana street grill', 0.5, 1],
    ['CRA', 'Namibia Craft Centre', 0.5, 1],
    ['DAA', 'Daan Viljoen', 1, 1],
    ['OKA', 'Okapuka game farm', 1, 1],
    ['HER', 'Heroes\' Acre', 0.5, 1],
  ],
  namibAndTheSouth: [
    ['SOS', 'Sossusvlei', 1, 1],
    ['DUN', 'Dune 45 at sunrise', 0.5, 1, 'am'],
    ['BIG', 'Big Daddy dune', 1, 1],
    ['DEA', 'Deadvlei', 0.5, 1],
    ['SES', 'Sesriem Canyon', 0.5, 1],
    ['BAL', 'Balloon over the Namib', 0.5, 1, 'am'],
    ['NAM', 'NamibRand stargazing', 0.5, 1, 'pm'],
    ['SOL', 'Solitaire apple pie', 0.5, 1],
    ['KOL', 'Kolmanskop ghost town', 1, 1],
    ['LUD', 'Lüderitz', 1, 1],
    ['HOR', 'Wild horses of Garub', 0.5, 1],
    ['FIS', 'Fish River Canyon', 1, 1],
    ['AIA', 'Ai-Ais hot springs', 1, 1],
    ['QUI', 'Quiver tree forest', 1, 1],
    ['KAL', 'Kalahari dunes', 1, 1],
    ['DUW', 'Duwisib Castle', 0.5, 2],
    ['NKF', 'Naukluft hike', 1, 1],
    ['BRU', 'Brukkaros crater', 0.5, 1],
  ],
  coast: [
    ['SWA', 'Swakopmund', 1, 2],
    ['SAN', 'Sandboarding', 0.5, 1],
    ['QUA', 'Quad biking the dunes', 0.5, 1],
    ['LIV', 'Living Desert tour', 1, 1],
    ['WAL', 'Walvis Bay', 1, 1],
    ['KAY', 'Kayaking with seals', 1, 1],
    ['PEL', 'Pelican Point', 1, 1],
    ['SAW', 'Sandwich Harbour', 1, 1],
    ['MOO', 'Moon Landscape', 0.5, 1],
    ['WEL', 'Welwitschia drive', 1, 1],
    ['CRO', 'Cape Cross seals', 1, 1],
    ['SKE', 'Skeleton Coast', 1, 1],
    ['OYS', 'Swakopmund jetty oysters', 0.5, 1],
  ],
  damaralandAndKaokoland: [
    ['SPI', 'Spitzkoppe', 1, 1],
    ['BRA', 'Brandberg White Lady', 1, 1],
    ['TWY', 'Twyfelfontein engravings', 1, 1],
    ['ORG', 'Organ Pipes', 0.5, 1],
    ['PET', 'Petrified forest', 0.5, 1],
    ['ELE', 'Desert elephant tracking', 1, 1],
    ['RHI', 'Rhino tracking', 1, 1],
    ['DLM', 'Damara Living Museum', 0.5, 1],
    ['HIM', 'Himba village', 1, 1],
    ['EPU', 'Epupa Falls', 1, 1],
    ['OPU', 'Opuwo', 1, 1],
    ['HAR', 'Hartmann Valley', 1, 1],
    ['VIN', 'Vingerklip', 0.5, 1],
    ['BMT', 'Burnt Mountain', 0.5, 1],
  ],
  etoshaAndTheNorth: [
    ['ETO', 'Etosha', 1, 1],
    ['OKK', 'Okaukuejo waterhole', 0.5, 1, 'pm'],
    ['HAL', 'Halali', 1, 1],
    ['NAU', 'Namutoni fort', 0.5, 1],
    ['PAN', 'Etosha Pan', 1, 1],
    ['WAT', 'Waterberg Plateau', 1, 1],
    ['CHE', 'Cheetah Conservation Fund', 1, 1],
    ['OTJ', 'Otjikoto Lake', 0.5, 1],
    ['HOB', 'Hoba meteorite', 0.5, 1],
    ['ZAM', 'Zambezi Region', 1, 1],
    ['BWA', 'Bwabwata', 1, 1],
    ['ONG', 'Onguma reserve', 0.5, 1],
  ],
  transport: [
    ['$DES', 'Desert Express train', 1, 1],
    ['$FSO', 'Fly-in to Sossusvlei', 0.5, 1],
    ['$FSK', 'Fly-in to the Skeleton Coast', 0.5, 1],
    ['$ICO', 'Intercape to the coast', 1, 2],
    ['$B4L', 'Gravel road B4 to Lüderitz', 1, 1],
    ['$IZA', 'Intercape to the Zambezi', 1, 2],
    ['$C14', '4x4 on the C14', 1, 1],
    ['$C35', '4x4 on the C35 through Damaraland', 1, 1],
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
  ['$DES', 'WDH'], ['$DES', 'SWA'], 
  // retune: transport lines and new links
  ['$FSO', 'WDH'], ['$FSO', 'SOS'], ['$FSK', 'WDH'],
  ['$FSK', 'SKE'], ['$FSK', 'HAR'], ['$ICO', 'windhoek'], ['$ICO', 'coast'], ['$B4L', 'FIS'],
  ['$B4L', 'LUD'], ['$B4L', 'DUW'],
  // retune: transport lines and new links
  
  ['$IZA', 'windhoek'], ['$IZA', 'WAT'],
  ['$IZA', 'CHE'], ['$IZA', 'OTJ'], ['$IZA', 'HOB'], ['$IZA', 'ZAM'], ['$IZA', 'BWA'],
  // retune: transport lines and new links
  ['$C14', 'SOS'], ['$C14', 'DUN'], ['$C14', 'BIG'], ['$C14', 'DEA'], ['$C14', 'SES'], ['$C14', 'BAL'], ['$C14', 'NAM'],
  ['$C14', 'SOL'], ['$C14', 'NKF'], ['$C14', 'WAL'], ['$C14', 'SWA'], ['$C35', 'SWA'], ['$C35', 'SPI'], ['$C35', 'BRA'],
  ['$C35', 'TWY'], ['$C35', 'ORG'], ['$C35', 'PET'], ['$C35', 'ELE'], ['$C35', 'RHI'], ['$C35', 'DLM'], ['$C35', 'VIN'],
  ['$C35', 'BMT'],
];
// Links that do not hold: the far sides of spread-out areas.
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['FIS', 'SOS'], ['FIS', 'DUN'], ['FIS', 'BIG'], ['FIS', 'DEA'], ['FIS', 'SES'], ['FIS', 'BAL'], ['FIS', 'NAM'], ['FIS', 'SOL'],
  ['FIS', 'NKF'], ['AIA', 'SOS'], ['AIA', 'DUN'], ['AIA', 'BIG'], ['AIA', 'DEA'], ['AIA', 'SES'], ['AIA', 'BAL'], ['AIA', 'NAM'],
  ['AIA', 'SOL'], ['AIA', 'NKF'], ['LUD', 'SOS'], ['LUD', 'DUN'], ['LUD', 'BIG'], ['LUD', 'DEA'], ['LUD', 'SES'], ['LUD', 'BAL'],
  ['LUD', 'NAM'], ['LUD', 'SOL'], ['LUD', 'NKF'], ['KOL', 'SOS'], ['KOL', 'DUN'], ['KOL', 'BIG'], ['KOL', 'DEA'], ['KOL', 'SES'],
  ['KOL', 'BAL'], ['KOL', 'NAM'], ['KOL', 'SOL'], ['KOL', 'NKF'], ['QUI', 'SOS'], ['QUI', 'DUN'], ['QUI', 'BIG'], ['QUI', 'DEA'],
  ['QUI', 'SES'], ['QUI', 'BAL'], ['QUI', 'NAM'], ['QUI', 'SOL'], ['QUI', 'NKF'], ['HOR', 'SOS'], ['HOR', 'DUN'], ['HOR', 'BIG'],
  ['HOR', 'DEA'], ['HOR', 'SES'], ['HOR', 'BAL'], ['HOR', 'NAM'], ['HOR', 'SOL'], ['HOR', 'NKF'], ['BRU', 'SOS'], ['BRU', 'DUN'],
  ['BRU', 'BIG'], ['BRU', 'DEA'], ['BRU', 'SES'], ['BRU', 'BAL'], ['BRU', 'NAM'], ['BRU', 'SOL'], ['BRU', 'NKF'], ['SPI', 'HIM'],
  ['SPI', 'EPU'], ['SPI', 'OPU'], ['SPI', 'HAR'], ['BRA', 'HIM'], ['BRA', 'EPU'], ['BRA', 'OPU'], ['BRA', 'HAR'], ['TWY', 'HIM'],
  ['TWY', 'EPU'], ['TWY', 'OPU'], ['TWY', 'HAR'], ['ORG', 'HIM'], ['ORG', 'EPU'], ['ORG', 'OPU'], ['ORG', 'HAR'], ['PET', 'HIM'],
  ['PET', 'EPU'], ['PET', 'OPU'], ['PET', 'HAR'], ['ELE', 'HIM'], ['ELE', 'EPU'], ['ELE', 'OPU'], ['ELE', 'HAR'], ['RHI', 'HIM'],
  ['RHI', 'EPU'], ['RHI', 'OPU'], ['RHI', 'HAR'], ['DLM', 'HIM'], ['DLM', 'EPU'], ['DLM', 'OPU'], ['DLM', 'HAR'], ['VIN', 'HIM'],
  ['VIN', 'EPU'], ['VIN', 'OPU'], ['VIN', 'HAR'], ['BMT', 'HIM'], ['BMT', 'EPU'], ['BMT', 'OPU'], ['BMT', 'HAR'], ['ZAM', 'ETO'],
  ['ZAM', 'OKK'], ['ZAM', 'HAL'], ['ZAM', 'NAU'], ['ZAM', 'PAN'], ['ZAM', 'WAT'], ['ZAM', 'CHE'], ['ZAM', 'OTJ'], ['ZAM', 'HOB'],
  ['ZAM', 'ONG'], ['BWA', 'ETO'], ['BWA', 'OKK'], ['BWA', 'HAL'], ['BWA', 'NAU'], ['BWA', 'PAN'], ['BWA', 'WAT'], ['BWA', 'CHE'],
  ['BWA', 'OTJ'], ['BWA', 'HOB'], ['BWA', 'ONG'], ['CRO', 'WAL'], ['CRO', 'KAY'], ['CRO', 'PEL'], ['CRO', 'SAW'], ['SKE', 'WAL'],
  ['SKE', 'KAY'], ['SKE', 'PEL'], ['SKE', 'SAW'], ['SPI', 'TWY'], ['SPI', 'ORG'], ['SPI', 'PET'], ['SPI', 'ELE'], ['SPI', 'RHI'],
  ['SPI', 'DLM'], ['SPI', 'VIN'], ['SPI', 'BMT'], ['WAT', 'ETO'], ['WAT', 'OKK'], ['WAT', 'HAL'], ['WAT', 'PAN'], ['WAT', 'ONG'],
  ['CHE', 'ETO'], ['CHE', 'OKK'], ['CHE', 'HAL'], ['CHE', 'PAN'], ['CHE', 'ONG'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
