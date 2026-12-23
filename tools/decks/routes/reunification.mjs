// Reunification Express journey deck (Grand Tour plan, design/deck-tiles/reunification.md). Needs wins on Hanoi, Hoi An and Ho Chi Minh City.
// Hanoi → Hoi An → Ho Chi Minh City by sleeper train. 17 slots over 11 days.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'ReunificationDeck',
  title: 'Reunification Express',
  kind: 'journey',
  countries: ['VNM'],
  tileSet: 'Reunification',
  region: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.63); a game averages 28 rounds and 17.6 tiles put back (1,000 games, seed 11, 4 players)',
};

export const legs = [
  {
    name: 'Hanoi', days: 3, full: [1], places: [
      ['OLD', 'Old Quarter', 0.5, 2],
      ['HOA', 'Hoan Kiem Lake', 0.5, 2, 'am'],
      ['HCM', 'Ho Chi Minh Mausoleum', 0.5, 2, 'am'],
      ['TEM', 'Temple of Literature', 0.5, 2],
      ['TRA', 'Train Street', 0.5, 2, 'pm'],
      ['WAT', 'Water puppet show', 0.5, 2, 'pm'],
      ['PHO', 'Pho breakfast', 0.5, 2],
      ['BUN', 'Bun cha lunch', 0.5, 2],
      ['EGG', 'Egg coffee', 0.5, 2],
      ['HAL', 'Ha Long Bay cruise', 1, 2],
      ['NIN', 'Ninh Binh and Tam Coc', 1, 2],
      ['HAN', 'Noi Bai Airport', 0.5, 2, null, true],
      ['HNS', 'Hanoi Station', 0.5, 2, null, true],
    ],
  },
  {
    name: 'Hue, Hoi An and Da Nang', days: 3, full: [1], places: [
      ['HUE', 'Hue Imperial City', 1, 2],
      ['TOM', 'Hue royal tombs', 0.5, 2],
      ['HAI', 'Hai Van Pass', 0.5, 2],
      ['ANC', 'Hoi An Ancient Town', 0.5, 2],
      ['JAP', 'Japanese Covered Bridge', 0.5, 2],
      ['LAN', 'Lantern night on the Thu Bon', 0.5, 2, 'pm'],
      ['TAI', 'Tailor fitting', 0.5, 2],
      ['CAO', 'Cao lau noodles', 0.5, 2],
      ['BIK', 'Cycling the rice paddies', 0.5, 2],
      ['MYS', 'My Son ruins', 0.5, 2, 'am'],
      ['MAR', 'Marble Mountains', 0.5, 2],
      ['GOL', 'Golden Bridge at Ba Na Hills', 1, 2],
      ['DAD', 'Da Nang Airport', 0.5, 2, null, true],
      ['DNS', 'Da Nang Station', 0.5, 2, null, true],
    ],
  },
  {
    name: 'Ho Chi Minh City', days: 3, full: [1], places: [
      ['BEN', 'Ben Thanh Market', 0.5, 2],
      ['WAR', 'War Remnants Museum', 0.5, 2],
      ['IND', 'Independence Palace', 0.5, 2],
      ['NOT', 'Notre-Dame and the Post Office', 0.5, 2],
      ['CUC', 'Cu Chi Tunnels', 0.5, 2],
      ['MEK', 'Mekong Delta', 1, 2],
      ['FLO', 'Cai Rang floating market', 0.5, 2, 'am'],
      ['BAN', 'Banh mi', 0.5, 2],
      ['SKY', 'Rooftop bar', 0.5, 2, 'pm'],
      ['MOT', 'Street food by motorbike', 0.5, 2, 'pm'],
      ['SGN', 'Tan Son Nhat Airport', 0.5, 2, null, true],
      ['SGS', 'Saigon Station', 0.5, 2, null, true],
    ],
  },
];

export const travel = [
  ['$SLP', 'Soft sleeper to Hue', 'HNS', 'DNS', 2],
  ['$NHA', 'Nha Trang stopover', 'DNS', 'SGS', 2],
  ['$QUY', 'Quy Nhon coast', 'DNS', 'SGS', 2],
  ['$MOT', 'Motorbike down the coast', 'DNS', 'SGS', 2],
  ['$FLY', 'VietJet flight', 'HAN', 'DAD', 2],
  ['$PNK', 'Phong Nha caves stopover', 'HNS', 'DNS', 2],
];

// days count the travel days: Hanoi 1-3, travel, Hue, Hoi An and Da Nang 5-7, travel, Ho Chi Minh City 9-11
export const weather = [
  ['~TYP', 'Typhoon on the central coast', 6],   // Leg 2
  ['~FLO', 'Hoi An floods', 6],   // Leg 2
  ['~RAI', 'Saigon afternoon downpour', 10],   // Leg 3
  ['~FOG', 'Ha Long Bay fog', 2],   // Leg 1
];

export const icons = {
  OLD: '🏘️', HOA: '💧', HCM: '📍', TEM: '🛕', TRA: '🚂', WAT: '🎭', PHO: '🍽️', BUN: '🍽️', EGG: '☕', HAL: '⛴️',
  NIN: '🗺️', HAN: '✈️', HNS: '🚉', HUE: '🏘️', TOM: '🏛️', HAI: '🏔️', ANC: '🏛️', JAP: '🌉', LAN: '📍', TAI: '📍',
  CAO: '🍽️', BIK: '🚲', MYS: '🏛️', MAR: '🏔️', GOL: '🌉', DAD: '✈️', DNS: '🚉', BEN: '🛍️', WAR: '🏛️', IND: '🏰',
  NOT: '📍', CUC: '📍', MEK: '🗺️', FLO: '🛍️', BAN: '📍', SKY: '🍷', MOT: '🍽️', SGN: '✈️', SGS: '🚉', $SLP: '🚂',
  $NHA: '🚆', $QUY: '🏝️', $MOT: '🏝️', $FLY: '✈️', $PNK: '🍽️', '~TYP': '🌀', '~FLO': '🌊', '~RAI': '🌧️',
  '~FOG': '🌫️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  'DNS': 2, 'DAD': 2, 'HNS': 2, 'SGS': 2, 'ANC': 2, 'BIK': 2, 'CAO': 2, 'GOL': 2, 'HAI': 2, 'HAN': 2,
  'HUE': 2, 'JAP': 2, 'LAN': 2, 'MAR': 2, 'MYS': 2, 'TAI': 2, 'TOM': 2, 'BUN': 2, 'EGG': 2, 'HAL': 2,
  'HCM': 2, 'HOA': 2, 'NIN': 1, 'OLD': 1, 'PHO': 1, 'TEM': 1, 'TRA': 1, 'WAT': 1, 'BAN': 1, 'BEN': 1,
  'CUC': 1, 'FLO': 1, 'IND': 1, 'MEK': 1, 'MOT': 1, 'NOT': 1, 'SGN': 1, 'SKY': 1, 'WAR': 1, '$FLY': 1,
  '$MOT': 1, '$NHA': 1, '$PNK': 1, '$QUY': 1, '$SLP': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
