// The Tōkaidō (1832) trail deck: a history deck in the Grand Tour's past (design/historical-geography.md). A trail
// under Japan's old provinces.
// The Eastern Sea Road from Nihonbashi in Edo to the Sanjō bridge in Kyoto, walked the year Hiroshige travelled it
// and made The Fifty-three Stations of the Tōkaidō. A walker took about two weeks; this trail picks the stations and
// sights his prints made famous.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'Tokaido1832Deck',
  title: 'The Tōkaidō',
  kind: 'trail',
  countries: ['JPN'],
  tileSet: 'Tokaido1832',
  era: 'then',
  year: 1832,
  summary: 'not balanced yet',
};

export const days = ['S W W C', 'W C', 'W W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['Musashi and Sagami', [
    ['NHB', 'Nihonbashi', 'start', 2],
    ['DMY', 'Daimyō procession leaving Edo', 'start', 2],
    ['SHN', 'Shinagawa', 'walk', 2],
    ['KWS', 'Kawasaki ferry', 'walk', 2],
    ['TTK', 'Totsuka', 'camp', 2],
    ['FJS', 'Fujisawa', 'walk', 2],
    ['ODW', 'Odawara', 'camp', 2],
    ['HKN', 'The Hakone pass', 'walk', 2],
    ['SKI', 'The Hakone barrier', 'walk', 2],
  ]],
  ['Izu and Suruga', [
    ['MSM', 'Mishima', 'camp', 2],
    ['HAR', 'Hara and Mount Fuji', 'walk', 2],
    ['YOS', 'Yoshiwara', 'walk', 2],
    ['YUI', 'The Satta pass', 'walk', 2],
    ['FCH', 'Fuchū', 'camp', 2],
    ['MRK', 'Mariko\'s yam soup', 'walk', 2],
    ['OKB', 'Okabe', 'walk', 2],
    ['SMD', 'Shimada', 'camp', 2],
  ]],
  ['Tōtōmi and Mikawa', [
    ['OIG', 'Fording the Ōi river', 'walk', 2],
    ['NSK', 'The Sayo no Nakayama pass', 'walk', 2],
    ['KKG', 'Kakegawa', 'camp', 2],
    ['HMM', 'Hamamatsu', 'walk', 2],
    ['ARI', 'The Arai barrier', 'walk', 2],
    ['YSD', 'Yoshida', 'camp', 2],
    ['AKS', 'Akasaka inn', 'camp', 2],
    ['OKZ', 'Okazaki\'s Yahagi bridge', 'walk', 2],
  ]],
  ['Owari, Ise and Ōmi', [
    ['MIY', 'Miya and the seven-ri ferry', 'walk', 2],
    ['KWN', 'Kuwana', 'camp', 2],
    ['YKK', 'Yokkaichi', 'walk', 2],
    ['SHO', 'Shōno in the rain', 'walk', 2],
    ['SKJ', 'Seki', 'camp', 2],
    ['TSY', 'Tsuchiyama', 'walk', 2],
    ['KST', 'Kusatsu', 'walk', 2],
    ['OTS', 'Ōtsu and Lake Biwa', 'walk', 2],
    ['SNJ', 'The Sanjō bridge', 'finish', 2],
    ['KYT', 'Kyoto', 'finish', 2],
  ]],
];

export const anyStage = [
  ['HTG', 'A post-station inn', 'camp', 2],
  ['TEA', 'A teahouse', 'walk', 2],
  ['PIL', 'Pilgrims bound for Ise', 'walk', 2],
];

export const transport = [
  ['$KAG', 'Kago palanquin', 2],
  ['$PKH', 'Packhorse', 2],
];

export const weather = [
  ['~SNO', 'Snow at Kanbara', 2],
  ['~SHW', 'A sudden shower', 5],
];

export const links = [];

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
