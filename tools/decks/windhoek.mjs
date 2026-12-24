// Windhoek destination deck (Grand Tour plan). City deck under Namibia. Not balanced yet.
// Hosea Kutako (WDH) is the hub; a rooftop-tent 4x4 does the gravel roads, the Intercape and Desert Express run to the coast, and bush flights reach the Skeleton Coast.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'WindhoekDeck',
  title: 'Windhoek',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.84, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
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
    ['JOE', 'Joe\'s Beerhouse', 0.5, 1, 'pm'],
    ['GAM', 'Game meat dinner', 0.5, 1, 'pm'],
    ['CRA', 'Namibia Craft Centre', 0.5, 2],
    ['POS', 'Post Street Mall meteorites', 0.5, 2],
    ['HEI', 'Heinitzburg Castle sundowner', 0.5, 1, 'pm'],
    ['DAN', 'Daan Viljoen game park', 0.5, 2],
    ['WDH', 'Hosea Kutako Airport', 0.5, 2],
    ['ZOO', 'Zoo Park', 0.5, 2],
    ['KAI', 'Kaiserkrone', 0.5, 2],
    ['PAR', 'Parliament gardens', 0.5, 2],
    ['MEA', 'Meteorite fountain', 0.5, 2],
    ['OLD', 'Old Breweries craft market', 0.5, 2],
    ['AVI', 'Avis Dam walk', 0.5, 2],
    ['SBG', 'Sanderburg castle', 0.5, 2],
    ['KAP', 'Kapana grilled meat', 0.5, 2],
  ],
  nearWindhoek: [
    ['NAU', 'Naankuse wildlife sanctuary', 0.5, 1],
    ['OKA', 'Okapuka Ranch', 0.5, 1],
    ['OKO', 'Okonjima cheetahs and leopards', 1, 1],
    ['OKH', 'Okahandja woodcarvers', 0.5, 1],
    ['DUS', 'Düsternbrook guest farm', 0.5, 1],
    ['GRO', 'Gross Barmen hot springs', 0.5, 1],
  ],
  south: [
    ['SOS', 'Sossusvlei dunes', 1, 2],
    ['DUN', 'Dune 45 at sunrise', 0.5, 1, 'am'],
    ['DEA', 'Deadvlei', 0.5, 1],
    ['SES', 'Sesriem Canyon', 0.5, 1],
    ['BAL', 'Balloon over the Namib', 0.5, 1, 'am'],
    ['SOL', 'Solitaire apple pie', 0.5, 2],
    ['FIS', 'Fish River Canyon', 1, 1],
    ['KOL', 'Kolmanskop ghost town', 1, 1],
    ['LUD', 'Lüderitz', 1, 1],
    ['QUI', 'Quiver Tree Forest', 1, 2],
    ['WIL', 'Wild horses of Garub', 0.5, 1],
    ['NRR', 'NamibRand stargazing', 0.5, 1, 'pm'],
    ['REH', 'Rehoboth', 0.5, 1],
    ['KEE', 'Keetmanshoop', 0.5, 1],
  ],
  coast: [
    ['SWA', 'Swakopmund', 1, 2],
    ['SAD', 'Sandboarding', 0.5, 2],
    ['QUA', 'Quad biking the dunes', 0.5, 2],
    ['LIV', 'Living Desert tour', 0.5, 2],
    ['WVB', 'Walvis Bay flamingos', 0.5, 2],
    ['SAN', 'Sandwich Harbour', 1, 2],
    ['DOL', 'Dolphin and seal cruise', 0.5, 2],
    ['CAP', 'Cape Cross seal colony', 1, 1],
    ['SKE', 'Skeleton Coast shipwrecks', 1, 2],
    ['MOO', 'Moon Landscape', 0.5, 2],
    ['JET', 'Swakopmund jetty', 0.5, 2],
    ['CRY', 'Kristall Galerie', 0.5, 2],
    ['SWM', 'Swakopmund museum', 0.5, 1],
  ],
  damaralandAndTheNorth: [
    ['SPI', 'Spitzkoppe', 1, 1],
    ['TWY', 'Twyfelfontein rock engravings', 1, 1],
    ['ELE', 'Desert elephants', 1, 1],
    ['PET', 'Petrified Forest', 0.5, 1],
    ['ETO', 'Etosha game drive', 1, 1],
    ['OKW', 'Okaukuejo waterhole at night', 0.5, 1, 'pm'],
    ['HIM', 'Himba village', 1, 1],
    ['EPU', 'Epupa Falls', 1, 1],
    ['WAT', 'Waterberg Plateau', 1, 1],
    ['CAV', 'Caprivi Strip and the Okavango', 1, 1],
    ['OUT', 'Outjo bakery', 0.5, 1],
  ],
  transport: [
    ['$TAX', 'Shared taxi round town', 0.5, 2],
    ['$OKB', 'Road north to Okahandja', 0.5, 1],
    ['$INT', 'Intercape to the south', 0.5, 1],
    ['$SSH', 'Shuttle to Sossusvlei', 0.5, 1],
    ['$DES', 'Desert Express', 0.5, 1],
    ['$TWN', 'Swakopmund on foot', 0.5, 1],
    ['$WVB', 'Walvis Bay taxi', 0.5, 1],
    ['$DAM', '4WD through Damaraland', 0.5, 1],
    ['$ETB', 'Road to Etosha', 0.5, 1],
    ['$FLT', 'Bush flight', 0.5, 1],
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
  // retune: transport lines and new links
  // retune: transport lines and new links
  ['$TAX', 'city'], ['$OKB', 'CHR'], ['$OKB', 'nearWindhoek'], ['$INT', 'CHR'], ['$INT', 'REH'], ['$INT', 'KEE'], ['$INT', 'FIS'],
  ['$INT', 'QUI'], ['$INT', 'LUD'], ['$INT', 'KOL'], ['$INT', 'WIL'], ['$SSH', 'CHR'], ['$SSH', 'SOL'], ['$SSH', 'SES'],
  ['$SSH', 'SOS'], ['$SSH', 'DUN'], ['$SSH', 'DEA'], ['$SSH', 'BAL'], ['$SSH', 'NRR'], ['$DES', 'CHR'], ['$DES', 'SWA'],
  ['$DES', 'JET'], ['$TWN', 'SWA'], ['$TWN', 'JET'], ['$TWN', 'CRY'], ['$TWN', 'SWM'], ['$TWN', 'SAD'], ['$TWN', 'QUA'],
  ['$TWN', 'LIV'], ['$TWN', 'MOO'], ['$WVB', 'SWA'], ['$WVB', 'WVB'], ['$WVB', 'DOL'], ['$WVB', 'SAN'], 
  ['$DAM', 'SPI'], ['$DAM', 'TWY'], ['$DAM', 'ELE'], ['$DAM', 'PET'],
  ['$DAM', 'HIM'], ['$ETB', 'OKH'], ['$ETB', 'OKO'], ['$ETB', 'OUT'], ['$ETB', 'WAT'], ['$ETB', 'ETO'], ['$ETB', 'OKW'],
  ['$FLT', 'WDH'], ['$FLT', 'SKE'], ['$FLT', 'SOS'], ['$FLT', 'EPU'], ['$FLT', 'CAV'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
