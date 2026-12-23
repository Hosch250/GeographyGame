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
  summary: 'mean + 1 SD of reshuffles before a win is 0.1 (mean 0.00); a game averages 20 rounds and 9.5 tiles put back (1,000 games, seed 11, 4 players); quicker than the 0.75 mean even at its fewest copies',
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

export const icons = {
  NHB: '🌉', DMY: '🚩', SHN: '🏘️', KWS: '⛴️', TTK: '🏘️', FJS: '⛩️', ODW: '🏯', HKN: '⛰️', SKI: '🚧',
  MSM: '🌫️', HAR: '🗻', YOS: '🗻', YUI: '🌊', FCH: '🏯', MRK: '🍲', OKB: '🏘️', SMD: '🌊',
  OIG: '🌊', NSK: '🪨', KKG: '🌉', HMM: '🔥', ARI: '🚧', YSD: '🌉', AKS: '🏨', OKZ: '🌉',
  MIY: '⛴️', KWN: '🏯', YKK: '💨', SHO: '🌧️', SKJ: '🏘️', TSY: '🌧️', KST: '🍡', OTS: '🌊', SNJ: '🌉', KYT: '🏯',
  HTG: '🏨', TEA: '🍵', PIL: '⛩️', $KAG: '🪑', $PKH: '🐎', '~SNO': '❄️', '~SHW': '🌧️',
};

// For the Guidebook. Around 1832 Utagawa Hiroshige travelled the Tōkaidō, the highway from Edo to Kyoto; his prints of
// its 53 stations came out in 1833–34.
export const history = {
  NHB: { now: 'Nihonbashi, Tokyo, Japan', src: 'Hiroshige, Fifty-three Stations of the Tōkaidō', text: 'The bridge in Edo from which all the highways\' distances were measured.' },
  DMY: { now: 'Tokyo, Japan', src: 'Vaporis, Tour of Duty', text: 'Lords had to spend alternate years in Edo and travelled in great processions.' },
  SHN: { now: 'Shinagawa, Tokyo, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'The first station, by the bay.' },
  KWS: { now: 'Kawasaki, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'A ferry crossed the Rokugō river.' },
  TTK: { now: 'Yokohama, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'A station town.' },
  FJS: { now: 'Fujisawa, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'A temple town on the way to Enoshima.' },
  ODW: { now: 'Odawara, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'A castle town at the foot of the mountains.' },
  HKN: { now: 'Hakone, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'The hardest climb on the road, over the mountains by the lake.' },
  SKI: { now: 'Hakone, Japan', src: 'Vaporis, Breaking Barriers', text: 'A checkpoint watched for "guns coming in and women going out" of Edo.' },
  MSM: { now: 'Mishima, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'Hiroshige drew travellers in morning mist.' },
  HAR: { now: 'Numazu, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'Mount Fuji rising so high it breaks the print\'s frame.' },
  YOS: { now: 'Fuji, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'The road bends here so Fuji appears on the left.' },
  YUI: { now: 'Shizuoka, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'A cliff path over the sea with a view of Fuji.' },
  FCH: { now: 'Shizuoka, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'The castle town of Sunpu, where Tokugawa Ieyasu retired.' },
  MRK: { now: 'Shizuoka, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'A teahouse famous for grated yam soup.' },
  OKB: { now: 'Fujieda, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'A narrow mountain pass.' },
  SMD: { now: 'Shimada, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'Travellers waited here for the Ōi river to fall.' },
  OIG: { now: 'Shimada, Japan', src: 'Vaporis, Breaking Barriers', text: 'No bridges were allowed. Porters carried travellers across on shoulders or platforms.' },
  NSK: { now: 'Kakegawa, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'A pass with a stone said to weep at night for a murdered woman.' },
  KKG: { now: 'Kakegawa, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'A castle town with a bridge.' },
  HMM: { now: 'Hamamatsu, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'Hiroshige drew porters warming themselves by a fire in winter.' },
  ARI: { now: 'Kosai, Japan', src: 'Vaporis, Breaking Barriers', text: 'A second checkpoint, reached by ferry across a lake inlet.' },
  YSD: { now: 'Toyohashi, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'A castle town on a river.' },
  AKS: { now: 'Toyokawa, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'An inn where travellers bathed and serving women prepared for the evening.' },
  OKZ: { now: 'Okazaki, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'The longest bridge on the road.' },
  MIY: { now: 'Nagoya, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'A ferry crossed seven ri of sea to Kuwana.' },
  KWN: { now: 'Kuwana, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'A castle town where the ferry landed.' },
  YKK: { now: 'Yokkaichi, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'A man chasing his hat in a gale.' },
  SHO: { now: 'Suzuka, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'Travellers running through driving rain, one of Hiroshige\'s most famous prints.' },
  SKJ: { now: 'Kameyama, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'A station town of well-kept inns.' },
  TSY: { now: 'Kōka, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'A procession in the rain.' },
  KST: { now: 'Kusatsu, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'A teahouse famous for rice cakes.' },
  OTS: { now: 'Ōtsu, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'On the shore of Lake Biwa.' },
  SNJ: { now: 'Kyoto, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'The bridge at the end of the road.' },
  KYT: { now: 'Kyoto, Japan', src: 'Hiroshige, Fifty-three Stations', text: 'The emperor\'s capital.' },
  HTG: { src: 'Jippensha Ikku, Tōkaidōchū Hizakurige', text: 'Inn touts pulled travellers in, as in the comic novel of two bumbling travellers.' },
  TEA: { src: 'Hiroshige, Fifty-three Stations', text: 'Teahouses lined the road.' },
  PIL: { src: 'Vaporis, Breaking Barriers', text: 'In 1830 millions joined a mass pilgrimage to Ise.' },
  $KAG: { src: 'Vaporis, Breaking Barriers', text: 'A basket chair carried on a pole.' },
  $PKH: { src: 'Vaporis, Breaking Barriers', text: 'Each station kept horses and porters for hire.' },
  '~SNO': { src: 'Hiroshige, Fifty-three Stations', text: 'Hiroshige drew Kanbara under deep snow, which hardly ever falls there. It locks day 2 until the next turn of whoever drew it.' },
  '~SHW': { src: 'Hiroshige, Fifty-three Stations', text: 'A sudden shower. It locks day 5 until the next turn of whoever drew it.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$KAG': 2, '$PKH': 2, 'HTG': 2, 'PIL': 2, 'TEA': 2, 'AKS': 2, 'ARI': 2, 'HMM': 2, 'KKG': 2, 'NSK': 2,
  'OIG': 2, 'OKZ': 2, 'YSD': 2, 'FCH': 2, 'HAR': 2, 'MRK': 2, 'MSM': 2, 'OKB': 2, 'SMD': 2, 'YOS': 2,
  'YUI': 2, 'KST': 2, 'KWN': 2, 'KYT': 3, 'MIY': 2, 'OTS': 2, 'SHO': 2, 'SKJ': 1, 'SNJ': 2, 'TSY': 1,
  'YKK': 1, 'DMY': 1, 'FJS': 1, 'HKN': 1, 'KWS': 1, 'NHB': 1, 'ODW': 1, 'SHN': 1, 'SKI': 1, 'TTK': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
