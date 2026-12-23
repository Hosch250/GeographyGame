// Mombasa destination deck (Grand Tour plan). City deck under Kenya. Not balanced yet.
// Moi Airport (MBA) and the SGR terminus are on the mainland west of the island; the Likoni Ferry crosses to the south coast and the Nyali Bridge to the north.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MombasaDeck',
  title: 'Mombasa',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.73, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oldTown: [
    ['FTJ', 'Fort Jesus', 0.5, 2],
    ['OLD', 'Old Town lanes', 0.5, 2],
    ['OPO', 'Old Port and the dhows', 0.5, 2],
    ['MAN', 'Mandhry Mosque', 0.5, 2],
    ['SPI', 'Spice market', 0.5, 2, 'am'],
    ['MAR', 'Marikiti market', 0.5, 2, 'am'],
    ['TUS', 'Moi Avenue tusks', 0.5, 2],
    ['LEV', 'Leven Steps', 0.5, 2],
    ['CAT', 'Holy Ghost Cathedral', 0.5, 2],
    ['HIN', 'Jain and Hindu temples', 0.5, 2],
    ['BIR', 'Biryani', 0.5, 2],
    ['MAH', 'Mahamri and chai', 0.5, 2, 'am'],
    ['MSK', 'Mishkaki at night', 0.5, 2, 'pm'],
    ['TAA', 'Taarab music', 0.5, 2, 'pm'],
    ['MBA', 'Moi Airport, Mombasa', 0.5, 2],
  ],
  northCoast: [
    ['NYA', 'Nyali Beach', 0.5, 2],
    ['BAM', 'Bamburi Beach', 0.5, 2],
    ['HAL', 'Haller Park', 0.5, 2],
    ['MAM', 'Mamba Village', 0.5, 2],
    ['TAM', 'Tamarind dhow dinner', 0.5, 2, 'pm'],
    ['SHA', 'Shanzu beach', 0.5, 2],
    ['MTW', 'Mtwapa creek', 0.5, 2],
    ['JUM', 'Jumba la Mtwana ruins', 0.5, 2],
    ['KIL', 'Kilifi', 1, 2],
    ['WAT', 'Watamu', 1, 2],
    ['GED', 'Gede ruins', 0.5, 2],
    ['ARA', 'Arabuko-Sokoke Forest', 1, 2],
    ['MAL', 'Malindi', 1, 2],
    ['MHK', 'Marafa Hell\'s Kitchen', 1, 2],
  ],
  southCoast: [
    ['DIA', 'Diani Beach', 1, 3],
    ['COL', 'Colobus Conservation', 0.5, 3],
    ['KAY', 'Kaya Kinondo forest', 0.5, 2],
    ['SKY', 'Skydive Diani', 0.5, 2],
    ['KIT', 'Kitesurfing', 0.5, 2],
    ['TIW', 'Tiwi beach', 0.5, 2],
    ['GAL', 'Galu beach', 0.5, 3],
    ['CHA', 'Chale Island', 1, 3],
    ['SHI', 'Shimba Hills', 1, 2],
    ['SHE', 'Sheldrick Falls', 0.5, 2],
    ['WAS', 'Wasini Island', 1, 2],
    ['KIS', 'Kisite dolphins', 1, 2],
    ['FUN', 'Funzi Island', 1, 3],
  ],
  inland: [
    ['TSE', 'Tsavo East', 1, 2],
    ['TSW', 'Tsavo West', 1, 2],
    ['TAI', 'Taita Hills', 1, 2],
    ['LUM', 'Lumo sanctuary', 1, 2],
    ['AMB', 'Amboseli', 1, 2],
  ],
  islands: [
    ['LAM', 'Lamu', 1, 2],
    ['MAD', 'Manda Island', 1, 2],
  ],
  transport: [
    ['$SGR', 'Madaraka Express to Nairobi', 0.5, 2],
    ['$FER', 'Likoni Ferry', 0.5, 2],
    ['$TUK', 'Tuk-tuk', 0.5, 2],
    ['$MAT', 'Matatu', 0.5, 2],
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
  ['$SGR', 'MBA'], ['$SGR', 'TSE'], ['$SGR', 'TSW'], ['$FER', 'OLD'], ['$FER', 'TIW'], ['$TUK', 'FTJ'],
  ['$TUK', 'OLD'], ['$TUK', 'NYA'], ['$TUK', 'DIA'], ['$TUK', 'TUS'], ['$MAT', 'TUS'], ['$MAT', 'NYA'],
  ['$MAT', 'MTW'], ['$MAT', 'KIL'], ['$MAT', 'MAL'], ['$MAT', 'DIA'], ['$MAT', 'TIW'],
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
