// Mombasa destination deck (Grand Tour plan). City deck under Kenya. Not balanced yet.
// Moi Airport (MBA) and the SGR terminus are on the mainland west of the island; the Likoni Ferry crosses to the south coast and the Nyali Bridge to the north.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MombasaDeck',
  title: 'Mombasa',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 1.02, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oldTown: [
    ['FTJ', 'Fort Jesus', 0.5, 1],
    ['OLD', 'Old Town lanes', 0.5, 1],
    ['OPO', 'Old Port and the dhows', 0.5, 1],
    ['MAN', 'Mandhry Mosque', 0.5, 1],
    ['SPI', 'Spice market', 0.5, 1, 'am'],
    ['MAR', 'Marikiti market', 0.5, 1, 'am'],
    ['TUS', 'Moi Avenue tusks', 0.5, 1],
    ['LEV', 'Leven Steps', 0.5, 1],
    ['CAT', 'Holy Ghost Cathedral', 0.5, 1],
    ['HIN', 'Jain and Hindu temples', 0.5, 1],
    ['BIR', 'Biryani', 0.5, 1],
    ['MAH', 'Mahamri and chai', 0.5, 1, 'am'],
    ['MSK', 'Mishkaki at night', 0.5, 1, 'pm'],
    ['TAA', 'Taarab music', 0.5, 1, 'pm'],
    ['MBA', 'Moi Airport, Mombasa', 0.5, 1],
    ['NDI', 'Ndia Kuu street', 0.5, 2],
    ['BOM', 'Bombolulu workshops', 0.5, 2],
    ['AKA', 'Akamba woodcarvers', 0.5, 2],
    ['LIC', 'Likoni ferry crossing', 0.5, 1],
    ['COF', 'Swahili coffee on the street', 0.5, 2],
    ['MSJ', 'Mombasa Golf Club and lighthouse', 0.5, 2],
  ],
  northCoast: [
    ['NYA', 'Nyali Beach', 0.5, 1],
    ['BAM', 'Bamburi Beach', 0.5, 1],
    ['HAL', 'Haller Park', 0.5, 1],
    ['MAM', 'Mamba Village', 0.5, 1],
    ['TAM', 'Tamarind dhow dinner', 0.5, 1, 'pm'],
    ['SHA', 'Shanzu beach', 0.5, 1],
    ['MTW', 'Mtwapa creek', 0.5, 1],
    ['JUM', 'Jumba la Mtwana ruins', 0.5, 1],
    ['KIL', 'Kilifi', 1, 1],
    ['WAT', 'Watamu', 1, 1],
    ['GED', 'Gede ruins', 0.5, 1],
    ['ARA', 'Arabuko-Sokoke Forest', 1, 1],
    ['MAL', 'Malindi', 1, 1],
    ['MHK', 'Marafa Hell\'s Kitchen', 1, 1],
    ['NGU', 'Nguuni nature sanctuary', 0.5, 2],
    ['KUR', 'Kuruwitu marine reserve', 0.5, 2],
    ['VIP', 'Vipingo beach', 0.5, 2],
    ['TAK', 'Takaungu', 0.5, 2],
    ['MID', 'Mida Creek boardwalk', 0.5, 2],
  ],
  southCoast: [
    ['DIA', 'Diani Beach', 1, 1],
    ['COL', 'Colobus Conservation', 0.5, 1],
    ['KAY', 'Kaya Kinondo forest', 0.5, 1],
    ['SKY', 'Skydive Diani', 0.5, 1],
    ['KIT', 'Kitesurfing', 0.5, 1],
    ['TIW', 'Tiwi beach', 0.5, 1],
    ['GAL', 'Galu beach', 0.5, 1],
    ['CHA', 'Chale Island', 1, 1],
    ['SHI', 'Shimba Hills', 1, 1],
    ['SHE', 'Sheldrick Falls', 0.5, 1],
    ['WAS', 'Wasini Island', 1, 1],
    ['KIS', 'Kisite dolphins', 1, 1],
    ['FUN', 'Funzi Island', 1, 1],
    ['SHO', 'Shimoni slave caves', 0.5, 1],
    ['MSA', 'Msambweni beach', 0.5, 2],
    ['UKU', 'Ukunda village market', 0.5, 2],
    ['KON', 'Kongo mosque', 0.5, 2],
  ],
  inland: [
    ['TSE', 'Tsavo East', 1, 1],
    ['TSW', 'Tsavo West', 1, 1],
    ['TAI', 'Taita Hills', 1, 1],
    ['LUM', 'Lumo sanctuary', 1, 1],
    ['AMB', 'Amboseli', 1, 1],
    ['MAZ', 'Mazeras botanical gardens', 0.5, 1],
    ['MRU', 'Mariakani palm wine', 0.5, 1],
  ],
  islands: [
    ['LAM', 'Lamu', 1, 1],
    ['MAD', 'Manda Island', 1, 1],
  ],
  transport: [
    ['$TUK', 'Tuk-tuk round the island', 0.5, 2],
    ['$LIC', 'Likoni ferry', 0.5, 1],
    ['$MTN', 'Matatu north', 0.5, 1],
    ['$MTF', 'Matatu up the coast', 0.5, 1],
    ['$MLB', 'Bus to Malindi', 0.5, 1],
    ['$MTS', 'Matatu to Diani', 0.5, 1],
    ['$SHB', 'Bus to Shimoni', 0.5, 1],
    ['$SHH', 'Shimba Hills road', 0.5, 1],
    ['$SGR', 'Madaraka Express', 0.5, 1],
    ['$TAB', 'Bus to Voi and the Taita Hills', 0.5, 1],
    ['$FLT', 'Flight to Lamu', 0.5, 1],
  ],
};

