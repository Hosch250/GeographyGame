// Hiroshima destination deck (Grand Tour plan). City deck under Japan. Not balanced yet.
// Day trips leave from Hiroshima station on the Shinkansen and JR lines, from Miyajimaguchi, or from Hiroshima Airport (HIR).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'HiroshimaDeck',
  title: 'Hiroshima',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 11.7 (mean 4.84, 27.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  peacePark: [
    ['DOM', 'Atomic Bomb Dome', 0.5, 4],
    ['PMM', 'Peace Memorial Museum', 0.5, 4, 'am'],
    ['CEN', 'Cenotaph and the eternal flame', 0.5, 4],
    ['CHI', 'Children\'s Peace Monument', 0.5, 4],
    ['BEL', 'Peace Bell', 0.5, 4],
    ['HAL', 'National Peace Memorial Hall', 0.5, 4],
    ['LAN', 'Lantern floating on 6 August', 0.5, 4, 'pm'],
    ['RIV', 'Motoyasu riverside', 0.5, 4],
    ['ORI', 'Orizuru Tower', 0.5, 4],
  ],
  centralHiroshima: [
    ['CAS', 'Hiroshima Castle', 0.5, 4],
    ['SHU', 'Shukkeien Garden', 0.5, 4],
    ['HMA', 'Hiroshima Museum of Art', 0.5, 4],
    ['HON', 'Hondori shopping arcade', 0.5, 4],
    ['OKO', 'Okonomimura okonomiyaki', 0.5, 4, 'pm'],
    ['TSU', 'Tsukemen lunch', 0.5, 4],
    ['NAG', 'Nagarekawa nightlife', 0.5, 4, 'pm'],
    ['CAR', 'Carp baseball game', 0.5, 4, 'pm'],
    ['MAZ', 'Mazda Museum', 0.5, 4],
    ['MOC', 'Museum of Contemporary Art', 0.5, 4],
    ['HIJ', 'Hijiyama Park', 0.5, 4],
    ['MIT', 'Mitaki-dera', 0.5, 4],
    ['SAK', 'Sake tasting', 0.5, 4, 'pm'],
  ],
  miyajima: [
    ['TOR', 'Itsukushima floating torii', 0.5, 4],
    ['TRH', 'The torii at high tide', 0.5, 4, 'pm'],
    ['TRL', 'Walk to the torii at low tide', 0.5, 4, 'am'],
    ['ITS', 'Itsukushima Shrine', 0.5, 4],
    ['MIS', 'Mount Misen', 0.5, 4],
    ['DAI', 'Daishō-in', 0.5, 4],
    ['DEE', 'Miyajima deer', 0.5, 4],
    ['OYS', 'Grilled oysters', 0.5, 4],
    ['MOM', 'Momiji manjū', 0.5, 4],
    ['SEN', 'Senjōkaku', 0.5, 4],
    ['AQU', 'Miyajima Aquarium', 0.5, 4],
  ],
  dayTrips: [
    ['KUR', 'Kure and the Yamato Museum', 1, 4],
    ['TAK', 'Takehara, Little Kyoto', 1, 4],
    ['OKU', 'Ōkunoshima, Rabbit Island', 1, 4],
    ['ONO', 'Onomichi temple walk', 1, 3],
    ['SHI', 'Shimanami Kaidō by bike', 1, 4],
    ['SAN', 'Sandankyō Gorge', 1, 4],
    ['IWA', 'Iwakuni\'s Kintai Bridge', 1, 4],
    ['TOM', 'Tomonoura', 1, 4],
    ['IKU', 'Ikuchijima and Kōsan-ji', 1, 4],
    ['HIM', 'Himeji Castle', 1, 4],
    ['OKY', 'Okayama and Kōraku-en', 1, 4],
    ['KCQ', 'Kurashiki canal quarter', 1, 4],
    ['MAT', 'Matsuyama and Dōgo Onsen', 1, 4],
    ['NAO', 'Naoshima art island', 1, 4],
    ['IZU', 'Izumo Taisha', 1, 4],
    ['HIR', 'Hiroshima Airport', 0.5, 4],
  ],
  transport: [
    ['$TRM', 'Hiroden streetcar', 0.5, 4],
    ['$FER', 'Miyajima ferry', 0.5, 4],
    ['$RWY', 'Miyajima ropeway', 0.5, 3],
    ['$SHI', 'Shinkansen', 0.5, 4],
    ['$CRU', 'Aqua Net river cruise', 0.5, 3],
  ],
};

export const links = [
  // the Peace Park
  ['DOM', 'ORI'], ['DOM', 'CHI'], ['DOM', 'RIV'], ['PMM', 'CEN'], ['CEN', 'CHI'], ['CEN', 'DOM'], ['BEL', 'CHI'],
  ['HAL', 'PMM'], ['LAN', 'RIV'],
  // central Hiroshima
  ['CAS', 'SHU'], ['SHU', 'HMA'], ['HMA', 'CAS'], ['HON', 'DOM'], ['HON', 'OKO'], ['OKO', 'NAG'], ['NAG', 'TSU'],
  ['CAR', 'HON'], ['MAZ', 'HIJ'], ['HIJ', 'MOC'], ['MIT', 'CAS'], ['SAK', 'NAG'], ['HON', 'HMA'],
  // Miyajima
  ['TOR', 'TRH'], ['TOR', 'TRL'], ['TOR', 'ITS'], ['ITS', 'DAI'], ['DAI', 'MIS'], ['ITS', 'SEN'], ['DEE', 'ITS'],
  ['OYS', 'ITS'], ['MOM', 'ITS'], ['AQU', 'ITS'],
  // day trips
  ['HIR', 'TAK'], ['HIR', 'dayTrips'], ['KUR', 'HIJ'], ['KUR', 'OKU'], ['TAK', 'OKU'], ['ONO', 'SHI'], ['SHI', 'IKU'],
  ['SHI', 'MAT'], ['TOM', 'ONO'], ['IWA', 'TOR'], ['SAN', 'IWA'], ['HIM', 'OKY'], ['OKY', 'KCQ'], ['OKY', 'NAO'],
  ['IZU', 'OKY'],
  // transport
  ['$TRM', 'DOM'], ['$TRM', 'HON'], ['$TRM', 'CAS'], ['$TRM', 'TOR'], ['$TRM', 'MAZ'], ['$FER', 'TOR'],
  ['$FER', 'ITS'], ['$FER', 'PMM'], ['$RWY', 'MIS'], ['$RWY', 'DAI'], ['$SHI', 'HIJ'], ['$SHI', 'HIM'],
  ['$SHI', 'OKY'], ['$SHI', 'ONO'], ['$SHI', 'HIR'], ['$CRU', 'RIV'], ['$CRU', 'DOM'], ['$CRU', 'TOR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
