// Hiroshima destination deck (Grand Tour plan). City deck under Japan. Not balanced yet.
// Day trips leave from Hiroshima station on the Shinkansen and JR lines, from Miyajimaguchi, or from Hiroshima Airport (HIR).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'HiroshimaDeck',
  title: 'Hiroshima',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  peacePark: [
    ['DOM', 'Atomic Bomb Dome', 0.5, 2],
    ['PMM', 'Peace Memorial Museum', 0.5, 2, 'am'],
    ['CEN', 'Cenotaph and the eternal flame', 0.5, 2],
    ['CHI', 'Children\'s Peace Monument', 0.5, 2],
    ['BEL', 'Peace Bell', 0.5, 2],
    ['HAL', 'National Peace Memorial Hall', 0.5, 2],
    ['LAN', 'Lantern floating on 6 August', 0.5, 2, 'pm'],
    ['RIV', 'Motoyasu riverside', 0.5, 2],
    ['ORI', 'Orizuru Tower', 0.5, 2],
  ],
  centralHiroshima: [
    ['CAS', 'Hiroshima Castle', 0.5, 2],
    ['SHU', 'Shukkeien Garden', 0.5, 2],
    ['HMA', 'Hiroshima Museum of Art', 0.5, 2],
    ['HON', 'Hondori shopping arcade', 0.5, 2],
    ['OKO', 'Okonomimura okonomiyaki', 0.5, 2, 'pm'],
    ['TSU', 'Tsukemen lunch', 0.5, 2],
    ['NAG', 'Nagarekawa nightlife', 0.5, 2, 'pm'],
    ['CAR', 'Carp baseball game', 0.5, 2, 'pm'],
    ['MAZ', 'Mazda Museum', 0.5, 2],
    ['MOC', 'Museum of Contemporary Art', 0.5, 2],
    ['HIJ', 'Hijiyama Park', 0.5, 2],
    ['MIT', 'Mitaki-dera', 0.5, 2],
    ['SAK', 'Sake tasting', 0.5, 2, 'pm'],
  ],
  miyajima: [
    ['TOR', 'Itsukushima floating torii', 0.5, 2],
    ['TRH', 'The torii at high tide', 0.5, 2, 'pm'],
    ['TRL', 'Walk to the torii at low tide', 0.5, 2, 'am'],
    ['ITS', 'Itsukushima Shrine', 0.5, 2],
    ['MIS', 'Mount Misen', 0.5, 2],
    ['DAI', 'Daishō-in', 0.5, 2],
    ['DEE', 'Miyajima deer', 0.5, 2],
    ['OYS', 'Grilled oysters', 0.5, 2],
    ['MOM', 'Momiji manjū', 0.5, 2],
    ['SEN', 'Senjōkaku', 0.5, 2],
    ['AQU', 'Miyajima Aquarium', 0.5, 2],
  ],
  dayTrips: [
    ['KUR', 'Kure and the Yamato Museum', 1, 2],
    ['TAK', 'Takehara, Little Kyoto', 1, 2],
    ['OKU', 'Ōkunoshima, Rabbit Island', 1, 2],
    ['ONO', 'Onomichi temple walk', 1, 2],
    ['SHI', 'Shimanami Kaidō by bike', 1, 2],
    ['SAN', 'Sandankyō Gorge', 1, 2],
    ['IWA', 'Iwakuni\'s Kintai Bridge', 1, 2],
    ['TOM', 'Tomonoura', 1, 2],
    ['IKU', 'Ikuchijima and Kōsan-ji', 1, 2],
    ['HIM', 'Himeji Castle', 1, 2],
    ['OKY', 'Okayama and Kōraku-en', 1, 2],
    ['KCQ', 'Kurashiki canal quarter', 1, 2],
    ['MAT', 'Matsuyama and Dōgo Onsen', 1, 2],
    ['NAO', 'Naoshima art island', 1, 2],
    ['IZU', 'Izumo Taisha', 1, 2],
    ['HIR', 'Hiroshima Airport', 0.5, 2],
  ],
  transport: [
    ['$TRM', 'Hiroden streetcar', 0.5, 2],
    ['$FER', 'Miyajima ferry', 0.5, 2],
    ['$RWY', 'Miyajima ropeway', 0.5, 2],
    ['$SHI', 'Shinkansen', 0.5, 2],
    ['$CRU', 'Aqua Net river cruise', 0.5, 2],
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