export const links = [
  // the Old Town
  ['FTJ', 'OLD'], ['OLD', 'OPO'], ['OLD', 'MAN'], ['OLD', 'SPI'], ['SPI', 'MAR'], ['MAR', 'TUS'], ['TUS', 'CAT'],
  ['CAT', 'FTJ'], ['LEV', 'OPO'], ['HIN', 'MAR'], ['BIR', 'OLD'], ['MAH', 'OLD'], ['MSK', 'TUS'], ['TAA', 'OLD'],
  ['TUS', 'MBA'],
  // the north coast
  ['TUS', 'NYA'], ['NYA', 'HAL'], ['HAL', 'BAM'], ['BAM', 'MAM'], ['BAM', 'TAM'], ['TAM', 'NYA'], ['BAM', 'SHA'],
  ['SHA', 'MTW'], ['MTW', 'JUM'], ['MTW', 'KIL'], ['KIL', 'WAT'], ['WAT', 'GED'], ['GED', 'ARA'], ['ARA', 'MAL'],
  ['MAL', 'MHK'],
  // the south coast
  ['TIW', 'DIA'], ['DIA', 'COL'], ['COL', 'KAY'], ['KAY', 'GAL'], ['DIA', 'SKY'], ['DIA', 'KIT'], ['GAL', 'CHA'],
  ['DIA', 'SHI'], ['SHI', 'SHE'], ['GAL', 'FUN'], ['FUN', 'WAS'], ['WAS', 'KIS'],
  // inland
  ['MBA', 'TSE'], ['TSE', 'TSW'], ['TSW', 'LUM'], ['LUM', 'TAI'], ['TSW', 'AMB'], ['SHI', 'TSE'],
  // the islands
  ['LAM', 'MAD'], ['MAL', 'LAM'],
  // transport
  
  // retune: transport lines and new links
  ['$TUK', 'oldTown'], ['$LIC', 'LIC'], ['$LIC', 'TIW'], ['$LIC', 'UKU'], ['$MTN', 'TUS'], ['$MTN', 'NYA'], ['$MTN', 'BAM'],
  ['$MTN', 'HAL'], ['$MTN', 'MAM'], ['$MTN', 'SHA'], ['$MTN', 'BOM'], ['$MTN', 'NGU'], ['$MTF', 'MTW'], ['$MTF', 'JUM'],
  ['$MTF', 'KUR'], ['$MTF', 'VIP'], ['$MTF', 'TAK'], ['$MTF', 'KIL'], ['$MLB', 'MTW'], ['$MLB', 'KIL'], ['$MLB', 'WAT'],
  ['$MLB', 'GED'], ['$MLB', 'ARA'], ['$MLB', 'MID'], ['$MLB', 'MAL'], ['$MLB', 'MHK'], ['$MTS', 'UKU'], ['$MTS', 'DIA'],
  ['$MTS', 'COL'], ['$MTS', 'KAY'], ['$MTS', 'SKY'], ['$MTS', 'KIT'], ['$MTS', 'GAL'], ['$MTS', 'KON'], ['$SHB', 'UKU'],
  ['$SHB', 'MSA'], ['$SHB', 'FUN'], ['$SHB', 'CHA'], ['$SHB', 'SHO'], ['$SHB', 'WAS'], ['$SHB', 'KIS'], ['$SHH', 'UKU'],
  ['$SHH', 'SHI'], ['$SHH', 'SHE'], ['$SGR', 'MBA'], ['$SGR', 'MAZ'], ['$SGR', 'MRU'], ['$SGR', 'TSE'], ['$SGR', 'TSW'],
  ['$SGR', 'AMB'], ['$TAB', 'AKA'], ['$TAB', 'TAI'], ['$TAB', 'LUM'], ['$TAB', 'TSW'], ['$FLT', 'MBA'], ['$FLT', 'MAL'],
  ['$FLT', 'LAM'], ['$FLT', 'MAD'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['OLD', 'TUS'], ['MBA', 'TUS'], ['NYA', 'TUS'], ['FTJ', 'OLD'], ['MAL', 'NYA'], ['FTJ', 'MBA'], ['OLD', 'OPO'], ['MAN', 'SPI'],
  ['MAR', 'TUS'], ['LEV', 'MAH'], ['CAT', 'HIN'], ['BIR', 'MSK'], ['MBA', 'TAA'], ['MTW', 'NYA'], ['KIL', 'MAL'], ['DIA', 'TIW'],
  ['FTJ', 'OPO'], ['OLD', 'SPI'], ['MAN', 'MAR'], ['LEV', 'TUS'], ['CAT', 'MAH'], ['HIN', 'MSK'], ['BIR', 'TAA'], ['NYA', 'TAM'],
  ['BAM', 'HAL'], ['MAM', 'SHA'], ['MTW', 'WAT'], ['JUM', 'KIL'], ['GED', 'MAL'], ['ARA', 'MHK'], ['DIA', 'SHI'], ['MAN', 'MBA'],
  ['COL', 'TIW'], ['FTJ', 'SPI'], ['OLD', 'TAA'], ['OPO', 'TUS'], ['MAR', 'MSK'], ['LEV', 'MBA'], ['HIN', 'MAH'], ['BIR', 'CAT'],
  ['NYA', 'SHA'], ['BAM', 'MAM'], ['HAL', 'TAM'], ['JUM', 'MTW'], ['KIL', 'WAT'], ['GED', 'MHK'], ['ARA', 'MAL'], ['DIA', 'KAY'],
  ['SKY', 'TIW'], ['KIT', 'SHI'], ['GAL', 'SHE'], ['CHA', 'WAS'], ['FUN', 'KIS'], ['FTJ', 'MAN'], ['OPO', 'SPI'], ['MAR', 'OLD'],
  ['LEV', 'MSK'], ['CAT', 'TUS'], ['HIN', 'TAA'], ['BIR', 'MAH'], ['NYA', 'WAT'], ['BAM', 'TAM'], ['HAL', 'MAM'], ['MTW', 'SHA'],
  ['JUM', 'MAL'], ['KIL', 'MHK'], ['ARA', 'GED'], ['DIA', 'SKY'], ['COL', 'KAY'], ['KIT', 'TIW'], ['GAL', 'SHI'], ['CHA', 'SHE'],
  ['KIS', 'WAS'], ['MAR', 'MBA'], ['DIA', 'FUN'], ['FTJ', 'TUS'], ['OPO', 'TAA'], ['MAN', 'OLD'], ['LEV', 'SPI'], ['CAT', 'MSK'],
  ['HIN', 'MBA'], ['BAM', 'NYA'], ['HAL', 'SHA'], ['MAM', 'TAM'], ['JUM', 'WAT'], ['KIL', 'MTW'], ['MAL', 'MHK'], ['COL', 'SKY'],
  ['KAY', 'KIT'], ['TIW', 'WAS'], ['GAL', 'KIS'], ['CHA', 'SHI'], ['FUN', 'SHE'], ['FTJ', 'MAH'], ['BIR', 'OLD'], ['BAM', 'GED'],
  ['ARA', 'NYA'], ['MAN', 'OPO'], ['SPI', 'TUS'], ['MAR', 'TAA'], ['CAT', 'LEV'], ['BIR', 'HIN'], ['MAH', 'MSK'], ['HAL', 'MTW'],
  ['MAM', 'WAT'], ['SHA', 'TAM'], ['JUM', 'MHK'], ['GED', 'KIL'], ['DIA', 'KIT'], ['COL', 'GAL'], ['KAY', 'SKY'], ['CHA', 'TIW'],
  ['SHI', 'WAS'], ['KIS', 'SHE'], ['CAT', 'MBA'], ['BAM', 'MAL'], ['ARA', 'HAL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
