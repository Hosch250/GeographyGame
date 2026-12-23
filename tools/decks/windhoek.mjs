// Windhoek destination deck (Grand Tour plan). City deck under Namibia. Not balanced yet.
// Hosea Kutako (WDH) is the hub; a rooftop-tent 4x4 does the gravel roads, the Intercape and Desert Express run to the coast, and bush flights reach the Skeleton Coast.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'WindhoekDeck',
  title: 'Windhoek',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.74, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  city: [
    ['CHR', 'Christuskirche', 0.5, 2],
    ['IND', 'Independence Memorial Museum', 0.5, 2],
    ['TIN', 'Tintenpalast and its gardens', 0.5, 2],
    ['ALT', 'Alte Feste', 0.5, 2],
    ['GAL', 'National Art Gallery', 0.5, 2],
    ['KAT', 'Katutura township tour', 0.5, 2],
    ['SFM', 'Single Quarters meat market', 0.5, 2],
    ['JOE', 'Joe\'s Beerhouse', 0.5, 2, 'pm'],
    ['GAM', 'Game meat dinner', 0.5, 2, 'pm'],
    ['CRA', 'Namibia Craft Centre', 0.5, 2],
    ['POS', 'Post Street Mall meteorites', 0.5, 2],
    ['HEI', 'Heinitzburg Castle sundowner', 0.5, 2, 'pm'],
    ['DAN', 'Daan Viljoen game park', 0.5, 2],
    ['WDH', 'Hosea Kutako Airport', 0.5, 2],
  ],
  nearWindhoek: [
    ['NAU', 'Naankuse wildlife sanctuary', 0.5, 2],
    ['OKA', 'Okapuka Ranch', 0.5, 2],
    ['OKO', 'Okonjima cheetahs and leopards', 1, 2],
    ['OKH', 'Okahandja woodcarvers', 0.5, 2],
  ],
  south: [
    ['SOS', 'Sossusvlei dunes', 1, 2],
    ['DUN', 'Dune 45 at sunrise', 0.5, 2, 'am'],
    ['DEA', 'Deadvlei', 0.5, 2],
    ['SES', 'Sesriem Canyon', 0.5, 2],
    ['BAL', 'Balloon over the Namib', 0.5, 2, 'am'],
    ['SOL', 'Solitaire apple pie', 0.5, 2],
    ['FIS', 'Fish River Canyon', 1, 2],
    ['KOL', 'Kolmanskop ghost town', 1, 2],
    ['LUD', 'Lüderitz', 1, 2],
    ['QUI', 'Quiver Tree Forest', 1, 2],
    ['WIL', 'Wild horses of Garub', 0.5, 2],
    ['NRR', 'NamibRand stargazing', 0.5, 2, 'pm'],
  ],
  coast: [
    ['SWA', 'Swakopmund', 1, 2],
    ['SAD', 'Sandboarding', 0.5, 2],
    ['QUA', 'Quad biking the dunes', 0.5, 2],
    ['LIV', 'Living Desert tour', 0.5, 2],
    ['WVB', 'Walvis Bay flamingos', 0.5, 2],
    ['SAN', 'Sandwich Harbour', 1, 2],
    ['DOL', 'Dolphin and seal cruise', 0.5, 2],
    ['CAP', 'Cape Cross seal colony', 1, 2],
    ['SKE', 'Skeleton Coast shipwrecks', 1, 2],
    ['MOO', 'Moon Landscape', 0.5, 2],
  ],
  damaralandAndTheNorth: [
    ['SPI', 'Spitzkoppe', 1, 2],
    ['TWY', 'Twyfelfontein rock engravings', 1, 2],
    ['ELE', 'Desert elephants', 1, 2],
    ['PET', 'Petrified Forest', 0.5, 2],
    ['ETO', 'Etosha game drive', 1, 2],
    ['OKW', 'Okaukuejo waterhole at night', 0.5, 2, 'pm'],
    ['HIM', 'Himba village', 1, 2],
    ['EPU', 'Epupa Falls', 1, 2],
    ['WAT', 'Waterberg Plateau', 1, 2],
    ['CAV', 'Caprivi Strip and the Okavango', 1, 2],
  ],
  transport: [
    ['$CAR', '4x4 with a rooftop tent', 0.5, 2],
    ['$FLT', 'Bush flight', 0.5, 2],
    ['$DES', 'Desert Express train', 0.5, 2],
    ['$SHU', 'Intercape coach', 0.5, 2],
  ],
};

export const links = [
  // the city
  ['CHR', 'TIN'], ['TIN', 'IND'], ['IND', 'ALT'], ['ALT', 'CHR'], ['CHR', 'GAL'], ['GAL', 'POS'], ['POS', 'CRA'],
  ['CRA', 'JOE'], ['JOE', 'GAM'], ['CHR', 'HEI'], ['KAT', 'SFM'], ['KAT', 'DAN'], ['WDH', 'HEI'],
  // near Windhoek
  ['WDH', 'NAU'], ['WDH', 'OKA'], ['OKA', 'OKH'], ['OKH', 'OKO'],
  // the south
  ['DAN', 'SOL'], ['SOL', 'SES'], ['SES', 'SOS'], ['SOS', 'DUN'], ['SOS', 'DEA'], ['SES', 'BAL'], ['SES', 'NRR'],
  ['NRR', 'WIL'], ['WIL', 'KOL'], ['KOL', 'LUD'], ['QUI', 'FIS'], ['WDH', 'QUI'],
  // the coast
  ['SOL', 'WVB'], ['WVB', 'SAN'], ['WVB', 'DOL'], ['WVB', 'SWA'], ['SWA', 'SAD'], ['SWA', 'QUA'], ['SWA', 'LIV'],
  ['SWA', 'MOO'], ['SWA', 'CAP'], ['CAP', 'SKE'],
  // Damaraland and the north
  ['SWA', 'SPI'], ['SPI', 'TWY'], ['TWY', 'PET'], ['TWY', 'ELE'], ['ELE', 'HIM'], ['HIM', 'EPU'], ['HIM', 'OKW'],
  ['OKW', 'ETO'], ['ETO', 'WAT'], ['WAT', 'OKO'], ['ETO', 'CAV'],
  // transport
  ['$CAR', 'SOS'], ['$CAR', 'SWA'], ['$CAR', 'TWY'], ['$CAR', 'ETO'], ['$CAR', 'FIS'], ['$CAR', 'LUD'],
  ['$CAR', 'HIM'], ['$FLT', 'WDH'], ['$FLT', 'SKE'], ['$FLT', 'SOS'], ['$FLT', 'EPU'], ['$FLT', 'CAV'],
  ['$DES', 'CHR'], ['$DES', 'SWA'], ['$SHU', 'CHR'], ['$SHU', 'SWA'], ['$SHU', 'WVB'], ['$SHU', 'QUI'],
  ['$SHU', 'OKH'], ['$SHU', 'CAV'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
